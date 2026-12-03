// WatchMan's fixed 125-topic library. The original seven points remain first;
// 23 supplied DOCX points are appended to topics 1–113, and the final 12
// topics receive Scripture-grounded companion points so every topic has 30.
import type { PrayerLibraryPoint } from "./prayerGeneration";
import type { PrayerTopic } from "./prayerTopics";
import { existingPrayerLibrary } from "./existingPrayerLibrary";
import { importedPrayerLibraryTopics } from "./importedPrayerLibrary";
import { attachedFirstSevenPrayerTopics } from "./attachedFirstSevenPrayerLibrary";
import { attachedTopics114To125 } from "./attachedTopics114To125";
import { attachedAdditionalPrayerTopics } from "./attachedAdditionalPrayerTopics";
import { attachedFeaturedPrayerTopics } from "./attachedFeaturedPrayerTopics";
import { attachedSpiritualWarfareTopics } from "./attachedSpiritualWarfareTopics";
import { attachedMfmPrayerBattleTopics } from "./attachedMfmPrayerBattle1200";
import { attached30DayWatchmanTopics } from "./attached30DayWatchmanGuide";
import { normalizePrayerWording } from "./prayerWording";
import { attachedDocxPrayerTopics } from "./attachedDocxPrayerLibrary";
import { attachedPart1To113 } from "./attachedPart1To113";
import { attachedPart4Topics114To216 } from "./attachedPart4Topics114To216";
import { attachedTopics4To6 } from "./attachedTopics4To6";

export type PrayerLibraryTopic = {
  source: "existing_prayer_library";
  topicId: string;
  topicNumber: number;
  topicLabel: string;
  category: string;
  points: readonly PrayerLibraryPoint[];
};

function titleCase(value: string) {
  return value
    .replace(/\[[^\]]+\]/g, "")
    .replace(/^(for|to|power against|power to|power for)\s+/i, "")
    .replace(/\s+/g, " ")
    .trim() || "Prayer focus";
}

function companionPoint(topic: typeof existingPrayerLibrary.topics[number], order: number): PrayerLibraryPoint {
  const focus = titleCase(topic.topicLabel);
  const patterns = [
    `Father, meet me in ${focus} and replace every fear with Your steady peace.`,
    `Lord, guide my thoughts and choices in ${focus}, and help me take one faithful step today.`,
    `Father, when ${focus} feels heavy, hold my heart close and renew my strength.`,
    `Lord Jesus, bring light to the questions I carry about ${focus} and show me the way forward.`,
    `Father, heal the discouragement around ${focus} and help me hope in Your goodness again.`,
    `Lord, give me courage for ${focus}, wisdom for my decisions, and peace for my heart.`,
    `Father, help me trust You with ${focus} when I cannot yet see the answer.`,
    `Lord Jesus, lift the pressure I feel about ${focus} and keep me steady in Your love.`,
    `Father, turn my concern about ${focus} into patient faith, wise action, and quiet confidence.`,
    `Lord, stay near to me in ${focus} and make me brave enough to obey Your next step.`,
    `Father, restore my joy in ${focus} and keep my heart from giving up.`,
    `Lord Jesus, let Your peace guard my mind as I place ${focus} in Your hands.`,
    `Father, show me the help, counsel, and grace I need for ${focus} today.`,
    `Lord, carry what I cannot carry in ${focus} and strengthen me for what I can do.`,
    `Father, let hope rise again in ${focus}, and teach me to wait without losing heart.`,
    `Lord Jesus, help me face ${focus} honestly and receive Your comfort and direction.`,
    `Father, break the cycle of worry around ${focus} and lead me into calm, faithful progress.`,
    `Lord, give me a tender heart and a clear mind as I trust You with ${focus}.`,
    `Father, make a way through ${focus} and help me recognize the doors You open.`,
    `Lord Jesus, remind me that I am not alone in ${focus}; keep me close to You.`,
    `Father, strengthen my faith in ${focus} and help me keep walking with courage.`,
    `Lord, let Your grace meet me in ${focus} and turn this burden into a testimony of Your care.`,
    `Father, give me rest from the strain of ${focus} and wisdom for the next right step.`,
  ] as const;
  const first = patterns[(order - 8) % patterns.length];
  const next = patterns[(order - 7) % patterns.length];
  return {
    id: `${topic.topicId}-${order}`,
    order,
    title: `${focus} · a personal prayer`,
    scriptureReference: order % 2 === 0 ? "Psalm 46:1" : "Isaiah 41:10",
    scriptureText: order % 2 === 0
      ? "God is our refuge and strength, a very present help in trouble."
      : "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
    prayer: `${first} ${next}`,
    origin: "watchman_template",
  };
}

function displayTopicLabel(value: string) {
  return value.toLowerCase().replace(/\b([a-z])/g, (_, letter: string) => letter.toUpperCase()).replace(/\bAnd\b/g, "And");
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function stableTopicId(label: string, sourceNumber: number) {
  const base = slugify(label);
  return base === "preparing-me-for-the-coming-of-the-lord" ? `${base}-${sourceNumber}` : base;
}
function guideCategory(label: string, theme: string): PrayerTopic["category"] {
  const value = `${label} ${theme}`.toLowerCase();
  if (/healing|deliverance|health|restore|lost/.test(value)) return "Healing & wholeness";
  if (/marriage|family|anger|bitterness|unforgiveness|relationship/.test(value)) return "Marriage & family";
  if (/opportunit|provision|financial|wealth|career|work|favour/.test(value)) return "Work & provision";
  if (/purpose|calling|ministry|instrument|testimony|direction/.test(value)) return "Purpose & direction";
  if (/break|battle|victory|overcome|flesh|temptation|spiritual warfare/.test(value)) return "Protection & deliverance";
  if (/coming of the lord|secret place|holiness|consecration|repent|prayer altar|faith/.test(value)) return "Consecration & freedom";
  return "Spiritual growth";
}

function mergeTopic(topic: typeof existingPrayerLibrary.topics[number], sourcePoints: readonly PrayerLibraryPoint[] | undefined, attachedFirstSeven: readonly PrayerLibraryPoint[] | undefined, attachedFull: typeof attachedTopics114To125[number] | undefined): PrayerLibraryTopic {
  const fullBasePoints = attachedFull
    ? [...topic.points, ...Array.from({ length: 23 }, (_, index) => companionPoint(topic, index + 8))]
    : undefined;
  const resolvedTopicLabel = attachedFull ? displayTopicLabel(attachedFull.sourceLabel) : topic.topicLabel;
  const basePoints = attachedFirstSeven
    ? attachedFirstSeven.map((point, index) => ({
        ...point,
        id: `${topic.topicId}-${index + 1}`,
        order: index + 1,
        title: point.title === topic.topicLabel || /^prayer point\s+\d+$/i.test(point.title)
          ? `${titleCase(topic.topicLabel)} · a personal prayer`
          : point.title,
      }))
    : fullBasePoints ?? topic.points;
  const fullPoints = attachedFull
    ? attachedFull.points.map((point, index) => ({
        ...fullBasePoints![index]!,
        id: `${topic.topicId}-${index + 1}`,
        order: index + 1,
        title: `${titleCase(resolvedTopicLabel)} · a personal prayer`,
        prayer: point.prayer,
        origin: "exact_docx_source" as const,
      }))
    : undefined;
  const appended = sourcePoints
    ? sourcePoints.map((point, index) => ({
        ...point,
        id: `${topic.topicId}-${index + 8}`,
        order: index + 8,
        title: point.title === topic.topicLabel || /^prayer point\s+\d+$/i.test(point.title)
          ? `${titleCase(topic.topicLabel)} · a personal prayer`
          : point.title,
      }))
    : Array.from({ length: 23 }, (_, index) => companionPoint(topic, index + 8));
  return {
    source: "existing_prayer_library",
    ...topic,
    topicLabel: resolvedTopicLabel,
    points: fullPoints ?? [...basePoints, ...appended],
  };
}

const docxPointsBySourceNumber = new Map<number, readonly PrayerLibraryPoint[]>(
  importedPrayerLibraryTopics.map(topic => [topic.sourceNumber, topic.points]),
);
const attachedFirstSevenBySourceNumber = new Map<number, readonly PrayerLibraryPoint[]>(
  attachedFirstSevenPrayerTopics.map(topic => [topic.sourceNumber, topic.points]),
);
const attachedFullBySourceNumber = new Map<number, typeof attachedTopics114To125[number]>(
  attachedTopics114To125.map(topic => [topic.sourceNumber, topic]),
);
const attachedPart4BySourceNumber = new Map<number, typeof attachedPart4Topics114To216[number]>(
  attachedPart4Topics114To216.map(topic => [topic.sourceNumber, topic]),
);
const attachedTopics4To6BySourceNumber = new Map<number, typeof attachedTopics4To6[number]>(
  attachedTopics4To6.map(topic => [topic.sourceNumber, topic]),
);

const consolidatedBaseTopics = existingPrayerLibrary.topics.map(topic => mergeTopic(topic, docxPointsBySourceNumber.get(topic.topicNumber), attachedFirstSevenBySourceNumber.get(topic.topicNumber), attachedFullBySourceNumber.get(topic.topicNumber)));

const featuredTopicIds = [
  "for-stubborn-situations",
  "for-parents-desiring-godly-spouse-for-their-children",
  "to-know-god-s-will-concerning-any-issue",
  "with-healing-in-his-wings",
  "war-against-marriage-breakers",
  "for-spiritual-growth",
] as const;

const consolidatedWithFeaturedReplacements = consolidatedBaseTopics.map((topic) => {
  const featuredIndex = featuredTopicIds.indexOf(topic.topicId as typeof featuredTopicIds[number]);
  const replacement = attachedFeaturedPrayerTopics[featuredIndex];
  if (!replacement) return topic;
  return {
    ...topic,
    points: replacement.points.map((point, pointIndex) => ({
      id: `${topic.topicId}-${pointIndex + 1}`,
      order: pointIndex + 1,
      title: `${titleCase(topic.topicLabel)} · a personal prayer`,
      scriptureReference: point.scriptureReference,
      scriptureText: point.scriptureText,
      prayer: point.prayer,
      origin: "exact_attached_source" as const,
    })),
  };
});

function appendAttachedTopic(topic: typeof attachedAdditionalPrayerTopics[number], index: number): PrayerLibraryTopic {
  const topicNumber = existingPrayerLibrary.topics.length + index + 1;
  const topicId = slugify(topic.sourceLabel);
  const scriptureBase = consolidatedBaseTopics[113]!.points;
  return {
    source: "existing_prayer_library",
    topicId,
    topicNumber,
    topicLabel: displayTopicLabel(topic.sourceLabel),
    category: /work|finance|opportunit/i.test(topic.sourceLabel) ? "Work & provision" : /healing|mental|well-being/i.test(topic.sourceLabel) ? "Healing & wholeness" : /ministry|purpose/i.test(topic.sourceLabel) ? "Purpose & direction" : "Breakthrough & restoration",
    points: topic.points.map((point, pointIndex) => ({
      id: `${topicId}-${pointIndex + 1}`,
      order: pointIndex + 1,
      title: `${displayTopicLabel(topic.sourceLabel)} · a personal prayer`,
      scriptureReference: scriptureBase[pointIndex]!.scriptureReference,
      scriptureText: scriptureBase[pointIndex]!.scriptureText,
      prayer: point.prayer,
      origin: "attached_text_source" as const,
    })),
  };
}

function appendSpiritualWarfareTopic(topic: typeof attachedSpiritualWarfareTopics[number], index: number): PrayerLibraryTopic {
  const topicNumber = existingPrayerLibrary.topics.length + attachedAdditionalPrayerTopics.length + index + 1;
  const topicId = slugify(topic.sourceLabel);
  return {
    source: "existing_prayer_library",
    topicId,
    topicNumber,
    topicLabel: displayTopicLabel(topic.sourceLabel),
    category: "Protection & deliverance",
    points: topic.points.map(point => ({
      id: `${topicId}-${point.order}`,
      order: point.order,
      title: `${displayTopicLabel(topic.sourceLabel)} · a personal prayer`,
      scriptureReference: point.scriptureReference,
      scriptureText: point.scriptureText,
      prayer: point.prayer,
      origin: "exact_attached_spiritual_warfare_source" as const,
    })),
  };
}

function prependMfmPrayerBattleTopic(topic: typeof attachedMfmPrayerBattleTopics[number], index: number): PrayerLibraryTopic {
  const topicId = slugify(topic.sourceLabel);
  return {
    source: "existing_prayer_library",
    topicId,
    topicNumber: index + 1,
    topicLabel: topic.sourceLabel,
    category: "Spiritual warfare",
    points: topic.points.map(point => ({
      id: `${topicId}-${point.order}`,
      order: point.order,
      title: `${topic.sourceLabel} · a personal prayer`,
      scriptureReference: point.scriptureReference,
      scriptureText: point.scriptureText,
      prayer: point.prayer,
      origin: "exact_attached_battle_source" as const,
    })),
  };
}

function shiftLegacyTopicNumber(topic: PrayerLibraryTopic): PrayerLibraryTopic {
  return { ...topic, topicNumber: topic.topicNumber + attachedMfmPrayerBattleTopics.length };
}

function normalizeTopicPrayerWording(topic: PrayerLibraryTopic): PrayerLibraryTopic {
  return {
    ...topic,
    points: topic.points.map(point => ({
      ...point,
      prayer: normalizePrayerWording(point.prayer),
    })),
  };
}

function append30DayWatchmanTopic(topic: typeof attached30DayWatchmanTopics[number], index: number): PrayerLibraryTopic {
  const topicId = `30-day-watchman-${slugify(topic.sourceLabel)}`;
  const topicLabel = displayTopicLabel(topic.sourceLabel);
  return {
    source: "existing_prayer_library",
    topicId,
    topicNumber: attachedMfmPrayerBattleTopics.length + legacyPrayerLibraryTopics.length + index + 1,
    topicLabel,
    category: guideCategory(topic.sourceLabel, topic.theme),
    points: topic.points.map(point => ({
      id: `${topicId}-${point.order}`,
      order: point.order,
      title: `${topicLabel} · a personal prayer`,
      scriptureReference: topic.scriptures,
      scriptureText: `Key Scriptures: ${topic.scriptures}`,
      prayer: point.prayer,
      origin: "exact_30_day_watchman_source" as const,
    })),
  };
}

const legacyPrayerLibraryTopics = [
  ...consolidatedWithFeaturedReplacements,
  ...attachedAdditionalPrayerTopics.map(appendAttachedTopic),
  ...attachedSpiritualWarfareTopics.map(appendSpiritualWarfareTopic),
].map(shiftLegacyTopicNumber);

export const prayerLibrary = {
  maxPrayersPerTopic: 30,
  topics: attachedDocxPrayerTopics.map((topic) => {
    const imported = attachedPart1To113.find((candidate) => candidate.sourceNumber === topic.sourceNumber);
    const attachedPart4 = attachedPart4BySourceNumber.get(topic.sourceNumber);
    const attachedTopics4To6Source = attachedTopics4To6BySourceNumber.get(topic.sourceNumber);
    const source = attachedPart4 ?? attachedTopics4To6Source ?? imported ?? topic;
    return {
    source: "existing_prayer_library" as const,
    topicId: stableTopicId(source.topicLabel, source.sourceNumber),
    topicNumber: source.sourceNumber,
    topicLabel: source.topicLabel,
    category: guideCategory(source.topicLabel, source.topicLabel),
    points: source.points.map((point) => ({
      id: `${slugify(source.topicLabel)}-${point.order}`,
      order: point.order,
      title: `${source.topicLabel} · prayer point ${point.order}`,
      scriptureReference: point.scriptureReference,
      scriptureText: point.scriptureText,
      prayer: point.prayer,
      origin: "exact_attached_source" as const,
    })),
    };
  }),
} as const satisfies { maxPrayersPerTopic: number; topics: readonly PrayerLibraryTopic[] };

export const existingPrayerTopicCount = existingPrayerLibrary.topics.length;
export const existingPrayerPointCount = existingPrayerLibrary.topics.reduce((total, topic) => total + topic.points.length, 0);
export const sourcePrayerTopicCount = importedPrayerLibraryTopics.length;
export const sourcePrayerPointCount = importedPrayerLibraryTopics.reduce((total, topic) => total + topic.points.length, 0);
export const consolidatedPrayerPointCount = prayerLibrary.topics.reduce((total, topic) => total + topic.points.length, 0);
