import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { addDaysIso, businessDate, fiscalYearOf } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// R63: financial documents may be dated up to 30 days ahead (a company setting that needs its own right to change); beyond that only with a right nobody holds
// by default, a reason and an audit entry; the books' supported range is absolute; and no posting ever creates a financial year.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let tenantId: string;
const id: Record<string, string> = {};
const today = businessDate();
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const put = (body: unknown) => t.call(c, "PUT", "/settings/preferences", body);
const send = async (url: string, payload: unknown, headers: Record<string, string> = {}, method = "POST") => {
  const res = await t.app.inject({ method, url, headers: { cookie: c, ...headers }, payload } as Parameters<typeof t.app.inject>[0]);
  return { status: res.statusCode, body: res.body ? res.json() : undefined };
};
const sql = () => t.ownerDb.client;
const voucher = (date: string, headers: Record<string, string> = {}) => send("/vouchers", { type: "journal", date, lines: [{ accountId: id.cash, debit: "10" }, { accountId: id.sales, credit: "10" }] }, headers);
const limit = addDaysIso(today, 30);

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("postdate", { gstin: "27AAPFU0939F1ZV" });
  c = s.cookie as string; tenantId = s.body.tenantId;
  const accounts: { id: string; key: string | null }[] = await get("/accounts");
  for (const a of accounts) if (a.key) id[a.key] = a.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.item = (await send("/items", { name: "Date item", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "100", purchaseRate: "50" })).body.id;
  // The day 30 ahead may fall in a financial year not yet opened (late in March); open it on purpose so the window itself is what is tested.
  const fy = fiscalYearOf(limit);
  await send("/fiscal-years", { fromYear: Number(fy.start.slice(0, 4)) });
});
afterAll(() => t.close());

describe("the 30 day window", () => {
  it("allows a document dated today and one dated 30 days ahead, and refuses 31", async () => {
    expect((await voucher(today)).status).toBe(201);
    expect((await voucher(limit)).status).toBe(201);
    const over = await voucher(addDaysIso(today, 31));
    expect([over.status, over.body.error]).toEqual([403, "beyond_posting_window"]);
  });

  it("applies to stock entries and invoices as much as to vouchers", async () => {
    const date = addDaysIso(today, 40);
    const stockEntry = await send("/stock-journals", { kind: "adjustment", date, lines: [{ itemId: id.item, warehouseId: id.main, qty: "1", direction: "in", rate: "50" }] });
    expect([stockEntry.status, stockEntry.body.error]).toEqual([403, "beyond_posting_window"]);
    const cust = (await send("/accounts", { name: "Date customer", groupId: ((await get("/accounts/groups")) as { id: string; key: string }[]).find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
    const inv = await send("/sales-invoices", { customerId: cust, date, lines: [{ itemId: id.item, qty: "1", rate: "100" }] });
    expect([inv.status, inv.body.error]).toEqual([403, "beyond_posting_window"]);
  });

  it("is not a limit on planned dates such as a purchase order's expected delivery", async () => {
    const sup = (await send("/accounts", { name: "Date supplier", groupId: ((await get("/accounts/groups")) as { id: string; key: string }[]).find((g) => g.key === "sundry_creditors")!.id, stateCode: "27" })).body.id;
    const po = await send("/purchase-orders", { supplierId: sup, date: today, expectedOn: addDaysIso(today, 400), lines: [{ itemId: id.item, qty: "5", rate: "50" }] });
    expect(po.status, JSON.stringify(po.body)).toBe(201);
  });
});

describe("changing the window", () => {
  it("needs its own right: settings access alone is not enough, and the change is audited", async () => {
    await sql()`update roles set permissions = array_remove(permissions, 'special.setPostingWindow') where tenant_id = ${tenantId}::uuid and key = 'owner'`;
    const refused = await put({ "txn.futurePostingDays": "60" });
    expect([refused.status, refused.body.error]).toEqual([403, "needs_posting_window_right"]);
    await sql()`update roles set permissions = array_append(permissions, 'special.setPostingWindow') where tenant_id = ${tenantId}::uuid and key = 'owner'`;
    expect((await put({ "txn.futurePostingDays": "60" })).status).toBe(200);
    const audit = await sql()`select count(*)::int as n from audit_log where tenant_id = ${tenantId}::uuid and entity = 'company_preferences' and after::text like '%futurePostingDays%'`;
    expect(audit[0]!.n).toBeGreaterThan(0);
    expect((await voucher(addDaysIso(today, 60))).status).toBe(201);
    expect((await voucher(addDaysIso(today, 61))).body.error).toBe("beyond_posting_window");
    expect((await put({ "txn.futurePostingDays": "30" })).status).toBe(200);
  });

  it("can be set to nothing ahead at all", async () => {
    expect((await put({ "txn.futurePostingDays": "0" })).status).toBe(200);
    expect((await voucher(addDaysIso(today, 1))).body.error).toBe("beyond_posting_window");
    expect((await voucher(today)).status).toBe(201);
    expect((await put({ "txn.futurePostingDays": "30" })).status).toBe(200);
  });

  it("refuses a window that is not a number from 0 to 365", async () => {
    for (const v of ["-1", "366", "abc", "1.5"]) expect((await put({ "txn.futurePostingDays": v })).status, v).toBe(400);
  });
});

describe("posting beyond the window", () => {
  const date = addDaysIso(today, 45);
  it("is not allowed to an owner just for being the owner", async () => {
    const r = await voucher(date, { "x-posting-date-override": "Customer pre-booked the season order" });
    expect([r.status, r.body.error]).toEqual([403, "beyond_posting_window"]);
  });

  it("needs the specific right, then a reason, and keeps the use in the audit trail", async () => {
    await sql()`update roles set permissions = array_append(permissions, 'special.postBeyondWindow') where tenant_id = ${tenantId}::uuid and key = 'owner'`;
    const open = fiscalYearOf(date);
    await send("/fiscal-years", { fromYear: Number(open.start.slice(0, 4)) });
    expect((await voucher(date)).body.error).toBe("override_reason_required");
    expect((await voucher(date, { "x-posting-date-override": "too short" })).body.error).toBe("override_reason_required");
    const ok = await voucher(date, { "x-posting-date-override": "Customer pre-booked the season order" });
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    const rows = await sql()`select after from audit_log where tenant_id = ${tenantId}::uuid and entity = 'posting_date' and action = 'override'`;
    expect(rows.length).toBe(1);
    expect(rows[0]!.after).toMatchObject({ date, reason: "Customer pre-booked the season order", windowDays: 30 });
    // The next day's window still holds without the header: the override belongs to the one request, not to the person.
    expect((await voucher(date)).body.error).toBe("override_reason_required");
  });

  it("never reaches outside the supported range, and 9999-12-31 creates no financial year", async () => {
    const before = ((await get("/fiscal-years")) as { label: string }[]).length;
    for (const d of ["9999-12-31", "2100-01-01", "2099-12-31"]) {
      const r = await voucher(d, { "x-posting-date-override": "Trying every route to a far date" });
      expect(r.status >= 400 && r.status < 500, `${d} -> ${r.status} ${JSON.stringify(r.body)}`).toBe(true);
    }
    expect(((await get("/fiscal-years")) as { label: string }[]).length).toBe(before);
    expect((await voucher("9999-12-31")).body.error).toBe("date_out_of_range");
    await sql()`update roles set permissions = array_remove(permissions, 'special.postBeyondWindow') where tenant_id = ${tenantId}::uuid and key = 'owner'`;
  });
});

describe("financial years", () => {
  it("are never made by posting: a date in a year that is not open is refused, in any entry path", async () => {
    expect((await put({ "txn.futurePostingDays": "365" })).status).toBe(200);
    const start = Number(fiscalYearOf(addDaysIso(today, 300)).start.slice(0, 4)) + 1;
    const date = `${start}-04-02`;
    if (date <= addDaysIso(today, 365)) {
      const r = await voucher(date);
      expect([r.status, r.body.error]).toEqual([409, "financial_year_not_configured"]);
      const stock = await send("/stock-journals", { kind: "adjustment", date, lines: [{ itemId: id.item, warehouseId: id.main, qty: "1", direction: "in", rate: "50" }] });
      expect(stock.status).toBe(409);
    }
    expect((await put({ "txn.futurePostingDays": "30" })).status).toBe(200);
  });

  it("are opened for every year since the books began when a business is set up", async () => {
    const labels = ((await get("/fiscal-years")) as { label: string }[]).map((f) => f.label);
    expect(labels).toContain(fiscalYearOf(today).label);
  });
});

describe("documents already beyond the window", () => {
  it("are listed for review and left as they are", async () => {
    const before = ((await get("/vouchers?limit=500")) as unknown[]).length;
    const r = await get("/reports/future-dated-postings");
    expect(r.window).toMatchObject({ days: 30, latestWithoutOverride: limit });
    const dates = (r.vouchers as { date: string }[]).map((v) => v.date);
    expect(dates).toContain(addDaysIso(today, 45));
    expect(dates).toContain(addDaysIso(today, 60));
    expect(dates).not.toContain(limit);
    expect(((await get("/vouchers?limit=500")) as unknown[]).length).toBe(before);
  });
});
