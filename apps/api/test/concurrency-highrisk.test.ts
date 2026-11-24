import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { gstinCheckChar, businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Exhaustive-concurrency high-risk set: real parallel requests against the real database for the mutations with a double-spend risk that had no true parallel
// test yet — gift-voucher redemption, loan over-recovery, goods over-return on a sales credit note and on a purchase debit note. Each asserts the one invariant
// that must survive: the source (voucher balance, loan outstanding, invoice/bill quantity) can never be over-consumed, and no request returns a server error.
const gstin = (s14: string) => s14 + gstinCheckChar(s14);
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const today = businessDate();
const num = (v: unknown) => Number(v ?? 0);
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const noServerError = (rs: { status: number }[]) => expect(rs.filter((r) => r.status >= 500)).toEqual([]);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("conchigh", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  for (const a of (await get("/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.cust = (await post("/accounts", { name: "HR Customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  id.sup = (await post("/accounts", { name: "HR Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27", gstin: gstin("27AAACH1234A1Z") })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  id.item = (await post("/items", { name: "HR Widget", hsn: "6205", gstRate: "5", uomId: pcs, saleRate: "1000", purchaseRate: "500" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.main, qty: "1000", rate: "500" }] });
});
afterAll(() => t.close());

describe("a gift voucher cannot be spent twice at once", () => {
  it("lets only one of two simultaneous bills redeem the balance, and never overdraws the voucher", async () => {
    const terminal = (await post("/pos/terminals", { name: "HR Counter" })).body.id;
    expect((await post("/pos/sessions", { terminalId: terminal, openingCash: "0" })).status).toBe(201);
    await post("/gift-vouchers", { value: "1000", count: 1, expiresOn: "2027-03-31", paidBy: "cash" });
    const code = ((await get("/gift-vouchers?status=active")) as { code: string; balance: string }[]).find((v) => num(v.balance) === 1000)!.code;
    const bill = () => post("/pos/bills", { terminalId: terminal, lines: [{ itemId: id.item, qty: "1" }], giftVouchers: [{ code, amount: "1000" }], payments: [] });
    const rs = await Promise.all([bill(), bill()]);
    noServerError(rs);
    expect(rs.filter((r) => r.status === 201), "exactly one bill redeems the voucher").toHaveLength(1);
    const after = ((await get(`/gift-vouchers/${code}`)) ?? {}) as { balance: string };
    expect(num(after.balance), "voucher is not overdrawn").toBeGreaterThanOrEqual(0);
    expect(num(after.balance)).toBeCloseTo(0, 2); // the one winner spent the full 1000
  });
});

describe("a loan cannot be over-recovered by simultaneous cash repayments", () => {
  it("accepts one of two full-outstanding repayments and leaves the loan exactly cleared", async () => {
    const emp = (await post("/employees", { name: "Loan Emp", gender: "male", joinedOn: "2026-04-01", workState: "27", pan: "abcpk1234f", components: [{ code: "basic", name: "Basic", monthly: "20000", pfWage: true }] })).body.id;
    const loan = (await post(`/employees/${emp}/loans`, { kind: "advance", date: "2026-09-01", amount: "5000", instalment: "1000", startPeriod: "2026-09", accountId: id.cash })).body.id;
    const repay = () => post(`/loans/${loan}/receipts`, { date: today, amount: "5000", accountId: id.cash });
    const rs = await Promise.all([repay(), repay()]);
    noServerError(rs);
    expect(rs.filter((r) => r.status === 201), "only one full repayment is accepted").toHaveLength(1);
    const loans = (await get(`/employees/${emp}/loans`)) as { id: string; recovered: string; amount: string; status: string }[];
    const l = loans.find((x) => x.id === loan)!;
    expect(num(l.recovered), "recovered never exceeds the loan").toBeLessThanOrEqual(num(l.amount));
    expect(num(l.recovered)).toBeCloseTo(5000, 2);
  });
});

describe("goods cannot be over-returned by two simultaneous notes", () => {
  it("caps two concurrent full-quantity sales credit notes at the invoiced quantity", async () => {
    const inv = (await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: "10", rate: "1000" }] })).body;
    const lineId = (await get(`/sales-invoices/${inv.id}`)).lines[0].id;
    const note = () => post("/credit-notes", { invoiceId: inv.id, date: today, reason: "Returned", lines: [{ invoiceLineId: lineId, qty: "10" }] });
    const rs = await Promise.all([note(), note()]);
    noServerError(rs);
    expect(rs.filter((r) => r.status === 201), "only one full credit note succeeds").toHaveLength(1);
    const line = (await get(`/sales-invoices/${inv.id}`)).lines[0] as { returnedQty?: string; qty: string };
    if (line.returnedQty !== undefined) expect(num(line.returnedQty), "returned never exceeds invoiced").toBeLessThanOrEqual(num(line.qty));
  });

  it("caps two concurrent full-quantity purchase debit notes at the billed quantity", async () => {
    const bill = (await post("/purchase-bills", { supplierId: id.sup, date: today, supplierInvoiceNo: "HR-RET-1", supplierInvoiceDate: today, lines: [{ itemId: id.item, qty: "10", rate: "500", warehouseId: id.main }] })).body;
    const billLineId = (await get(`/purchase-bills/${bill.id}`)).lines[0].id;
    const ret = () => post("/purchase-returns", { billId: bill.id, date: today, reason: "Damaged batch", lines: [{ billLineId, qty: "10" }] });
    const rs = await Promise.all([ret(), ret()]);
    noServerError(rs);
    expect(rs.filter((r) => r.status === 201), "only one full debit note succeeds").toHaveLength(1);
    const line = (await get(`/purchase-bills/${bill.id}`)).lines[0] as { returnedQty?: string; qty: string };
    if (line.returnedQty !== undefined) expect(num(line.returnedQty), "returned never exceeds billed").toBeLessThanOrEqual(num(line.qty));
  });
});
