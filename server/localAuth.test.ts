import { describe, expect, it } from "vitest";
import { registerAccountInput } from "./account";
import { hashPassword, passwordPolicyError, verifyPassword } from "./localAuth";

const validRegistration = {
  name: "Grace Walker",
  email: "grace@example.com",
  password: "WatchMan2026!",
  age: 18,
  city: "Austin",
  postalCode: "78701",
  country: "United States",
  phoneNumber: "+1 555 555 0142",
  termsAccepted: true,
  privacyAccepted: true,
};

describe("local WatchMan accounts", () => {
  it("requires adult age, affirmative consent, and the four profile contact fields", () => {
    expect(registerAccountInput.safeParse(validRegistration).success).toBe(true);
    expect(registerAccountInput.safeParse({ ...validRegistration, streetAddress: "123 Prayer Way", stateProvince: "Texas" }).success).toBe(true);
    expect(registerAccountInput.safeParse({ ...validRegistration, age: 17 }).success).toBe(false);
    expect(registerAccountInput.safeParse({ ...validRegistration, termsAccepted: false }).success).toBe(false);
    expect(registerAccountInput.safeParse({ ...validRegistration, privacyAccepted: false }).success).toBe(false);
    expect(registerAccountInput.safeParse({ ...validRegistration, postalCode: "" }).success).toBe(false);
    expect(registerAccountInput.safeParse({ ...validRegistration, city: "" }).success).toBe(false);
    expect(registerAccountInput.safeParse({ ...validRegistration, country: "" }).success).toBe(false);
    expect(registerAccountInput.safeParse({ ...validRegistration, phoneNumber: "x" }).success).toBe(false);
  });

  it("enforces a strong bounded password policy", () => {
    expect(passwordPolicyError("short")).toMatch(/at least 12/i);
    expect(passwordPolicyError("onlylowercase123")).toMatch(/uppercase/i);
    expect(passwordPolicyError("WATCHMANPASSWORD1")).toMatch(/lowercase/i);
    expect(passwordPolicyError("WatchMan2026!")).toBeNull();
  });

  it("stores passwords as salted one-way hashes and verifies only matching values", async () => {
    const password = "WatchMan2026!";
    const firstHash = await hashPassword(password);
    const secondHash = await hashPassword(password);

    expect(firstHash).not.toContain(password);
    expect(firstHash).not.toBe(secondHash);
    await expect(verifyPassword(password, firstHash)).resolves.toBe(true);
    await expect(verifyPassword("WrongPassword2026!", firstHash)).resolves.toBe(false);
  });
});
