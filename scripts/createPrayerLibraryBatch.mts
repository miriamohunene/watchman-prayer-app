import { readFile, writeFile } from "node:fs/promises";

const plan = JSON.parse(await readFile("/tmp/watchman-prayer-library-plan.json", "utf8")) as {
  pointsPerTopic: number;
  topics: Array<{
    topicId: string;
    topicNumber: number;
    topicLabel: string;
    category: string;
    purpose: string[];
    scriptures: Array<{ reference: string; text: string }>;
  }>;
};

const system = [
  "You are a careful Christian editor creating Scripture-grounded prayer content for WatchMan.",
  "Write natural, biblically coherent, concise prayers in everyday English; never imitate a preacher, ministry, or book.",
  "Always obey the supplied output schema exactly and return no commentary.",
].join(" ");

const prompts = plan.topics.map(topic => ({
  topicId: topic.topicId,
  prompt: [
    `Create exactly ${plan.pointsPerTopic} distinct prayer points for topic ${topic.topicNumber}: ${topic.topicLabel}.`,
    `Category: ${topic.category}. Topic purpose: ${topic.purpose.join("; ")}.`,
    "Every entry below has an assigned Scripture. Keep the entries in the same order and copy its scriptureReference exactly.",
    "For every entry, write one short prayer title (2–6 natural words) and one 12–30-word prayer.",
    "Each prayer must be a single sincere sentence, use simple everyday language, preserve the Scripture's meaning, and end exactly with “in Jesus’ name. Amen.”",
    "Make each prayer meaningful from a different spiritual angle that fits this topic; use only ideas supported by the topic and its assigned verse.",
    "Vary openings and sentence shapes naturally; do not force the literal topic name into every prayer, reuse an idea, or use a repetitive template.",
    "Do not add unsupported claims, fear, blame, witchcraft, demons, covenants, enemies, altars, or unrelated concerns.",
    "Assigned Scriptures:",
    ...topic.scriptures.map((scripture, index) => `${index + 1}. ${scripture.reference} — ${scripture.text}`),
  ].join("\n"),
}));

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["points"],
  properties: {
    points: {
      type: "array",
      minItems: plan.pointsPerTopic,
      maxItems: plan.pointsPerTopic,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["scriptureReference", "title", "prayer"],
        properties: {
          scriptureReference: { type: "string" },
          title: { type: "string", minLength: 2, maxLength: 80 },
          prayer: { type: "string", minLength: 20, maxLength: 300 },
        },
      },
    },
  },
};

await writeFile("/tmp/watchman-prayer-library-inputs.json", JSON.stringify(prompts.map(item => item.prompt)));
await writeFile("/tmp/watchman-prayer-library-input-meta.json", JSON.stringify(prompts.map(item => ({ topicId: item.topicId })), null, 2));
await writeFile("/tmp/watchman-prayer-library-schema.json", JSON.stringify(schema, null, 2));
await writeFile("/tmp/watchman-prayer-library-system.txt", system);
console.log(JSON.stringify({ topics: prompts.length, pointsPerTopic: plan.pointsPerTopic, totalPoints: prompts.length * plan.pointsPerTopic }, null, 2));
