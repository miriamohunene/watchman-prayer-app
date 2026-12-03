import { writeFile } from "node:fs/promises";
import { prayerLibrary } from "../shared/prayerLibrary";

const inputs = prayerLibrary.topics.map(topic => [
  `Audit these ${topic.points.length} Scripture-and-prayer pairs for the WatchMan topic: ${topic.topicLabel}.`,
  "For each pair, decide whether the verse genuinely supports the prayer and whether the prayer naturally belongs to the topic.",
  "Return pass=true only when every pair is Scripture-grounded, naturally phrased, and topically appropriate; otherwise pass=false and list up to five concise issue descriptions with exact order numbers.",
  ...topic.points.map(point => `${point.order}. Scripture: ${point.scriptureReference} — ${point.scriptureText}\nPrayer: ${point.prayer}`),
].join("\n\n"));

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["pass", "issues"],
  properties: {
    pass: { type: "boolean" },
    issues: { type: "array", maxItems: 5, items: { type: "string" } },
  },
};

await writeFile("/tmp/watchman-prayer-relevance-inputs.json", JSON.stringify(inputs));
await writeFile("/tmp/watchman-prayer-relevance-schema.json", JSON.stringify(schema, null, 2));
console.log(JSON.stringify({ topicCount: inputs.length, pairCount: prayerLibrary.topics.flatMap(topic => topic.points).length }, null, 2));
