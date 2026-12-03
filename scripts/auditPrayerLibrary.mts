import { REQUIRED_PRAYER_ENDING } from "../shared/prayerGeneration";
import {
  consolidatedPrayerPointCount,
  existingPrayerPointCount,
  existingPrayerTopicCount,
  prayerLibrary,
  sourcePrayerPointCount,
  sourcePrayerTopicCount,
} from "../shared/prayerLibrary";
import { importedPrayerLibraryTopics } from "../shared/importedPrayerLibrary";
import { allPrayerTopics } from "../shared/prayerTopics";
import { attachedAdditionalPrayerTopics } from "../shared/attachedAdditionalPrayerTopics";
import { attachedFeaturedPrayerTopics } from "../shared/attachedFeaturedPrayerTopics";
import { attachedSpiritualWarfareTopics } from "../shared/attachedSpiritualWarfareTopics";
import { attachedMfmPrayerBattleTopics } from "../shared/attachedMfmPrayerBattle1200";

type Point = { id: string; order: number; title: string; scriptureReference: string; scriptureText: string; prayer: string };

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

async function main() {
  const topics = prayerLibrary.topics;
  const errors: string[] = [];
  const replacedTopicNumbers = new Set([1, 20, 32, 37, 40, 102]);
  if (allPrayerTopics.length !== 186) errors.push(`Expected exactly 186 visible topics, found ${allPrayerTopics.length}.`);
  if (existingPrayerTopicCount !== 125) errors.push(`Expected 125 original topics, found ${existingPrayerTopicCount}.`);
  if (existingPrayerPointCount !== 875) errors.push(`Expected 875 original base points, found ${existingPrayerPointCount}.`);
  if (sourcePrayerTopicCount !== 113 || importedPrayerLibraryTopics.length !== 113) errors.push(`Expected 113 preserved DOCX source records, found ${sourcePrayerTopicCount}.`);
  if (sourcePrayerPointCount !== 2_599) errors.push(`Expected 2,599 preserved DOCX source points, found ${sourcePrayerPointCount}.`);
  if (topics.length !== 186) errors.push(`Expected 186 consolidated topics, found ${topics.length}.`);
  if (consolidatedPrayerPointCount !== 5_580) errors.push(`Expected 5,580 consolidated points, found ${consolidatedPrayerPointCount}.`);
  if (prayerLibrary.maxPrayersPerTopic !== 30) errors.push(`Expected a 30-point prayer cap, found ${prayerLibrary.maxPrayersPerTopic}.`);

  const topicIds = topics.map(topic => topic.topicId);
  const pointIds = topics.flatMap(topic => topic.points.map(point => point.id));
  if (new Set(topicIds).size !== topicIds.length) errors.push("Prayer-topic IDs are not globally unique.");
  if (new Set(pointIds).size !== pointIds.length) errors.push("Prayer-point IDs are not globally unique.");

  const originalIds = new Set(allPrayerTopics.map(topic => topic.id));
  topics.forEach((topic, index) => {
    if (!originalIds.has(topic.topicId)) errors.push(`Consolidated topic ${topic.topicId} is not present in the visible topic catalog.`);
    if (topic.source !== "existing_prayer_library") errors.push(`${topic.topicLabel} does not retain the original WatchMan identity.`);
    if (topic.points.length !== 30) errors.push(`${topic.topicLabel} has ${topic.points.length} points instead of 30.`);
    topic.points.forEach((point, pointIndex) => {
      const label = `${topic.topicNumber}. ${topic.topicLabel} / point ${pointIndex + 1}`;
      if (point.order !== pointIndex + 1) errors.push(`${label} has a non-sequential order.`);
      if (!point.id.trim() || !point.title.trim() || !point.scriptureReference.trim() || !point.scriptureText.trim() || !point.prayer.trim()) errors.push(`${label} is incomplete.`);
      if (pointIndex < 7 && point.origin !== "exact_attached_source" && point.origin !== "exact_attached_spiritual_warfare_source" && point.origin !== "exact_attached_battle_source" && !point.prayer.endsWith(REQUIRED_PRAYER_ENDING)) errors.push(`${label} lost its original WatchMan prayer ending.`);
    });
    if (topic.topicNumber >= 41 && topic.topicNumber <= 153 && !replacedTopicNumbers.has(topic.topicNumber - 40)) {
      const source = importedPrayerLibraryTopics[topic.topicNumber - 41]!;
      topic.points.slice(7).forEach((point, pointIndex) => {
        const sourcePoint = source.points[pointIndex]!;
        if (point.scriptureReference !== sourcePoint.scriptureReference || point.scriptureText !== sourcePoint.scriptureText) errors.push(`${topic.topicLabel} point ${pointIndex + 8} no longer preserves its DOCX Scripture.`);
      });
    }
  });

  attachedMfmPrayerBattleTopics.forEach((source, index) => {
    const target = topics[index];
    if (!target || target.topicNumber !== index + 1 || target.topicLabel !== source.sourceLabel) errors.push(`MFM battle topic ${index + 1} is not in the expected first-40 position.`);
    source.points.forEach((sourcePoint, pointIndex) => {
      const mapped = target?.points[pointIndex];
      if (!mapped || mapped.prayer !== sourcePoint.prayer || mapped.scriptureReference !== sourcePoint.scriptureReference || mapped.scriptureText !== sourcePoint.scriptureText || mapped.origin !== "exact_attached_battle_source") errors.push(`MFM battle prayer ${index + 1}/${sourcePoint.order} was not preserved verbatim in the consolidated library.`);
    });
  });
  importedPrayerLibraryTopics.forEach((source, index) => {
    if (replacedTopicNumbers.has(source.sourceNumber)) return;
    const target = topics.find(topic => topic.topicNumber === source.sourceNumber + attachedMfmPrayerBattleTopics.length);
    if (!target || target.topicNumber !== source.sourceNumber + attachedMfmPrayerBattleTopics.length) errors.push(`DOCX source topic ${source.sourceNumber} no longer maps to original topic ${source.sourceNumber}.`);
    source.points.forEach((sourcePoint, pointIndex) => {
      const mapped = target?.points[pointIndex + 7];
      if (!mapped || normalize(mapped.prayer) !== normalize(sourcePoint.prayer)) errors.push(`DOCX prayer ${source.sourceNumber}/${sourcePoint.order} was not preserved in the consolidated library.`);
    });
  });

  attachedFeaturedPrayerTopics.forEach((source, index) => {
    const targetNumber = [32, 40, 20, 102, 37, 1][index]! + attachedMfmPrayerBattleTopics.length;
    const target = topics.find(topic => topic.topicNumber === targetNumber);
    if (!target || target.points.length !== 30) errors.push(`Featured replacement ${source.sourceLabel} did not map to topic ${targetNumber}.`);
    source.points.forEach((sourcePoint, pointIndex) => {
      const mapped = target?.points[pointIndex];
      if (!mapped || normalize(mapped.prayer) !== normalize(sourcePoint.prayer)) errors.push(`Featured prayer ${source.sourceLabel}/${sourcePoint.order} was not preserved in the consolidated library.`);
    });
  });

  attachedAdditionalPrayerTopics.forEach((source, index) => {
    const target = topics[index + 125 + attachedMfmPrayerBattleTopics.length];
    if (!target || target.topicNumber !== index + 126 + attachedMfmPrayerBattleTopics.length) errors.push(`Attached additional topic ${index + 126} is not in the expected position.`);
    source.points.forEach((sourcePoint, pointIndex) => {
      const mapped = target?.points[pointIndex];
      if (!mapped || normalize(mapped.prayer) !== normalize(sourcePoint.prayer)) errors.push(`Attached prayer ${index + 126}/${sourcePoint.order} was not preserved in the consolidated library.`);
    });
  });

  attachedSpiritualWarfareTopics.forEach((source, index) => {
    const target = topics[index + 131 + attachedMfmPrayerBattleTopics.length];
    if (!target || target.topicNumber !== index + 132 + attachedMfmPrayerBattleTopics.length) errors.push(`Spiritual-warfare topic ${index + 132} is not in the expected position.`);
    source.points.forEach((sourcePoint, pointIndex) => {
      const mapped = target?.points[pointIndex];
      if (!mapped || mapped.prayer !== sourcePoint.prayer || mapped.scriptureReference !== sourcePoint.scriptureReference || mapped.scriptureText !== sourcePoint.scriptureText || mapped.origin !== "exact_attached_spiritual_warfare_source") errors.push(`Spiritual-warfare prayer ${index + 132}/${sourcePoint.order} was not preserved verbatim in the consolidated library.`);
    });
  });

  const report = {
    visibleTopics: allPrayerTopics.length,
    consolidatedTopics: topics.length,
    originalBasePoints: existingPrayerPointCount,
    preservedDocxSourceTopics: sourcePrayerTopicCount,
    preservedDocxSourcePoints: sourcePrayerPointCount,
    consolidatedPoints: pointIds.length,
    pointsPerTopic: prayerLibrary.maxPrayersPerTopic,
    errors,
  };
  console.log(JSON.stringify(report, null, 2));
  if (errors.length) process.exit(1);
}

main().catch(error => { console.error(error); process.exit(1); });
