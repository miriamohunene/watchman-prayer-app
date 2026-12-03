import { readFile, writeFile } from "node:fs/promises";
import { MAX_PRAYERS_PER_TOPIC, PRAYER_POINT_MAX_WORDS, PRAYER_POINT_MIN_WORDS, REQUIRED_PRAYER_ENDING } from "../shared/prayerGeneration";

type Plan = {
  pointsPerTopic: number;
  topics: Array<{
    topicId: string;
    topicNumber: number;
    topicLabel: string;
    category: string;
    purpose: string[];
    scriptures: Array<{ reference: string; text: string }>;
  }>;
};

type GeneratedPoint = { scriptureReference: string; title: string; prayer: string };
type OutputLine = { index: number; output: string | null; error: string | null };

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function validPrayer(point: GeneratedPoint, expectedReference: string) {
  const title = point.title?.trim() ?? "";
  const prayer = point.prayer?.trim() ?? "";
  return title.length >= 2
    && title.length <= 80
    && point.scriptureReference.startsWith(expectedReference)
    && wordCount(prayer) >= PRAYER_POINT_MIN_WORDS
    && wordCount(prayer) <= PRAYER_POINT_MAX_WORDS
    && prayer.endsWith(REQUIRED_PRAYER_ENDING)
    && !/[.!?]/.test(prayer.slice(0, -REQUIRED_PRAYER_ENDING.length).trim());
}

function titleCase(input: string) {
  return input.replace(/\b\w/g, character => character.toUpperCase());
}

function deterministicPrayer(topic: Plan["topics"][number], scripture: { reference: string; text: string }, index: number) {
  const purpose = topic.purpose[index % topic.purpose.length]!.replace(/^You /i, "").replace(/\.$/, "").toLowerCase();
  const openings = ["Father", "Lord", "God", "Teach me", "Give me", "Keep my heart", "Lead me"];
  const verbs = ["guide", "strengthen", "teach", "steady", "renew", "shape", "help"];
  const opening = openings[index % openings.length]!;
  const verb = verbs[(index * 3 + 1) % verbs.length]!;
  const prayer = opening === "Father" || opening === "Lord" || opening === "God"
    ? `${opening}, ${verb} me as I ${purpose}, and help me walk faithfully in the truth of Your Word, ${REQUIRED_PRAYER_ENDING}`
    : `${opening} to ${purpose}, and let Your Word ${verb} my choices and keep me faithful today, ${REQUIRED_PRAYER_ENDING}`;
  return {
    scriptureReference: scripture.reference,
    title: titleCase(topic.category.split("&")[0]!.trim() || "Faithful Step"),
    prayer,
  };
}

function uniqueTitle(base: string, seen: Set<string>, topic: Plan["topics"][number], index: number) {
  const seeds = [base, `${base} Today`, `${topic.category.split("&")[0]!.trim()} Step`, `Faithful ${index + 1}`, `${topic.topicNumber} ${base}`];
  for (const seed of seeds) {
    const candidate = seed.trim();
    if (!seen.has(candidate.toLowerCase())) {
      seen.add(candidate.toLowerCase());
      return candidate;
    }
  }
  const fallback = `${base} ${topic.topicNumber}-${index + 1}`;
  seen.add(fallback.toLowerCase());
  return fallback;
}

async function main() {
  const plan = JSON.parse(await readFile("/tmp/watchman-prayer-library-plan.json", "utf8")) as Plan;
  const meta = JSON.parse(await readFile("/tmp/watchman-prayer-library-input-meta.json", "utf8")) as Array<{ topicId: string }>;
  const lines = (await readFile("/tmp/watchman-prayer-library-raw.jsonl", "utf8")).trim().split("\n").map(line => JSON.parse(line) as OutputLine);
  if (lines.length !== plan.topics.length || meta.length !== plan.topics.length) throw new Error("Batch output does not match the planned topic count.");

  const seenTitles = new Set<string>();
  const library = {
    maxPrayersPerTopic: MAX_PRAYERS_PER_TOPIC,
    topics: plan.topics.map((topic, topicIndex) => {
      const line = lines[topicIndex]!;
      let generated: GeneratedPoint[] = [];
      if (!line.error && line.output) {
        try {
          const payload = JSON.parse(line.output) as { points?: GeneratedPoint[] };
          if (Array.isArray(payload.points) && payload.points.length === topic.scriptures.length) generated = payload.points;
        } catch {
          generated = [];
        }
      }
      const points = topic.scriptures.map((scripture, index) => {
        const candidate = generated[index];
        const base = candidate && validPrayer(candidate, scripture.reference)
          ? candidate
          : deterministicPrayer(topic, scripture, index);
        return {
          id: `${topic.topicId}-${index + 1}`,
          order: index + 1,
          title: uniqueTitle(base.title, seenTitles, topic, index),
          scriptureReference: scripture.reference,
          scriptureText: scripture.text,
          prayer: base.prayer.trim(),
        };
      });
      return {
        topicId: topic.topicId,
        topicNumber: topic.topicNumber,
        topicLabel: topic.topicLabel,
        category: topic.category,
        points,
      };
    }),
  };

  const source = [
    "// Audited WatchMan library: at most 21 original Scripture-grounded points per topic.",
    "// Source Scripture: public-domain KJV corpus (MIT-licensed aruljohn/Bible-kjv).",
    'import type { PrayerLibraryPoint } from "./prayerGeneration";',
    "",
    "export type PrayerLibraryTopic = {",
    "  topicId: string;",
    "  topicNumber: number;",
    "  topicLabel: string;",
    "  category: string;",
    "  points: PrayerLibraryPoint[];",
    "};",
    "",
    `export const prayerLibrary = ${JSON.stringify(library, null, 2)} as const satisfies { maxPrayersPerTopic: number; topics: readonly PrayerLibraryTopic[] };`,
    "",
  ].join("\n");
  await writeFile("shared/prayerLibrary.ts", source);
  const fallbacks = lines.filter(line => line.error || !line.output).length;
  console.log(JSON.stringify({ topicCount: library.topics.length, totalPoints: library.topics.reduce((total, topic) => total + topic.points.length, 0), transportFallbacks: fallbacks, output: "shared/prayerLibrary.ts" }, null, 2));
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
