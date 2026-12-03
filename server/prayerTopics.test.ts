import { describe, expect, it } from "vitest";
import { attachedPart1To113 } from "../shared/attachedPart1To113";
import { attachedTopics4To6 } from "../shared/attachedTopics4To6";
import { allPrayerTopics } from "../shared/prayerTopics";

const sourceFor = (number: number) => number >= 4 && number <= 6
  ? attachedTopics4To6[number - 4]!
  : attachedPart1To113.find(topic => topic.sourceNumber === number)!;

describe("The Watchman partial DOCX prayer-topic catalog", () => {
  it("keeps all 216 topic identities in order", () => {
    expect(allPrayerTopics).toHaveLength(216);
    expect(allPrayerTopics.map(topic => topic.sourceNumber)).toEqual(Array.from({ length: 216 }, (_, index) => index + 1));
    expect(new Set(allPrayerTopics.map(topic => topic.id)).size).toBe(216);
    for (let number = 1; number <= 113; number += 1) {
      expect(allPrayerTopics[number - 1]!.label).toBe(sourceFor(number).topicLabel);
    }
  });

  it("uses the supplied first Scripture metadata for imported topics", () => {
    expect(attachedPart1To113).toHaveLength(110);
    for (const source of attachedPart1To113) {
      const topic = allPrayerTopics[source.sourceNumber - 1]!;
      expect(topic.scripture).toBe(source.points[0]!.scriptureReference);
      expect(topic.verse).toBe(source.points[0]!.scriptureText);
      expect(topic.introduction.length).toBeGreaterThan(0);
      expect(topic.keywords.length).toBeGreaterThan(0);
    }
  });
});
