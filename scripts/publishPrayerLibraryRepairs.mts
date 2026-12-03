import { readFile, writeFile } from "node:fs/promises";
import { PRAYER_POINT_MAX_WORDS, PRAYER_POINT_MIN_WORDS, REQUIRED_PRAYER_ENDING } from "../shared/prayerGeneration";
import { prayerLibrary } from "../shared/prayerLibrary";

type Candidate = { reference: string; text: string };
type RepairTopic = { topicId: string; topicNumber: number; topicLabel: string; category: string; candidates: Candidate[] };
type RepairPoint = { candidateOrder: number; title: string; prayer: string };
type Row = { index: number; output: string | null; error: string | null };
type LibraryPoint = { id: string; order: number; title: string; scriptureReference: string; scriptureText: string; prayer: string };
type LibraryTopic = { topicId: string; topicNumber: number; topicLabel: string; category: string; points: readonly LibraryPoint[] };

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}
function count(value: string) { return value.trim().split(/\s+/).filter(Boolean).length; }
function normalizePrayer(prayer: string) { return prayer.trim().replace(/in Jesus['’] name\. Amen\.$/, REQUIRED_PRAYER_ENDING); }
function uniqueTitle(base: string, seen: Set<string>, topicNumber: number) {
  const candidates = [base.trim(), `${base.trim()} in Prayer`, `${base.trim()} in Hope`, `${base.trim()} in Faith`, `${base.trim()} With Wisdom`, `${base.trim()} Through Grace`, `${base.trim()} Before God`, `${base.trim()} for Today`, `${base.trim()} With Courage`, `${base.trim()} and Peace`, `${base.trim()} for Prayer ${topicNumber}`];
  const title = candidates.find(candidate => !seen.has(normalize(candidate)));
  if (!title) throw new Error(`Could not create a unique title from ${base}.`);
  seen.add(normalize(title));
  return title;
}
function valid(point: RepairPoint, candidateCount: number) {
  const prayer = normalizePrayer(point.prayer);
  const body = prayer.slice(0, -REQUIRED_PRAYER_ENDING.length).trim();
  return Number.isInteger(point.candidateOrder)
    && point.candidateOrder >= 1 && point.candidateOrder <= candidateCount
    && point.title.trim().length >= 2 && point.title.trim().length <= 80
    && count(prayer) >= PRAYER_POINT_MIN_WORDS && count(prayer) <= PRAYER_POINT_MAX_WORDS
    && prayer.endsWith(REQUIRED_PRAYER_ENDING) && !/[.!?]/.test(body);
}

async function main() {
  const plan = JSON.parse(await readFile("/tmp/watchman-prayer-repair-plan.json", "utf8")) as { pointsPerTopic: number; topics: RepairTopic[] };
  const rows = (await readFile("/tmp/watchman-prayer-repair-raw.jsonl", "utf8")).trim().split("\n").map(line => JSON.parse(line) as Row);
  if (rows.length !== plan.topics.length) throw new Error("Repair batch count does not match repair plan.");
  const repairPlans = new Map(plan.topics.map((topic, index) => [topic.topicId, { topic, row: rows[index]! }]));
  const existingTopics = prayerLibrary.topics as readonly LibraryTopic[];

  const seenReferences = new Set<string>();
  const seenTitles = new Set<string>();
  const seenPrayers = new Set<string>();
  for (const topic of existingTopics) {
    if (repairPlans.has(topic.topicId)) continue;
    for (const point of topic.points) {
      seenReferences.add(point.scriptureReference);
      seenTitles.add(normalize(point.title));
      seenPrayers.add(normalize(point.prayer));
    }
  }

  const topics = existingTopics.map(existing => {
    const repair = repairPlans.get(existing.topicId);
    if (!repair) return { ...existing, points: [...existing.points] };
    if (repair.row.error || !repair.row.output) throw new Error(`Repair generation failed for ${existing.topicLabel}.`);
    const output = JSON.parse(repair.row.output) as { points?: RepairPoint[] };
    const points = (output.points ?? []).map(point => ({ ...point, prayer: normalizePrayer(point.prayer) }));
    if (points.length !== plan.pointsPerTopic || points.some(point => !valid(point, repair.topic.candidates.length))) throw new Error(`Repair output is invalid for ${existing.topicLabel}.`);
    const selected = new Set(points.map(point => point.candidateOrder));
    if (selected.size !== points.length) throw new Error(`Repair output repeats a candidate for ${existing.topicLabel}.`);
    return {
      topicId: existing.topicId,
      topicNumber: existing.topicNumber,
      topicLabel: existing.topicLabel,
      category: existing.category,
      points: points.map((point, index) => {
        const candidate = repair.topic.candidates[point.candidateOrder - 1]!;
        const id = `${existing.topicLabel} #${index + 1}`;
        const title = uniqueTitle(point.title, seenTitles, existing.topicNumber);
        const prayerKey = normalize(point.prayer);
        if (seenReferences.has(candidate.reference)) throw new Error(`${id} repeats Scripture ${candidate.reference}.`);
        if (seenPrayers.has(prayerKey)) throw new Error(`${id} repeats prayer wording.`);
        seenReferences.add(candidate.reference);
        seenPrayers.add(prayerKey);
        return { id: `${existing.topicId}-${index + 1}`, order: index + 1, title, scriptureReference: candidate.reference, scriptureText: candidate.text, prayer: point.prayer };
      }),
    };
  });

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
  console.log(JSON.stringify({ repairedTopics: repairPlans.size, totalPoints: topics.flatMap(topic => topic.points).length, uniqueScriptures: seenReferences.size, uniqueTitles: seenTitles.size, uniquePrayers: seenPrayers.size }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
