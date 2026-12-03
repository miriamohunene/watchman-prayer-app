import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { allPrayerTopics } from "../shared/prayerTopics";

const CORPUS_DIR = "/tmp/watchman-kjv";
const CANDIDATES_PER_TOPIC = 20;
const POINTS_PER_TOPIC = 7;

const DEVOTIONAL_BOOKS = new Set([
  "Psalms", "Proverbs", "Isaiah", "Jeremiah", "Lamentations",
  "Matthew", "Mark", "Luke", "John", "Romans", "1Corinthians", "2Corinthians",
  "Galatians", "Ephesians", "Philippians", "Colossians", "1Thessalonians", "2Thessalonians",
  "1Timothy", "2Timothy", "Titus", "Philemon", "Hebrews", "James", "1Peter", "2Peter",
  "1John", "2John", "3John", "Jude", "Revelation",
]);

const CATEGORY_TERMS: Record<string, string[]> = {
  "Spiritual growth": ["wisdom", "understanding", "faith", "spirit", "prayer", "holy", "righteous", "truth", "word", "obed", "disciple", "heart", "grace", "knowledge", "fruit"],
  "Marriage & family": ["love", "husband", "wife", "marriage", "children", "child", "father", "mother", "house", "home", "family", "peace", "forgive", "kind", "brother", "sister", "unity"],
  "Healing & wholeness": ["heal", "health", "strength", "comfort", "restore", "sick", "disease", "pain", "peace", "courage", "hope", "mercy"],
  "Work & provision": ["work", "labour", "diligent", "hand", "prosper", "wealth", "provide", "bread", "harvest", "fruit", "increase", "business", "skill", "wisdom", "bless"],
  "Purpose & direction": ["way", "path", "guide", "lead", "counsel", "wisdom", "understand", "purpose", "call", "choose", "direction", "walk", "will", "light"],
  "Protection & deliverance": ["deliver", "protect", "refuge", "shield", "keep", "save", "enemy", "fear", "trouble", "safety", "guard", "rescue", "help", "stronghold"],
  "Breakthrough & restoration": ["restore", "renew", "hope", "strength", "open", "bless", "deliver", "fruit", "increase", "joy", "comfort", "help", "mercy", "revive"],
  "Consecration & freedom": ["clean", "holy", "sin", "tempt", "free", "pur", "forgive", "heart", "evil", "righteous", "obed", "sanct", "grace", "truth"],
};

const EXCLUDED_OPENINGS = /^(and|then|now|but|therefore|wherefore|thus|so|forasmuch|behold)/i;
const EXCLUDED_TEXT = /\b(slain|smote|smitten|bloodshed|whoredom|harlot|adultery|captivity|vengeance|wrath|curse|cursed|destroyed|perished|idolatry|idolaters|serpent|dragon|beast|plague)\b/i;

type Verse = { reference: string; text: string; book: string; normalized: string };
type KJVBook = { book: string; chapters: Array<{ chapter: string; verses: Array<{ verse: string; text: string }> }> };

function terms(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(word => word.length >= 4);
}

function titleTerms(label: string) {
  const ignored = new Set(["against", "power", "prayer", "from", "with", "unto", "evil", "spirit", "shall", "your", "their", "that", "this", "into", "over"]);
  return terms(label).filter(term => !ignored.has(term)).map(term => term.slice(0, 6));
}

function scoreVerse(verse: Verse, topic: typeof allPrayerTopics[number]) {
  const categoryTerms = CATEGORY_TERMS[topic.category] ?? [];
  const categoryHits = categoryTerms.reduce((score, term) => score + (verse.normalized.includes(term) ? 4 : 0), 0);
  const labelHits = titleTerms(topic.label).reduce((score, term) => score + (verse.normalized.includes(term) ? 2 : 0), 0);
  const compactness = verse.text.length >= 45 && verse.text.length <= 310 ? 2 : 0;
  const directness = /\b(lord|god|christ|jesus|spirit|father)\b/i.test(verse.text) ? 2 : 0;
  const psalmOrProverb = verse.book === "Psalms" || verse.book === "Proverbs" ? 2 : 0;
  return categoryHits + labelHits + compactness + directness + psalmOrProverb;
}

async function loadVerses(): Promise<Verse[]> {
  const files = (await readdir(CORPUS_DIR)).filter(file => file.endsWith(".json") && file !== "Books.json");
  const verses: Verse[] = [];
  for (const file of files) {
    const data = JSON.parse(await readFile(path.join(CORPUS_DIR, file), "utf8")) as KJVBook;
    if (!DEVOTIONAL_BOOKS.has(data.book)) continue;
    for (const chapter of data.chapters) for (const verse of chapter.verses) {
      const text = verse.text.replace(/\s+/g, " ").trim();
      const wordCount = terms(text).length;
      if (wordCount < 8 || wordCount > 55 || EXCLUDED_OPENINGS.test(text) || EXCLUDED_TEXT.test(text)) continue;
      verses.push({ reference: `${data.book} ${chapter.chapter}:${verse.verse}`, text, book: data.book, normalized: terms(text).join(" ") });
    }
  }
  return verses;
}

async function main() {
  const verses = await loadVerses();
  const reserved = new Set<string>();
  const plan = allPrayerTopics.map(topic => {
    const ranked = verses
      .filter(verse => !reserved.has(verse.reference))
      .map(verse => ({ verse, score: scoreVerse(verse, topic) }))
      .sort((left, right) => right.score - left.score || left.verse.reference.localeCompare(right.verse.reference));
    const selected = ranked.slice(0, CANDIDATES_PER_TOPIC).map(item => item.verse);
    if (selected.length !== CANDIDATES_PER_TOPIC) throw new Error(`Not enough canonical candidates for ${topic.label}.`);
    selected.forEach(verse => reserved.add(verse.reference));
    return { topicId: topic.id, topicNumber: topic.sourceNumber, topicLabel: topic.label, category: topic.category, purpose: topic.purpose, candidates: selected };
  });

  const prompts = plan.map(topic => [
    `Create exactly ${POINTS_PER_TOPIC} original Scripture-led prayers for WatchMan topic ${topic.topicNumber}: ${topic.topicLabel}.`,
    `Category: ${topic.category}. Topic direction: ${topic.purpose.join("; ")}.`,
    "Choose exactly seven candidates only from the supplied list. Use a verse only if its actual wording and context naturally support the prayer; ignore weak keyword matches.",
    "Every prayer must be one plain, sincere 12–30-word sentence ending exactly with “in Jesus’ name. Amen.” Use everyday language, no fear-based claims, no invented spiritual facts, no forced topic wording, and no repetitive openings or ideas.",
    "Give each selection a distinct 2–6 word title and a different spiritual emphasis. Treat a specific topic name as a caring prayer direction, not a reason to make unprovable accusations or guarantees.",
    "Return exactly seven points in a meaningful progression, using unique candidateOrder values between 1 and 20. Do not add a reference or text outside the candidates.",
    "KJV candidates:",
    ...topic.candidates.map((verse, index) => `${index + 1}. ${verse.reference} — ${verse.text}`),
  ].join("\n"));

  const schema = {
    type: "object", additionalProperties: false, required: ["points"], properties: {
      points: { type: "array", minItems: POINTS_PER_TOPIC, maxItems: POINTS_PER_TOPIC, items: {
        type: "object", additionalProperties: false, required: ["candidateOrder", "title", "prayer"], properties: {
          candidateOrder: { type: "integer", minimum: 1, maximum: CANDIDATES_PER_TOPIC },
          title: { type: "string", minLength: 2, maxLength: 80 },
          prayer: { type: "string", minLength: 20, maxLength: 300 },
        },
      } },
    },
  };

  await writeFile("/tmp/watchman-curated-prayer-plan.json", JSON.stringify({ pointsPerTopic: POINTS_PER_TOPIC, topics: plan }, null, 2));
  await writeFile("/tmp/watchman-curated-prayer-inputs.json", JSON.stringify(prompts));
  await writeFile("/tmp/watchman-curated-prayer-schema.json", JSON.stringify(schema, null, 2));
  console.log(JSON.stringify({ eligibleCanonicalVerses: verses.length, reservedCandidates: reserved.size, topics: plan.length, outputPoints: plan.length * POINTS_PER_TOPIC }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
