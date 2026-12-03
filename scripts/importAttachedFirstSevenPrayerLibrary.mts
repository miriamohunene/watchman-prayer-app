import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { existingPrayerLibrary } from "../shared/existingPrayerLibrary";
import type { PrayerLibraryPoint } from "../shared/prayerGeneration";

const execFileAsync = promisify(execFile);
const SOURCE_DOCX = process.env.WATCHMAN_FIRST_SEVEN_SOURCE ?? "/home/ubuntu/upload/113_Topics_7_Personalized_Unique_MFM_Inspired_Prayers.docx";

type ParsedPoint = { order: number; prayer: string; scriptureReference: string };
type ParsedTopic = { sourceNumber: number; sourceLabel: string; points: ParsedPoint[] };

function normalizePrayerClosing(value: string) {
  const compact = value.replace(/\s+/g, " ").trim();
  if (/in\s+Jesus[’']\s+name\.\s+Amen\.$/i.test(compact)) return compact;
  if (/in\s+Jesus[’']\s+name\.?$/i.test(compact)) return compact.replace(/in\s+Jesus[’']\s+name\.?$/i, "in Jesus’ name. Amen.");
  return `${compact.replace(/[.!?]+$/, "")}, in Jesus’ name. Amen.`;
}

function decodeXml(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal: string) => String.fromCodePoint(Number.parseInt(decimal, 10)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

async function readParagraphs() {
  const { stdout } = await execFileAsync("unzip", ["-p", SOURCE_DOCX, "word/document.xml"], { maxBuffer: 20 * 1024 * 1024 });
  return Array.from(stdout.matchAll(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g), match =>
    Array.from(match[0].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g), text => decodeXml(text[1]!)).join("").replace(/\s+/g, " ").trim(),
  ).filter(Boolean);
}

function parseTopics(paragraphs: string[]) {
  const start = paragraphs.findIndex(paragraph => paragraph === "1. Spiritual Growth");
  if (start < 0) throw new Error("Could not find the first numbered topic in the attachment.");
  const records = paragraphs.slice(start);
  const topics: ParsedTopic[] = [];
  let cursor = 0;
  for (let topicNumber = 1; topicNumber <= 113; topicNumber += 1) {
    const heading = records[cursor++]?.match(/^(\d{1,3})\.\s+(.+)$/);
    if (!heading || Number(heading[1]) !== topicNumber) throw new Error(`Invalid attachment heading near topic ${topicNumber}.`);
    const points: ParsedPoint[] = [];
    for (let order = 1; order <= 7; order += 1) {
      const paragraph = records[cursor++];
      const match = paragraph?.match(/^(\d{1,2})\.\s+(.+?)\s+\(([^()]+)\)$/);
      if (!match || Number(match[1]) !== order) throw new Error(`Invalid attachment prayer at ${topicNumber}/${order}.`);
      points.push({ order, prayer: match[2]!.trim(), scriptureReference: match[3]!.trim() });
    }
    topics.push({ sourceNumber: topicNumber, sourceLabel: heading[2]!.trim(), points });
  }
  if (cursor !== records.length) throw new Error(`Unexpected trailing attachment paragraphs: ${records.length - cursor}.`);
  return topics;
}

type KJVBook = { book: string; chapters: Array<{ chapter: string; verses: Array<{ verse: string; text: string }> }> };

function normalizeBook(value: string) {
  return value.toLowerCase().replace(/\.$/, "").replace(/\bpsalm$/i, "psalms").replace(/\s+/g, " ").trim();
}

function canonicalText(reference: string, books: Map<string, KJVBook>) {
  const normalizedReference = /^(Jude|Philemon)\s+(\d+)(?:-(\d+))?$/i.test(reference)
    ? `${reference.replace(/\s+(\d+)/, " 1:$1")}`
    : reference;
  const match = normalizedReference.match(/^((?:\d\s+)?[A-Za-z ]+)\s+(\d+):(\d+)(?:-(\d+))?$/);
  if (!match) return null;
  const [, rawBook, chapterText, startText, endText] = match;
  const book = books.get(normalizeBook(rawBook!));
  const chapter = book?.chapters.find(item => Number(item.chapter) === Number(chapterText));
  if (!chapter) return null;
  const start = Number(startText);
  const end = Number(endText ?? startText);
  const verses = chapter.verses.filter(item => Number(item.verse) >= start && Number(item.verse) <= end);
  if (verses.length !== end - start + 1) return null;
  return verses.map(item => item.text.replace(/\s+/g, " ").trim()).join(" ");
}

async function canonicalScriptureByReference() {
  const corpusDir = "/tmp/watchman-kjv";
  const files = (await readdir(corpusDir)).filter(file => file.endsWith(".json") && file !== "Books.json");
  const loadedBooks = await Promise.all(files.map(async file => JSON.parse(await readFile(path.join(corpusDir, file), "utf8")) as KJVBook));
  const books = new Map(loadedBooks.map(book => [normalizeBook(book.book), book]));
  return books;
}

function output(records: Array<{ sourceNumber: number; sourceLabel: string; points: PrayerLibraryPoint[] }>) {
  return [
    "// First-seven prayer points imported from 113_Topics_7_Personalized_Unique_MFM_Inspired_Prayers.docx.",
    "// Topic numbers and source wording are preserved; only the app-required Jesus-name closing is normalized.",
    'import type { PrayerLibraryPoint } from "./prayerGeneration";',
    "",
    "export type AttachedFirstSevenRecord = { sourceNumber: number; sourceLabel: string; points: readonly PrayerLibraryPoint[] };",
    "",
    `export const attachedFirstSevenPrayerTopics = ${JSON.stringify(records, null, 2)} as const satisfies readonly AttachedFirstSevenRecord[];`,
    "",
  ].join("\n");
}

async function main() {
  const topics = parseTopics(await readParagraphs());
  const appTopics = existingPrayerLibrary.topics.slice(0, 113);
  if (appTopics.length !== 113) throw new Error(`Expected at least 113 app topics, found ${appTopics.length}.`);
  const books = await canonicalScriptureByReference();
  const missing = topics.flatMap(topic => topic.points.filter(point => !canonicalText(point.scriptureReference, books)).map(point => `${topic.sourceNumber}/${point.order} ${point.scriptureReference}`));
  if (missing.length) throw new Error(`Missing canonical Scripture text for: ${missing.join(", ")}`);
  const records = topics.map(topic => ({
    sourceNumber: topic.sourceNumber,
    sourceLabel: topic.sourceLabel,
    points: topic.points.map(point => ({
      id: `attached-first-seven-${topic.sourceNumber}-${point.order}`,
      order: point.order,
      title: topic.sourceLabel,
      scriptureReference: point.scriptureReference,
      scriptureText: canonicalText(point.scriptureReference, books)!,
      prayer: normalizePrayerClosing(point.prayer),
      origin: "exact_docx_source",
    })),
  }));
  await writeFile("shared/attachedFirstSevenPrayerLibrary.ts", output(records));
  const labelDifferences = topics.map((topic, index) => ({ sourceNumber: topic.sourceNumber, attachment: topic.sourceLabel, app: appTopics[index]!.topicLabel })).filter(item => item.attachment !== item.app);
  console.log(JSON.stringify({ topics: records.length, points: records.reduce((total, topic) => total + topic.points.length, 0), labelDifferences }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
