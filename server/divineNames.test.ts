import { describe, expect, it } from "vitest";
import { divineNames, getAlignedDivineName, withAlignedDivineName } from "../shared/divineNames";
import { prayerMoments } from "../shared/prayerGeneration";
import { allPrayerTopics } from "../shared/prayerTopics";
import { prayerLibrary } from "../shared/prayerLibrary";
import { personalizePrayerPoint } from "../shared/prayerPersonalization";
import { buildAdditionalPrayerPoints, buildPrayerSession } from "../shared/prayerSession";

const sourcePrayer = "Father, in the name of Jesus, I bring spiritual growth before You. Let Your light shine on every part of my life.";

describe("aligned divine names", () => {
  it("selects a supplied, topic-aligned name for every topic and prayer moment", () => {
    for (const topic of allPrayerTopics) {
      for (const moment of prayerMoments) {
        const name = getAlignedDivineName(topic, 8, moment);
        expect(divineNames).toContain(name);
        expect(name).not.toBe("Father");
      }
    }
  });

  it("replaces a generic opening without changing the prayer request", () => {
    const name = getAlignedDivineName(allPrayerTopics[0]!, 8, "anytime");
    const prayer = withAlignedDivineName(sourcePrayer, name);

    expect(prayer).toBe(`${name}, in the name of Jesus, I bring spiritual growth before You. Let Your light shine on every part of my life.`);
    expect(prayer).not.toMatch(/^Father,/i);
  });

  it("applies aligned names to guided-session and follow-up prayers", () => {
    const topic = allPrayerTopics.find(item => item.id === "power-to-obtain-profitable-employment")!;
    const session = buildPrayerSession(topic, "I need work that can support my family.", "morning");
    const more = buildAdditionalPrayerPoints(topic, "I need work that can support my family.", "morning", 7);
    const prayers = [session.openingWorship, session.mainPrayer, ...session.prayerPoints, session.thanksgiving, session.closingPrayer, ...more];

    expect(prayers.every(prayer => divineNames.some(name => prayer.startsWith(`${name},`) || prayer.startsWith(`Thank You, ${name},`)))).toBe(true);
    expect(prayers.every(prayer => !prayer.startsWith("Father,"))).toBe(true);
  });

  it("replaces generic Father openings across every rendered library point", () => {
    const renderedPoints = prayerLibrary.topics.flatMap(libraryTopic => {
      const topic = allPrayerTopics.find(item => item.id === libraryTopic.topicId)!;
      return libraryTopic.points.map(point => ({ point, prayer: personalizePrayerPoint(point, topic, "I need God to guide me.", "anytime").prayer }));
    });
    const prayers = renderedPoints.filter(({ point }) => point.origin !== "exact_attached_source" && point.origin !== "exact_attached_spiritual_warfare_source" && point.origin !== "exact_attached_battle_source" && point.origin !== "exact_30_day_watchman_source").map(({ prayer }) => prayer);

    expect(renderedPoints).toHaveLength(6_478);
    expect(prayers.every(prayer => divineNames.some(name => prayer.startsWith(`${name},`)))).toBe(true);
    expect(prayers.some(prayer => /^Father,/i.test(prayer))).toBe(false);
  });
});
