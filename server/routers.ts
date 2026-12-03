import { COOKIE_NAME } from "@shared/const";
import Stripe from "stripe";
import { z } from "zod";
import { subscriptionCheckoutInput, WATCHMAN_SUBSCRIPTION, WATCHMAN_SUBSCRIPTION_PLANS } from "./products";
import { prayerGenerationInput } from "../shared/prayerGeneration";
import { submitReviewInput, submitTestimonyInput } from "../shared/community";
import {
  loginAccountInput,
  readMyProfile,
  registerAccountInput,
  registerLocalAccount,
  signInWithPassword,
} from "./account";
import { getSessionCookieOptions } from "./_core/cookies";
import { LOCAL_SESSION_COOKIE } from "./localAuth";
import {
  getPrayerActivitySnapshot,
  savePrayerPosition,
  startOrResumePrayerSession,
  togglePrayerBookmark,
  togglePrayerFavorite,
  togglePrayerPointComplete,
} from "./prayerActivity";
import { generateTopicPrayer } from "./prayerGeneration";
import { createReview, createTestimony, listCommunityPosts } from "./db";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    register: publicProcedure
      .input(registerAccountInput)
      .mutation(({ ctx, input }) => registerLocalAccount(ctx, input)),
    signIn: publicProcedure
      .input(loginAccountInput)
      .mutation(({ ctx, input }) => signInWithPassword(ctx, input)),
    profile: protectedProcedure.query(({ ctx }) => readMyProfile(ctx.user.id)),
    passwordRecoveryStatus: publicProcedure.query(() => ({
      available: false,
      message: "Password reset will be available after WatchMan connects an email delivery service.",
    })),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, cookieOptions);
      ctx.res.clearCookie(LOCAL_SESSION_COOKIE, cookieOptions);
      return { success: true } as const;
    }),
  }),
  prayers: router({
    generate: publicProcedure
      .input(prayerGenerationInput)
      .mutation(({ input }) => generateTopicPrayer(input)),
  }),
  prayerActivity: router({
    snapshot: protectedProcedure.query(({ ctx }) => getPrayerActivitySnapshot(ctx.user.id)),
    startOrResume: protectedProcedure.input(z.object({
      topicId: z.string().min(1).max(191),
      prayerMoment: z.enum(["morning", "evening", "midnight", "anytime"]),
      totalPrayerPoints: z.number().int().min(1).max(30),
    })).mutation(({ ctx, input }) => startOrResumePrayerSession(ctx.user.id, input)),
    savePosition: protectedProcedure.input(z.object({
      topicId: z.string().min(1).max(191),
      prayerMoment: z.enum(["morning", "evening", "midnight", "anytime"]),
      lastPrayerPoint: z.number().int().min(0).max(30),
      completed: z.boolean().optional(),
    })).mutation(({ ctx, input }) => savePrayerPosition(ctx.user.id, input)),
    toggleComplete: protectedProcedure.input(z.object({
      topicId: z.string().min(1).max(191),
      prayerPointId: z.string().min(1).max(191),
    })).mutation(({ ctx, input }) => togglePrayerPointComplete(ctx.user.id, input)),
    toggleBookmark: protectedProcedure.input(z.object({
      topicId: z.string().min(1).max(191),
      prayerPointId: z.string().min(1).max(191),
    })).mutation(({ ctx, input }) => togglePrayerBookmark(ctx.user.id, input)),
    toggleFavorite: protectedProcedure.input(z.object({ topicId: z.string().min(1).max(191) }))
      .mutation(({ ctx, input }) => togglePrayerFavorite(ctx.user.id, input.topicId)),
  }),
  community: router({
    list: publicProcedure.query(() => listCommunityPosts()),
    submitTestimony: protectedProcedure
      .input(submitTestimonyInput)
      .mutation(({ ctx, input }) => createTestimony({ userId: ctx.user.id, ...input })),
    submitReview: protectedProcedure
      .input(submitReviewInput)
      .mutation(({ ctx, input }) => createReview({ userId: ctx.user.id, ...input })),
  }),
  subscriptions: router({
    createCheckout: publicProcedure
      .input(subscriptionCheckoutInput)
      .mutation(async ({ ctx, input }) => {
        const secretKey = process.env.STRIPE_SECRET_KEY;
        if (!secretKey) throw new Error("Subscription checkout is not configured.");

        const origin = ctx.req.headers.origin || `${ctx.req.protocol}://${ctx.req.get("host")}`;
        const stripe = new Stripe(secretKey);
        const plan = WATCHMAN_SUBSCRIPTION_PLANS[input.plan];
        const session = await stripe.checkout.sessions.create({
          mode: "subscription",
          line_items: [{
            quantity: 1,
            price_data: {
              currency: WATCHMAN_SUBSCRIPTION.currency,
              unit_amount: plan.amountCents,
              recurring: { interval: plan.interval },
              product_data: {
                name: plan.name,
                description: plan.description,
              },
            },
          }],
          allow_promotion_codes: true,
          subscription_data: {
            trial_period_days: WATCHMAN_SUBSCRIPTION.trialDays,
            metadata: { plan: input.plan, purpose: "watchman_subscription" },
          },
          success_url: `${origin}/?subscription=success&plan=${input.plan}`,
          cancel_url: `${origin}/?subscription=cancelled`,
          metadata: {
            purpose: "watchman_subscription",
            plan: input.plan,
            donor_user_id: ctx.user?.id?.toString() ?? "guest",
          },
          client_reference_id: ctx.user?.id?.toString(),
          customer_email: ctx.user?.email ?? undefined,
        });

        if (!session.url) throw new Error("Stripe did not return a checkout URL.");
        return { checkoutUrl: session.url };
      }),
  }),
});

export type AppRouter = typeof appRouter;
