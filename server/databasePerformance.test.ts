import { describe, expect, it } from "vitest";
import { getDatabasePoolOptions } from "./db";

describe("database performance configuration", () => {
  it("builds a TLS-enabled bounded pool from the database URL", () => {
    const options = getDatabasePoolOptions(
      'mysql://user:password@gateway.example.test:4000/watchman?ssl=%7B%22rejectUnauthorized%22%3Atrue%7D',
    );

    expect(options.host).toBe("gateway.example.test");
    expect(options.port).toBe(4000);
    expect(options.database).toBe("watchman");
    expect(options.ssl).toEqual({ rejectUnauthorized: true });
    expect(options.waitForConnections).toBe(true);
    expect(options.connectionLimit).toBeGreaterThanOrEqual(2);
    expect(options.connectionLimit).toBeLessThanOrEqual(40);
    expect(options.queueLimit).toBeGreaterThanOrEqual(0);
  });

  it("uses safe defaults when pool overrides are invalid", () => {
    const previous = {
      connectionLimit: process.env.DB_CONNECTION_LIMIT,
      maxIdle: process.env.DB_MAX_IDLE,
      idleTimeout: process.env.DB_IDLE_TIMEOUT_MS,
      queueLimit: process.env.DB_QUEUE_LIMIT,
    };
    process.env.DB_CONNECTION_LIMIT = "not-a-number";
    process.env.DB_MAX_IDLE = "-5";
    process.env.DB_IDLE_TIMEOUT_MS = "999999999";
    process.env.DB_QUEUE_LIMIT = "999999999";

    try {
      const options = getDatabasePoolOptions("mysql://user:password@localhost/watchman");
      expect(options.connectionLimit).toBe(10);
      expect(options.maxIdle).toBe(1);
      expect(options.idleTimeout).toBe(300_000);
      expect(options.queueLimit).toBe(2_000);
    } finally {
      for (const [key, value] of Object.entries(previous)) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
    }
  });
});
