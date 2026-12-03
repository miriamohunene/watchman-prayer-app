import { describe, expect, it } from "vitest";
import { allPrayerTopics } from "../shared/prayerTopics";
import { PRAYER_BATCH_SIZE, PRAYER_REWRITE_RULES, REQUIRED_PRAYER_ENDING, SCRIPTURE_PRAYER_TEMPLATE_INSTRUCTION } from "../shared/prayerGeneration";
import { buildAdditionalPrayerPoints, buildPrayerSession, buildScripturePrayerTemplate, formatScripturePrayerTemplate } from "../shared/prayerSession";
import { createPrayerFallback, createPrompt, hashPrayerContent, isSingleSentencePrayer, normalizePrayerContent, parsePrayerPayload, prayerSimilarity, validateGeneratedPayload, validatePrayerPoints } from "./prayerGeneration";

const topic = allPrayerTopics.find(item => item.id === "power-against-the-spirit-of-fear")!;
const examinationTopic = allPrayerTopics.find(item => item.id === "power-to-excel-in-examination")!;

function validPoint(index: number) {
  return `Father, concerning my fear in this situation, confront spirit fear concern number ${index} with Your truth, steady my heart, and teach me courageous obedience today, ${REQUIRED_PRAYER_ENDING}`;
}

describe("topic-specific prayer validation", () => {
  it("normalizes punctuation and capitalization before hashing", () => {
    expect(normalizePrayerContent(" Father’s PEACE! ")).toBe("fathers peace");
    expect(hashPrayerContent("Father's peace.")).toBe(hashPrayerContent("FATHERS   PEACE"));
  });

  it("detects near-identical prayers and distinguishes meaningfully different ones", () => {
    expect(prayerSimilarity(
      "Father, remove fear from my heart and give me courage in the name of Jesus.",
      "Father remove fear from my heart, and give me courage in the name of Jesus!",
    )).toBeGreaterThanOrEqual(0.78);
    expect(prayerSimilarity(
      "Father, remove fear from my heart and give me courage in the name of Jesus.",
      "Holy Spirit, teach me to forgive my family and speak with patient love today.",
    )).toBeLessThan(0.5);
  });

  it("accepts one valid batch of concise topic-specific points", () => {
    const points = Array.from({ length: PRAYER_BATCH_SIZE }, (_, index) => validPoint(index + 1));
    expect(validatePrayerPoints(points, topic, [])).toEqual([]);
  });

  it("accepts a meaningful word variant of the selected topic", () => {
    const points = Array.from({ length: PRAYER_BATCH_SIZE }, (_, index) =>
      `Father, guide my examination preparation number ${index + 1}, steady my mind, strengthen my understanding, and help me serve You faithfully, ${REQUIRED_PRAYER_ENDING}`,
    );
    expect(validatePrayerPoints(points, examinationTopic, [])).toEqual([]);
  });

  it("rejects wrong batch sizes, duplicate history, off-topic opening points, and invalid endings", () => {
    const points = Array.from({ length: PRAYER_BATCH_SIZE - 1 }, (_, index) => validPoint(index + 1));
    points[0] = "Father, please bless my business with sales and customers today because I need financial provision and success right now.";
    const issues = validatePrayerPoints(points, topic, [validPoint(2)]);
    expect(issues.some(issue => issue.includes(`Expected ${PRAYER_BATCH_SIZE}`))).toBe(true);
    expect(issues.some(issue => issue.includes("must end"))).toBe(true);
    expect(issues.some(issue => issue.includes("does not clearly identify"))).toBe(true);
    expect(issues.some(issue => issue.includes("repeats an existing"))).toBe(true);
  });

  it("rejects a near-duplicate against prior personalized prayer points", () => {
    const points = Array.from({ length: PRAYER_BATCH_SIZE }, (_, index) => validPoint(index + 1));
    const prior = `Father, concerning my fear in this situation, confront spirit fear concern number 1 with Your truth, steady my heart, and teach me courageous obedience today, ${REQUIRED_PRAYER_ENDING}`;
    points[0] = `Father, concerning my fear in this situation, confront the spirit of fear in my heart with Your truth, steady me, and teach me brave obedience today, ${REQUIRED_PRAYER_ENDING}`;

    const issues = validatePrayerPoints(points, topic, [prior]);
    expect(issues.some(issue => issue.includes("too similar"))).toBe(true);
  });

  it("requires broad topical coverage across a generated batch", () => {
    const points = Array.from({ length: PRAYER_BATCH_SIZE }, (_, index) =>
      `Father, guide my examination concern number ${index + 1} with Your truth, steady my mind, and teach me diligent study today, ${REQUIRED_PRAYER_ENDING}`,
    );
    points.splice(2, 3,
      `Father, teach me patient love in my relationships and help my words reflect the kindness of Christ today, ${REQUIRED_PRAYER_ENDING}`,
      `Lord, give my family unity and wisdom for decisions that honor You and bless our home today, ${REQUIRED_PRAYER_ENDING}`,
      `Jesus, help me work faithfully, steward my time well, and serve people with integrity and grace today, ${REQUIRED_PRAYER_ENDING}`,
    );
    const issues = validatePrayerPoints(points, examinationTopic, []);
    expect(issues.some(issue => issue.includes("At least 5"))).toBe(true);
  });

  it("builds a personal life-situation prompt using only recent uniqueness context", () => {
    const usedPoints = Array.from({ length: 20 }, (_, index) => `Previous fear prayer ${index + 1}, ${REQUIRED_PRAYER_ENDING}`);
    const initialPrompt = createPrompt(topic, {
      profileKey: "b5ceef2b-a3d6-4619-a4af-43e963132f91",
      topicId: topic.id,
      mode: "initial",
      situation: "I am afraid I may lose my job and disappoint my family.",
      prayerMoment: "morning",
      existingPoints: [],
    }, usedPoints, []);
    const morePrompt = createPrompt(topic, {
      profileKey: "b5ceef2b-a3d6-4619-a4af-43e963132f91",
      topicId: topic.id,
      mode: "more",
      situation: "I am afraid I may lose my job and disappoint my family.",
      prayerMoment: "midnight",
      existingPoints: [],
    }, usedPoints, []);

    expect(initialPrompt).toContain("I am afraid I may lose my job and disappoint my family.");
    expect(initialPrompt).toContain("APPLY EVERY RULE TO EVERY PRAYER POINT");
    expect(initialPrompt).toContain("short, clear, natural, and easy to understand");
    expect(initialPrompt).toContain("simple everyday words");
    expect(initialPrompt).toContain("only source of ideas");
    expect(initialPrompt).toContain("Let the points connect");
    expect(initialPrompt).toContain(`End each point exactly: ${REQUIRED_PRAYER_ENDING}`);
    expect(PRAYER_REWRITE_RULES).toHaveLength(10);
    PRAYER_REWRITE_RULES.forEach(rule => expect(initialPrompt).toContain(rule));
    expect(morePrompt).toContain("Previous fear prayer 20");
    expect(morePrompt).not.toContain("Previous fear prayer 1,");
  });

  it("creates an immediate devotional frame that includes the person’s stated life concern", () => {
    const session = buildPrayerSession(topic, "I am worried about losing my job and disappointing my family.", "midnight");

    expect(session.emotionalConnection).toContain("losing my job");
    expect(session.theme).toBe(topic.label);
    expect(session.prayerMoment).toBe("midnight");
    expect(session.prayerPoints).toHaveLength(PRAYER_BATCH_SIZE);
    expect(session.prayerPoints.every(point => point.endsWith(REQUIRED_PRAYER_ENDING))).toBe(true);
    expect(session.prayerPoints.every(isSingleSentencePrayer)).toBe(true);
    expect(session.prayerPoints.every(point => /\b(my|me|i)\b/i.test(point))).toBe(true);
    expect(session.prayerPoints.every(point => point.trim().split(/\s+/).length <= 30)).toBe(true);
    expect(session.prayerPoints[0]).toContain("take control");
    expect(session.prayerPoints[2]).toContain("break every hindrance");
    expect(session.prayerPoints.at(-1)).toContain("I declare");
    expect(validatePrayerPoints(session.prayerPoints, topic, [])).toEqual([]);
    expect(session.declarations).toHaveLength(2);
    expect(session.scriptureText).toBe(topic.verse);
    expect(session.thanksgiving).toContain("Thank You");
    expect([session.openingWorship, session.mainPrayer, session.thanksgiving, session.closingPrayer].every(prayer => prayer.endsWith(REQUIRED_PRAYER_ENDING))).toBe(true);
  });

  it("formats every prayer point as the attached topic, Scripture, and prayer template", () => {
    for (const catalogTopic of allPrayerTopics) {
      const prayer = buildPrayerSession(catalogTopic, "I need God to help me today.").prayerPoints[0];
      const template = buildScripturePrayerTemplate(catalogTopic, prayer);
      const formatted = formatScripturePrayerTemplate(template);

      expect(template.topic).toBe(`${catalogTopic.sourceNumber}. ${catalogTopic.label}`);
      expect(template.instruction).toBe(SCRIPTURE_PRAYER_TEMPLATE_INSTRUCTION);
      expect(template.scriptureReference).toBe(catalogTopic.scripture);
      expect(template.scriptureText).toBe(catalogTopic.verse);
      expect(template.prayer).toBe(prayer);
      expect(formatted).toContain(`Scripture: ${catalogTopic.scripture}`);
      expect(formatted).toContain(`Prayer: ${prayer}`);
    }
  });

  it("creates a distinct follow-up set when a model draft cannot pass validation", () => {
    const firstSet = buildPrayerSession(topic, "I am worried about losing my job and disappointing my family.", "midnight").prayerPoints;
    const additionalSet = buildAdditionalPrayerPoints(topic, "I am worried about losing my job and disappointing my family.", "midnight", firstSet.length);

    expect(additionalSet).toHaveLength(PRAYER_BATCH_SIZE);
    expect(validatePrayerPoints(additionalSet, topic, firstSet)).toEqual([]);
  });

  it("keeps fallback guides concise and topic-specific for every catalog topic", () => {
    const situation = "I need God to guide my next step and restore my courage.";

    for (const catalogTopic of allPrayerTopics) {
      const initial = buildPrayerSession(catalogTopic, situation, "anytime").prayerPoints;
      const additional = buildAdditionalPrayerPoints(catalogTopic, situation, "anytime", initial.length);

      expect(initial.every(point => {
        const words = point.trim().split(/\s+/).length;
        return words >= 12 && words <= 30 && isSingleSentencePrayer(point);
      }), catalogTopic.label).toBe(true);
      expect(additional.every(point => {
        const words = point.trim().split(/\s+/).length;
        return words >= 12 && words <= 30 && isSingleSentencePrayer(point);
      }), catalogTopic.label).toBe(true);
      expect(validatePrayerPoints(initial, catalogTopic, []), catalogTopic.label).toEqual([]);
      expect(validatePrayerPoints(additional, catalogTopic, initial), catalogTopic.label).toEqual([]);
    }
  });

  it("returns a complete fallback result instead of a rejected-batch error", () => {
    const initial = createPrayerFallback(topic, {
      profileKey: "b5ceef2b-a3d6-4619-a4af-43e963132f91",
      topicId: topic.id,
      mode: "initial",
      situation: "I am anxious about bills and disappointing my family.",
      prayerMoment: "evening",
      existingPoints: [],
    });
    const more = createPrayerFallback(topic, {
      profileKey: "b5ceef2b-a3d6-4619-a4af-43e963132f91",
      topicId: topic.id,
      mode: "more",
      situation: "I am anxious about bills and disappointing my family.",
      prayerMoment: "evening",
      existingPoints: initial.prayerPoints,
    });

    expect(initial.fallback).toBe(true);
    expect(initial.session?.prayerPoints).toEqual(initial.prayerPoints);
    expect(validatePrayerPoints(initial.prayerPoints, topic, [])).toEqual([]);
    expect(more.fallback).toBe(true);
    expect(validatePrayerPoints(more.prayerPoints, topic, initial.prayerPoints)).toEqual([]);
  });

  it("accepts compact plain-JSON prayer output without a provider JSON mode", () => {
    const raw = JSON.stringify({ prayerPoints: Array.from({ length: PRAYER_BATCH_SIZE }, (_, index) => validPoint(index + 1)) });
    const payload = validateGeneratedPayload(parsePrayerPayload(raw));

    expect(payload.prayerPoints).toHaveLength(PRAYER_BATCH_SIZE);
  });

  it("rejects prayer points that exceed the concise personalized length limit", () => {
    const points = Array.from({ length: PRAYER_BATCH_SIZE }, (_, index) => validPoint(index + 1));
    points[0] = `Father, ${Array.from({ length: 36 }, () => "fear").join(" ")}, keep my heart steady ${REQUIRED_PRAYER_ENDING}`;

    const issues = validatePrayerPoints(points, topic, []);
    expect(issues.some(issue => issue.includes("12–30 words"))).toBe(true);
  });

  it("rejects a prayer point with an extra sentence before the required ending", () => {
    const points = Array.from({ length: PRAYER_BATCH_SIZE }, (_, index) => validPoint(index + 1));
    points[0] = `Father, take control of my fear and give me courage today. Help me trust You, ${REQUIRED_PRAYER_ENDING}`;

    const issues = validatePrayerPoints(points, topic, []);
    expect(isSingleSentencePrayer(points[0])).toBe(false);
    expect(issues.some(issue => issue.includes("must be one sentence"))).toBe(true);
  });
});
