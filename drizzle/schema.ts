import { boolean, index, int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

/**
 * Core identity table. Existing Manus OAuth users retain their openId values;
 * local-email users receive a generated, non-public local openId.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
}, table => [
  uniqueIndex("users_email_unique").on(table.email),
]);

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/** Sensitive profile fields are stored separately from the public identity row. */
export const userProfiles = mysqlTable("userProfiles", {
  userId: int("userId").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  age: int("age").notNull(),
  streetAddress: text("streetAddress"),
  city: varchar("city", { length: 120 }).notNull(),
  stateProvince: varchar("stateProvince", { length: 120 }),
  postalCode: varchar("postalCode", { length: 32 }).notNull(),
  country: varchar("country", { length: 120 }).notNull(),
  phoneNumber: varchar("phoneNumber", { length: 32 }).notNull(),
  emailVerified: boolean("emailVerified").default(false).notNull(),
  legacyProfileKey: varchar("legacyProfileKey", { length: 36 }),
  acceptedTermsAt: timestamp("acceptedTermsAt").notNull(),
  acceptedPrivacyAt: timestamp("acceptedPrivacyAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => [
  uniqueIndex("userProfiles_legacy_profile_unique").on(table.legacyProfileKey),
]);

export type UserProfile = typeof userProfiles.$inferSelect;

/** Password hashes only; plaintext passwords and reset secrets are never stored. */
export const localCredentials = mysqlTable("localCredentials", {
  userId: int("userId").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LocalCredential = typeof localCredentials.$inferSelect;

/**
 * Legacy generated content is retained untouched. It is no longer the primary
 * prayer-library source but may be claimed by a matching browser profile.
 */
export const generatedPrayerContent = mysqlTable("generatedPrayerContent", {
  id: int("id").autoincrement().primaryKey(),
  batchId: varchar("batchId", { length: 36 }).notNull(),
  profileKey: varchar("profileKey", { length: 36 }).notNull(),
  topicId: varchar("topicId", { length: 191 }).notNull(),
  contentType: mysqlEnum("contentType", [
    "title",
    "emotionalConnection",
    "openingWorship",
    "mainPrayer",
    "prayerPoint",
    "declaration",
    "reflection",
    "closingPrayer",
  ]).notNull(),
  content: text("content").notNull(),
  normalizedHash: varchar("normalizedHash", { length: 64 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => [
  uniqueIndex("generatedPrayerContent_hash_unique").on(table.normalizedHash),
  index("generatedPrayerContent_topic_idx").on(table.topicId),
  index("generatedPrayerContent_topic_type_idx").on(table.topicId, table.contentType),
  index("generatedPrayerContent_profile_topic_idx").on(table.profileKey, table.topicId),
  index("generatedPrayerContent_profile_idx").on(table.profileKey),
]);

export type GeneratedPrayerContent = typeof generatedPrayerContent.$inferSelect;
export type InsertGeneratedPrayerContent = typeof generatedPrayerContent.$inferInsert;

/** Completion state is isolated by authenticated account and prayer-point ID. */
export const userPrayerProgress = mysqlTable("userPrayerProgress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  topicId: varchar("topicId", { length: 191 }).notNull(),
  prayerPointId: varchar("prayerPointId", { length: 191 }).notNull(),
  prayerNumber: int("prayerNumber").notNull(),
  completedAt: timestamp("completedAt").defaultNow().notNull(),
}, table => [
  uniqueIndex("userPrayerProgress_user_point_unique").on(table.userId, table.prayerPointId),
  index("userPrayerProgress_user_topic_idx").on(table.userId, table.topicId),
]);

export const userPrayerBookmarks = mysqlTable("userPrayerBookmarks", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  topicId: varchar("topicId", { length: 191 }).notNull(),
  prayerPointId: varchar("prayerPointId", { length: 191 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => [
  uniqueIndex("userPrayerBookmarks_user_point_unique").on(table.userId, table.prayerPointId),
  index("userPrayerBookmarks_user_topic_idx").on(table.userId, table.topicId),
]);

export const userPrayerFavorites = mysqlTable("userPrayerFavorites", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  topicId: varchar("topicId", { length: 191 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => [
  uniqueIndex("userPrayerFavorites_user_topic_unique").on(table.userId, table.topicId),
]);

/** Last position supports stopping and resuming without mixing users' activity. */
export const userPrayerSessions = mysqlTable("userPrayerSessions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  topicId: varchar("topicId", { length: 191 }).notNull(),
  prayerMoment: varchar("prayerMoment", { length: 24 }).notNull(),
  lastPrayerPoint: int("lastPrayerPoint").default(0).notNull(),
  totalPrayerPoints: int("totalPrayerPoints").notNull(),
  startedAt: timestamp("startedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  completedAt: timestamp("completedAt"),
}, table => [
  index("userPrayerSessions_user_topic_idx").on(table.userId, table.topicId),
  index("userPrayerSessions_open_topic_idx").on(table.userId, table.topicId, table.completedAt, table.updatedAt),
  index("userPrayerSessions_user_updated_idx").on(table.userId, table.updatedAt),
]);

/** Community testimony posts are tied to an account and can be shown publicly. */
export const testimonies = mysqlTable("testimonies", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 180 }).notNull(),
  content: text("content").notNull(),
  isPublished: boolean("isPublished").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => [
  index("testimonies_published_created_idx").on(table.isPublished, table.createdAt),
  index("testimonies_user_idx").on(table.userId),
]);

export type Testimony = typeof testimonies.$inferSelect;
export type InsertTestimony = typeof testimonies.$inferInsert;

/** Reviews use a 1–5 rating and remain separate from faith-story content. */
export const reviews = mysqlTable("reviews", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  rating: int("rating").notNull(),
  content: text("content").notNull(),
  isPublished: boolean("isPublished").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => [
  index("reviews_published_created_idx").on(table.isPublished, table.createdAt),
  index("reviews_user_idx").on(table.userId),
]);

export type Review = typeof reviews.$inferSelect;
export type InsertReview = typeof reviews.$inferInsert;
