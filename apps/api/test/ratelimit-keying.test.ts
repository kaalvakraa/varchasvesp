import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createDb } from "@varchasv/db";
import { buildApp } from "../src/app.js";
import { LogMailer } from "../src/lib/mailer.js";
import { APP_URL } from "./helpers.js";

// The limit on /auth/login (ten tries in five minutes) is the only thing standing between a stolen email
// address and an unlimited password guess. It was keyed on whatever the caller chose to send:
//
//   keyGenerator: (req) => req.cookies?.[SESSION_COOKIE] ?? req.headers.authorization ?? req.ip
//
// A caller signing in has no session yet, so the cookie is attacker-supplied: a different vsid value on each
// request bought a fresh bucket every time. And with Fastify started as trustProxy: true, req.ip is read
// from X-Forwarded-For, which the caller also writes, so the fallback was no better. Either header turned
// the limit off. The bucket now has to be something the caller cannot mint: a session the server has
// verified, or the address the connection actually came from.
//
// These tests run against a rate-limited app; the rest of the suite builds one with the limits off.

let app: Awaited<ReturnType<typeof buildApp>>;
let appDb: ReturnType<typeof createDb>;
const email = `ratelimitkey-${Date.now().toString(36)}@test.varchasv.in`;

const login = (headers: Record<string, string>) =>
  app.inject({ method: "POST", url: "/auth/login", headers, payload: { email, password: "not the password" } });

beforeAll(async () => {
  appDb = createDb(APP_URL, { max: 4 });
  app = await buildApp({ db: appDb.db, logger: false, rateLimits: true, mailer: new LogMailer(() => {}) });
});
afterAll(async () => { await app?.close(); await appDb?.close(); });

describe("the sign-in limit cannot be reset by the caller", () => {
  it("counts tries that arrive with a different session cookie each time", async () => {
    const codes: number[] = [];
    for (let i = 0; i < 14; i++) codes.push((await login({ cookie: `vsid=minted-token-${i}` })).statusCode);
    expect(codes.filter((c) => c === 401).length).toBeGreaterThan(0);
    expect(codes).toContain(429);
  });

  it("counts tries that arrive with a different forwarded address each time", async () => {
    const codes: number[] = [];
    for (let i = 0; i < 14; i++) codes.push((await login({ "x-forwarded-for": `203.0.113.${i + 1}` })).statusCode);
    expect(codes).toContain(429);
  });
});
