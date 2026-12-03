import { z } from "zod";

export const WATCHMAN_SUBSCRIPTION_PLANS = {
  monthly: {
    name: "The watchman Monthly",
    description: "Monthly access to The watchman prayer and Bible companion.",
    amountCents: 399,
    interval: "month",
    label: "$3.99/month",
  },
  yearly: {
    name: "The watchman Yearly",
    description: "Yearly access to The watchman prayer and Bible companion.",
    amountCents: 3588,
    interval: "year",
    label: "$2.99/month billed yearly ($35.88/year)",
  },
} as const;

export const WATCHMAN_SUBSCRIPTION = {
  name: "The watchman Premium",
  description: "Prayer and Bible companion access with a 30-day free trial.",
  currency: "usd",
  trialDays: 30,
} as const;

export const subscriptionPlan = z.enum(["monthly", "yearly"]);
export const subscriptionCheckoutInput = z.object({ plan: subscriptionPlan });
