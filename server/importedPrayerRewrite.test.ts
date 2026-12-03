import { describe, expect, it } from "vitest";
import { importedPrayerLibraryTopics } from "../shared/importedPrayerLibrary";

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function sentenceCount(value: string) {
  return value.trim().split(/(?<=[.!?])\s+(?=[A-Z“])/).filter(Boolean).length;
}

describe("rewritten imported prayer library", () => {
  it("retains 113 topics and exactly 2,599 concise rewritten prayer points", () => {
    const points = importedPrayerLibraryTopics.flatMap(topic => topic.points);
    expect(importedPrayerLibraryTopics).toHaveLength(113);
    expect(importedPrayerLibraryTopics.every(topic => topic.points.length === 23)).toBe(true);
    expect(points).toHaveLength(2_599);
    expect(points.every(point => point.origin === "rewritten_docx_source")).toBe(true);
    expect(points.every(point => point.prayer.trim().split(/\s+/).length >= 10 && point.prayer.trim().split(/\s+/).length <= 52)).toBe(true);
    expect(points.every(point => sentenceCount(point.prayer) <= 2 && /[.!?]$/.test(point.prayer.trim()))).toBe(true);
    expect(new Set(points.map(point => normalize(point.prayer))).size).toBe(points.length);
  });

  it("keeps references in the Scripture fields, not inside the rewritten prayer text", () => {
    const points = importedPrayerLibraryTopics.flatMap(topic => topic.points);
    expect(points.every(point => point.scriptureReference.trim().length > 0 && point.scriptureText.trim().length > 0)).toBe(true);
    expect(points.every(point => !/\b(?:scripture|psalm|proverbs|isaiah|jeremiah|romans|ephesians|corinthians)\s*\d/i.test(point.prayer))).toBe(true);
  });

  it("does not retain the rejected repeated personal-opening formulas", () => {
    const points = importedPrayerLibraryTopics.flatMap(topic => topic.points.map(point => point.prayer));
    const rejected = ["you see the ache in my heart", "i come before you", "lord you know", "father i ask you", "shine your light on every area", "align me with your perfect will", "pattern influence habit or circumstance"];
    for (const phrase of rejected) expect(points.some(prayer => normalize(prayer).includes(phrase))).toBe(false);
  });
});
