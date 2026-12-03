import { REQUIRED_PRAYER_ENDING, type PrayerLibraryPoint, type PrayerMoment } from "./prayerGeneration";
import { divineNames, getAlignedDivineName, withAlignedDivineName } from "./divineNames";
import type { PrayerTopic } from "./prayerTopics";

const emotionalLeads = [
  "the weight and hope I carry",
  "the fear I am learning to release",
  "the ache in my heart and my need for peace",
  "the questions I cannot fully explain",
  "the tiredness I feel and my longing for change",
  "the courage I need for this next step",
  "the hope I am holding onto today",
] as const;

function cleanCorePrayer(value: string) {
  const withoutEnding = value
    .replace(/\s*,?\s*in\s+jesus[’']?\s+name\.?\s*amen\.?\s*$/i, "")
    .replace(/\s*,?\s*in\s+jesus[’']?\s+name\.?\s*$/i, "")
    .replace(/^(?:heavenly\s+father|father|lord\s+jesus|o\s+lord|lord|jesus|god)\s*,?\s*/i, "")
    .replace(/[.!?]+/g, ",")
    .replace(/\s*,\s*,+/g, ",")
    .replace(/\s+/g, " ")
    .replace(/^\s*,\s*|\s*,\s*$/g, "")
    .trim();
  return withoutEnding ? withoutEnding.charAt(0).toLowerCase() + withoutEnding.slice(1) : "meet me with Your peace and lead me forward";
}

function conciseSituation(situation: string, topic: PrayerTopic) {
  const named = situation
    .trim()
    .replace(/[.!?]+/g, " ")
    .replace(/\s+/g, " ")
    .slice(0, 180)
    .trim();
  return named || `this concern about ${topic.label.toLowerCase()}`;
}

/**
 * Preserves each prayer's request and Scripture connection while varying its
 * reverent opening name according to the topic, point, and prayer moment.
 */
export function personalizePrayerPoint(point: PrayerLibraryPoint, topic: PrayerTopic, situation: string, moment: PrayerMoment): PrayerLibraryPoint {
  if (point.origin === "exact_attached_source" || point.origin === "exact_attached_spiritual_warfare_source" || point.origin === "exact_attached_battle_source" || point.origin === "exact_30_day_watchman_source") return point;
  const divineName = getAlignedDivineName(topic, point.order, moment);
  if (point.origin === "rewritten_docx_source") {
    const alreadyNamed = divineNames.some(name => point.prayer.trim().toLowerCase().startsWith(`${name.toLowerCase()},`));
    return alreadyNamed ? point : { ...point, prayer: withAlignedDivineName(point.prayer, divineName) };
  }
  if (point.origin === "exact_docx_source") {
    return { ...point, prayer: withAlignedDivineName(point.prayer, divineName) };
  }
  const emotionalLead = emotionalLeads[(point.order + (moment === "midnight" ? 2 : moment === "evening" ? 1 : 0)) % emotionalLeads.length];
  const concern = conciseSituation(situation, topic);
  const core = cleanCorePrayer(point.prayer);
  return {
    ...point,
    prayer: `${divineName}, You see ${emotionalLead} while I carry this concern: ${concern}; ${core}, ${REQUIRED_PRAYER_ENDING}`,
  };
}
