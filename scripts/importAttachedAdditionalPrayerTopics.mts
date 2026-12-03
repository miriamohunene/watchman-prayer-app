import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SOURCE = "/home/ubuntu/upload/pasted_content_13.txt";
const CORPUS_DIR = "/tmp/watchman-kjv";

type Topic = { sourceNumber: number; sourceLabel: string; points: readonly { order: number; prayer: string; scriptureReference: string; scriptureText: string }[] };
type KJVBook = { book: string; chapters: Array<{ chapter: string; verses: Array<{ verse: string; text: string }> }> };

function normaliseBook(value: string) { return value.toLowerCase().replace(/\.$/, "").replace(/\bpsalm$/i, "psalms").replace(/\s+/g, " ").trim(); }
function resolveReference(reference: string, books: Map<string, KJVBook>) {
  const normalized = /^(Jude|Philemon)\s+(\d+)(?:-(\d+))?$/i.test(reference) ? reference.replace(/\s+(\d+)/, " 1:$1") : reference;
  const match = normalized.match(/^((?:\d\s+)?[A-Za-z ]+)\s+(\d+):(\d+)(?:-(\d+))?$/);
  if (!match) throw new Error(`Invalid Scripture reference: ${reference}`);
  const [, rawBook, chapterText, startText, endText] = match;
  const chapter = books.get(normaliseBook(rawBook!))?.chapters.find(item => Number(item.chapter) === Number(chapterText));
  const start = Number(startText); const end = Number(endText ?? startText);
  const verses = chapter?.verses.filter(item => Number(item.verse) >= start && Number(item.verse) <= end);
  if (!verses || verses.length !== end - start + 1) throw new Error(`Missing canonical Scripture: ${reference}`);
  return verses.map(item => item.text.replace(/\s+/g, " ").trim()).join(" ");
}
function parse(lines: string[], books: Map<string, KJVBook>) {
  const headings: { sourceNumber: number; sourceLabel: string; index: number }[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index]!.trim().match(/^(\d+)\.\s+(.+?)\s+—\s+30\s+PRAYER\s+POINTS$/i);
    if (match) headings.push({ sourceNumber: Number(match[1]), sourceLabel: match[2]!.trim(), index });
  }
  if (headings.length !== 6) throw new Error(`Expected 6 topic headings, found ${headings.length}.`);
  return headings.map((heading, index) => {
    const end = headings[index + 1]?.index ?? lines.length;
    const rawPoints = lines.slice(heading.index + 1, end).map(line => line.trim()).filter(Boolean);
    if (rawPoints.length !== 30) throw new Error(`Topic ${heading.sourceNumber} has ${rawPoints.length} points.`);
    const points = rawPoints.map((line, pointIndex) => {
      const match = line.match(/^(\d+)\.\s+(.+?)\s+—\s+(.+)$/);
      if (!match || Number(match[1]) !== pointIndex + 1) throw new Error(`Invalid point ${heading.sourceNumber}/${pointIndex + 1}: ${line}`);
      return { order: pointIndex + 1, prayer: match[2]!.trim(), scriptureReference: match[3]!.trim(), scriptureText: resolveReference(match[3]!.trim(), books) };
    });
    return { sourceNumber: index + 1, sourceLabel: heading.sourceLabel, points };
  });
}
function render(topics: Topic[]) {
  return [
    "// Six featured prayer topics replaced from pasted_content_13.txt.",
    "// Source wording and Bible references are preserved; the app-required Jesus-name closing is normalized.",
    "",
    "export type AttachedFeaturedPrayerTopic = { sourceNumber: number; sourceLabel: string; points: readonly { order: number; prayer: string; scriptureReference: string; scriptureText: string }[] };",
    "",
    `export const attachedFeaturedPrayerTopics = ${JSON.stringify(topics, null, 2)} as const satisfies readonly AttachedFeaturedPrayerTopic[];`,
    "",
  ].join("\n");
}
const files = (await readdir(CORPUS_DIR)).filter(file => file.endsWith(".json") && file !== "Books.json");
const loaded = await Promise.all(files.map(async file => JSON.parse(await readFile(path.join(CORPUS_DIR, file), "utf8")) as KJVBook));
const books = new Map(loaded.map(book => [normaliseBook(book.book), book]));
const topics = parse((await readFile(SOURCE, "utf8")).split(/\r?\n/), books);
await writeFile("shared/attachedFeaturedPrayerTopics.ts", render(topics));
console.log(JSON.stringify({ topics: topics.length, points: topics.reduce((total, topic) => total + topic.points.length, 0), labels: topics.map(topic => `${topic.sourceNumber}: ${topic.sourceLabel}`) }, null, 2));
