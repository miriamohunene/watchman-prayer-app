import { randomUUID } from "node:crypto";
import { z } from "zod";
import type { TrpcContext } from "./_core/context";
import { getSessionCookieOptions } from "./_core/cookies";
import { createLocalAccount, getUserProfile } from "./db";
import {
  authenticateLocalPassword,
  createLocalSession,
  hashPassword,
  LOCAL_SESSION_COOKIE,
  LOCAL_SESSION_MAX_AGE_MS,
  passwordPolicyError,
} from "./localAuth";

const trimmedText = (minimum: number, maximum: number) => z.string().trim().min(minimum).max(maximum);
const phoneNumber = z.string().trim().regex(/^[+0-9()\-\s.]{7,32}$/, "Enter a valid phone number.");

export const registerAccountInput = z.object({
  name: trimmedText(2, 80),
  email: z.string().trim().email().max(320),
  password: z.string().min(1).max(128),
  age: z.number().int().min(18, "You must be at least 18 years old to register.").max(120),
  city: trimmedText(2, 120),
  postalCode: trimmedText(2, 32),
  country: trimmedText(2, 120),
  phoneNumber,
  termsAccepted: z.boolean().refine(value => value, "You must accept the Terms of Service."),
  privacyAccepted: z.boolean().refine(value => value, "You must accept the Privacy Policy."),
  legacyProfileKey: z.string().uuid().optional(),
});

export const loginAccountInput = z.object({
  email: z.string().trim().email().max(320),
  password: z.string().min(1).max(128),
});

export const updateProfileInput = z.object({
  name: trimmedText(2, 80),
  age: z.number().int().min(18).max(120),
  city: trimmedText(2, 120),
  postalCode: trimmedText(2, 32),
  country: trimmedText(2, 120),
  phoneNumber,
});

export function presentAccount(user: { id: number; name: string | null; email: string | null; loginMethod: string | null; role: "user" | "admin" }) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    loginMethod: user.loginMethod,
    role: user.role,
  };
}

function setLocalSession(ctx: TrpcContext, token: string) {
  const cookieOptions = getSessionCookieOptions(ctx.req);
  ctx.res.cookie(LOCAL_SESSION_COOKIE, token, { ...cookieOptions, maxAge: LOCAL_SESSION_MAX_AGE_MS });
}

export async function registerLocalAccount(ctx: TrpcContext, input: z.infer<typeof registerAccountInput>) {
  const policyError = passwordPolicyError(input.password);
  if (policyError) throw new Error(policyError);

  const user = await createLocalAccount({
    openId: `local:${randomUUID()}`,
    name: input.name,
    email: input.email,
    passwordHash: await hashPassword(input.password),
    age: input.age,
    city: input.city,
    postalCode: input.postalCode,
    country: input.country,
    phoneNumber: input.phoneNumber,
    legacyProfileKey: input.legacyProfileKey,
  });
  setLocalSession(ctx, await createLocalSession(user.id));
  return { user: presentAccount(user), emailVerification: "deferred" as const, passwordReset: "deferred" as const };
}

export async function signInWithPassword(ctx: TrpcContext, input: z.infer<typeof loginAccountInput>) {
  const user = await authenticateLocalPassword(input.email, input.password);
  if (!user) throw new Error("Email or password is incorrect.");
  setLocalSession(ctx, await createLocalSession(user.id));
  return { user: presentAccount(user), emailVerification: "deferred" as const, passwordReset: "deferred" as const };
}

export async function readMyProfile(userId: number) {
  const profile = await getUserProfile(userId);
  if (!profile) return null;
  return {
    age: profile.age,
    city: profile.city,
    postalCode: profile.postalCode,
    country: profile.country,
    phoneNumber: profile.phoneNumber,
    emailVerified: profile.emailVerified,
    emailVerification: "deferred" as const,
    passwordReset: "deferred" as const,
  };
}
