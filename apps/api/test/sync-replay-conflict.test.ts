import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { APP_URL, testApp } from "./helpers.js";

// V-11 / DEV-001, owner decision of 8 Dec 2026: a device that pushes a document id it has already pushed is either
// retrying (same content: it gets the first answer back, nothing new is made) or has changed the document offline
// after sending it (different content: refused with 409, and the changed copy is kept in a quarantine an admin can
// read). A correction is always a new document, never an edit through a reused id.
let t: Awaited<ReturnType<typeof testApp>>;
let token = "", cookie = "", deviceId = "", otherDevice = "", companyId = "", customer = "", item = "";
const acct: Record<string, string> = {};
const uuid = () => crypto.randomUUID();

async function device(method: string, url: string, payload?: unknown) {
  const res = await t.app.inject({ method: method as "GET", url, headers: { authorization: `Bearer ${token}` }, payload: payload as object });
  return { status: res.statusCode, body: res.json() };
}
const push = (ops: unknown[], from = deviceId) => device("POST", "/sync/push", { deviceId: from, ops });

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("sync-conflict");
  cookie = s.cookie;
  token = (await t.call("", "POST", "/auth/login", { email: s.email, password: "correct horse battery", client: "app" })).body.token;
  deviceId = (await device("POST", "/devices", { name: "Field phone", platform: "android" })).body.id;
  otherDevice = (await device("POST", "/devices", { name: "Second phone", platform: "android" })).body.id;
  const pull = await device("GET", `/sync/pull?deviceId=${deviceId}`);
  companyId = pull.body.companies[0].id;
  for (const a of pull.body.accounts) if (a.key) acct[a.key] = a.id;
  const groups: { id: string; key: string }[] = (await t.call(cookie, "GET", "/accounts/groups")).body;
  customer = (await t.call(cookie, "POST", "/accounts", { name: "Field Customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const setup = (await t.call(cookie, "GET", "/inventory/setup")).body;
  item = (await t.call(cookie, "POST", "/items", { name: "Field Item", uomId: setup.uoms[0].id, gstRate: "5" })).body.id;
});
afterAll(() => t.close());

const order = (id: string, qty: string, rate: string, narration?: string) => ({
  opId: uuid(), kind: "sales.order", payload: { id, customerId: customer, date: "2026-12-01", ...(narration ? { narration } : {}), lines: [{ itemId: item, qty, rate }] },
});

describe("a replayed sync id", () => {
  const orderId = uuid();
  let first: { id: string; number: string; total: string };

  it("with the same content returns the original result and makes nothing new", async () => {
    const a = await push([order(orderId, "1", "100.00")]);
    expect(a.body.results[0]).toMatchObject({ ok: true });
    first = a.body.results[0].result;
    // A retry: a new op id (the queue entry was rebuilt), the same document, amounts written another way.
    const b = await push([order(orderId, "1", "100")]);
    expect(b.body.results[0]).toMatchObject({ ok: true, result: { ...first, replayed: true } });
    const list = (await t.call(cookie, "GET", "/sales-orders")).body as { id: string }[] | { rows: { id: string }[] };
    const rows = Array.isArray(list) ? list : list.rows;
    expect(rows.filter((r) => r.id === orderId)).toHaveLength(1);
  });

  it("with different content is refused with 409 and quarantined, and the stored document is unchanged", async () => {
    const changed = order(orderId, "5", "999.00", "changed offline");
    const r = await push([changed]);
    expect(r.body.results[0]).toMatchObject({ opId: changed.opId, ok: false, status: 409, error: "sync_conflict" });
    const stored = (await t.call(cookie, "GET", `/sales-orders/${orderId}`)).body;
    expect(stored.total).toBe(first.total);

    const q = await t.call(cookie, "GET", "/sync/quarantine");
    expect(q.status).toBe(200);
    expect(q.body).toHaveLength(1);
    expect(q.body[0]).toMatchObject({ deviceId, kind: "sales.order", syncId: orderId, opId: changed.opId, companyId });
    expect(q.body[0].originalHash).toMatch(/^[0-9a-f]{64}$/);
    expect(q.body[0].replayHash).toMatch(/^[0-9a-f]{64}$/);
    expect(q.body[0].originalHash).not.toBe(q.body[0].replayHash);
    expect(q.body[0].payload).toMatchObject({ id: orderId, narration: "changed offline" });
    expect(q.body[0].createdAt).toBeTruthy();

    // The same conflicting copy sent again is refused again but kept once.
    expect((await push([changed])).body.results[0]).toMatchObject({ ok: false, status: 409 });
    expect((await t.call(cookie, "GET", "/sync/quarantine")).body).toHaveLength(1);
    // The original content still replays cleanly after a conflict.
    expect((await push([order(orderId, "1", "100.00")])).body.results[0]).toMatchObject({ ok: true, result: { replayed: true } });
  });

  it("applies to vouchers too, whichever device replays the id", async () => {
    const id = uuid();
    const v = (amount: string) => ({ opId: uuid(), kind: "voucher.create", payload: {
      id, companyId, type: "receipt", date: "2026-12-01", number: "RA1/26-27/00001", seq: 1, lines: [{ accountId: acct.cash, debit: amount }, { accountId: acct.sales, credit: amount }],
    } });
    expect((await push([v("10")])).body.results[0]).toMatchObject({ ok: true });
    expect((await push([v("10.00")])).body.results[0]).toMatchObject({ ok: true, result: { replayed: true } });
    expect((await push([v("11")], otherDevice)).body.results[0]).toMatchObject({ ok: false, status: 409, error: "sync_conflict" });
    const q = (await t.call(cookie, "GET", "/sync/quarantine")).body as { syncId: string; deviceId: string }[];
    expect(q.find((x) => x.syncId === id)).toMatchObject({ deviceId: otherDevice });
  });

  it("is an admin's list: a viewer cannot read it, and another business never sees it", async () => {
    const other = await t.signup("sync-conflict-other");
    expect((await t.call(other.cookie, "GET", "/sync/quarantine")).body).toEqual([]);
    const roles = (await t.call(cookie, "GET", "/roles")).body as { id: string; key: string }[];
    const inv = await t.call(cookie, "POST", "/invitations", { email: `viewer-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === "viewer")!.id });
    const viewer = (await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Read Only", password: "viewer-password-1" })).cookie;
    expect((await t.call(viewer, "GET", "/sync/quarantine")).status).toBe(403);
  });

  it("keeps the quarantine under row-level security and append-only for the app role", async () => {
    const app = postgres(APP_URL, { max: 1 });
    try {
      expect(await app`select count(*)::int as n from sync_quarantine`).toEqual([{ n: 0 }]);
      await expect(app`update sync_quarantine set payload = '{}'::jsonb`).rejects.toThrow();
      await expect(app`delete from sync_applied`).rejects.toThrow();
    } finally { await app.end(); }
  });
});
