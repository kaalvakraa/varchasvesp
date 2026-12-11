import { Writable } from "node:stream";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { createDb } from "@varchasv/db";
import { buildApp } from "../src/app.js";
import { clientType } from "../src/lib/idempotency.js";
import { LogMailer } from "../src/lib/mailer.js";
import { APP_URL, testApp } from "./helpers.js";

// DEV-004, owner decision of 8 Dec 2026: phase it in. Phase 1 (now): every create request that arrives without an
// Idempotency-Key is logged (route, kind of client, business and company), so the clients that still send none can be
// found. Phase 2 (later, IDEMPOTENCY_REQUIRED=critical, off by default): the key becomes mandatory for device and offline
// clients, and for the routes that create money documents.
const lines: Record<string, unknown>[] = [];
const sink = new Writable({ write(chunk, _enc, done) { for (const l of String(chunk).split("\n")) if (l.trim()) lines.push(JSON.parse(l)); done(); } });
const appDb = createDb(APP_URL, { max: 2 });
let app: Awaited<ReturnType<typeof buildApp>>;
let t: Awaited<ReturnType<typeof testApp>>;
let cookie = "", token = "", tenantId = "", companyId = "";
const acct: Record<string, string> = {};
const today = businessDate();
const missing = () => lines.filter((l) => l.msg === "create request without idempotency key");

const browser = { "user-agent": "Mozilla/5.0 (Windows NT 10.0) Chrome/140" };
const send = async (method: string, url: string, payload: unknown, headers: Record<string, string>) => {
  const res = await app.inject({ method, url, headers, payload } as Parameters<typeof app.inject>[0]);
  return { status: res.statusCode, body: res.body ? res.json() : undefined };
};
const journal = (amount = "10") => ({ companyId, type: "journal", date: today, lines: [{ accountId: acct.cash, debit: amount }, { accountId: acct.sales, credit: amount }] });

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("idem-phase1");
  cookie = s.cookie; tenantId = s.body.tenantId; companyId = s.body.companyId;
  token = (await t.call("", "POST", "/auth/login", { email: s.email, password: "correct horse battery", client: "app" })).body.token;
  for (const a of (await t.call(cookie, "GET", "/accounts")).body as { id: string; key: string | null }[]) if (a.key) acct[a.key] = a.id;
  app = await buildApp({ db: appDb.db, logger: { level: "info", stream: sink }, rateLimits: false, mailer: new LogMailer(() => {}) });
});
afterAll(async () => {
  delete process.env.IDEMPOTENCY_REQUIRED;
  await app.close();
  await appDb.close();
  await t.close();
});

describe("phase 1: create requests without a key are logged", () => {
  it("logs a key-less create with its route, client, business and company", async () => {
    lines.length = 0;
    expect((await send("POST", "/vouchers", journal(), { cookie, ...browser })).status).toBe(201);
    expect(missing()).toHaveLength(1);
    expect(missing()[0]).toMatchObject({ idempotency: "missing_key", method: "POST", route: "/vouchers", client: "browser", tenantId, companyId });
  });

  it("does not log a create that carries a key, a read, or the device batch (which has its own ids)", async () => {
    lines.length = 0;
    expect((await send("POST", "/vouchers", journal("11"), { cookie, ...browser, "idempotency-key": `phase1-${Date.now()}` })).status).toBe(201);
    expect((await send("GET", "/vouchers", undefined, { cookie, ...browser })).status).toBe(200);
    await send("POST", "/sync/push", { deviceId: crypto.randomUUID(), ops: [] }, { authorization: `Bearer ${token}` });
    expect(missing()).toEqual([]);
  });

  it("tells a device or offline client from a browser", () => {
    const req = (headers: Record<string, string>) => ({ headers }) as never;
    expect(clientType(req({ authorization: "Bearer abc" }))).toBe("device");
    expect(clientType(req({ "user-agent": "Dart/3.5 (dart:io)" }))).toBe("device");
    expect(clientType(req({ "x-client": "offline" }))).toBe("device");
    expect(clientType(req({ ...browser, cookie: "vsid=x" }))).toBe("browser");
    expect(clientType(req({ "user-agent": "curl/8.0" }))).toBe("other");
  });
});

describe("phase 2 switch (IDEMPOTENCY_REQUIRED=critical, off unless set)", () => {
  it("is off by default: nothing is refused for want of a key", async () => {
    delete process.env.IDEMPOTENCY_REQUIRED;
    expect((await send("POST", "/warehouses", { name: "Off by default" }, { authorization: `Bearer ${token}` })).status).toBe(201);
    expect((await send("POST", "/vouchers", journal("12"), { cookie, ...browser })).status).toBe(201);
  });

  it("when on, a device client must send a key on every create, and a browser on the money routes only", async () => {
    process.env.IDEMPOTENCY_REQUIRED = "critical";
    try {
      const device = { authorization: `Bearer ${token}` };
      const refused = await send("POST", "/warehouses", { name: "Device without key" }, device);
      expect(refused).toMatchObject({ status: 428, body: { error: "idempotency_key_required" } });
      expect((await send("POST", "/warehouses", { name: "Device with key" }, { ...device, "idempotency-key": `phase2-${Date.now()}-a` })).status).toBe(201);

      expect((await send("POST", "/vouchers", journal("13"), { cookie, ...browser })).status).toBe(428);
      expect((await send("POST", "/vouchers", journal("13"), { cookie, ...browser, "idempotency-key": `phase2-${Date.now()}-b` })).status).toBe(201);
      // Not a money route: a browser is not held to it yet.
      expect((await send("POST", "/warehouses", { name: "Browser without key" }, { cookie, ...browser })).status).toBe(201);
      // The device batch dedupes by document id and stays exempt.
      expect((await send("POST", "/sync/push", { deviceId: crypto.randomUUID(), ops: [] }, device)).status).not.toBe(428);
    } finally { delete process.env.IDEMPOTENCY_REQUIRED; }
  });
});
