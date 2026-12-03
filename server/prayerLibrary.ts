import { MAX_PRAYERS_PER_TOPIC, PRAYER_BATCH_SIZE, type PrayerGenerationInput, type PrayerGenerationResult } from "../shared/prayerGeneration";
import { prayerLibrary } from "../shared/prayerLibrary";
import { buildPrayerSession } from "../shared/prayerSession";
import { personalizePrayerPoint } from "../shared/prayerPersonalization";
import { allPrayerTopics } from "../shared/prayerTopics";

export function findPrayerLibraryTopic(topicId: string) {
  return prayerLibrary.topics.find(topic => topic.topicId === topicId);
}

export function generateAuditedPrayerLibraryResult(input: PrayerGenerationInput): PrayerGenerationResult {
  const catalogTopic = allPrayerTopics.find(topic => topic.id === input.topicId);
  const libraryTopic = findPrayerLibraryTopic(input.topicId);
  if (!catalogTopic || !libraryTopic) throw new Error("The selected prayer topic was not found.");

  const offset = input.mode === "initial" ? 0 : input.existingPoints.length;
  const pointDetails = libraryTopic.points
    .slice(offset, offset + PRAYER_BATCH_SIZE)
    .map(point => personalizePrayerPoint(point, catalogTopic, input.situation, input.prayerMoment));
  if (!pointDetails.length) throw new Error(`This topic contains all ${libraryTopic.points.length} available prayer points.`);

  const baseSession = buildPrayerSession(catalogTopic, input.situation, input.prayerMoment);
  return {
    mode: input.mode,
    topicId: input.topicId,
    prayerPoints: pointDetails.map(point => point.prayer),
    pointDetails: [...pointDetails],
    totalAvailable: libraryTopic.points.length,
    session: input.mode === "initial"
      ? {
        ...baseSession,
        prayerPoints: pointDetails.map(point => point.prayer),
        scriptureText: pointDetails[0]!.scriptureText,
        scriptureReferences: pointDetails.slice(0, 2).map(point => point.scriptureReference),
      }
      : null,
    fallback: false,
  };
}
