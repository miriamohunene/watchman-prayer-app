import { writeFile } from "node:fs/promises";
import { importedPrayerLibraryTopics } from "../shared/importedPrayerLibrary";
import { allPrayerTopics } from "../shared/prayerTopics";

const divineNames = [
  "Heavenly Father", "Father of Mercies", "God of All Comfort", "Everlasting Father", "Holy Father", "Righteous Father", "Abba Father", "Almighty God", "God Most High", "Living God", "Faithful God", "Eternal God", "Unchanging God", "God of Heaven", "God of Glory", "God of Peace", "God of Hope", "God of Love", "God of All Grace", "God Who Sees Me", "Jehovah Jireh", "Jehovah Rapha", "Jehovah Nissi", "Jehovah Shalom", "Jehovah Rohi", "Jehovah Tsidkenu", "Jehovah Shammah", "Jehovah Sabaoth", "The LORD My Shepherd", "The LORD My Rock", "The LORD My Fortress", "The LORD My Deliverer", "The LORD My Shield", "The LORD My Strong Tower", "The LORD My Refuge", "The LORD My Light", "The LORD My Salvation", "The LORD My Strength", "The LORD My Helper", "The LORD Who Goes Before Me", "The LORD Who Fights for Me", "The LORD Who Makes a Way", "The LORD Who Restores", "My Redeemer", "My Savior", "My Rock", "My Refuge", "My Fortress", "My Shield", "My Defender", "My Deliverer", "My Provider", "My Shepherd", "My King", "My Judge", "My Lawgiver", "My Righteousness", "My Hope", "My Confidence", "My Hiding Place", "My Help", "My Strength", "My Peace", "Ancient of Days", "King of Glory", "King of Kings", "Lord of Lords", "Lord of Hosts", "The Great I AM", "Creator of Heaven and Earth", "Maker of All Things", "The Almighty", "The Alpha and Omega", "The Beginning and the End", "The First and the Last", "Author of Life", "Giver of Every Good Gift", "Source of Wisdom", "Searcher of Hearts", "The One Who Makes All Things New", "The One Who Never Fails",
] as const;

const focusLenses = [
  "the central need", "hidden resistance", "wisdom", "direction", "courage", "right timing", "open opportunities", "discernment", "restoration", "right help", "perseverance", "freedom from fear", "integrity", "protecting attention", "fruitfulness", "provision", "recognition or favor", "completion", "forward movement", "thanksgiving", "sustaining progress", "a future testimony", "faithful obedience",
] as const;

const requirements = `You are rewriting 23 imported Christian prayer points for one WatchMan topic. Return JSON only: {"prayers":["..."]}.

NON-NEGOTIABLE:
- Return exactly 23 strings, in the same order as the 23 supplied source records.
- Keep the topic, order, and each supplied Scripture reference attached to its corresponding prayer. Do not create or mention new references.
- Rewrite the prayer text completely in original wording, while preserving each source prayer's core purpose and its biblical principle.
- Each prayer must be 1 or 2 concise, grammatically complete sentences; never a paragraph.
- Every prayer must end in a period or exclamation mark.
- Every prayer must be distinctly worded, structured, and focused. Across the 23, address different relevant angles (for example: root issue, wisdom, timing, courage, discernment, opposition, practical obedience, restoration, help, perseverance, thanksgiving, testimony) only where they genuinely fit the topic.
- Do not merely swap the topic title into one template. No duplicate or near-duplicate prayers.
- Use direct, fervent, faith-filled, Pentecostal personal-prayer language, but do not copy any author or book.
- Vary openings naturally. Do not use any opening phrase more than twice in this 23-prayer set. Avoid formulaic recurring openings such as "My Defender", "You see the ache in my heart", "I come before You", "Lord, You know", or "Father, I ask You".
- When using a divine name, choose a fitting name from the supplied name bank. Direct declarations or petitions may begin without a divine name when that creates a more natural prayer.
- Avoid generic requests. Each prayer must clearly address this topic and reflect the paired Scripture principle.
- Do not add a closing phrase mechanically; keep each prayer natural and concise.
- Never print a Scripture reference, a Scripture quote, the point number, the topic label, a parenthetical citation, an em dash citation, or the word "Scripture" inside a prayer. The app displays these separately.
- Never reuse filler formulas such as "shine Your light on every area", "align me with Your perfect will", "pattern, influence, habit, or circumstance", or "establish Your peace". Say the specific thing the topic calls for instead.
- Use the supplied focus lens as an editorial cue, not a phrase to repeat; the finished prayer must sound natural.

Divine-name bank: ${divineNames.join("; ")}.`;

async function main() {
  const rows = importedPrayerLibraryTopics.map(sourceTopic => {
    const topic = allPrayerTopics.find(item => item.sourceNumber === sourceTopic.sourceNumber);
    if (!topic) throw new Error(`Missing WatchMan topic ${sourceTopic.sourceNumber}.`);
    return JSON.stringify({
      instructions: requirements,
      topic: { number: sourceTopic.sourceNumber, title: topic.label, category: topic.category },
      sourceRecords: sourceTopic.points.map((point, index) => ({
        order: point.order,
        scriptureReference: point.scriptureReference,
        focusLens: focusLenses[index],
        sourcePrayerPurpose: point.prayer,
      })),
    });
  });
  await writeFile("/tmp/watchman-imported-prayer-rewrite-input.json", JSON.stringify(rows, null, 2));
  await writeFile("/tmp/watchman-imported-prayer-rewrite-schema.json", JSON.stringify({
    type: "object",
    properties: {
      prayers: { type: "array", items: { type: "string" } },
    },
    required: ["prayers"],
    additionalProperties: false,
  }, null, 2));
  console.log(JSON.stringify({ topics: rows.length, prayerPoints: sourceTopicCount() }, null, 2));
}

function sourceTopicCount() {
  return importedPrayerLibraryTopics.reduce((total, topic) => total + topic.points.length, 0);
}

main().catch(error => { console.error(error); process.exit(1); });
