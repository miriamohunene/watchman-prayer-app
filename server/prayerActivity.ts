import { and, desc, eq, isNull } from "drizzle-orm";
import {
  userPrayerBookmarks,
  userPrayerFavorites,
  userPrayerProgress,
  userPrayerSessions,
} from "../drizzle/schema";
import { getDb } from "./db";
import { findPrayerLibraryTopic } from "./prayerLibrary";
import { prayerLibrary } from "../shared/prayerLibrary";
import type { PrayerMoment } from "../shared/prayerGeneration";

function ensureTopic(topicId: string) {
  const topic = findPrayerLibraryTopic(topicId);
  if (!topic) throw new Error("The requested prayer topic was not found.");
  return topic;
}

function ensurePoint(topicId: string, prayerPointId: string) {
  const topic = ensureTopic(topicId);
  const point = topic.points.find(item => item.id === prayerPointId);
  if (!point) throw new Error("The requested prayer point does not belong to this topic.");
  return { topic, point };
}

export async function startOrResumePrayerSession(userId: number, input: {
  topicId: string;
  prayerMoment: PrayerMoment;
  totalPrayerPoints: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Prayer activity storage is unavailable.");
  const topic = ensureTopic(input.topicId);
  if (input.totalPrayerPoints !== topic.points.length) throw new Error("Prayer point count does not match the published library.");

  const existing = await db.select().from(userPrayerSessions)
    .where(and(eq(userPrayerSessions.userId, userId), eq(userPrayerSessions.topicId, input.topicId), isNull(userPrayerSessions.completedAt)))
    .orderBy(desc(userPrayerSessions.updatedAt))
    .limit(1);
  if (existing[0]) {
    await db.update(userPrayerSessions).set({
      prayerMoment: input.prayerMoment,
      totalPrayerPoints: input.totalPrayerPoints,
      completedAt: null,
    }).where(eq(userPrayerSessions.id, existing[0].id));
  } else {
    await db.insert(userPrayerSessions).values({
      userId,
      topicId: input.topicId,
      prayerMoment: input.prayerMoment,
      totalPrayerPoints: input.totalPrayerPoints,
    });
  }
  return getPrayerActivitySnapshot(userId);
}

export async function savePrayerPosition(userId: number, input: {
  topicId: string;
  prayerMoment: PrayerMoment;
  lastPrayerPoint: number;
  completed?: boolean;
}) {
  const db = await getDb();
  if (!db) throw new Error("Prayer activity storage is unavailable.");
  const topic = ensureTopic(input.topicId);
  if (!Number.isInteger(input.lastPrayerPoint) || input.lastPrayerPoint < 0 || input.lastPrayerPoint > topic.points.length) {
    throw new Error("Prayer position is outside this topic's published range.");
  }

  const existing = await db.select().from(userPrayerSessions)
    .where(and(eq(userPrayerSessions.userId, userId), eq(userPrayerSessions.topicId, input.topicId), isNull(userPrayerSessions.completedAt)))
    .orderBy(desc(userPrayerSessions.updatedAt))
    .limit(1);
  const values = {
    prayerMoment: input.prayerMoment,
    lastPrayerPoint: input.lastPrayerPoint,
    totalPrayerPoints: topic.points.length,
    completedAt: input.completed ? new Date() : null,
  };
  if (existing[0]) {
    await db.update(userPrayerSessions).set(values).where(eq(userPrayerSessions.id, existing[0].id));
  } else {
    await db.insert(userPrayerSessions).values({ userId, topicId: input.topicId, ...values });
  }
  return getPrayerActivitySnapshot(userId);
}

export async function togglePrayerPointComplete(userId: number, input: { topicId: string; prayerPointId: string }) {
  const db = await getDb();
  if (!db) throw new Error("Prayer activity storage is unavailable.");
  const { point } = ensurePoint(input.topicId, input.prayerPointId);
  const existing = await db.select().from(userPrayerProgress)
    .where(and(eq(userPrayerProgress.userId, userId), eq(userPrayerProgress.prayerPointId, point.id)))
    .limit(1);
  if (existing[0]) {
    await db.delete(userPrayerProgress).where(eq(userPrayerProgress.id, existing[0].id));
  } else {
    await db.insert(userPrayerProgress).values({
      userId,
      topicId: input.topicId,
      prayerPointId: point.id,
      prayerNumber: point.order,
    });
  }
  return getPrayerActivitySnapshot(userId);
}

export async function togglePrayerBookmark(userId: number, input: { topicId: string; prayerPointId: string }) {
  const db = await getDb();
  if (!db) throw new Error("Prayer activity storage is unavailable.");
  const { point } = ensurePoint(input.topicId, input.prayerPointId);
  const existing = await db.select().from(userPrayerBookmarks)
    .where(and(eq(userPrayerBookmarks.userId, userId), eq(userPrayerBookmarks.prayerPointId, point.id)))
    .limit(1);
  if (existing[0]) {
    await db.delete(userPrayerBookmarks).where(eq(userPrayerBookmarks.id, existing[0].id));
  } else {
    await db.insert(userPrayerBookmarks).values({ userId, topicId: input.topicId, prayerPointId: point.id });
  }
  return getPrayerActivitySnapshot(userId);
}

export async function togglePrayerFavorite(userId: number, topicId: string) {
  const db = await getDb();
  if (!db) throw new Error("Prayer activity storage is unavailable.");
  ensureTopic(topicId);
  const existing = await db.select().from(userPrayerFavorites)
    .where(and(eq(userPrayerFavorites.userId, userId), eq(userPrayerFavorites.topicId, topicId)))
    .limit(1);
  if (existing[0]) {
    await db.delete(userPrayerFavorites).where(eq(userPrayerFavorites.id, existing[0].id));
  } else {
    await db.insert(userPrayerFavorites).values({ userId, topicId });
  }
  return getPrayerActivitySnapshot(userId);
}

export async function getPrayerActivitySnapshot(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Prayer activity storage is unavailable.");
  const [progress, bookmarks, favorites, sessions] = await Promise.all([
    db.select().from(userPrayerProgress).where(eq(userPrayerProgress.userId, userId)),
    db.select().from(userPrayerBookmarks).where(eq(userPrayerBookmarks.userId, userId)),
    db.select().from(userPrayerFavorites).where(eq(userPrayerFavorites.userId, userId)),
    db.select().from(userPrayerSessions).where(eq(userPrayerSessions.userId, userId)).orderBy(desc(userPrayerSessions.updatedAt)),
  ]);
  const favoriteTopicIds = favorites.map(item => item.topicId);
  const completedPrayerPointIds = progress.map(item => item.prayerPointId);
  const bookmarkedPoints = bookmarks.flatMap(bookmark => {
    const topic = prayerLibrary.topics.find(item => item.topicId === bookmark.topicId);
    const point = topic?.points.find(item => item.id === bookmark.prayerPointId);
    return point && topic ? [{ topicId: topic.topicId, topicLabel: topic.topicLabel, point, createdAt: bookmark.createdAt }] : [];
  });
  const resumableSession = sessions.find(session => session.completedAt === null) ?? null;
  const completedSessions = sessions.filter(session => session.completedAt !== null).slice(0, 20);
  return {
    completedPrayerPointIds,
    favoriteTopicIds,
    bookmarkedPoints,
    resumableSession,
    completedSessions,
    totalCompleted: progress.length,
  };
}
