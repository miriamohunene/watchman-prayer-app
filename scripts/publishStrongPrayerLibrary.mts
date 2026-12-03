import { readFile, writeFile } from "node:fs/promises";
import { prayerLibrary } from "../shared/prayerLibrary";

const rows = (await readFile("/tmp/watchman-strong-pair-selection.jsonl", "utf8")).trim().split("\n").map(line => JSON.parse(line) as { output: string | null; error: string | null });
if (rows.length !== prayerLibrary.topics.length) throw new Error("Selection result count does not match the prayer library.");

const library = {
  maxPrayersPerTopic: 7,
  topics: prayerLibrary.topics.map((topic, index) => {
    const row = rows[index]!;
    if (row.error || !row.output) throw new Error(`Selection failed for ${topic.topicLabel}.`);
    const orders = (JSON.parse(row.output) as { orders: number[] }).orders;
    if (orders.length !== 7 || new Set(orders).size !== 7 || orders.some(order => order < 1 || order > topic.points.length)) {
      throw new Error(`Selection was invalid for ${topic.topicLabel}.`);
    }
    const selected = [...orders].sort((left, right) => left - right).map((order, selectedIndex) => ({ ...topic.points[order - 1]!, order: selectedIndex + 1 }));
    return { ...topic, points: selected };
  }),
};

const source = [
  "// Audited WatchMan library: seven original Scripture-grounded points per topic.",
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
console.log(JSON.stringify({ topics: library.topics.length, pointsPerTopic: library.maxPrayersPerTopic, totalPoints: library.topics.flatMap(topic => topic.points).length }, null, 2));
