import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { prayerLibrary } from "../shared/prayerLibrary";

const CORPUS_DIR = "/tmp/watchman-kjv";

type KJVBook = { book: string; chapters: Array<{ chapter: string; verses: Array<{ verse: string; text: string }> }> };

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

function normaliseBook(value: string) {
  return value.toLowerCase().replace(/\.$/, "").replace(/\bpsalm$/i, "psalms").replace(/\s+/g, " ").trim();
}

function resolveReference(reference: string, books: Map<string, KJVBook>) {
  const normalizedReference = /^(Jude|Philemon)\s+(\d+)(?:-(\d+))?$/i.test(reference)
    ? reference.replace(/\s+(\d+)/, " 1:$1")
    : reference;
  const match = normalizedReference.match(/^((?:\d\s+)?[A-Za-z ]+)\s+(\d+):(\d+)(?:-(\d+))?$/);
  if (!match) return null;
  const [, rawBook, chapterText, startText, endText] = match;
  const book = books.get(normaliseBook(rawBook!));
  const chapter = book?.chapters.find(item => Number(item.chapter) === Number(chapterText));
  if (!chapter) return null;
  const start = Number(startText);
  const end = Number(endText ?? startText);
  const verses = chapter.verses.filter(item => Number(item.verse) >= start && Number(item.verse) <= end);
  if (verses.length !== end - start + 1) return null;
  return verses.map(item => item.text.replace(/\s+/g, " ").trim()).join(" ");
}

async function main() {
  const files = (await readdir(CORPUS_DIR)).filter(file => file.endsWith(".json") && file !== "Books.json");
  const loadedBooks = await Promise.all(files.map(async file => JSON.parse(await readFile(path.join(CORPUS_DIR, file), "utf8")) as KJVBook));
  const books = new Map(loadedBooks.map(book => [normaliseBook(book.book), book]));
  const errors: string[] = [];
  for (const topic of prayerLibrary.topics) {
    for (const point of topic.points) {
      const canonical = resolveReference(point.scriptureReference, books);
      const id = `${topic.topicLabel} #${point.order}`;
      if (!canonical) errors.push(`${id} references an absent KJV passage: ${point.scriptureReference}.`);
      else if (normalize(canonical) !== normalize(point.scriptureText)) errors.push(`${id} does not match canonical KJV text for ${point.scriptureReference}.`);
    }
  }
  const points = prayerLibrary.topics.flatMap(topic => topic.points);
  console.log(JSON.stringify({ corpusBooks: books.size, publishedPoints: points.length, canonicalMatches: points.length - errors.length, errors }, null, 2));
  if (errors.length) process.exit(1);
}

main().catch(error => { console.error(error); process.exit(1); });
