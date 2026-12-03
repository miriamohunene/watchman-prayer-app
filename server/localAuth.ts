import { randomBytes, randomUUID, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { parse as parseCookieHeader } from "cookie";
import type { Request } from "express";
import type { User } from "../drizzle/schema";
import { getLocalCredentialForEmail, getUserById, normalizeAccountEmail, touchUserLastSignedIn } from "./db";
import { ENV } from "./_core/env";

const KEY_LENGTH = 64;
const SCRYPT_N = 16_384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const PASSWORD_HASH_VERSION = "scrypt-v1";
const LOCAL_AUTH_ISSUER = "watchman-local-auth";
const LOCAL_AUTH_AUDIENCE = "watchman-prayer-app";
const LOCAL_SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

export const LOCAL_SESSION_COOKIE = "watchman_local_session";
export const LOCAL_SESSION_MAX_AGE_MS = LOCAL_SESSION_TTL_SECONDS * 1_000;

const failedAttempts = new Map<string, { failures: number; blockedUntil: number }>();

function derivePasswordKey(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scryptCallback(password, salt, KEY_LENGTH, {
      N: SCRYPT_N,
      r: SCRYPT_R,
      p: SCRYPT_P,
      maxmem: 32 * 1024 * 1024,
    }, (error, derived) => {
      if (error) reject(error);
      else resolve(derived);
    });
  });
}

function secretKey() {
  if (!ENV.cookieSecret || ENV.cookieSecret.length < 16) {
    throw new Error("Local authentication is not configured securely.");
  }
  return new TextEncoder().encode(ENV.cookieSecret);
}

function decodeHash(serialized: string) {
  const [version, encodedSalt, encodedHash] = serialized.split("$");
  if (version !== PASSWORD_HASH_VERSION || !encodedSalt || !encodedHash) return null;
  const salt = Buffer.from(encodedSalt, "base64url");
  const hash = Buffer.from(encodedHash, "base64url");
  if (!salt.length || hash.length !== KEY_LENGTH) return null;
  return { salt, hash };
}

export function passwordPolicyError(password: string) {
  if (password.length < 12) return "Use at least 12 characters for your password.";
  if (password.length > 128) return "Use a password with 128 characters or fewer.";
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
    return "Use uppercase, lowercase, and a number in your password.";
  }
  return null;
}

export async function hashPassword(password: string) {
  const policyError = passwordPolicyError(password);
  if (policyError) throw new Error(policyError);
  const salt = randomBytes(16);
  const derived = await derivePasswordKey(password, salt);
  return `${PASSWORD_HASH_VERSION}$${salt.toString("base64url")}$${derived.toString("base64url")}`;
}

export async function verifyPassword(password: string, serialized: string) {
  const decoded = decodeHash(serialized);
  if (!decoded) return false;
  const derived = await derivePasswordKey(password, decoded.salt);
  return timingSafeEqual(derived, decoded.hash);
}

function rateLimitKey(email: string) {
  return normalizeAccountEmail(email);
}

export function assertLoginAllowed(email: string) {
  const record = failedAttempts.get(rateLimitKey(email));
  if (record && record.blockedUntil > Date.now()) {
    throw new Error("Too many sign-in attempts. Please wait a few minutes and try again.");
  }
}

export function recordLoginFailure(email: string) {
  const key = rateLimitKey(email);
  const current = failedAttempts.get(key) ?? { failures: 0, blockedUntil: 0 };
  const failures = current.failures + 1;
  const blockedUntil = failures >= 5 ? Date.now() + Math.min(15 * 60_000, (failures - 4) * 60_000) : 0;
  failedAttempts.set(key, { failures, blockedUntil });
}

export function clearLoginFailures(email: string) {
  failedAttempts.delete(rateLimitKey(email));
}

export async function authenticateLocalPassword(email: string, password: string): Promise<User | null> {
  assertLoginAllowed(email);
  const record = await getLocalCredentialForEmail(email);
  if (!record || !(await verifyPassword(password, record.credential.passwordHash))) {
    recordLoginFailure(email);
    return null;
  }
  clearLoginFailures(email);
  await touchUserLastSignedIn(record.user.id);
  return record.user;
}

export async function createLocalSession(userId: number) {
  return new SignJWT({ accountType: "local" })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuer(LOCAL_AUTH_ISSUER)
    .setAudience(LOCAL_AUTH_AUDIENCE)
    .setSubject(String(userId))
    .setJti(randomUUID())
    .setIssuedAt()
    .setExpirationTime(`${LOCAL_SESSION_TTL_SECONDS}s`)
    .sign(secretKey());
}

export async function authenticateLocalRequest(req: Request): Promise<User | null> {
  const token = parseCookieHeader(req.headers.cookie ?? "")[LOCAL_SESSION_COOKIE];
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      algorithms: ["HS256"],
      issuer: LOCAL_AUTH_ISSUER,
      audience: LOCAL_AUTH_AUDIENCE,
    });
    const userId = Number(payload.sub);
    if (!Number.isInteger(userId) || userId <= 0 || payload.accountType !== "local") return null;
    return (await getUserById(userId)) ?? null;
  } catch {
    return null;
  }
}
