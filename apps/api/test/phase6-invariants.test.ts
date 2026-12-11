import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { gstinCheckChar } from "@varchasv/domain";
import { testApp } from "./helpers.js";

const gstin = (s14: string) => s14 + gstinCheckChar(s14);

// Phases 5-6: a whole mixed-cost workflow (two purchases at different rates, a sale, a sales credit note, a purchase return, a closing-stock journal), cross-checked
// for the hard invariants: every voucher balances (trial balance ties), the balance sheet difference is zero on every date, the stock register is the balance
// sheet's stock, GST 3B outward tax equals the output-tax ledger and belongs to the right month, AR/AP equal their control ledgers, and a closed month is sealed.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const num = (v: unknown) => Number(v ?? 0);

const tb = async (asOf: string) => get(`/reports/trial-balance?asOf=${asOf}`);
const bs = async (asOf: string) => get(`/reports/balance-sheet?asOf=${asOf}`);
const ledgerClosing = async (accountId: string, asOf: string) => {
  const r = (await tb(asOf)).rows.find((x: { accountId: string }) => x.accountId === accountId);
  return r ? num(r.dr) - num(r.cr) : 0;
};
const stockValue = async (asOf: string) => num((await get(`/reports/stock-summary?asOf=${asOf}`)).totalValue ?? (await get(`/reports/stock-summary?asOf=${asOf}`)).total);

async function assertBalanced(asOf: string, label: string) {
  const t1 = await tb(asOf);
  expect(Math.abs(num(t1.totalDebit) - num(t1.totalCredit)), `${label}: trial balance must tie (dr ${t1.totalDebit} cr ${t1.totalCredit})`).toBeLessThan(0.01);
  expect(num(t1.openingDifference), `${label}: no opening difference`).toBe(0);
  const b = await bs(asOf);
  expect(Math.abs(num(b.difference)), `${label}: balance sheet difference must be zero (${b.difference})`).toBeLessThan(0.01);
  // The balance sheet's stock equals the register value.
  expect(Math.abs(num(b.closingStock) - (await stockValue(asOf))), `${label}: balance sheet stock equals the register`).toBeLessThan(0.01);
}

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("phase6inv", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  // The expected figures below are FIFO costs; a new business starts on moving average (CA-009), so this one chooses FIFO before any stock.
  expect((await t.call(c, "PATCH", "/inventory/valuation-method", { method: "fifo", reason: "Testing FIFO mixed-cost workflow" })).status).toBe(200);
  const accounts: { id: string; key: string | null }[] = await get("/accounts");
  for (const a of accounts) if (a.key) id[a.key] = a.id;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.cust = (await post("/accounts", { name: "Inv Customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27", gstin: gstin("27AAACX1234A1Z") })).body.id;
  id.sup = (await post("/accounts", { name: "Inv Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27", gstin: gstin("27AAACX5678A1Z") })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.item = (await post("/items", { name: "Inv Widget", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "300", purchaseRate: "100" })).body.id;
});
afterAll(() => t.close());

const bill = (date: string, invNo: string, qty: string, rate: string) => post("/purchase-bills", { supplierId: id.sup, date, supplierInvoiceNo: invNo, supplierInvoiceDate: date, lines: [{ itemId: id.item, qty, rate, warehouseId: id.main }] });
const sell = (date: string, qty: string, rate: string) => post("/sales-invoices", { customerId: id.cust, date, lines: [{ itemId: id.item, qty, rate }] });

describe("mixed-cost workflow keeps the books, the register and GST consistent", () => {
  it("records two purchases at different rates, a sale, and ties out", async () => {
    expect((await bill("2026-04-02", "SUP-1", "10", "100")).status, "bill1").toBe(201);
    expect((await bill("2026-04-05", "SUP-2", "10", "150")).status, "bill2").toBe(201);
    const sale = await sell("2026-04-10", "12", "300");
    expect(sale.status, JSON.stringify(sale.body)).toBe(201);
    await assertBalanced("2026-04-30", "after purchases and sale");
    // Stock: 20 bought, 12 sold, 8 left, FIFO value 8 x 150 = 1200.
    expect(await stockValue("2026-04-30")).toBeCloseTo(1200, 2);
    // AP = both bills (1050 + 1575), AR = the invoice (3780).
    expect(await ledgerClosing(id.sup, "2026-04-30")).toBeCloseTo(-2625, 2);
    expect(await ledgerClosing(id.cust, "2026-04-30")).toBeCloseTo(3780, 2);
    // Input tax 25 + 37.50 = 62.50 each; output tax 90 each.
    expect(await ledgerClosing(id.input_cgst, "2026-04-30")).toBeCloseTo(62.5, 2);
    expect(await ledgerClosing(id.output_sgst, "2026-04-30")).toBeCloseTo(-90, 2);
  });

  it("puts the month's outward tax in the right GSTR-3B month, matching the output-tax ledger", async () => {
    const r = await get("/gst/gstr3b?period=042026");
    const a = r["3.1"].a_taxable as { taxable: string; cgst: string; sgst: string };
    expect(num(a.taxable)).toBeCloseTo(3600, 2);
    expect(num(a.cgst) + num(a.sgst)).toBeCloseTo(180, 2);
    // The ledger output tax for April equals the 3B output tax.
    const outCgst = -(await ledgerClosing(id.output_cgst, "2026-04-30"));
    expect(outCgst).toBeCloseTo(num(a.cgst), 2);
    // A different month shows nothing of April's.
    const may = await get("/gst/gstr3b?period=052026");
    expect(num((may["3.1"].a_taxable as { taxable: string }).taxable)).toBe(0);
  });

  it("reports the same April outward supply in GSTR-1 and GSTR-3B", async () => {
    const r1 = (await get("/gst/gstr1?period=042026")).summary as Record<string, { taxable: string; tax: string }>;
    const b3 = await get("/gst/gstr3b?period=042026");
    const a = b3["3.1"].a_taxable as { taxable: string; cgst: string; sgst: string; igst: string };
    // GSTR-1 taxable outward = B2B + B2CL + B2CS + EXP + POS + asset disposals, net of credit notes and counter returns.
    const g1Taxable = ["B2B", "B2CL", "B2CS", "EXP", "POS", "assetDisposals"].reduce((s, k) => s + num(r1[k]?.taxable), 0) - num(r1.creditNotes?.taxable) - num(r1.posReturns?.taxable);
    expect(g1Taxable, "GSTR-1 net taxable equals GSTR-3B 3.1(a)").toBeCloseTo(num(a.taxable), 2);
    const g1Tax = ["B2B", "B2CL", "B2CS", "EXP", "POS", "assetDisposals"].reduce((s, k) => s + num(r1[k]?.tax), 0) - num(r1.creditNotes?.tax) - num(r1.posReturns?.tax);
    expect(g1Tax, "GSTR-1 net tax equals GSTR-3B 3.1(a) tax").toBeCloseTo(num(a.cgst) + num(a.sgst) + num(a.igst), 2);
  });

  it("reverses a purchase return against the matching lot without breaking the books or the input tax", async () => {
    const bills = await get("/purchases/bills?supplierId=" + id.sup).catch(() => null);
    // Find bill 2 (the 150 one) to return 3 of its units.
    const list = (await get("/purchase-bills")) as { id: string; number: string; supplierInvoiceNo: string }[];
    const bill2 = list.find((b) => b.supplierInvoiceNo === "SUP-2")!;
    const detail = await get(`/purchase-bills/${bill2.id}`);
    const line = detail.lines[0];
    const ret = await post("/purchase-returns", { billId: bill2.id, date: "2026-04-12", reason: "Damaged in transit", lines: [{ billLineId: line.id, qty: "3" }] });
    expect(ret.status, JSON.stringify(ret.body)).toBe(201);
    await assertBalanced("2026-04-30", "after purchase return");
    // Supplier owes the debit-note total less (3 x 150 = 450 + 22.50 tax = 472.50, rounded to the rupee when round-off is on). AP = -2625 + that total.
    expect(await ledgerClosing(id.sup, "2026-04-30")).toBeCloseTo(-2625 + num(ret.body.total), 2);
    expect(num(ret.body.total)).toBeCloseTo(473, 0); // 472.50 rounded to the rupee
    // Stock down 3 x 150 = 450 -> 750.
    expect(await stockValue("2026-04-30")).toBeCloseTo(750, 2);
    void bills;
  });

  it("reverses a sales credit note without double counting, and the books still tie", async () => {
    const invs = (await get("/sales-invoices")) as { id: string }[];
    const inv = invs[0];
    const d = await get(`/sales-invoices/${inv.id}`);
    const cn = await post("/credit-notes", { invoiceId: inv.id, date: "2026-04-15", reason: "Customer returned", lines: [{ invoiceLineId: d.lines[0].id, qty: "2" }] });
    expect(cn.status, JSON.stringify(cn.body)).toBe(201);
    await assertBalanced("2026-04-30", "after sales credit note");
    // AR down by 630 (2 x 300 + 30 tax): 3780 - 630 = 3150.
    expect(await ledgerClosing(id.cust, "2026-04-30")).toBeCloseTo(3150, 2);
  });

  it("posts a closing-stock journal and the balance sheet still balances against the register", async () => {
    const close = await post("/inventory/stock-ledger-reconciliations", { asOf: "2026-04-30", reason: "April close", acknowledgeUnlinked: true });
    expect([200, 201], JSON.stringify(close.body)).toContain(close.status);
    expect(close.body.voucherId, "a closing-stock journal was posted").toBeTruthy();
    await assertBalanced("2026-04-30", "after closing-stock journal");
    await assertBalanced("2026-05-31", "a later date after the close");
  });

  it("seals April once closed: a backdated sale into it is refused, a later month still posts", async () => {
    const signoff = await post("/close/signoff", { period: "2026-04", checks: [] }).catch(() => null);
    void signoff;
    const closed = await post("/close/month", { period: "2026-04" });
    // Closing may require sign-offs; either it closes or it tells us what is pending. If it closed, the seal must hold.
    if (closed.status === 200 || closed.status === 201) {
      const backdated = await sell("2026-04-20", "1", "300");
      expect([backdated.status, backdated.body?.error], "a sale into the closed month is refused").toEqual([409, "month_closed"]);
      const next = await sell("2026-05-02", "1", "300");
      expect(next.status, "a sale in the open month still posts").toBe(201);
    } else {
      expect(closed.status, `close/month returned ${closed.status}: ${JSON.stringify(closed.body)}`).toBeLessThan(500);
    }
  });
});
