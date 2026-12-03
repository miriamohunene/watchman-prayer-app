import type { PrayerMoment } from "./prayerGeneration";
import type { PrayerTopic } from "./prayerTopics";

/**
 * Reverent names are grouped by the kind of care each prayer theme asks of God.
 * The selection is deterministic, so the same topic and point stay consistent
 * in a resumed, shared, or saved prayer watch.
 */
const namesByCategory: Record<PrayerTopic["category"], readonly string[]> = {
  "Spiritual growth": [
    "Heavenly Father",
    "Our Father",
    "Holy Father",
    "Righteous Father",
    "Abba Father",
    "Everlasting Father",
    "Eternal God",
    "Unchanging God",
    "Jehovah",
    "God of Glory",
    "God of All Grace",
    "God of Hope",
    "Source of Wisdom",
    "Searcher of Hearts",
    "Ancient of Days",
    "The Great I AM",
    "The One Who Makes All Things New",
  ],
  "Work & provision": [
    "Jehovah Jireh",
    "My Provider",
    "Giver of Every Good Gift",
    "God of Heaven",
    "God of All Grace",
    "God Most High",
    "Most High God",
    "God of Abraham",
    "God of Isaac",
    "God of Jacob",
    "The LORD Who Makes a Way",
    "The LORD My Portion",
    "The One Who Never Fails",
  ],
  "Marriage & family": [
    "God of Love",
    "God of Peace",
    "God of Patience",
    "Father of Mercies",
    "God of All Comfort",
    "Jehovah Shalom",
    "My Shepherd",
    "The LORD My Shepherd",
    "My Refuge",
    "My Hiding Place",
    "Living God",
    "Faithful God",
    "God of Jacob",
  ],
  "Healing & wholeness": [
    "Jehovah Rapha",
    "God of All Comfort",
    "Father of Mercies",
    "God of My Salvation",
    "The LORD My Strength",
    "My Help",
    "My Strength",
    "My Peace",
    "The LORD My Refuge",
    "The LORD My Hiding Place",
    "The LORD My Salvation",
    "The Almighty",
    "The One Who Restores",
  ],
  "Purpose & direction": [
    "God of Glory",
    "The LORD Who Goes Before Me",
    "Source of Wisdom",
    "My Confidence",
    "Jehovah Rohi",
    "God of Hope",
    "My King",
    "The LORD My King",
    "My Lawgiver",
    "God of Israel",
    "The LORD My Light",
    "The LORD My Helper",
    "The Beginning and the End",
  ],
  "Protection & deliverance": [
    "Jehovah Nissi",
    "Jehovah Sabaoth",
    "Lord of Hosts",
    "The LORD My Fortress",
    "The LORD My Deliverer",
    "The LORD My Shield",
    "The LORD My Salvation",
    "The LORD My Strong Tower",
    "The LORD My Refuge",
    "My Defender",
    "My Deliverer",
    "My Fortress",
    "My Shield",
    "God Who Sees Me",
  ],
  "Breakthrough & restoration": [
    "Almighty God",
    "God Most High",
    "Most High God",
    "The LORD Who Makes a Way",
    "The LORD Who Restores",
    "My Redeemer",
    "My Savior",
    "My Rock",
    "God of My Righteousness",
    "The Alpha and Omega",
    "The First and the Last",
    "I AM THAT I AM",
    "King of Glory",
    "King of Kings",
    "Lord of Lords",
    "Creator of Heaven and Earth",
    "Maker of All Things",
    "Author of Life",
  ],
  "Consecration & freedom": [
    "Holy Father",
    "Righteous Father",
    "My Righteousness",
    "Jehovah Tsidkenu",
    "Searcher of Hearts",
    "True God",
    "Jehovah Shammah",
    "God of My Salvation",
    "The LORD My Light",
    "The LORD My Confidence",
    "The One Who Makes All Things New",
    "Creator of Heaven and Earth",
    "Maker of All Things",
  ],
};

const momentOffsets: Record<PrayerMoment, number> = {
  morning: 0,
  evening: 3,
  midnight: 6,
  anytime: 9,
};

export const divineNames = Object.freeze(Array.from(new Set(Object.values(namesByCategory).flat())));

export function getAlignedDivineName(topic: PrayerTopic, pointOrder = 1, moment: PrayerMoment = "anytime") {
  const names = namesByCategory[topic.category];
  return names[(topic.sourceNumber + pointOrder + momentOffsets[moment]) % names.length]!;
}

/** Applies a fitting name to a prayer without changing its request or Scripture. */
export function withAlignedDivineName(prayer: string, divineName: string) {
  const body = prayer
    .trim()
    .replace(/^(?:heavenly\s+father|our\s+father|father|lord\s+jesus|o\s+lord|lord|jesus|god)\s*,?\s*/i, "")
    .replace(/^(By|Every|Let)\b/, word => word.toLowerCase());
  return `${divineName}, ${body}`;
}
