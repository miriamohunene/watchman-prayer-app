import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { importedPrayerLibraryTopics } from "../shared/importedPrayerLibrary";

const execFileAsync = promisify(execFile);
const SOURCE_DOCX = process.env.WATCHMAN_PRAYER_SOURCE ?? "/home/ubuntu/upload/2599_Personalized_Prayer_Points_All_113_Topics.docx";
const EXPECTED_TOPIC_COUNT = 113;
const EXPECTED_POINTS_PER_TOPIC = 23;
const MAX_SENTENCES = 2;

type SourcePoint = { order: number; scriptureReference: string };
type SourceTopic = { sourceNumber: number; label: string; points: SourcePoint[] };

function decodeXml(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal: string) => String.fromCodePoint(Number.parseInt(decimal, 10)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function sentenceCount(value: string) {
  return value.trim().split(/(?<=[.!?])\s+(?=[A-Z“])/).filter(Boolean).length;
}

function openingSignature(value: string) {
  return normalize(value).split(" ").slice(0, 5).join(" ");
}

function significantTokens(value: string) {
  const ignored = new Set(["the", "and", "for", "with", "that", "this", "your", "you", "me", "my", "in", "of", "to", "a", "an", "i", "is", "on", "at", "by", "from", "every", "let", "lord", "father", "god", "jesus", "christ", "name", "amen"]);
  return new Set(normalize(value).split(" ").filter(token => token.length > 2 && !ignored.has(token)));
}

function jaccard(left: Set<string>, right: Set<string>) {
  const intersection = [...left].filter(token => right.has(token)).length;
  return intersection / Math.max(1, left.size + right.size - intersection);
}

async function sourceTopics() {
  const { stdout } = await execFileAsync("unzip", ["-p", SOURCE_DOCX, "word/document.xml"], { maxBuffer: 20 * 1024 * 1024 });
  const paragraphs = Array.from(stdout.matchAll(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g), paragraph => Array.from(paragraph[0].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g), match => decodeXml(match[1]!)).join("").replace(/\s+/g, " ").trim()).filter(Boolean);
  const firstTopicIndex = paragraphs.findIndex(paragraph => paragraph === "1. Spiritual Growth");
  const records = paragraphs.slice(firstTopicIndex).filter(paragraph => paragraph !== "Personalized in first-person language (I / me / my), while preserving the original topic structure.");
  if (records.length !== EXPECTED_TOPIC_COUNT * (EXPECTED_POINTS_PER_TOPIC + 1)) throw new Error(`Unexpected source paragraph count: ${records.length}.`);
  return Array.from({ length: EXPECTED_TOPIC_COUNT }, (_, topicIndex) => {
    const offset = topicIndex * (EXPECTED_POINTS_PER_TOPIC + 1);
    const heading = records[offset]!.match(/^(\d{1,3})\.\s+(.+)$/);
    if (!heading) throw new Error(`Invalid source heading at ${topicIndex + 1}.`);
    const points = Array.from({ length: EXPECTED_POINTS_PER_TOPIC }, (_, pointIndex) => {
      const point = records[offset + pointIndex + 1]!.match(/^(\d{1,2})\.\s+(.+?)\s+\(([^()]+)\)$/);
      if (!point) throw new Error(`Invalid source point ${topicIndex + 1}/${pointIndex + 1}.`);
      return { order: Number(point[1]), scriptureReference: point[3]!.trim() };
    });
    return { sourceNumber: Number(heading[1]), label: heading[2]!.trim(), points } satisfies SourceTopic;
  });
}

async function main() {
  const source = await sourceTopics();
  const errors: string[] = [];
  if (importedPrayerLibraryTopics.length !== source.length) errors.push(`Topic count mismatch: source ${source.length}, imported ${importedPrayerLibraryTopics.length}.`);
  const prayers = importedPrayerLibraryTopics.flatMap(topic => topic.points.map(point => ({ topic: topic.sourceNumber, order: point.order, prayer: point.prayer })));
  const normalized = prayers.map(item => normalize(item.prayer));
  if (new Set(normalized).size !== normalized.length) errors.push("The rewritten imported library contains exact duplicate prayers.");

  source.forEach((topic, topicIndex) => {
    const imported = importedPrayerLibraryTopics[topicIndex];
    if (!imported) return errors.push(`Missing imported topic ${topic.sourceNumber}. ${topic.label}.`);
    if (imported.sourceNumber !== topic.sourceNumber || imported.sourceLabel !== topic.label) errors.push(`Topic mismatch at source ${topic.sourceNumber}.`);
    if (imported.points.length !== topic.points.length) errors.push(`Prayer count mismatch for ${topic.label}.`);
    const signatures = new Map<string, number>();
    const tokenSets: Set<string>[] = [];
    topic.points.forEach((point, pointIndex) => {
      const destination = imported.points[pointIndex];
      const label = `${topic.sourceNumber}/${point.order}`;
      if (!destination || destination.order !== point.order || destination.scriptureReference !== point.scriptureReference || destination.origin !== "rewritten_docx_source") errors.push(`Source identity mismatch for ${label}.`);
      if (!destination?.prayer.trim()) errors.push(`Empty rewritten prayer for ${label}.`);
      else {
        const words = destination.prayer.trim().split(/\s+/).length;
        if (sentenceCount(destination.prayer) > MAX_SENTENCES) errors.push(`${label} exceeds ${MAX_SENTENCES} sentences.`);
        if (words < 10 || words > 52) errors.push(`${label} has ${words} words outside the concise 10–52 range.`);
        if (!/[.!?]$/.test(destination.prayer.trim())) errors.push(`${label} does not end with sentence punctuation.`);
        const signature = openingSignature(destination.prayer);
        signatures.set(signature, (signatures.get(signature) ?? 0) + 1);
        tokenSets.push(significantTokens(destination.prayer));
      }
    });
    for (const [signature, count] of signatures) if (count >= 4) errors.push(`${topic.label} repeats opening structure “${signature}” ${count} times.`);
    for (let left = 0; left < tokenSets.length; left += 1) {
      for (let right = left + 1; right < tokenSets.length; right += 1) {
        if (jaccard(tokenSets[left]!, tokenSets[right]!) >= 0.82) errors.push(`${topic.label} contains a near-duplicate prayer pair (${left + 1}/${right + 1}).`);
      }
    }
  });

  const openingCounts = new Map<string, number>();
  prayers.forEach(item => { const key = openingSignature(item.prayer); openingCounts.set(key, (openingCounts.get(key) ?? 0) + 1); });
  for (const [signature, count] of openingCounts) if (count >= 10) errors.push(`Global opening repetition: “${signature}” appears ${count} times.`);

  const report = { sourceTopics: source.length, sourcePoints: source.flatMap(topic => topic.points).length, importedTopics: importedPrayerLibraryTopics.length, importedPoints: prayers.length, maxSentences: MAX_SENTENCES, repeatedOpenings: [...openingCounts.values()].filter(count => count >= 10).length, errors };
  console.log(JSON.stringify(report, null, 2));
  if (errors.length) process.exit(1);
}

main().catch(error => { console.error(error); process.exit(1); });
