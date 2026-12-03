import { describe, expect, it } from "vitest";
import { PRAYER_BATCH_SIZE } from "../shared/prayerGeneration";
import { attachedDocxPrayerTopics } from "../shared/attachedDocxPrayerLibrary";
import { attachedPart1To113 } from "../shared/attachedPart1To113";
import { attachedPart4Topics114To216 } from "../shared/attachedPart4Topics114To216";
import { attachedTopics4To6 } from "../shared/attachedTopics4To6";
import { prayerLibrary } from "../shared/prayerLibrary";
import { allPrayerTopics } from "../shared/prayerTopics";
import { generateAuditedPrayerLibraryResult } from "./prayerLibrary";

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const sourceFor = (number: number) => number >= 4 && number <= 6
  ? attachedTopics4To6[number - 4]!
  : attachedPart1To113.find(topic => topic.sourceNumber === number)!;

describe("partial exact DOCX replacement for Watchman topics", () => {
  it("replaces Topics 1–3 and 7–113 exactly and preserves the full library shape", () => {
    expect(attachedPart1To113).toHaveLength(110);
    expect(attachedPart1To113.flatMap(topic => topic.points)).toHaveLength(3_300);
    expect(prayerLibrary.topics).toHaveLength(216);
    expect(allPrayerTopics).toHaveLength(216);
    expect(prayerLibrary.topics.slice(0, 113).every(topic => topic.points.length === 30)).toBe(true);
    expect(prayerLibrary.topics.slice(113).map(topic => topic.points.length)).toContain(29);
    expect(prayerLibrary.topics.flatMap(topic => topic.points)).toHaveLength(6_478);

    for (let number = 1; number <= 113; number += 1) {
      const source = sourceFor(number);
      const actual = prayerLibrary.topics[number - 1]!;
      const catalog = allPrayerTopics[number - 1]!;
      expect(actual.topicNumber).toBe(number);
      expect(actual.topicLabel).toBe(source.topicLabel);
      expect(actual.topicId).toBe(slugify(source.topicLabel));
      expect(catalog.label).toBe(source.topicLabel);
      source.points.forEach((sourcePoint, index) => {
        const point = actual.points[index]!;
        expect(point.order).toBe(sourcePoint.order);
        expect(point.prayer).toBe(sourcePoint.prayer);
        expect(point.scriptureReference).toBe(sourcePoint.scriptureReference);
        expect(point.scriptureText).toBe(sourcePoint.scriptureText);
        expect(point.origin).toBe("exact_attached_source");
      });
    }
  });

  it("replaces Topics 4–6 exactly from the supplied DOCX", () => {
    expect(attachedTopics4To6).toHaveLength(3);
    expect(attachedTopics4To6.flatMap(topic => topic.points)).toHaveLength(90);
    for (const source of attachedTopics4To6) {
      const actual = prayerLibrary.topics[source.sourceNumber - 1]!;
      const catalog = allPrayerTopics[source.sourceNumber - 1]!;
      expect(actual.topicNumber).toBe(source.sourceNumber);
      expect(actual.topicLabel).toBe(source.topicLabel);
      expect(catalog.label).toBe(source.topicLabel);
      expect(actual.points).toHaveLength(30);
      expect(source.points.every(point => point.scriptureText.length > 0)).toBe(true);
      source.points.forEach((sourcePoint, index) => {
        const point = actual.points[index]!;
        expect(point.order).toBe(sourcePoint.order);
        expect(point.prayer).toBe(sourcePoint.prayer);
        expect(point.scriptureReference).toBe(sourcePoint.scriptureReference);
        expect(point.scriptureText).toBe(sourcePoint.scriptureText);
        expect(point.origin).toBe("exact_attached_source");
      });
    }
  });

  it("replaces Topics 114–216 exactly from the supplied Part 4 archive", () => {
    expect(attachedPart4Topics114To216).toHaveLength(103);
    expect(attachedPart4Topics114To216.flatMap(topic => topic.points)).toHaveLength(3_088);
    for (const source of attachedPart4Topics114To216) {
      const actual = prayerLibrary.topics[source.sourceNumber - 1]!;
      expect(actual.topicNumber).toBe(source.sourceNumber);
      expect(actual.topicLabel).toBe(source.topicLabel);
      expect(actual.points).toHaveLength(source.points.length);
      source.points.forEach((sourcePoint, index) => {
        const point = actual.points[index]!;
        expect(point.order).toBe(sourcePoint.order);
        expect(point.prayer).toBe(sourcePoint.prayer);
        expect(point.scriptureReference).toBe(sourcePoint.scriptureReference);
        expect(point.scriptureText).toBe(sourcePoint.scriptureText);
        expect(point.origin).toBe("exact_attached_source");
      });
    }
  });

  it("serves an imported point unchanged through seven-point batches", () => {
    const source = attachedPart1To113[0]!;
    const input = {
      profileKey: "b5ceef2b-a3d6-4619-a4af-43e963132f91",
      topicId: slugify(source.topicLabel),
      situation: "",
      prayerMoment: "anytime" as const,
      existingPoints: [],
    };
    const initial = generateAuditedPrayerLibraryResult({ ...input, mode: "initial" });
    expect(initial.pointDetails).toHaveLength(PRAYER_BATCH_SIZE);
    expect(initial.pointDetails.map(point => point.prayer)).toEqual(source.points.slice(0, PRAYER_BATCH_SIZE).map(point => point.prayer));
    expect(initial.pointDetails.map(point => point.scriptureReference)).toEqual(source.points.slice(0, PRAYER_BATCH_SIZE).map(point => point.scriptureReference));
  });
});
