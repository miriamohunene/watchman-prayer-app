import { createHash, randomUUID } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { generatedPrayerContent, type InsertGeneratedPrayerContent } from "../drizzle/schema";
import {
  PRAYER_BATCH_SIZE,
  PRAYER_POINT_MAX_WORDS,
  PRAYER_POINT_MIN_WORDS,
  PRAYER_MODEL,
  PRAYER_REWRITE_RULES,
  REQUIRED_PRAYER_ENDING,
  type PrayerGenerationInput,
  type PrayerGenerationResult,
} from "../shared/prayerGeneration";
import { buildAdditionalPrayerPoints, buildPrayerSession, getPrayerFocus } from "../shared/prayerSession";
import { allPrayerTopics, type PrayerTopic } from "../shared/prayerTopics";
import { getDb } from "./db";
import { invokeLLM } from "./_core/llm";
import { generateAuditedPrayerLibraryResult } from "./prayerLibrary";

const contentTypes = [
  "title",
  "emotionalConnection",
  "openingWorship",
  "mainPrayer",
  "prayerPoint",
  "declaration",
  "reflection",
  "closingPrayer",
] as const;

type ContentType = (typeof contentTypes)[number];
type CandidateEntry = { contentType: ContentType; content: string };

type GeneratedMorePayload = { prayerPoints: string[] };
const RECENT_CONTEXT_LIMIT = 16;
const MAX_GENERATION_ATTEMPTS = 1;

export function normalizePrayerContent(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function hashPrayerContent(value: string) {
  return createHash("sha256").update(normalizePrayerContent(value)).digest("hex");
}

export function prayerSimilarity(left: string, right: string) {
  const leftTokens = new Set(normalizePrayerContent(left).split(" ").filter(Boolean));
  const rightTokens = new Set(normalizePrayerContent(right).split(" ").filter(Boolean));
  if (!leftTokens.size || !rightTokens.size) return 0;
  let intersection = 0;
  leftTokens.forEach(token => {
    if (rightTokens.has(token)) intersection += 1;
  });
  const union = new Set<string>();
  leftTokens.forEach(token => union.add(token));
  rightTokens.forEach(token => union.add(token));
  return intersection / union.size;
}

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

export function isSingleSentencePrayer(point: string) {
  if (!point.endsWith(REQUIRED_PRAYER_ENDING)) return false;
  const body = point.slice(0, -REQUIRED_PRAYER_ENDING.length).trim();
  return body.length > 0 && !/[.!?]/.test(body);
}

export function validatePrayerPoints(points: string[], topic: PrayerTopic, priorPoints: string[]) {
  const issues: string[] = [];
  const normalizedPrior = new Set(priorPoints.map(normalizePrayerContent));
  const normalizedBatch = points.map(normalizePrayerContent);
  const topicTerms = Array.from(new Set([
    ...topic.label.toLowerCase().split(/[^a-z0-9]+/),
    ...getPrayerFocus(topic).toLowerCase().split(/[^a-z0-9]+/),
  ])).filter(term => term.length >= 4 && !["against", "power", "from", "with", "shall", "your", "prayer"].includes(term));
  const topicRoots = topicTerms.map(term => term.slice(0, 4));
  let topicalPointCount = 0;

  if (points.length !== PRAYER_BATCH_SIZE) issues.push(`Expected ${PRAYER_BATCH_SIZE} prayer points.`);
  points.forEach((point, index) => {
    const words = wordCount(point);
    if (words < PRAYER_POINT_MIN_WORDS || words > PRAYER_POINT_MAX_WORDS) issues.push(`Prayer point ${index + 1} must contain ${PRAYER_POINT_MIN_WORDS}–${PRAYER_POINT_MAX_WORDS} words.`);
    if (!point.endsWith(REQUIRED_PRAYER_ENDING)) issues.push(`Prayer point ${index + 1} must end with “${REQUIRED_PRAYER_ENDING}”`);
    if (!isSingleSentencePrayer(point)) issues.push(`Prayer point ${index + 1} must be one sentence before the required ending.`);
    if (normalizedPrior.has(normalizedBatch[index])) issues.push(`Prayer point ${index + 1} repeats an existing prayer.`);
    if (priorPoints.some(previous => prayerSimilarity(previous, point) >= 0.78)) issues.push(`Prayer point ${index + 1} is too similar to an existing prayer.`);
    const directTopicMention = topicRoots.some(root => normalizedBatch[index].split(" ").some(word => word.startsWith(root)));
    if (directTopicMention) topicalPointCount += 1;
    if (!directTopicMention && index < 4) issues.push(`Prayer point ${index + 1} does not clearly identify the selected topic.`);
  });
  if (new Set(normalizedBatch).size !== normalizedBatch.length) issues.push("The batch contains duplicate prayer points.");
  const minimumTopicalPoints = Math.max(3, Math.ceil(PRAYER_BATCH_SIZE * .6));
  if (topicalPointCount < minimumTopicalPoints) issues.push(`At least ${minimumTopicalPoints} prayer points must explicitly identify the selected topic or a clear word variant.`);
  return issues;
}

function extractText(responseContent: unknown) {
  if (typeof responseContent !== "string") throw new Error("Prayer generation returned an invalid response.");
  return responseContent;
}

export function parsePrayerPayload(responseContent: unknown) {
  const raw = extractText(responseContent).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    throw new Error("Prayer generation returned an unreadable response. Please try again.");
  }
}

function isTextArray(value: unknown, length: number) {
  return Array.isArray(value) && value.length === length && value.every(item => typeof item === "string" && item.trim().length > 0);
}

export function validateGeneratedPayload(payload: unknown) {
  if (!payload || typeof payload !== "object") throw new Error("Prayer generation returned an incomplete response.");
  const data = payload as Record<string, unknown>;
  if (!isTextArray(data.prayerPoints, PRAYER_BATCH_SIZE)) throw new Error("Prayer generation returned an incomplete prayer-point set.");
  return data as GeneratedMorePayload;
}

function moreEntries(payload: GeneratedMorePayload): CandidateEntry[] {
  return payload.prayerPoints.map(content => ({ contentType: "prayerPoint", content }));
}

export function createPrompt(topic: PrayerTopic, input: PrayerGenerationInput, usedPoints: string[], retryIssues: string[]) {
  const situation = input.situation.trim() || "The person has not shared details; write with gentle emotional honesty that still fits the selected topic.";
  const uniquenessContext = usedPoints.length
    ? usedPoints.slice(-RECENT_CONTEXT_LIMIT).map((point, index) => `${index + 1}. ${point}`).join("\n")
    : "No prior generated prayer points are recorded for this topic.";
  const retryContext = retryIssues.length ? `\nCorrect these issues in a fresh draft: ${retryIssues.slice(0, 5).join(" | ")}` : "";

  const freshness = input.mode === "more" ? "NEW " : "";
  const rewriteRules = PRAYER_REWRITE_RULES.map((rule, index) => `${index + 1}. ${rule}`).join("\n");
  return `Write exactly ${PRAYER_BATCH_SIZE} ${freshness}personal WatchMan prayer points.\nTOPIC: ${topic.label}\nPURPOSE: ${topic.purpose.join(" | ")}\nSCRIPTURE FOUNDATION: ${topic.scripture} — ${topic.verse}\nPRAYER MOMENT: ${input.prayerMoment}\nLIFE SITUATION: ${situation}\nRECENT POINTS TO AVOID: ${uniquenessContext}\n\nAPPLY EVERY RULE TO EVERY PRAYER POINT:\n${rewriteRules}\n\nWrite ONLY the seven completed prayer-point sentences, with no headings or commentary. Each point must be ${PRAYER_POINT_MIN_WORDS}–${PRAYER_POINT_MAX_WORDS} words and contain no period, question mark, or exclamation mark before the required ending. Use a direct, faith-filled Nigerian Pentecostal tone only where it sounds natural; never force religious phrases or imitate any ministry, preacher, or book.\n\nUse the selected topic and life situation as the only source of ideas. Let the points connect: (1) bring the burden to God; (2) name the obstacle; (3) ask for help; (4) ask for restoration or an open door; (5–7) express faith, wisdom, and a next step. Where spiritual warfare fits, keep it specific to the stated situation. Never add witchcraft, demons, covenants, enemies, altars, unrelated concerns, fear-mongering, blame, or unsupported promises. End each point exactly: ${REQUIRED_PRAYER_ENDING}${retryContext}`;
}

async function loadPriorContent(topicId: string) {
  const db = await getDb();
  if (!db) throw new Error("Prayer generation storage is unavailable.");
  const topicRows = await db.select({ content: generatedPrayerContent.content })
    .from(generatedPrayerContent)
    .where(and(eq(generatedPrayerContent.topicId, topicId), eq(generatedPrayerContent.contentType, "prayerPoint")))
    .limit(300);
  return topicRows.map(row => row.content);
}

async function persistEntries(profileKey: string, topicId: string, entries: CandidateEntry[]) {
  const db = await getDb();
  if (!db) throw new Error("Prayer generation storage is unavailable.");
  const batchId = randomUUID();
  const values: InsertGeneratedPrayerContent[] = entries.map(entry => ({
    batchId,
    profileKey,
    topicId,
    contentType: entry.contentType,
    content: entry.content,
    normalizedHash: hashPrayerContent(entry.content),
  }));
  await db.insert(generatedPrayerContent).values(values);
}

async function callGenerator(topic: PrayerTopic, input: PrayerGenerationInput, usedPoints: string[], retryIssues: string[]) {
  const response = await invokeLLM({
    model: PRAYER_MODEL,
    maxCompletionTokens: 360,
    timeoutMs: 25_000,
    maxRetries: 0,
    messages: [
      { role: "system", content: "You write concise, original, biblically grounded Christian prayers for WatchMan. Make the prayer sound personal and human; never recycle generic templates. Return only valid JSON with no markdown or code fences." },
      { role: "user", content: `${createPrompt(topic, input, usedPoints, retryIssues)}\n\nReturn only one JSON object containing exactly this key: prayerPoints.` },
    ],
  });
  return validateGeneratedPayload(parsePrayerPayload(response.choices[0]?.message.content));
}

export function createPrayerFallback(topic: PrayerTopic, input: PrayerGenerationInput): PrayerGenerationResult {
  const session = input.mode === "initial" ? buildPrayerSession(topic, input.situation, input.prayerMoment) : null;
  return {
    mode: input.mode,
    topicId: topic.id,
    prayerPoints: input.mode === "initial"
      ? session!.prayerPoints
      : buildAdditionalPrayerPoints(topic, input.situation, input.prayerMoment, input.existingPoints.length),
    pointDetails: [],
    totalAvailable: 0,
    session,
    fallback: true,
  };
}

async function legacyGenerateTopicPrayer(input: PrayerGenerationInput): Promise<PrayerGenerationResult> {
  const topic = allPrayerTopics.find(item => item.id === input.topicId);
  if (!topic) throw new Error("The selected prayer topic was not found.");
  const priorPoints = await loadPriorContent(topic.id);
  let retryIssues: string[] = [];

  for (let attempt = 0; attempt < MAX_GENERATION_ATTEMPTS; attempt += 1) {
    let payload: GeneratedMorePayload;
    try {
      payload = await callGenerator(topic, input, priorPoints, retryIssues);
    } catch {
      break;
    }
    const entries = moreEntries(payload);
    const points = payload.prayerPoints;
    const deterministicIssues = validatePrayerPoints(points, topic, [...priorPoints, ...input.existingPoints]);

    if (deterministicIssues.length) {
      retryIssues = deterministicIssues;
    } else {
      try {
        await persistEntries(input.profileKey, topic.id, entries);
        return {
          mode: input.mode,
          topicId: topic.id,
          prayerPoints: points,
          pointDetails: [],
          totalAvailable: 0,
          session: input.mode === "initial" ? buildPrayerSession(topic, input.situation, input.prayerMoment) : null,
          fallback: false,
        };
      } catch (error) {
        if (error instanceof Error && /duplicate/i.test(error.message)) {
          retryIssues = ["The draft collided with content committed by another request. Generate entirely different wording."];
          continue;
        }
        throw error;
      }
    }
  }

  return createPrayerFallback(topic, input);
}

export async function generateTopicPrayer(input: PrayerGenerationInput): Promise<PrayerGenerationResult> {
  return generateAuditedPrayerLibraryResult(input);
}
