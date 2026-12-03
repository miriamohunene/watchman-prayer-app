import { writeFile } from "node:fs/promises";
import { prayerLibrary } from "../shared/prayerLibrary";

const inputs = prayerLibrary.topics.map(topic => [
  `Select exactly seven of the 21 Scripture-prayer pairs below for WatchMan topic: ${topic.topicLabel}.`,
  "Choose only the pairs where the verse clearly and faithfully supports the prayer and where the prayer naturally belongs to the topic.",
  "Avoid mere shared-word matches, historical lists, judgment passages converted into promises, descriptive narratives without a natural devotional application, and textual or reference inaccuracies.",
  "Return exactly seven distinct existing order numbers in ascending order. Do not rewrite anything and do not select a weak pairing merely to fill space.",
  ...topic.points.map(point => `${point.order}. ${point.scriptureReference} — ${point.scriptureText}\nPrayer: ${point.prayer}`),
].join("\n\n"));

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["orders"],
  properties: { orders: { type: "array", minItems: 7, maxItems: 7, items: { type: "integer", minimum: 1, maximum: 21 } } },
};

await writeFile("/tmp/watchman-strong-pair-inputs.json", JSON.stringify(inputs));
await writeFile("/tmp/watchman-strong-pair-schema.json", JSON.stringify(schema, null, 2));
console.log(JSON.stringify({ topicCount: inputs.length, selectedPerTopic: 7 }, null, 2));
