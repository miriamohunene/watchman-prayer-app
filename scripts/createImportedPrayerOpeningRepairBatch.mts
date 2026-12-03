import { writeFile } from "node:fs/promises";
import { importedPrayerLibraryTopics } from "../shared/importedPrayerLibrary";
import { allPrayerTopics } from "../shared/prayerTopics";

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function signature(value: string) {
  return normalize(value).split(" ").slice(0, 5).join(" ");
}

const instructions = `You are repairing only the prayer points below because their opening structure is repeated too often in a large Christian prayer library. Return JSON only: {"replacements":[{"order":number,"prayer":string}]}.

For each listed prayer:
- Return exactly one replacement with the same order, no extra or missing orders.
- Preserve the point's core request, topic relevance, and the biblical principle from its paired Scripture reference.
- Write a fresh, original, fervent, concise personal prayer in one or two complete sentences and end it with a period or exclamation mark.
- Use a clearly different grammatical structure and first five words from the current prayer. Do not start the replacement with a divine name, a Scripture reference, the topic title, or the old opening phrase.
- You may mention a fitting name for God later in the prayer where it reads naturally.
- Do not include Scripture references, citations, point numbers, topic labels, parentheses, or em-dash citations in the prayer.
- Avoid stock phrases such as "shine Your light on every area", "align me with Your perfect will", "pattern, influence, habit, or circumstance", "establish Your peace", "My Defender", "You see the ache in my heart", "I come before You", "Lord, You know", or "Father, I ask You".
- Do not use the same structure or wording for more than one replacement in this set.`;

async function main() {
  const allPoints = importedPrayerLibraryTopics.flatMap(topic => topic.points.map(point => ({ sourceNumber: topic.sourceNumber, point })));
  const counts = new Map<string, number>();
  allPoints.forEach(item => counts.set(signature(item.point.prayer), (counts.get(signature(item.point.prayer)) ?? 0) + 1));
  const rows = importedPrayerLibraryTopics.map(sourceTopic => {
    const topic = allPrayerTopics.find(item => item.sourceNumber === sourceTopic.sourceNumber);
    if (!topic) throw new Error(`Missing WatchMan topic ${sourceTopic.sourceNumber}.`);
    const affected = sourceTopic.points.filter(point => (counts.get(signature(point.prayer)) ?? 0) >= 10);
    return JSON.stringify({
      instructions,
      topic: { number: sourceTopic.sourceNumber, title: topic.label, category: topic.category },
      repeatedPoints: affected.map(point => ({ order: point.order, scriptureReference: point.scriptureReference, currentPrayer: point.prayer, repeatedOpening: signature(point.prayer) })),
    });
  });
  const schema = {
    type: "object",
    properties: {
      replacements: {
        type: "array",
        items: {
          type: "object",
          properties: { order: { type: "integer" }, prayer: { type: "string" } },
          required: ["order", "prayer"],
          additionalProperties: false,
        },
      },
    },
    required: ["replacements"],
    additionalProperties: false,
  };
  await writeFile("/tmp/watchman-imported-prayer-opening-repair-input.json", JSON.stringify(rows, null, 2));
  await writeFile("/tmp/watchman-imported-prayer-opening-repair-schema.json", JSON.stringify(schema, null, 2));
  const affected = allPoints.filter(item => (counts.get(signature(item.point.prayer)) ?? 0) >= 10);
  console.log(JSON.stringify({ topics: rows.length, affectedPoints: affected.length, repeatedSignatures: [...counts.values()].filter(count => count >= 10).length }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
