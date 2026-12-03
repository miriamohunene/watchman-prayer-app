import { readFile, writeFile } from "node:fs/promises";
import { PRAYER_POINT_MAX_WORDS, PRAYER_POINT_MIN_WORDS, REQUIRED_PRAYER_ENDING } from "../shared/prayerGeneration";

type Candidate = { reference: string; text: string };
type TopicPlan = { topicId: string; topicNumber: number; topicLabel: string; category: string; candidates: Candidate[] };
type Point = { candidateOrder: number; title: string; prayer: string };
type BatchRow = { index: number; output: string | null; error: string | null };

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

function normalizePrayerEnding(prayer: string) {
  return prayer.trim().replace(/in Jesus['’] name\. Amen\.$/, REQUIRED_PRAYER_ENDING);
}

function uniqueTitle(base: string, seenTitles: Set<string>, topicNumber: number) {
  const clean = base.trim();
  const candidates = [
    clean,
    `${clean} in Prayer`,
    `${clean} in Hope`,
    `${clean} in Faith`,
    `${clean} With Wisdom`,
    `${clean} Through Grace`,
    `${clean} Before God`,
    `${clean} for Today`,
    `${clean} With Courage`,
    `${clean} and Peace`,
    `${clean} for Prayer ${topicNumber}`,
  ];
  const title = candidates.find(candidate => !seenTitles.has(normalize(candidate)));
  if (!title) throw new Error(`Could not create a unique title from ${clean}.`);
  seenTitles.add(normalize(title));
  return title;
}

function isValid(point: Point, candidateCount: number) {
  const body = point.prayer.slice(0, -REQUIRED_PRAYER_ENDING.length).trim();
  return Number.isInteger(point.candidateOrder)
    && point.candidateOrder >= 1
    && point.candidateOrder <= candidateCount
    && point.title.trim().length >= 2
    && point.title.trim().length <= 80
    && wordCount(point.prayer) >= PRAYER_POINT_MIN_WORDS
    && wordCount(point.prayer) <= PRAYER_POINT_MAX_WORDS
    && point.prayer.endsWith(REQUIRED_PRAYER_ENDING)
    && !/[.!?]/.test(body);
}

async function main() {
  const plan = JSON.parse(await readFile("/tmp/watchman-curated-prayer-plan.json", "utf8")) as { pointsPerTopic: number; topics: TopicPlan[] };
  const rows = (await readFile("/tmp/watchman-curated-prayer-raw.jsonl", "utf8")).trim().split("\n").map(line => JSON.parse(line) as BatchRow);
  if (rows.length !== plan.topics.length) throw new Error("The curated batch does not include every prayer topic.");

  const seenReferences = new Set<string>();
  const seenTitles = new Set<string>();
  const seenPrayers = new Set<string>();
  const errors: string[] = [];
  const topics = plan.topics.map((topic, index) => {
    const row = rows[index]!;
    if (row.error || !row.output) throw new Error(`Curated generation failed for ${topic.topicLabel}: ${row.error ?? "No output"}`);
    const output = JSON.parse(row.output) as { points?: Point[] };
    const points = (output.points ?? []).map(point => ({ ...point, prayer: normalizePrayerEnding(point.prayer) }));
    if (points.length !== plan.pointsPerTopic || points.some(point => !isValid(point, topic.candidates.length))) {
      throw new Error(`Curated output is invalid for ${topic.topicLabel}.`);
    }
    const selectedOrders = points.map(point => point.candidateOrder);
    if (new Set(selectedOrders).size !== selectedOrders.length) throw new Error(`Curated output repeats a candidate for ${topic.topicLabel}.`);

    return {
      topicId: topic.topicId,
      topicNumber: topic.topicNumber,
      topicLabel: topic.topicLabel,
      category: topic.category,
      points: points.map((point, pointIndex) => {
        const candidate = topic.candidates[point.candidateOrder - 1]!;
        const referenceKey = candidate.reference;
        const title = uniqueTitle(point.title, seenTitles, topic.topicNumber);
        const prayerKey = normalize(point.prayer);
        const id = `${topic.topicLabel} #${pointIndex + 1}`;
        if (seenReferences.has(referenceKey)) errors.push(`${id} repeats Scripture ${referenceKey}.`);
        if (seenPrayers.has(prayerKey)) errors.push(`${id} repeats prayer wording.`);
        seenReferences.add(referenceKey);
        seenPrayers.add(prayerKey);
        return {
          id: `${topic.topicId}-${pointIndex + 1}`,
          order: pointIndex + 1,
          title,
          scriptureReference: candidate.reference,
          scriptureText: candidate.text,
          prayer: point.prayer.trim(),
        };
      }),
    };
  });

  if (errors.length) throw new Error(errors.join("\n"));
  const library = { maxPrayersPerTopic: plan.pointsPerTopic, topics };
  const source = [
    "// Audited WatchMan library: seven original Scripture-grounded points per topic.",
    "// Source Scripture: public-domain KJV corpus (MIT-licensed aruljohn/Bible-kjv).",
    'import type { PrayerLibraryPoint } from "./prayerGeneration";',
    "",
    "export type PrayerLibraryTopic = { topicId: string; topicNumber: number; topicLabel: string; category: string; points: PrayerLibraryPoint[] };",
    "",
    `export const prayerLibrary = ${JSON.stringify(library, null, 2)} as const satisfies { maxPrayersPerTopic: number; topics: readonly PrayerLibraryTopic[] };`,
    "",
  ].join("\n");
  await writeFile("shared/prayerLibrary.ts", source);
  console.log(JSON.stringify({ topics: topics.length, totalPoints: topics.flatMap(topic => topic.points).length, uniqueScriptures: seenReferences.size, uniqueTitles: seenTitles.size, uniquePrayers: seenPrayers.size }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
