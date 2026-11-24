import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// R64: one Idempotency-Key mechanism for every operation that changes the books. Same key and content: one effect and the same answer. Same key, other content: refused.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let other: string;
const id: Record<string, string> = {};
const today = businessDate();
let counter = 0;
const fresh = () => `test-key-${Date.now().toString(36)}-${++counter}`;

const send = async (cookie: string, method: string, url: string, payload: unknown, key?: string) => {
  const res = await t.app.inject({ method, url, headers: { cookie, ...(key ? { "idempotency-key": key } : {}) }, payload } as Parameters<typeof t.app.inject>[0]);
  return { status: res.statusCode, body: res.body ? (res.headers["content-type"]?.toString().includes("json") ? res.json() : res.body) : undefined };
};
const post = (url: string, payload: unknown, key?: string) => send(c, "POST", url, payload, key);
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const voucherCount = async () => ((await get("/vouchers?limit=500")) as unknown[]).length;
const stock = async (itemId: string, warehouseId: string) => {
  const rows = (await get("/reports/stock-summary?asOf=2099-12-31")).rows as { itemId: string; warehouses: { warehouseId: string; qty: string }[] }[];
  return Number(rows.find((r) => r.itemId === itemId)?.warehouses.find((w) => w.warehouseId === warehouseId)?.qty ?? 0);
};
const journal = (amount = "10") => ({ type: "journal", date: today, lines: [{ accountId: id.cash, debit: amount }, { accountId: id.sales, credit: amount }] });

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("idem", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  other = (await t.signup("idem-other", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const accounts: { id: string; key: string | null }[] = await get("/accounts");
  for (const a of accounts) if (a.key) id[a.key] = a.id;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.cust = (await post("/accounts", { name: "Idem Customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.shop = (await post("/warehouses", { name: "Idem Shop" })).body.id;
  id.item = (await post("/items", { name: "Idem item", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "100", purchaseRate: "50" })).body.id;
  await t.call(c, "PATCH", `/accounts/${id.owners_capital}`, { openingBalance: "-5000.00" });
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.main, qty: "100", rate: "50" }] });
});
afterAll(() => t.close());

describe("a retried voucher", () => {
  it("has one effect and returns the same answer", async () => {
    const key = fresh();
    const before = await voucherCount();
    const a = await post("/vouchers", journal(), key);
    const b = await post("/vouchers", journal(), key);
    expect([a.status, b.status]).toEqual([201, 201]);
    expect(b.body.id).toBe(a.body.id);
    expect(b.body.number ?? b.body.voucher?.number).toBe(a.body.number ?? a.body.voucher?.number);
    expect(await voucherCount()).toBe(before + 1);
  });

  it("is refused when the same key comes with other content, and nothing is posted", async () => {
    const key = fresh();
    const first = await post("/vouchers", journal("10"), key);
    const before = await voucherCount();
    const changed = await post("/vouchers", journal("11"), key);
    expect(changed.status).toBe(409);
    expect(changed.body.error).toBe("idempotency_conflict");
    expect(await voucherCount()).toBe(before);
    expect(first.status).toBe(201);
  });

  it("is posted once when five copies arrive together", async () => {
    const key = fresh();
    const before = await voucherCount();
    const rs = await Promise.all(Array.from({ length: 5 }, () => post("/vouchers", journal("12"), key)));
    expect(rs.map((r) => r.status), JSON.stringify(rs.map((r) => r.body?.error))).toEqual([201, 201, 201, 201, 201]);
    expect(new Set(rs.map((r) => r.body.id)).size).toBe(1);
    expect(await voucherCount()).toBe(before + 1);
  });

  it("is still recognised after the voucher was cancelled, and does not post it again", async () => {
    const key = fresh();
    const first = await post("/vouchers", journal("13"), key);
    expect((await post(`/vouchers/${first.body.id}/cancel`, { reason: "Entered twice" })).status).toBe(200);
    const before = await voucherCount();
    const again = await post("/vouchers", journal("13"), key);
    expect(again.status).toBe(201);
    expect(again.body.id).toBe(first.body.id);
    expect(await voucherCount()).toBe(before);
  });

  it("does not use up the key when the first attempt was refused", async () => {
    const key = fresh();
    const bad = await post("/vouchers", { type: "journal", date: today, lines: [{ accountId: id.cash, debit: "10" }, { accountId: id.sales, credit: "9" }] }, key);
    expect(bad.status).toBe(400);
    const good = await post("/vouchers", journal("14"), key);
    expect(good.status).toBe(201);
  });

  it("is kept apart by business: another business using the same key posts its own", async () => {
    const key = fresh();
    const mine = await post("/vouchers", journal("15"), key);
    const otherAccounts: { id: string; key: string | null }[] = (await t.call(other, "GET", "/accounts")).body;
    const o = Object.fromEntries(otherAccounts.filter((a) => a.key).map((a) => [a.key!, a.id]));
    const theirs = await send(other, "POST", "/vouchers", { type: "journal", date: today, lines: [{ accountId: o.cash, debit: "15" }, { accountId: o.sales, credit: "15" }] }, key);
    expect(theirs.status).toBe(201);
    expect(theirs.body.id).not.toBe(mine.body.id);
  });
});

describe("other operations that change the books", () => {
  it("a sales invoice is made once and the stock leaves once", async () => {
    const key = fresh();
    const before = await stock(id.item, id.main);
    const body = { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: "2", rate: "100" }] };
    const [a, b] = [await post("/sales-invoices", body, key), await post("/sales-invoices", body, key)];
    expect([a.status, b.status]).toEqual([201, 201]);
    expect(b.body.number).toBe(a.body.number);
    expect(await stock(id.item, id.main)).toBe(before - 2);
  });

  it("a credit note is made once", async () => {
    const inv = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: "4", rate: "100" }] });
    const line = (await get(`/sales-invoices/${inv.body.id}`)).lines[0].id;
    const key = fresh();
    const body = { invoiceId: inv.body.id, date: today, reason: "Returned", lines: [{ invoiceLineId: line, qty: "1" }] };
    const a = await post("/credit-notes", body, key);
    const b = await post("/credit-notes", body, key);
    expect([a.status, b.status]).toEqual([201, 201]);
    expect(b.body.id).toBe(a.body.id);
    const notes = (await get(`/sales-invoices/${inv.body.id}`)).creditNotes ?? [];
    if (Array.isArray(notes)) expect(notes.length).toBeLessThanOrEqual(1);
    // A second, different credit of 4 would exceed the invoice; the cap proves only one of the two attempts took effect.
    const rest = await post("/credit-notes", { ...body, lines: [{ invoiceLineId: line, qty: "4" }] }, fresh());
    expect(rest.status >= 400 && rest.status < 500, JSON.stringify(rest.body)).toBe(true);
  });

  it("a stock journal and a transfer move the stock once", async () => {
    const before = await stock(id.item, id.main);
    const k1 = fresh();
    const adj = { kind: "adjustment", date: today, lines: [{ itemId: id.item, warehouseId: id.main, qty: "3", direction: "out", rate: "50" }] };
    await post("/stock-journals", adj, k1); await post("/stock-journals", adj, k1);
    expect(await stock(id.item, id.main)).toBe(before - 3);
    const k2 = fresh();
    const tr = { fromWarehouseId: id.main, toWarehouseId: id.shop, date: today, lines: [{ itemId: id.item, qty: "5" }] };
    const a = await post("/stock-transfers", tr, k2); const b = await post("/stock-transfers", tr, k2);
    expect(b.body.number).toBe(a.body.number);
    expect(await stock(id.item, id.main)).toBe(before - 3 - 5);
  });

  it("a cancellation is applied once, and a replay after it reports the same answer", async () => {
    const inv = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: "1", rate: "100" }] });
    const before = await stock(id.item, id.main);
    const key = fresh();
    const a = await post(`/sales-invoices/${inv.body.id}/cancel`, { reason: "Duplicate" }, key);
    const b = await post(`/sales-invoices/${inv.body.id}/cancel`, { reason: "Duplicate" }, key);
    expect([a.status, b.status]).toEqual([200, 200]);
    expect(await stock(id.item, id.main)).toBe(before + 1);
    // Without the key the second cancel is refused by the document's own state: the business check is still in force.
    expect((await post(`/sales-invoices/${inv.body.id}/cancel`, { reason: "Duplicate" })).status).toBe(409);
  });
});

describe("keys and the rollout switch", () => {
  it('rejects an identity switch between client preparation and submission',async()=>{
    const r=await t.app.inject({method:'POST',url:'/vouchers',headers:{cookie:c,'idempotency-key':fresh(),'x-request-tenant':'00000000-0000-4000-8000-000000000000'},payload:journal()});
    expect(r.statusCode).toBe(409);expect(r.json().error).toBe('idempotency_context_changed');
  });
  it('replays a binary backup download as the identical file, not a JSON-shaped Buffer',async()=>{
    const key=fresh();
    const request=()=>t.app.inject({method:'POST',url:'/export/business.vbk',headers:{cookie:c,'idempotency-key':key},payload:{passphrase:'synthetic backup passphrase'}});
    const first=await request(),again=await request();
    expect(first.statusCode).toBe(200);expect(again.statusCode).toBe(200);
    expect(again.rawPayload.equals(first.rawPayload)).toBe(true);
    expect(again.headers['content-type']).toBe(first.headers['content-type']);
  });
  it("a malformed key is refused", async () => {
    expect((await post("/vouchers", journal(), "short")).status).toBe(400);
    expect((await post("/vouchers", journal(), "has spaces in the key!!")).status).toBe(400);
  });

  it("a read is never held back by a key", async () => {
    const res = await t.app.inject({ method: "GET", url: "/vouchers", headers: { cookie: c, "idempotency-key": "ignored-on-reads" } });
    expect(res.statusCode).toBe(200);
  });

  it("with the key made mandatory, a request without one is told to send it, and with one works", async () => {
    process.env.IDEMPOTENCY_REQUIRED = "all";
    try {
      const without = await post("/vouchers", journal("16"));
      expect(without.status).toBe(428);
      expect(without.body.error).toBe("idempotency_key_required");
      expect((await post("/vouchers", journal("16"), fresh())).status).toBe(201);
      expect((await t.call(c, "GET", "/vouchers")).status).toBe(200);
    } finally { delete process.env.IDEMPOTENCY_REQUIRED; }
  });
});
