import { readFile, writeFile } from "node:fs/promises";
import { importedPrayerLibraryTopics } from "../shared/importedPrayerLibrary";

const OUTPUT_PATH = "/tmp/watchman-imported-prayer-rewrite-output.jsonl";
const MAX_SENTENCES = 2;
const MAX_WORDS = 52;

type BatchRow = { index: number; output: string | null; error: string | null };
type RewritePayload = { prayers: unknown };

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function sentenceCount(value: string) {
  return value.trim().split(/(?<=[.!?])\s+(?=[A-Z“])/).filter(Boolean).length;
}

function validatePrayer(value: unknown, source: string, label: string) {
  if (typeof value !== "string") throw new Error(`${label} is not a string.`);
  const compact = value.replace(/\s+/g, " ").trim();
  const prayer = /[.!?]$/.test(compact) ? compact : `${compact}.`;
  const words = prayer ? prayer.split(/\s+/).length : 0;
  if (!prayer) throw new Error(`${label} is empty.`);
  if (sentenceCount(prayer) > MAX_SENTENCES) throw new Error(`${label} has more than ${MAX_SENTENCES} sentences.`);
  if (words < 10 || words > MAX_WORDS) throw new Error(`${label} has ${words} words; expected 10–${MAX_WORDS}.`);
  if (normalize(prayer) === normalize(source)) throw new Error(`${label} was not rewritten.`);
  return prayer;
}

function buildSource(records: typeof importedPrayerLibraryTopics) {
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

async function main() {
  const rows = (await readFile(OUTPUT_PATH, "utf8"))
    .split("\n")
    .filter(Boolean)
    .map(line => JSON.parse(line) as BatchRow)
    .sort((left, right) => left.index - right.index);
  if (rows.length !== importedPrayerLibraryTopics.length) throw new Error(`Expected ${importedPrayerLibraryTopics.length} batch rows, found ${rows.length}.`);

  const rewritten = importedPrayerLibraryTopics.map((sourceTopic, topicIndex) => {
    const row = rows[topicIndex];
    if (!row || row.index !== topicIndex || row.error || !row.output) throw new Error(`Batch output missing for source topic ${sourceTopic.sourceNumber}: ${row?.error ?? "no output"}`);
    let payload: RewritePayload;
    try { payload = JSON.parse(row.output) as RewritePayload; } catch { throw new Error(`Batch output is invalid JSON for source topic ${sourceTopic.sourceNumber}.`); }
    if (!Array.isArray(payload.prayers) || payload.prayers.length !== sourceTopic.points.length) throw new Error(`Source topic ${sourceTopic.sourceNumber} returned ${Array.isArray(payload.prayers) ? payload.prayers.length : "invalid"} prayers.`);

    const prayers = payload.prayers.map((value, pointIndex) => validatePrayer(value, sourceTopic.points[pointIndex]!.prayer, `${sourceTopic.sourceNumber}/${pointIndex + 1}`));
    if (new Set(prayers.map(normalize)).size !== prayers.length) throw new Error(`Source topic ${sourceTopic.sourceNumber} contains duplicate rewritten prayers.`);
    return {
      ...sourceTopic,
      points: sourceTopic.points.map((point, pointIndex) => ({
        ...point,
        prayer: prayers[pointIndex]!,
        origin: "rewritten_docx_source" as const,
      })),
    };
  });

  const prayers = rewritten.flatMap(topic => topic.points.map(point => point.prayer));
  if (new Set(prayers.map(normalize)).size !== prayers.length) throw new Error("The rewritten imported library contains exact duplicate prayers.");
  await writeFile("shared/importedPrayerLibrary.ts", buildSource(rewritten));
  console.log(JSON.stringify({ topics: rewritten.length, prayers: prayers.length, maxSentences: MAX_SENTENCES, maxWords: MAX_WORDS }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
