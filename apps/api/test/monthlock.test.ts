import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { OWNER_URL, testApp } from "./helpers.js";

// A closed month is a boundary the whole system keeps: postings, reversals and stock movements into it are refused until it is reopened with a reason.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let owner: ReturnType<typeof postgres>;
const id: Record<string, string> = {};
const PERIOD = "2026-10";

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown = {}) => t.call(c, "POST", url, body);
const journal = (date: string, amount = "100") => post("/vouchers", { type: "journal", date, lines: [{ accountId: id.cash, debit: amount }, { accountId: id.owners_capital, credit: amount }] });
const closeMonth = (period: string) => post("/close/month", { period });
const reopen = async (period: string) => {
  expect((await post("/auth/step-up", { password: "correct horse battery" })).status).toBe(200);
  return post("/close/reopen", { period, reason: "Late entry found" });
};

beforeAll(async () => {
  t = await testApp();
  owner = postgres(OWNER_URL, { max: 1 });
  c = (await t.signup("monthlock", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.customer = (await post("/accounts", { name: "Lock Customer", groupId: group("sundry_debtors"), stateCode: "27" })).body.id;
  id.supplier = (await post("/accounts", { name: "Lock Supplier", groupId: group("sundry_creditors"), stateCode: "27" })).body.id;
  for (const a of (await get("/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.item = (await post("/items", { name: "Lock cloth", hsn: "5208", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500", purchaseRate: "300" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.main, qty: "50", rate: "300" }] });
  await t.call(c, "PATCH", `/accounts/${id.owners_capital}`, { openingBalance: "-15000.00" });
});
afterAll(async () => { await owner.end(); await t.close(); });

describe("after a month is closed", () => {
  let earlier = "";
  it("closes", async () => {
    earlier = (await journal("2026-10-05")).body.id;                          // entered while the month was open
    const r = await closeMonth(PERIOD);
    expect(r.status, JSON.stringify(r.body)).toBe(200);
  });

  it("refuses every kind of posting dated in it, with the same clear error", async () => {
    const refused = (r: { status: number; body: { error?: string } }) => [r.status, r.body.error];
    expect(refused(await journal("2026-10-20"))).toEqual([409, "month_closed"]);
    expect(refused(await post("/sales-invoices", { customerId: id.customer, date: "2026-10-20", lines: [{ itemId: id.item, qty: "1", rate: "500" }] }))).toEqual([409, "month_closed"]);
    expect(refused(await post("/purchase-bills", { supplierId: id.supplier, date: "2026-10-20", supplierInvoiceNo: "ML-1", supplierInvoiceDate: "2026-10-20", lines: [{ itemId: id.item, qty: "1", rate: "300" }] }))).toEqual([409, "month_closed"]);
    expect(refused(await post("/stock-journals", { kind: "adjustment", date: "2026-10-21", lines: [{ itemId: id.item, warehouseId: id.main, qty: "2", direction: "in", rate: "300" }] }))).toEqual([409, "month_closed"]);
    expect(refused(await post("/stock-journals", { kind: "issue", date: "2026-10-22", lines: [{ itemId: id.item, warehouseId: id.main, qty: "1" }] }))).toEqual([409, "month_closed"]);
  });

  it("refuses to cancel something dated in it, and leaves it posted", async () => {
    const r = await post(`/vouchers/${earlier}/cancel`, { reason: "Trying to reverse into a closed month" });
    expect([r.status, r.body.error]).toEqual([409, "month_closed"]);
    expect((await get(`/vouchers/${earlier}`)).status).toBe("posted");
  });

  it("still posts in the next month", async () => {
    expect((await journal("2026-11-03")).status).toBe(201);
  });

  it("is also kept by the database itself, for a write that does not come through the API", async () => {
    const [row] = await owner<{ tenant_id: string; company_id: string }[]>`select tenant_id, company_id from items where id = ${id.item}`;
    const raw = owner`insert into stock_ledger (tenant_id, company_id, item_id, warehouse_id, date, qty_in, qty_out, rate, source_type, source_id)
      values (${row!.tenant_id}, ${row!.company_id}, ${id.item}, ${id.main}, '2026-10-25', 1, 0, 300, 'stock_journal', gen_random_uuid())`;
    await expect(raw).rejects.toThrow(/month_closed/);
  });

  it("keeps the reports saved at the close, and no one can edit or delete them", async () => {
    const snaps = (await get(`/close/snapshots?period=${PERIOD}`)).snapshots as { id: string; kind: string; version: number }[];
    expect(snaps.filter((s) => s.version === 1)).toHaveLength(3);
    await expect(owner`update report_snapshots set data = '{}'::jsonb where id = ${snaps[0]!.id}`).rejects.toThrow(/append-only/);
    await expect(owner`delete from report_snapshots where id = ${snaps[0]!.id}`).rejects.toThrow(/append-only/);
  });

  it("opens again when reopened with a reason, then closes again as a second version beside the first", async () => {
    expect((await reopen(PERIOD)).status).toBe(200);
    expect((await journal("2026-10-20", "250")).status).toBe(201);
    expect((await post(`/vouchers/${earlier}/cancel`, { reason: "Wrong month" })).status).toBe(200);
    expect((await closeMonth(PERIOD)).status).toBe(200);
    const snaps = (await get(`/close/snapshots?period=${PERIOD}`)).snapshots as { kind: string; version: number }[];
    expect(snaps.filter((s) => s.kind === "trial_balance").map((s) => s.version).sort()).toEqual([1, 2]);
    expect((await journal("2026-10-26")).body.error).toBe("month_closed");
  });
});

describe("closing while someone is posting", () => {
  it("never closes over a posting that went through: either the posting is refused or the saved reports include it", async () => {
    const months = ["2026-05", "2026-06", "2026-07", "2026-08", "2026-09"];
    const outcomes: string[] = [];
    for (const [i, month] of months.entries()) {
      const amount = String(1000 + i);
      const before = (await get(`/reports/trial-balance?asOf=${month}-30`)).totalDebit as string;
      const [closed, posted] = await Promise.all([closeMonth(month), journal(`${month}-15`, amount)]);
      expect([200, 409]).toContain(closed.status);
      expect([201, 409]).toContain(posted.status);
      if (closed.status !== 200) { outcomes.push("close_refused"); continue; }
      const snap = ((await get(`/close/snapshots?period=${month}`)).snapshots as { id: string; kind: string }[]).find((s) => s.kind === "trial_balance")!;
      const saved = (await get(`/close/snapshots/${snap.id}`)).data.totalDebit as string;
      if (posted.status === 201) {
        expect(Number(saved) - Number(before)).toBeCloseTo(Number(amount), 2);       // the saved report includes the posting
        outcomes.push("posted_then_closed");
      } else {
        expect(posted.body.error).toBe("month_closed");
        expect(Number(saved)).toBeCloseTo(Number(before), 2);                          // the posting was refused and is not in it
        outcomes.push("closed_then_refused");
      }
    }
    expect(outcomes).not.toContain("close_refused");
  });
});
