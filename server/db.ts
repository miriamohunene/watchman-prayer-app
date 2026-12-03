import { and, desc, eq } from "drizzle-orm";
import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import { createPool, type PoolOptions } from "mysql2/promise";
import {
  type InsertUser,
  localCredentials,
  reviews,
  testimonies,
  type User,
  userProfiles,
  users,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: MySql2Database | null = null;
let _pool: ReturnType<typeof createPool> | null = null;

function boundedInteger(value: string | undefined, fallback: number, minimum: number, maximum: number) {
  const parsed = Number(value);
  return Number.isInteger(parsed) ? Math.min(maximum, Math.max(minimum, parsed)) : fallback;
}

export function getDatabasePoolOptions(connectionUrl: string): PoolOptions {
  const url = new URL(connectionUrl);
  const sslValue = url.searchParams.get("ssl");
  let ssl: { rejectUnauthorized: boolean } | undefined;
  if (sslValue) {
    try {
      const parsed = JSON.parse(sslValue) as { rejectUnauthorized?: boolean };
      ssl = { rejectUnauthorized: parsed.rejectUnauthorized !== false };
    } catch {
      ssl = { rejectUnauthorized: true };
    }
  }

  return {
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, "")),
    ssl,
    waitForConnections: true,
    connectionLimit: boundedInteger(process.env.DB_CONNECTION_LIMIT, 10, 2, 40),
    maxIdle: boundedInteger(process.env.DB_MAX_IDLE, 10, 1, 40),
    idleTimeout: boundedInteger(process.env.DB_IDLE_TIMEOUT_MS, 60_000, 10_000, 300_000),
    queueLimit: boundedInteger(process.env.DB_QUEUE_LIMIT, 100, 0, 2_000),
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
    connectTimeout: 10_000,
    decimalNumbers: true,
  };
}

function createDatabasePool(connectionUrl: string) {
  return createPool(getDatabasePoolOptions(connectionUrl));
}

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _pool = createDatabasePool(process.env.DATABASE_URL);
      _db = drizzle(_pool);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _pool?.end().catch(() => undefined);
      _pool = null;
      _db = null;
    }
  }
  return _db;
}

export function normalizeAccountEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result[0];
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result[0];
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const normalized = normalizeAccountEmail(email);
  const result = await db.select().from(users).where(eq(users.email, normalized)).limit(1);
  return result[0];
}

export async function getLocalCredentialForEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const normalized = normalizeAccountEmail(email);
  const result = await db
    .select({ user: users, credential: localCredentials })
    .from(users)
    .innerJoin(localCredentials, eq(localCredentials.userId, users.id))
    .where(eq(users.email, normalized))
    .limit(1);
  return result[0];
}

export async function getUserProfile(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId)).limit(1);
  return result[0];
}

export type CreateLocalAccount = {
  openId: string;
  name: string;
  email: string;
  passwordHash: string;
  age: number;
  streetAddress?: string;
  city: string;
  stateProvince?: string;
  postalCode: string;
  country: string;
  phoneNumber: string;
  legacyProfileKey?: string;
};

export async function createLocalAccount(input: CreateLocalAccount): Promise<User> {
  const db = await getDb();
  if (!db) throw new Error("Account storage is unavailable.");

  const email = normalizeAccountEmail(input.email);
  const existing = await getUserByEmail(email);
  if (existing) throw new Error("An account already exists for this email. Please sign in.");

  const now = new Date();
  const inserted = await db.insert(users).values({
    openId: input.openId,
    name: input.name.trim(),
    email,
    loginMethod: "email-password",
    lastSignedIn: now,
  }).$returningId();
  const userId = inserted[0]?.id;
  if (!userId) throw new Error("Account creation did not return a user ID.");

  try {
    await db.insert(localCredentials).values({ userId, passwordHash: input.passwordHash });
    await db.insert(userProfiles).values({
      userId,
      age: input.age,
      streetAddress: input.streetAddress?.trim() || null,
      city: input.city.trim(),
      stateProvince: input.stateProvince?.trim() || null,
      postalCode: input.postalCode.trim(),
      country: input.country.trim(),
      phoneNumber: input.phoneNumber.trim(),
      legacyProfileKey: input.legacyProfileKey?.trim() || null,
      acceptedTermsAt: now,
      acceptedPrivacyAt: now,
    });
  } catch (error) {
    // The account has no credentials if a dependent insert failed, making it unusable;
    // remove it rather than leaving a partial registration.
    await db.delete(users).where(eq(users.id, userId));
    throw error;
  }

  const created = await getUserById(userId);
  if (!created) throw new Error("The new account could not be loaded.");
  return created;
}

export async function touchUserLastSignedIn(userId: number) {
  const db = await getDb();
  if (!db) return;
  await db.update(users).set({ lastSignedIn: new Date() }).where(eq(users.id, userId));
}

/**
 * OAuth is preserved. If an email/password account later uses Manus OAuth with
 * the same verified email, it is linked to the same local account instead of
 * creating a second profile.
 */
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const normalizedEmail = user.email ? normalizeAccountEmail(user.email) : null;
    const byOpenId = await getUserByOpenId(user.openId);
    const byEmail = normalizedEmail ? await getUserByEmail(normalizedEmail) : undefined;
    const target = byOpenId ?? byEmail;

    if (target) {
      const updateSet: Record<string, unknown> = { lastSignedIn: user.lastSignedIn ?? new Date() };
      if (target.openId !== user.openId && byEmail?.id === target.id) updateSet.openId = user.openId;
      if (user.name !== undefined) updateSet.name = user.name;
      if (normalizedEmail) updateSet.email = normalizedEmail;
      if (user.loginMethod !== undefined) updateSet.loginMethod = user.loginMethod;
      if (user.role !== undefined) updateSet.role = user.role;
      await db.update(users).set(updateSet).where(eq(users.id, target.id));
      return;
    }

    await db.insert(users).values({
      openId: user.openId,
      name: user.name ?? null,
      email: normalizedEmail,
      loginMethod: user.loginMethod ?? null,
      role: user.role ?? (user.openId === ENV.ownerOpenId ? "admin" : "user"),
      lastSignedIn: user.lastSignedIn ?? new Date(),
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function verifyProfileOwnership(userId: number, profileKey: string) {
  const db = await getDb();
  if (!db) return false;
  const result = await db
    .select({ userId: userProfiles.userId })
    .from(userProfiles)
    .where(and(eq(userProfiles.userId, userId), eq(userProfiles.legacyProfileKey, profileKey)))
    .limit(1);
  return result.length > 0;
}

export async function listCommunityPosts() {
  const db = await getDb();
  if (!db) return { testimonies: [], reviews: [] };

  const [testimonyRows, reviewRows] = await Promise.all([
    db.select({
      id: testimonies.id,
      title: testimonies.title,
      content: testimonies.content,
      createdAt: testimonies.createdAt,
      authorName: users.name,
    })
      .from(testimonies)
      .innerJoin(users, eq(testimonies.userId, users.id))
      .where(eq(testimonies.isPublished, true))
      .orderBy(desc(testimonies.createdAt))
      .limit(60),
    db.select({
      id: reviews.id,
      rating: reviews.rating,
      content: reviews.content,
      createdAt: reviews.createdAt,
      authorName: users.name,
    })
      .from(reviews)
      .innerJoin(users, eq(reviews.userId, users.id))
      .where(eq(reviews.isPublished, true))
      .orderBy(desc(reviews.createdAt))
      .limit(60),
  ]);

  return { testimonies: testimonyRows, reviews: reviewRows };
}

export async function createTestimony(input: { userId: number; title: string; content: string }) {
  const db = await getDb();
  if (!db) throw new Error("Community storage is unavailable.");
  const inserted = await db.insert(testimonies).values({
    userId: input.userId,
    title: input.title.trim(),
    content: input.content.trim(),
    isPublished: true,
  }).$returningId();
  return inserted[0]?.id ?? null;
}

export async function createReview(input: { userId: number; rating: number; content: string }) {
  const db = await getDb();
  if (!db) throw new Error("Community storage is unavailable.");
  const inserted = await db.insert(reviews).values({
    userId: input.userId,
    rating: input.rating,
    content: input.content.trim(),
    isPublished: true,
  }).$returningId();
  return inserted[0]?.id ?? null;
}
