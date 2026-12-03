import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { allPrayerTopics } from "../shared/prayerTopics";
import { prayerLibrary } from "../shared/prayerLibrary";

const CORPUS_DIR = "/tmp/watchman-kjv";
const CANDIDATES_PER_TOPIC = 80;
const POINTS_PER_TOPIC = 7;

const REPAIR_CONTEXT: Record<number, { focus: string; terms: string[] }> = {
  5: { focus: "Pray for courage, clarity, wise counsel, protection from discouragement, faithful perseverance, and God’s purpose without blaming unnamed enemies.", terms: ["call", "purpose", "counsel", "strength", "guide", "faith", "stand", "hope"] },
  6: { focus: "Pray for patient growth, fruitful effort, courage, wise habits, and freedom from discouragement without blaming unseen causes.", terms: ["fruit", "grow", "strength", "work", "diligent", "hope", "establish", "hand"] },
  10: { focus: "Use this traditional title as a prayer to reject harmful patterns and replace them with truth, life, repentance, and healthy growth; avoid violent declarations.", terms: ["truth", "life", "repent", "clean", "heart", "righteous", "renew", "light"] },
  17: { focus: "Pray for truth, wisdom, courage, fairness, peace, and God-honoring conduct in human legal or dispute situations; do not promise an outcome.", terms: ["judge", "justice", "truth", "witness", "wise", "righteous", "counsel", "peace"] },
  19: { focus: "Pray for honest self-examination, repentance, renewed faith, discernment, health of heart, and steady growth.", terms: ["search", "heart", "examine", "clean", "repent", "renew", "truth", "discern"] },
  19: { focus: "Pray for honest self-examination, repentance, renewed faith, discernment, health of heart, and steady growth.", terms: ["search", "heart", "examine", "clean", "repent", "renew", "truth", "discern"] },
  25: { focus: "Pray compassionately for fertility, health, hope, wise care, peace, and trust while avoiding guarantees or blame.", terms: ["child", "children", "conceive", "fruitful", "heal", "mercy", "hope", "comfort"] },
  26: { focus: "Pray for wise boundaries, refuge, careful relationships, a guarded heart, peace, and God’s protection over home and mind.", terms: ["hedge", "thorn", "refuge", "guard", "protect", "heart", "home", "peace"] },
  27: { focus: "Pray for faithful perseverance, wise opportunities, restoration, courage, provision, and grateful progress without promising instant results.", terms: ["open", "door", "hope", "strength", "restore", "work", "help", "mercy"] },
  31: { focus: "Pray for freedom from lies, fear, condemnation, and harmful words through God’s truth, mercy, peace, and wise choices; avoid making unprovable accusations.", terms: ["truth", "peace", "mercy", "deliver", "word", "light", "righteous", "judge"] },
  38: { focus: "Pray for truthful, kind, restrained, healing, courageous, and wise speech.", terms: ["tongue", "mouth", "speak", "word", "truth", "gentle", "healing", "wisdom"] },
  40: { focus: "Pray for children’s wisdom, character, faith, healthy relationships, patient guidance, and a godly future spouse without demanding outcomes.", terms: ["child", "children", "wife", "husband", "love", "wise", "heart", "faith"] },
  42: { focus: "Pray for renewal, repair, hope, reconciliation, strength, and patient restoration.", terms: ["restore", "renew", "heal", "hope", "comfort", "strength", "mercy", "peace"] },
  44: { focus: "Pray in gratitude for Christ’s sacrifice, forgiveness, cleansing, peace, bold faith, and victory over sin; avoid treating Jesus’ blood as a formula.", terms: ["blood", "christ", "jesus", "cross", "redeem", "forgive", "clean", "sacrifice", "peace"] },
  47: { focus: "Pray for God’s protection, truth, discernment, courage, and freedom from harmful influence; do not name or accuse specific spiritual agents.", terms: ["protect", "truth", "light", "discern", "courage", "deliver", "refuge", "shield"] },
  48: { focus: "Pray for the Holy Spirit’s holiness, courage, witness, devotion, purification, and love; avoid sensational claims.", terms: ["spirit", "fire", "holy", "witness", "power", "pur", "bold", "grace"] },
  50: { focus: "Pray for Christ-centered freedom from shame, harmful words, destructive patterns, and fear, with repentance, truth, and blessing.", terms: ["redeem", "curse", "bless", "free", "truth", "grace", "forgive", "hope"] },
  54: { focus: "Pray with honest Psalms-like faith: refuge, courage, lament, praise, repentance, trust, and hope without hostile declarations.", terms: ["psalm", "cry", "refuge", "praise", "trust", "help", "heart", "hope"] },
  56: { focus: "Pray for humble dignity, identity in God, wise character, service, and fruitfulness rather than status.", terms: ["glory", "honor", "crown", "humble", "righteous", "grace", "serve", "light"] },
  65: { focus: "Pray for endurance, truth, spiritual strength, wise boundaries, courage, and God’s protection against discouragement or harmful influence.", terms: ["strength", "stand", "truth", "shield", "protect", "courage", "faith", "refuge"] },
  66: { focus: "Pray for God’s victory, freedom, truth, humble dependence, and release from fear or destructive patterns; avoid triumphalism.", terms: ["strong", "bind", "deliver", "freedom", "truth", "light", "victory", "rescue"] },
  75: { focus: "Pray for stability, faithfulness, patience, courage, peace, and confidence in God during change.", terms: ["moved", "stand", "rock", "steadfast", "trust", "peace", "strength", "wait"] },
  77: { focus: "Pray for healthy boundaries, freedom from sin and harmful influence, truth, wise relationships, and a clean heart.", terms: ["free", "clean", "truth", "separate", "heart", "sin", "deliver", "walk"] },
  83: { focus: "Pray for holy wakefulness, conviction, repentance, compassion, courage, and a life that responds to God’s call.", terms: ["wake", "watch", "repent", "heart", "truth", "light", "call", "spirit"] },
  91: { focus: "Pray for humility, truthful speech, patient listening, fair decisions, peace, wise counsel, and healthy boundaries in difficult marriage discussions.", terms: ["peace", "truth", "wisdom", "listen", "mercy", "reconcile", "love", "heart"] },
  94: { focus: "Pray for children’s safety, healing, wisdom, faith, character, guidance, and peace without fear-based claims.", terms: ["child", "children", "protect", "heal", "wise", "heart", "peace", "faith"] },
  106: { focus: "Pray for honest provision, recovery, wise stewardship, contentment, fruitful work, and generous service without implying magical recovery.", terms: ["provide", "bread", "work", "steward", "give", "abundance", "restore", "help"] },
  107: { focus: "Pray for faithful preparation, wise opportunities, courage, discernment, patient persistence, fruitfulness, and stewardship when new doors open or close.", terms: ["door", "open", "seek", "knock", "opportunity", "fruit", "work", "wisdom"] },
  117: { focus: "Pray for forgiveness, freedom from harmful past patterns, new identity in Christ, healing, truth, and holy living; do not claim unverifiable covenant causes.", terms: ["blood", "covenant", "redeem", "forgive", "free", "christ", "grace", "clean"] },
  119: { focus: "Pray for honest confession, obedience, discernment of God’s will, wisdom, faith, and faithful action.", terms: ["confess", "will", "obey", "truth", "wisdom", "pray", "heart", "guide"] },
  123: { focus: "Use this traditional title as a prayer for Christ-centered protection, calm in fear, wisdom, healthy boundaries, and peace; do not validate supernatural accusations or make claims about marine forces.", terms: ["sea", "water", "wave", "storm", "refuge", "peace", "protect", "fear"] },
};

const CATEGORY_TERMS: Record<string, string[]> = {
  "Spiritual growth": ["wisdom", "understanding", "faith", "spirit", "prayer", "holy", "righteous", "truth", "word", "obed", "heart", "grace", "knowledge", "fruit"],
  "Marriage & family": ["love", "husband", "wife", "marriage", "children", "child", "father", "mother", "house", "home", "family", "peace", "forgive", "kind", "unity"],
  "Healing & wholeness": ["heal", "health", "strength", "comfort", "restore", "sick", "disease", "pain", "peace", "courage", "hope", "mercy"],
  "Work & provision": ["work", "labour", "diligent", "hand", "prosper", "wealth", "provide", "bread", "harvest", "fruit", "increase", "skill", "wisdom", "bless"],
  "Purpose & direction": ["way", "path", "guide", "lead", "counsel", "wisdom", "understand", "purpose", "call", "choose", "direction", "walk", "will", "light"],
  "Protection & deliverance": ["deliver", "protect", "refuge", "shield", "keep", "save", "fear", "trouble", "safety", "guard", "rescue", "help", "stronghold"],
  "Breakthrough & restoration": ["restore", "renew", "hope", "strength", "open", "bless", "deliver", "fruit", "increase", "joy", "comfort", "help", "mercy", "revive"],
  "Consecration & freedom": ["clean", "holy", "sin", "tempt", "free", "pur", "forgive", "heart", "righteous", "obed", "sanct", "grace", "truth"],
};

const DEVOTIONAL_BOOKS = new Set(["Psalms", "Proverbs", "Isaiah", "Jeremiah", "Lamentations", "Matthew", "Mark", "Luke", "John", "Romans", "1Corinthians", "2Corinthians", "Galatians", "Ephesians", "Philippians", "Colossians", "1Thessalonians", "2Thessalonians", "1Timothy", "2Timothy", "Titus", "Philemon", "Hebrews", "James", "1Peter", "2Peter", "1John", "2John", "3John", "Jude", "Revelation"]);
const EXCLUDED_OPENINGS = /^(and|then|now|but|therefore|wherefore|thus|so|forasmuch|behold)/i;
const EXCLUDED_TEXT = /\b(slain|smote|smitten|bloodshed|whoredom|harlot|adultery|captivity|vengeance|wrath|curse|cursed|destroyed|perished|idolatry|idolaters|serpent|dragon|beast|plague)\b/i;

type Verse = { reference: string; text: string; book: string; normalized: string };
type KJVBook = { book: string; chapters: Array<{ chapter: string; verses: Array<{ verse: string; text: string }> }> };

function words(value: string) { return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(word => word.length >= 4); }
function score(verse: Verse, topic: typeof allPrayerTopics[number], override: { terms: string[] }) {
  const text = verse.normalized;
  const byOverride = override.terms.reduce((total, term) => total + (text.includes(term) ? 9 : 0), 0);
  const byCategory = (CATEGORY_TERMS[topic.category] ?? []).reduce((total, term) => total + (text.includes(term) ? 3 : 0), 0);
  const directness = /\b(lord|god|christ|jesus|spirit|father)\b/i.test(verse.text) ? 2 : 0;
  const psalmOrProverb = verse.book === "Psalms" || verse.book === "Proverbs" ? 2 : 0;
  return byOverride + byCategory + directness + psalmOrProverb;
}

async function loadVerses(): Promise<Verse[]> {
  const files = (await readdir(CORPUS_DIR)).filter(file => file.endsWith(".json") && file !== "Books.json");
  const verses: Verse[] = [];
  for (const file of files) {
    const book = JSON.parse(await readFile(path.join(CORPUS_DIR, file), "utf8")) as KJVBook;
    if (!DEVOTIONAL_BOOKS.has(book.book)) continue;
    for (const chapter of book.chapters) for (const verse of chapter.verses) {
      const text = verse.text.replace(/\s+/g, " ").trim();
      const count = words(text).length;
      if (count < 8 || count > 55 || EXCLUDED_OPENINGS.test(text) || EXCLUDED_TEXT.test(text)) continue;
      verses.push({ reference: `${book.book} ${chapter.chapter}:${verse.verse}`, text, book: book.book, normalized: words(text).join(" ") });
    }
  }
  return verses;
}

async function main() {
  const auditRows = (await readFile("/tmp/watchman-prayer-relevance-repaired.jsonl", "utf8")).trim().split("\n").map(line => JSON.parse(line) as { index: number; output: string });
  const flaggedAudits = auditRows.map(row => ({ index: row.index, result: JSON.parse(row.output) as { pass: boolean; issues: string[] } })).filter(row => !row.result.pass);
  const flaggedIndexes = flaggedAudits.map(row => row.index);
  const issuesByIndex = new Map(flaggedAudits.map(row => [row.index, row.result.issues]));
  const topics = allPrayerTopics.filter((_, index) => flaggedIndexes.includes(index));
  if (!topics.length) throw new Error("No flagged topics were found.");
  const active = new Set(topics.map(topic => topic.id));
  const usedReferences = new Set(prayerLibrary.topics.filter(topic => !active.has(topic.topicId)).flatMap(topic => topic.points.map(point => point.scriptureReference)));
  const verses = await loadVerses();
  const reserve = new Set(usedReferences);
  const plans = topics.map(topic => {
    const override = REPAIR_CONTEXT[topic.sourceNumber];
    if (!override) throw new Error(`No repair context exists for topic ${topic.sourceNumber}.`);
    const candidates = verses.filter(verse => !reserve.has(verse.reference)).map(verse => ({ verse, score: score(verse, topic, override) })).sort((left, right) => right.score - left.score || left.verse.reference.localeCompare(right.verse.reference)).slice(0, CANDIDATES_PER_TOPIC).map(item => item.verse);
    if (candidates.length !== CANDIDATES_PER_TOPIC) throw new Error(`Not enough repair candidates for ${topic.label}.`);
    candidates.forEach(candidate => reserve.add(candidate.reference));
    return { topicId: topic.id, topicNumber: topic.sourceNumber, topicLabel: topic.label, category: topic.category, purpose: topic.purpose, focus: override.focus, auditIssues: issuesByIndex.get(allPrayerTopics.indexOf(topic)) ?? [], candidates };
  });

  const prompts = plans.map(topic => [
    `Repair exactly ${POINTS_PER_TOPIC} Scripture-led prayers for WatchMan topic ${topic.topicNumber}: ${topic.topicLabel}.`,
    `Pastoral direction: ${topic.focus}`,
    `Previous audit concerns to correct: ${topic.auditIssues.join(" ")}`,
    `Category: ${topic.category}. Topic purpose: ${topic.purpose.join("; ")}.`,
    "Choose exactly seven candidates only from the supplied list. Use a verse only when its actual wording and context naturally support the prayer; reject mere keyword matches, historical details, or judgment texts treated as personal guarantees.",
    "Each prayer must be one sincere 12–30-word sentence in plain everyday language ending exactly with “in Jesus’ name. Amen.” Write a distinct 2–6 word title for every prayer. Do not use repetitive openings, invented facts, hostile declarations, or unrealistic promises.",
    "Return seven entries in a gentle spiritual progression using unique candidateOrder values. Keep the topic’s broad pastoral intent but do not force its literal title into every sentence.",
    "KJV candidates:",
    ...topic.candidates.map((candidate, index) => `${index + 1}. ${candidate.reference} — ${candidate.text}`),
  ].join("\n"));

  const schema = { type: "object", additionalProperties: false, required: ["points"], properties: { points: { type: "array", minItems: 7, maxItems: 7, items: { type: "object", additionalProperties: false, required: ["candidateOrder", "title", "prayer"], properties: { candidateOrder: { type: "integer", minimum: 1, maximum: CANDIDATES_PER_TOPIC }, title: { type: "string", minLength: 2, maxLength: 80 }, prayer: { type: "string", minLength: 20, maxLength: 300 } } } } } };
  await writeFile("/tmp/watchman-prayer-repair-plan.json", JSON.stringify({ flaggedIndexes, pointsPerTopic: POINTS_PER_TOPIC, topics: plans }, null, 2));
  await writeFile("/tmp/watchman-prayer-repair-inputs.json", JSON.stringify(prompts));
  await writeFile("/tmp/watchman-prayer-repair-schema.json", JSON.stringify(schema, null, 2));
  console.log(JSON.stringify({ flaggedTopics: plans.length, excludedPublishedScriptures: usedReferences.size, reservedRepairCandidates: plans.length * CANDIDATES_PER_TOPIC }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
