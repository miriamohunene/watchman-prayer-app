import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { allPrayerTopics } from "../shared/prayerTopics";

const CORPUS_DIR = "/tmp/watchman-kjv";
const OUTPUT_PATH = "/tmp/watchman-prayer-library-plan.json";
const POINTS_PER_TOPIC = 21;

type Verse = { reference: string; text: string; book: string; chapter: number; verse: number; normalized: string };
type CategoryKeywords = Record<string, string[]>;

const categoryKeywords: CategoryKeywords = {
  "Spiritual growth": ["wisdom", "understanding", "faith", "spirit", "prayer", "holy", "righteous", "truth", "word", "obed", "disciple", "heart", "grace", "grow", "knowledge", "fruit"],
  "Marriage & family": ["love", "husband", "wife", "marriage", "children", "child", "father", "mother", "house", "home", "family", "peace", "forgive", "kind", "brother", "sister"],
  "Healing & wholeness": ["heal", "health", "strength", "comfort", "restore", "sick", "disease", "pain", "peace", "courage", "hope", "mercy"],
  "Work & provision": ["work", "labour", "diligent", "hand", "prosper", "wealth", "provide", "bread", "harvest", "fruit", "increase", "business", "skill", "wisdom", "bless"],
  "Purpose & direction": ["way", "path", "guide", "lead", "counsel", "wisdom", "understand", "purpose", "call", "choose", "direction", "walk", "will", "light"],
  "Protection & deliverance": ["deliver", "protect", "refuge", "shield", "keep", "save", "enemy", "fear", "trouble", "safety", "guard", "rescue", "help", "stronghold"],
  "Breakthrough & restoration": ["restore", "renew", "hope", "strength", "open", "bless", "deliver", "fruit", "increase", "joy", "comfort", "help", "mercy", "revive"],
  "Consecration & freedom": ["clean", "holy", "sin", "tempt", "free", "pur", "forgive", "heart", "evil", "righteous", "obed", "sanct", "grace", "truth"],
};

const ignoredWords = new Set(["for", "the", "and", "with", "from", "against", "power", "prayer", "shall", "your", "you", "into", "that", "this", "unto", "evil", "spirit", "god", "new", "all", "not", "my", "of", "to", "in", "on", "a", "an"]);

function words(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean);
}

function topicTerms(label: string) {
  return words(label).filter(word => word.length >= 4 && !ignoredWords.has(word)).map(word => word.slice(0, 6));
}

function hash(value: string) {
  let result = 2166136261;
  for (const character of value) {
    result ^= character.charCodeAt(0);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function scoreVerse(verse: Verse, topic: typeof allPrayerTopics[number]) {
  const text = verse.normalized;
  const categoryTerms = categoryKeywords[topic.category] ?? [];
  const titleTerms = topicTerms(topic.label);
  const categoryScore = categoryTerms.reduce((total, term) => total + (text.includes(term) ? 3 : 0), 0);
  const titleScore = titleTerms.reduce((total, term) => total + (text.includes(term) ? 8 : 0), 0);
  const lengthScore = verse.text.length >= 38 && verse.text.length <= 280 ? 2 : 0;
  const salvationScore = /jesus christ|lord/.test(text) ? 1 : 0;
  return categoryScore + titleScore + lengthScore + salvationScore;
}

async function loadVerses(): Promise<Verse[]> {
  const files = (await readdir(CORPUS_DIR)).filter(file => file.endsWith(".json") && file !== "Books.json");
  const output: Verse[] = [];
  for (const file of files) {
    const data = JSON.parse(await readFile(path.join(CORPUS_DIR, file), "utf8")) as {
      book: string;
      chapters: Array<{ chapter: string; verses: Array<{ verse: string; text: string }> }>;
    };
    for (const chapter of data.chapters) {
      for (const verse of chapter.verses) {
        const text = verse.text.replace(/\s+/g, " ").trim();
        const wordCount = words(text).length;
        if (wordCount < 8 || wordCount > 65 || /selah/i.test(text)) continue;
        output.push({
          reference: `${data.book} ${chapter.chapter}:${verse.verse}`,
          text,
          book: data.book,
          chapter: Number(chapter.chapter),
          verse: Number(verse.verse),
          normalized: words(text).join(" "),
        });
      }
    }
  }
  return output;
}

async function main() {
  const verses = await loadVerses();
  const assigned = new Set<string>();
  const planned = allPrayerTopics.map(topic => {
    const ranked = verses
      .filter(verse => !assigned.has(verse.reference))
      .map(verse => ({ verse, score: scoreVerse(verse, topic), tie: hash(`${topic.id}:${verse.reference}`) }))
      .sort((left, right) => right.score - left.score || left.tie - right.tie);
    const selected: Verse[] = [];
    const chapterCounts = new Map<string, number>();
    for (const candidate of ranked) {
      const chapterKey = `${candidate.verse.book}:${candidate.verse.chapter}`;
      if ((chapterCounts.get(chapterKey) ?? 0) >= 2) continue;
      selected.push(candidate.verse);
      assigned.add(candidate.verse.reference);
      chapterCounts.set(chapterKey, (chapterCounts.get(chapterKey) ?? 0) + 1);
      if (selected.length === POINTS_PER_TOPIC) break;
    }
    if (selected.length !== POINTS_PER_TOPIC) throw new Error(`Could not assign ${POINTS_PER_TOPIC} unique Scriptures to ${topic.label}`);
    return {
      topicId: topic.id,
      topicNumber: topic.sourceNumber,
      topicLabel: topic.label,
      category: topic.category,
      purpose: topic.purpose,
      scriptures: selected.map(item => ({ reference: item.reference, text: item.text })),
    };
  });
  const references = planned.flatMap(topic => topic.scriptures.map(scripture => scripture.reference));
  if (new Set(references).size !== references.length) throw new Error("The global assignment contains duplicate references.");
  await writeFile(OUTPUT_PATH, JSON.stringify({ pointsPerTopic: POINTS_PER_TOPIC, topics: planned }, null, 2));
  console.log(JSON.stringify({ topicCount: planned.length, totalScriptures: references.length, uniqueScriptures: new Set(references).size, output: OUTPUT_PATH }, null, 2));
  console.log(JSON.stringify(planned.slice(0, 3).map(topic => ({ topic: topic.topicLabel, scriptures: topic.scriptures.slice(0, 3).map(item => item.reference) })), null, 2));
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
