import { describe, expect, it } from "vitest";
import { subscriptionCheckoutInput, WATCHMAN_SUBSCRIPTION, WATCHMAN_SUBSCRIPTION_PLANS } from "./products";

describe("WatchMan subscription validation", () => {
  it("accepts the monthly and yearly plans", () => {
    expect(subscriptionCheckoutInput.parse({ plan: "monthly" })).toEqual({ plan: "monthly" });
    expect(subscriptionCheckoutInput.parse({ plan: "yearly" })).toEqual({ plan: "yearly" });
  });

  it("rejects unknown plans", () => {
    expect(subscriptionCheckoutInput.safeParse({ plan: "weekly" }).success).toBe(false);
  });

  it("uses the requested prices and a 30-day trial", () => {
    expect(WATCHMAN_SUBSCRIPTION.trialDays).toBe(30);
    expect(WATCHMAN_SUBSCRIPTION.currency).toBe("usd");
    expect(WATCHMAN_SUBSCRIPTION_PLANS.monthly.amountCents).toBe(399);
    expect(WATCHMAN_SUBSCRIPTION_PLANS.monthly.interval).toBe("month");
    expect(WATCHMAN_SUBSCRIPTION_PLANS.yearly.amountCents).toBe(3588);
    expect(WATCHMAN_SUBSCRIPTION_PLANS.yearly.interval).toBe("year");
    expect(WATCHMAN_SUBSCRIPTION_PLANS.yearly.label).toContain("$2.99/month billed yearly");
  });
});
