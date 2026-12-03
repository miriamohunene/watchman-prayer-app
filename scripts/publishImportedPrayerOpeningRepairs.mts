import { readFile, writeFile } from "node:fs/promises";
import { importedPrayerLibraryTopics } from "../shared/importedPrayerLibrary";

type Row = { index: number; output: string | null; error: string | null };
type Replacement = { order: unknown; prayer: unknown };
type Payload = { replacements: unknown };

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function sentenceCount(value: string) {
  return value.trim().split(/(?<=[.!?])\s+(?=[A-Z“])/).filter(Boolean).length;
}

function source(records: typeof importedPrayerLibraryTopics) {
  return [
    "// Rewritten imported prayers: original, concise, topic-specific prayers generated from the supplied source purposes.",
    "// Topic IDs, prayer order, and the Scripture reference/text paired to each point are preserved.",
    "import type { PrayerLibraryPoint } from \"./prayerGeneration\";",
    "",
    "export type SourcePrayerLibraryRecord = { sourceNumber: number; sourceLabel: string; points: readonly PrayerLibraryPoint[] };",
    "",
    `export const importedPrayerLibraryTopics = ${JSON.stringify(records, null, 2)} as const satisfies readonly SourcePrayerLibraryRecord[];`,
    "",
  ].join("\n");
}

function validate(value: unknown, label: string) {
  if (typeof value !== "string") throw new Error(`${label} replacement is not a string.`);
  const compact = value.replace(/\s+/g, " ").trim();
  const prayer = /[.!?]$/.test(compact) ? compact : `${compact}.`;
  const words = prayer.split(/\s+/).length;
  if (words < 10 || words > 52) throw new Error(`${label} has ${words} words.`);
  if (sentenceCount(prayer) > 2) throw new Error(`${label} exceeds two sentences.`);
  if (/\b(?:scripture|psalm|proverbs|isaiah|jeremiah|romans|ephesians|corinthians)\s*\d/i.test(prayer)) throw new Error(`${label} leaks a Scripture citation into its prayer.`);
  return prayer;
}

async function main() {
  const rows = (await readFile("/tmp/watchman-imported-prayer-opening-repair-output.jsonl", "utf8")).split("\n").filter(Boolean).map(line => JSON.parse(line) as Row).sort((left, right) => left.index - right.index);
  if (rows.length !== importedPrayerLibraryTopics.length) throw new Error(`Expected ${importedPrayerLibraryTopics.length} output rows, found ${rows.length}.`);
  const repaired = importedPrayerLibraryTopics.map((topic, index) => {
    const row = rows[index];
    if (!row || row.error || !row.output) throw new Error(`Missing repair output for topic ${topic.sourceNumber}: ${row?.error ?? "no output"}`);
    const payload = JSON.parse(row.output) as Payload;
    if (!Array.isArray(payload.replacements)) throw new Error(`Invalid replacements for topic ${topic.sourceNumber}.`);
    const replacements = new Map<number, string>();
    for (const replacement of payload.replacements as Replacement[]) {
      if (!Number.isInteger(replacement.order)) throw new Error(`Invalid repair order for topic ${topic.sourceNumber}.`);
      replacements.set(replacement.order as number, validate(replacement.prayer, `${topic.sourceNumber}/${replacement.order}`));
    }
    return {
      ...topic,
      points: topic.points.map(point => replacements.has(point.order) ? { ...point, prayer: replacements.get(point.order)! } : point),
    };
  });
  const prayers = repaired.flatMap(topic => topic.points.map(point => normalize(point.prayer)));
  if (new Set(prayers).size !== prayers.length) throw new Error("A repair created an exact duplicate prayer.");
  await writeFile("shared/importedPrayerLibrary.ts", source(repaired));
  console.log(JSON.stringify({ topics: repaired.length, prayers: prayers.length, repaired: repaired.flatMap((topic, index) => topic.points.filter((point, pointIndex) => point.prayer !== importedPrayerLibraryTopics[index]!.points[pointIndex]!.prayer)).length }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
