import { describe, expect, it } from "vitest";
import { createDb } from "@varchasv/db";
import { buildApp } from "../src/app.js";
import { LogMailer } from "../src/lib/mailer.js";

// The root and health routes answer without touching the database, so this test needs no running Postgres.
describe("api root and health", () => {
  it("answers the root address with the service name instead of a not-found error", async () => {
    const conn = createDb("postgres://unused:unused@127.0.0.1:1/unused", { max: 1 });
    const app = await buildApp({ db: conn.db, logger: false, rateLimits: false, mailer: new LogMailer(() => {}) });
    try {
      const root = await app.inject({ method: "GET", url: "/" });
      expect(root.statusCode).toBe(200);
      expect(root.json()).toEqual({ service: "varchasv-api", ok: true, health: "/health" });

      const health = await app.inject({ method: "GET", url: "/health" });
      expect(health.statusCode).toBe(200);
      expect(health.json()).toEqual({ ok: true });
    } finally {
      await app.close();
      await conn.close();
    }
  });
});
