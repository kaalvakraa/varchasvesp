import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { env } from "../src/env.js";
import { testApp } from "./helpers.js";

// DEV-006: a state-changing request was accepted from any Origin as long as the browser sent the cookie; SameSite was
// the only cross-site defence. Browsers reach the API through the web app's same-origin /api rewrite, which forwards
// the page's Origin unchanged and adds x-forwarded-host (checked against the running Next server), so a request is
// accepted when its Origin is WEB_ORIGIN or names the host the proxy says the page was served from. No Origin at all
// (server-side fetches, the offline app, attendance machines, webhooks) is not a browser cross-site request: allowed.

let t: Awaited<ReturnType<typeof testApp>>, owner: string;
const write = (headers: Record<string, string>, name: string) =>
  t.app.inject({ method: "POST", url: "/warehouses", headers: { cookie: owner, "content-type": "application/json", ...headers }, payload: { name } });

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("origin")).cookie;
});
afterAll(() => t?.close());

describe("DEV-006: unsafe requests from another site are refused", () => {
  it("refuses a write whose Origin is another site", async () => {
    const r = await write({ origin: "https://evil.example" }, "Evil Store");
    expect(r.statusCode).toBe(403);
    expect(r.json().error).toBe("origin_not_allowed");
  });
  it("refuses another site even when it comes through the web app's proxy", async () => {
    const r = await write({ origin: "https://evil.example", "x-forwarded-host": "erp.example.in" }, "Evil Proxy Store");
    expect(r.statusCode).toBe(403);
  });
  it("refuses Origin: null (sandboxed frames, local files)", async () => {
    expect((await write({ origin: "null" }, "Null Store")).statusCode).toBe(403);
  });
  it("accepts the configured web origin", async () => {
    expect((await write({ origin: env.WEB_ORIGIN }, "Own Store")).statusCode).toBe(201);
  });
  it("accepts the page's own site as forwarded by the web app's proxy", async () => {
    expect((await write({ origin: "https://erp.example.in", "x-forwarded-host": "erp.example.in" }, "Proxied Store")).statusCode).toBe(201);
  });
  it("accepts requests with no Origin (server-side, offline app, machines)", async () => {
    expect((await write({}, "Plain Store")).statusCode).toBe(201);
  });
  it("leaves reads alone", async () => {
    const r = await t.app.inject({ method: "GET", url: "/inventory/setup", headers: { cookie: owner, origin: "https://evil.example" } });
    expect(r.statusCode).toBe(200);
  });
});
