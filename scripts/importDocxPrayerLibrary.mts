import { execFile } from "node:child_process";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const SOURCE_DOCX = process.env.WATCHMAN_PRAYER_SOURCE ?? "/home/ubuntu/upload/2599_Personalized_Prayer_Points_All_113_Topics.docx";
const KJV_CORPUS_DIR = process.env.WATCHMAN_KJV_CORPUS ?? "/tmp/watchman-kjv";
const EXPECTED_TOPIC_COUNT = 113;
const EXPECTED_POINTS_PER_TOPIC = 23;

type SourcePoint = { order: number; prayer: string; scriptureReference: string; scriptureText: string };
type SourceTopic = { sourceNumber: number; label: string; points: SourcePoint[] };
type KJVBook = { book: string; chapters: Array<{ chapter: string; verses: Array<{ verse: string; text: string }> }> };

function decodeXml(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal: string) => String.fromCodePoint(Number.parseInt(decimal, 10)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

async function extractParagraphs() {
  const { stdout } = await execFileAsync("unzip", ["-p", SOURCE_DOCX, "word/document.xml"], { maxBuffer: 20 * 1024 * 1024 });
  return Array.from(stdout.matchAll(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g), xml =>
    Array.from(xml[0].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g), match => decodeXml(match[1]!)).join("").replace(/\s+/g, " ").trim(),
  ).filter(Boolean);
}

function parseSource(paragraphs: string[]) {
  const firstTopicIndex = paragraphs.findIndex(paragraph => paragraph === "1. Spiritual Growth");
  if (firstTopicIndex < 0) throw new Error("Could not find the first source topic in the uploaded DOCX.");
  // The uploaded document contains a repeated descriptive subtitle midway through
  // the source. It is not a topic or a prayer, so exclude it without changing any
  // prayer wording, order, or Scripture citation.
  const records = paragraphs.slice(firstTopicIndex).filter(paragraph =>
    paragraph !== "Personalized in first-person language (I / me / my), while preserving the original topic structure.",
  );
  const expectedRecords = EXPECTED_TOPIC_COUNT * (EXPECTED_POINTS_PER_TOPIC + 1);
  if (records.length !== expectedRecords) throw new Error(`Expected ${expectedRecords} source paragraphs, found ${records.length}.`);

  return Array.from({ length: EXPECTED_TOPIC_COUNT }, (_, topicIndex) => {
    const offset = topicIndex * (EXPECTED_POINTS_PER_TOPIC + 1);
    const heading = records[offset]!.match(/^(\d{1,3})\.\s+(.+)$/);
    if (!heading) throw new Error(`Invalid source heading at position ${topicIndex + 1}.`);
    const sourceNumber = Number(heading[1]);
    if (sourceNumber !== topicIndex + 1) throw new Error(`Expected topic number ${topicIndex + 1}, found ${sourceNumber}.`);
    const points = Array.from({ length: EXPECTED_POINTS_PER_TOPIC }, (_, pointIndex) => {
      const source = records[offset + pointIndex + 1]!.match(/^(\d{1,2})\.\s+(.+?)\s+\(([^()]+)\)$/);
      if (!source) throw new Error(`Invalid point for topic ${sourceNumber}, point ${pointIndex + 1}.`);
      const order = Number(source[1]);
      if (order !== pointIndex + 1) throw new Error(`Expected prayer ${pointIndex + 1} for topic ${sourceNumber}, found ${order}.`);
      return { order, prayer: source[2]!.trim(), scriptureReference: source[3]!.trim(), scriptureText: "" };
    });
    return { sourceNumber, label: heading[2]!.trim(), points } satisfies SourceTopic;
  });
}

function normaliseBook(value: string) {
  return value.toLowerCase().replace(/\.$/, "").replace(/\bpsalm$/i, "psalms").replace(/\s+/g, " ").trim();
}

async function buildScriptureResolver() {
  const files = (await readdir(KJV_CORPUS_DIR)).filter(file => file.endsWith(".json") && file !== "Books.json");
  const books = await Promise.all(files.map(async file => JSON.parse(await readFile(path.join(KJV_CORPUS_DIR, file), "utf8")) as KJVBook));
  const byName = new Map(books.map(book => [normaliseBook(book.book), book]));
  return (reference: string) => {
    const match = reference.match(/^((?:\d\s+)?[A-Za-z ]+)\s+(\d+):(\d+)(?:-(\d+))?$/);
    if (!match) throw new Error(`Unsupported Scripture reference in DOCX: ${reference}`);
    const [, sourceBook, chapterText, startText, endText] = match;
    const book = byName.get(normaliseBook(sourceBook!));
    const chapter = book?.chapters.find(item => Number(item.chapter) === Number(chapterText));
    if (!chapter) throw new Error(`Could not find KJV chapter for ${reference}.`);
    const start = Number(startText); const end = Number(endText ?? startText);
    const verses = chapter.verses.filter(item => Number(item.verse) >= start && Number(item.verse) <= end);
    if (verses.length !== end - start + 1) throw new Error(`Could not resolve every KJV verse for ${reference}.`);
    return verses.map(item => item.text.replace(/\s+/g, " ").trim()).join(" ");
  };
}

function buildLibrarySource(topics: SourceTopic[]) {
  const records = topics.map(topic => ({
    sourceNumber: topic.sourceNumber,
    sourceLabel: topic.label,
    points: topic.points.map(point => ({
      id: `source-docx-${topic.sourceNumber}-${point.order}`,
      order: point.order,
      title: topic.label,
      scriptureReference: point.scriptureReference,
      scriptureText: point.scriptureText,
      prayer: point.prayer,
      origin: "exact_docx_source",
    })),
  }));
  return [
    "// Source records preserved exactly from 2599_Personalized_Prayer_Points_All_113_Topics.docx.",
    "// They are merged into the existing 125 WatchMan topics rather than exposed as duplicate topics.",
    "import type { PrayerLibraryPoint } from \"./prayerGeneration\";",
    "",
    "export type SourcePrayerLibraryRecord = { sourceNumber: number; sourceLabel: string; points: readonly PrayerLibraryPoint[] };",
    "",
    `export const importedPrayerLibraryTopics = ${JSON.stringify(records, null, 2)} as const satisfies readonly SourcePrayerLibraryRecord[];`,
    "",
  ].join("\n");
}

async function main() {
  const topics = parseSource(await extractParagraphs());
  const resolveScripture = await buildScriptureResolver();
  topics.forEach(topic => topic.points.forEach(point => { point.scriptureText = resolveScripture(point.scriptureReference); }));
  const totalPoints = topics.reduce((sum, topic) => sum + topic.points.length, 0);
  if (topics.length !== EXPECTED_TOPIC_COUNT || totalPoints !== EXPECTED_TOPIC_COUNT * EXPECTED_POINTS_PER_TOPIC) throw new Error("Unexpected source totals.");
  await writeFile("shared/importedPrayerLibrary.ts", buildLibrarySource(topics));
  console.log(JSON.stringify({ sourceTopics: topics.length, sourcePrayerPoints: totalPoints, firstTopic: topics[0]?.label, lastTopic: topics.at(-1)?.label }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
