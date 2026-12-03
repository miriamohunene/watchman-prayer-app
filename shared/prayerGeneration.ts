import { z } from "zod";

export const PRAYER_BATCH_SIZE = 7;
export const MAX_PRAYERS_PER_TOPIC = 30;
export const PRAYER_MODEL = "gpt-5-mini";
export const PRAYER_POINT_MIN_WORDS = 12;
export const PRAYER_POINT_MAX_WORDS = 30;
export const REQUIRED_PRAYER_ENDING = "in Jesus’ name. Amen.";
export const SCRIPTURE_PRAYER_TEMPLATE_INSTRUCTION = "Read the Scripture, meditate briefly on it, then pray the corresponding prayer point boldly in faith.";
export const PRAYER_REWRITE_RULES = [
  "Keep the original meaning and purpose of the prayer.",
  "Make every prayer short, clear, natural, and easy to understand.",
  "Make each prayer easy to pray aloud and easy to remember.",
  "Use simple everyday words; avoid complicated, religious, or overly formal language.",
  "Keep only the core request and faith-filled message; remove repetition and unnecessary words.",
  "Write one sentence whenever possible, with no extra sentence before the required ending.",
  "Make the wording personal, sincere, and faith-filled without sounding exaggerated or artificial.",
  "Do not add new ideas that are not in the selected topic or the person's stated situation.",
  "Preserve the biblical meaning of the prayer.",
  `End naturally with “${REQUIRED_PRAYER_ENDING}”`,
] as const;
export const prayerMoments = ["morning", "evening", "midnight", "anytime"] as const;
export type PrayerMoment = (typeof prayerMoments)[number];

export const prayerGenerationInput = z.object({
  profileKey: z.string().uuid(),
  topicId: z.string().min(1).max(191),
  mode: z.enum(["initial", "more"]),
  situation: z.string().trim().max(600).default(""),
  prayerMoment: z.enum(prayerMoments).default("anytime"),
  existingPoints: z.array(z.string().min(1).max(500)).max(100).default([]),
});

export type PrayerGenerationInput = z.infer<typeof prayerGenerationInput>;

export type GeneratedPrayerSession = {
  prayerTitle: string;
  theme: string;
  prayerMoment: PrayerMoment;
  emotionalConnection: string;
  scriptureText: string;
  openingWorship: string;
  mainPrayer: string;
  prayerPoints: string[];
  declarations: string[];
  reflection: string;
  thanksgiving: string;
  closingPrayer: string;
  scriptureReferences: string[];
};

export type PrayerLibraryPoint = {
  id: string;
  order: number;
  title: string;
  scriptureReference: string;
  scriptureText: string;
  prayer: string;
  /** Tracks imported rewrites separately from WatchMan's original and companion points. */
  origin?: "exact_docx_source" | "rewritten_docx_source" | "watchman_template" | "attached_text_source" | "exact_attached_source" | "exact_attached_spiritual_warfare_source" | "exact_attached_battle_source" | "exact_30_day_watchman_source";
};

export type PrayerGenerationResult = {
  mode: "initial" | "more";
  topicId: string;
  prayerPoints: string[];
  pointDetails: PrayerLibraryPoint[];
  totalAvailable: number;
  session: GeneratedPrayerSession | null;
  fallback: boolean;
};
