import { REQUIRED_PRAYER_ENDING, SCRIPTURE_PRAYER_TEMPLATE_INSTRUCTION, type GeneratedPrayerSession, type PrayerMoment } from "./prayerGeneration";
import { getAlignedDivineName, withAlignedDivineName } from "./divineNames";
import type { PrayerTopic } from "./prayerTopics";

export type ScripturePrayerTemplate = {
  topic: string;
  instruction: string;
  scriptureReference: string;
  scriptureText: string;
  prayer: string;
};

const momentLabels: Record<PrayerMoment, string> = {
  morning: "Morning watch",
  evening: "Evening watch",
  midnight: "Midnight watch",
  anytime: "Anytime prayer",
};

const companionScriptures: Record<string, string> = {
  "Spiritual growth": "Colossians 1:10 · James 1:5",
  "Marriage & family": "Psalm 127:1 · Ephesians 4:32",
  "Healing & wholeness": "Psalm 147:3 · Isaiah 41:10",
  "Work & provision": "Psalm 90:17 · Proverbs 21:5",
  "Purpose & direction": "Proverbs 3:5–6 · James 1:5",
  "Protection & deliverance": "Psalm 121:7–8 · Psalm 46:1",
  "Breakthrough & restoration": "Isaiah 43:19 · Galatians 6:9",
  "Consecration & freedom": "Psalm 51:10 · 1 Corinthians 10:13",
};

export function prayerMomentLabel(moment: PrayerMoment) {
  return momentLabels[moment];
}

function topicPhrase(topic: PrayerTopic) {
  return topic.label.replace(/^\d+\.\s*/, "").toLowerCase();
}

export function getPrayerFocus(topic: PrayerTopic) {
  const phrase = topicPhrase(topic);
  const aliases: Array<[RegExp, string]> = [
    [/^power to obtain profitable employment$/, "employment"],
    [/^power to excel in examination$/, "examinations"],
    [/^power to retain$/, "retention"],
    [/^power to prosper$/, "prosperity"],
    [/^power for a new beginning$/, "a new beginning"],
    [/^power for multiple breakthroughs$/, "breakthrough"],
  ];
  const alias = aliases.find(([pattern]) => pattern.test(phrase));
  if (alias) return alias[1];

  const concise = phrase
    .replace(/^prayer\s+for\s+/, "")
    .replace(/^power\s+to\s+/, "")
    .replace(/^power\s+for\s+/, "")
    .replace(/^you\s+shall\s+be\s+/, "")
    .replace(/^you\s+(?:are|will|have)\s+/, "")
    .replace(/^i\s+shall\s+be\s+/, "")
    .replace(/^i\s+shall\s+not\s+be\s+/, "")
    .replace(/^let\s+the\s+god\s+of\s+/, "")
    .replace(/^(power\s+)?against\s+/, "")
    .replace(/^(for|to)\s+/, "")
    .replace(/^the\s+spirit\s+of\s+/, "")
    .replace(/^the\s+/, "");
  const focusWords = concise.trim().split(/\s+/).filter(word => word.length > 2 && !["and", "are", "for", "from", "have", "into", "my", "not", "of", "the", "upon", "will", "with", "you", "your"].includes(word));
  return focusWords.slice(0, 3).join(" ") || concise.trim().split(/\s+/).slice(0, 3).join(" ");
}

export function buildScripturePrayerTemplate(topic: PrayerTopic, prayer: string): ScripturePrayerTemplate {
  return {
    topic: `${topic.sourceNumber}. ${topic.label}`,
    instruction: SCRIPTURE_PRAYER_TEMPLATE_INSTRUCTION,
    scriptureReference: topic.scripture,
    scriptureText: topic.verse,
    prayer,
  };
}

export function formatScripturePrayerTemplate(template: ScripturePrayerTemplate) {
  return [
    template.topic,
    template.instruction,
    `Scripture: ${template.scriptureReference} — “${template.scriptureText}”`,
    `Prayer: ${template.prayer}`,
  ].join("\n");
}

function personalConcern(situation: string) {
  const concise = situation.trim().replace(/\s+/g, " ").slice(0, 260);
  return concise
    ? `God sees the concern you named: “${concise}” You do not have to carry it alone.`
    : "God sees the burden beneath this prayer and welcomes you to bring it honestly before Him.";
}

function momentLead(moment: PrayerMoment) {
  if (moment === "morning") return "order my steps today";
  if (moment === "evening") return "carry the burdens I cannot carry tonight";
  if (moment === "midnight") return "keep my heart steady through this night";
  return "lead me in the next faithful step";
}

function categoryPoints(topic: PrayerTopic, focus: string) {
  switch (topic.category) {
    case "Work & provision":
      return [
        `Father, bless my work in ${focus}, open the right opportunities, and make me diligent, ${REQUIRED_PRAYER_ENDING}`,
        `O Lord, guide my choices in ${focus} and give me wisdom to use every opportunity well, ${REQUIRED_PRAYER_ENDING}`,
      ];
    case "Marriage & family":
      return [
        `Father, heal the hurt around ${focus} and help my family speak honestly, listen well, and walk in peace, ${REQUIRED_PRAYER_ENDING}`,
        `O Lord, guide me in this ${focus} burden and give me humble words that build trust, ${REQUIRED_PRAYER_ENDING}`,
      ];
    case "Healing & wholeness":
      return [
        `Father, strengthen my body and mind in ${focus}, renew my hope, and guide me to wise care, ${REQUIRED_PRAYER_ENDING}`,
        `O Lord, meet me in this pain around ${focus} and give me courage for each step, ${REQUIRED_PRAYER_ENDING}`,
      ];
    case "Purpose & direction":
      return [
        `Father, close wrong doors around ${focus}, open the right path, and give me courage to obey, ${REQUIRED_PRAYER_ENDING}`,
        `O Lord, clear my confusion about ${focus} and show me the next wise step, ${REQUIRED_PRAYER_ENDING}`,
      ];
    case "Protection & deliverance":
      return [
        `Father, cover my mind, home, and future in ${focus}; let fear lose its hold on me, ${REQUIRED_PRAYER_ENDING}`,
        `O Lord, break the pattern feeding my fear around ${focus} and steady me in Your truth, ${REQUIRED_PRAYER_ENDING}`,
      ];
    case "Breakthrough & restoration":
      return [
        `Father, restore my hope in ${focus}, open the right door, and move me into faithful progress, ${REQUIRED_PRAYER_ENDING}`,
        `O Lord, break discouragement around ${focus}, renew my strength, and help me see what You are opening, ${REQUIRED_PRAYER_ENDING}`,
      ];
    case "Consecration & freedom":
      return [
        `Father, break the grip of ${focus}, cleanse my heart, and lead me into lasting freedom, ${REQUIRED_PRAYER_ENDING}`,
        `O Lord, show me where ${focus} weakens me and help me build new habits, ${REQUIRED_PRAYER_ENDING}`,
      ];
    default:
      return [
        `Father, deepen my hunger for You through ${focus} and help me stay faithful in prayer, ${REQUIRED_PRAYER_ENDING}`,
        `O Lord, guide me in ${focus} and give me grace to obey Your Word today, ${REQUIRED_PRAYER_ENDING}`,
      ];
  }
}

function categoryPrayerPoints(topic: PrayerTopic, moment: PrayerMoment) {
  const focus = getPrayerFocus(topic);
  const burden = topic.category === "Spiritual growth"
    ? focus === "spiritual growth" ? "my spiritual growth" : `my spiritual growth through ${focus}`
    : focus === "employment" ? "my job search" : `my journey with ${focus}`;
  const [restoration, intervention] = categoryPoints(topic, focus);
  const openingPrayer = focus === "employment"
    ? `Father, take control of my job search and lead me to the right employment, ${REQUIRED_PRAYER_ENDING}`
    : `Father, take control of ${burden} and show me the way forward, ${REQUIRED_PRAYER_ENDING}`;

  const points = [
    openingPrayer,
    `Every pattern keeping me stuck in ${focus}, lose your hold and strengthen my faith, ${REQUIRED_PRAYER_ENDING}`,
    `Father, break every hindrance in ${focus} and lead me into wise, peaceful progress, ${REQUIRED_PRAYER_ENDING}`,
    restoration,
    intervention,
    `Father, give me courage in ${focus} and help me take my next faithful step, ${REQUIRED_PRAYER_ENDING}`,
    `I declare peace and progress in ${focus}; Jesus, lead me forward with wisdom, ${REQUIRED_PRAYER_ENDING}`,
  ];
  return points.map((prayer, index) => withAlignedDivineName(prayer, getAlignedDivineName(topic, index + 1, moment)));
}

export function buildAdditionalPrayerPoints(topic: PrayerTopic, situation: string, moment: PrayerMoment, existingPointCount = 0) {
  const focus = getPrayerFocus(topic);
  const round = Math.floor(existingPointCount / 7) + 1;
  const emphasis = ["endurance", "wisdom", "hope"][round % 3];

  const points = [
    `Father, take control of my struggle with ${focus} and lift the pressure I feel, ${REQUIRED_PRAYER_ENDING}`,
    `Every delay in ${focus}, lose your hold and lead me into progress at the right time, ${REQUIRED_PRAYER_ENDING}`,
    `O Lord, guide my decisions in ${focus} and show me the next wise step, ${REQUIRED_PRAYER_ENDING}`,
    `Father, restore my strength in ${focus} and replace discouragement with ${emphasis}, ${REQUIRED_PRAYER_ENDING}`,
    `Let the right door open in ${focus}, and help me use every opportunity well, ${REQUIRED_PRAYER_ENDING}`,
    `Father, help me act wisely in ${focus} and keep my heart steady in Your peace, ${REQUIRED_PRAYER_ENDING}`,
    `I declare forward movement in ${focus}; Jesus, keep me faithful and ready for what is next, ${REQUIRED_PRAYER_ENDING}`,
  ];
  return points.map((prayer, index) => withAlignedDivineName(prayer, getAlignedDivineName(topic, existingPointCount + index + 1, moment)));
}

export function buildPrayerSession(topic: PrayerTopic, situation: string, moment: PrayerMoment = "anytime"): GeneratedPrayerSession {
  const phrase = topicPhrase(topic);
  const scriptureReferences = companionScriptures[topic.category] ?? `${topic.scripture} · Psalm 46:1`;

  return {
    prayerTitle: `A prayer for ${phrase}`,
    theme: topic.label,
    prayerMoment: moment,
    emotionalConnection: personalConcern(situation),
    scriptureText: topic.verse,
    openingWorship: withAlignedDivineName(`Lord Jesus, You are faithful and near, and I trust You to lead me, ${REQUIRED_PRAYER_ENDING}`, getAlignedDivineName(topic, 1, moment)),
    mainPrayer: withAlignedDivineName(`Father, I bring this concern before You and ask You to ${momentLead(moment)}, ${REQUIRED_PRAYER_ENDING}`, getAlignedDivineName(topic, 2, moment)),
    prayerPoints: categoryPrayerPoints(topic, moment),
    declarations: [
      "God is with me, and I will not give this burden to fear.",
      "By Christ’s grace, I will take the next wise and faithful step.",
    ],
    reflection: `${topic.introduction} Pause and name one practical step you can take with faith today.`,
    thanksgiving: `Thank You, ${getAlignedDivineName(topic, 3, moment)}, for seeing me, staying near, and giving me grace for today, ${REQUIRED_PRAYER_ENDING}`,
    closingPrayer: withAlignedDivineName(`Lord, guard my heart, guide my choices, and help me walk forward in faith, ${REQUIRED_PRAYER_ENDING}`, getAlignedDivineName(topic, 4, moment)),
    scriptureReferences: [topic.scripture, scriptureReferences.split(" · ")[1] ?? "Psalm 46:1"],
  };
}
