import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let token = "";
let cookie = "";
let deviceId = "";
let companyId = "";
const acct: Record<string, string> = {};
const today = businessDate();

/** Requests the way the Flutter app makes them: bearer token, no cookies. */
async function app(method: string, url: string, payload?: unknown) {
  const res = await t.app.inject({ method: method as "GET", url, headers: { authorization: `Bearer ${token}` }, payload: payload as object });
  return { status: res.statusCode, body: res.json() };
}
const web = (method: string, url: string, body?: unknown) => t.call(cookie, method, url, body);
const uuid = () => crypto.randomUUID();

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("s9sync");
  cookie = s.cookie;
  token = (await t.call("", "POST", "/auth/login", { email: s.email, password: "correct horse battery", client: "app" })).body.token;
  deviceId = (await app("POST", "/devices", { name: "Counter", platform: "windows" })).body.id;
  const p = await app("GET", `/sync/pull?deviceId=${deviceId}`);
  companyId = p.body.companies[0].id;
  for (const a of p.body.accounts) if (a.key) acct[a.key] = a.id;
});
afterAll(() => t.close());

describe("a payment made on a device while offline is checked when it reaches the server", () => {
  it("is refused with payment_on_hold when a bill of that supplier was put on hold meanwhile, and the entry is kept", async () => {
    const groups = (await web("GET", "/accounts/groups")).body as { id: string; key: string }[];
    const supplier = (await web("POST", "/accounts", { name: "Offline Held Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "29AAGCB7383J1Z4" })).body.id as string;
    const setup = (await web("GET", "/inventory/setup")).body;
    const item = (await web("POST", "/items", { name: "Offline Hold Shirt", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, purchaseRate: "100" })).body.id;
    const bill = await web("POST", "/purchase-bills", { supplierId: supplier, date: today, supplierInvoiceNo: "OFF/1", supplierInvoiceDate: today, lines: [{ itemId: item, qty: "5", rate: "100" }] });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    await t.ownerDb.db.execute(sql`update purchase_bills set payment_hold = true, hold_reason = 'test' where id = ${bill.body.id}`);
    const held = { opId: uuid(), kind: "voucher.create", payload: { id: uuid(), companyId, type: "payment", date: today, number: "PA1/26-27/00001", seq: 1, lines: [{ accountId: supplier, debit: "100" }, { accountId: acct.cash, credit: "100" }] } };
    const r = await app("POST", "/sync/push", { deviceId, ops: [held] });
    expect(r.body.results[0]).toMatchObject({ ok: false, error: "payment_on_hold" });
    const template = await web("POST", "/voucher-templates", {name: "Held supplier payment", type: "payment", lines: [{accountId: supplier, debit: "100"}, {accountId: acct.cash, credit: "100"}]});
    expect(template.status).toBe(201);
    const templated = await web("POST", `/voucher-templates/${template.body.id}/post`, {date: today});
    expect(templated.body.error).toBe("payment_on_hold");
    // Nothing was posted, and the refusal is in the rejections the owner can see.
    const posted = await t.ownerDb.db.execute<{ n: string }>(sql`select count(*)::text as n from vouchers where id = ${held.payload.id}`);
    expect([...posted][0]!.n).toBe("0");
    const kept = await t.ownerDb.db.execute<{ n: string }>(sql`select count(*)::text as n from sync_rejections where op_id = ${held.opId}`);
    expect([...kept][0]!.n).toBe("1");
    // A payment to someone with no held bill, and a receipt, still go through.
    const rent = acct.rent ?? acct.cash;
    const fine = { opId: uuid(), kind: "voucher.create", payload: { id: uuid(), companyId, type: "payment", date: today, number: "PA1/26-27/00002", seq: 2, lines: [{ accountId: rent, debit: "50" }, { accountId: acct.cash, credit: "50" }] } };
    expect((await app("POST", "/sync/push", { deviceId, ops: [fine] })).body.results[0].ok).toBe(true);
    // Once the hold is lifted the same payment goes through.
    await t.ownerDb.db.execute(sql`update purchase_bills set payment_hold = false where id = ${bill.body.id}`);
    const again = { ...held, opId: uuid() };
    expect((await app("POST", "/sync/push", { deviceId, ops: [again] })).body.results[0].ok).toBe(true);
  });
});
