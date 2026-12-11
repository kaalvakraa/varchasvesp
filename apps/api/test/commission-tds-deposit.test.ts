import { afterAll, beforeAll, expect, it } from "vitest";
import { and, eq } from "drizzle-orm";
import { tables, withTenant } from "@varchasv/db";
import { testApp } from "./helpers.js";

// Commission tax deducted on a brokerage bill (194H) was credited to TDS payable in the ledger and shown on
// Form 26Q, but no tds_deductions row was ever written for it. A challan is linked to deduction rows, so the
// commission tax had nothing to attach to: it counted toward the quarter's "deducted" and could never count
// toward "deposited". The deposit_mismatch warning therefore stayed on for good, and the return reported
// commission tax as never paid however many challans the business had actually filed for it.
//
// The bill posts its own voucher (Dr brokerage, Cr agent, Cr TDS payable), so the deduction row records that
// same voucher rather than posting a second one — the ledger must not move twice for one deduction.

let t: Awaited<ReturnType<typeof testApp>>, c: string, tenantId: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
type Deductee = { name: string; section: string; tds: string; bsrCode: string | null; challanSerial: string | null; depositedOn: string | null; depositedAmount: string };
type Return = { deductees: Deductee[]; totals: { deducted: string; deposited: string }; warnings: { code: string }[] };
const q26 = () => get("/tds/26q?fy=2026-27&quarter=3") as Promise<Return>;

/** An agent who has earned Rs 40,000 of commission: 2% of Rs 20,00,000 sold through them and collected. That
 *  is past the 194H yearly limit, so a bill for it deducts Rs 800. */
const agentWithCommission = async (name: string, date: string) => {
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const agent = (await post("/accounts", { name, groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27", isAgent: true, commissionPct: "2", pan: "ABCPB1234D" })).body.id;
  const customer = (await post("/accounts", { name: `${name} Customer`, groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27", agentId: agent })).body.id;
  const inv = await post("/sales-invoices", { customerId: customer, date, lines: [{ itemId: id.cloth, qty: "1000", rate: "2000" }] });
  expect(inv.status, JSON.stringify(inv.body)).toBe(201);
  expect((await post("/vouchers", { type: "receipt", date, lines: [{ accountId: id.cash, debit: inv.body.total }, { accountId: customer, credit: inv.body.total }] })).status).toBe(201);
  return agent as string;
};

beforeAll(async () => {
  t = await testApp();
  const signup = await t.signup("commission-tds-deposit", { gstin: "27AAPFU0939F1ZV" });
  c = signup.cookie; tenantId = signup.body.tenantId;
  // The quarter being reported and the 7 January challan that pays for it are both ahead of today. That is not
  // what these cases test, so the business opens the years and widens its posting window, as the other
  // quarter-end cases do.
  await t.call(c, "PUT", "/settings/preferences", { "txn.futurePostingDays": "365" });
  await t.call(c, "POST", "/fiscal-years", { fromYear: 2026, toYear: 2028 });
  const setup = await get("/inventory/setup");
  id.cloth = (await post("/items", { name: "Deposit Commission Cloth", hsn: "5208", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, rate: "2000" })).body.id;
  id.cash = ((await get("/accounts")) as { id: string; key: string }[]).find((a) => a.key === "cash")!.id;
  id.agent = await agentWithCommission("Deposit Broker", "2026-12-05");
});
afterAll(() => t?.close());

it("puts commission tax on record as a deduction a challan can pay", async () => {
  const bill = await post("/brokerage-bills", { agentId: id.agent, date: "2026-12-10" });
  expect(bill.status, JSON.stringify(bill.body)).toBe(201);
  expect(bill.body).toMatchObject({ amount: "40000.00", tdsRate: "2.00", tds: "800.00", net: "39200.00" });

  const rows = (await get("/tds/deductions")) as { id: string; section: string; date: string; base: string; rate: string; tds: string; note: string | null }[];
  const commission = rows.filter((r) => r.section === "194H");
  expect(commission).toHaveLength(1);
  expect(commission[0]).toMatchObject({ section: "194H", date: "2026-12-10", base: "40000.00", rate: "2.00", tds: "800.00", note: `Brokerage bill ${bill.body.number}` });

  // The bill's own voucher, not a second one: the agent must not be debited the tax twice.
  const stored = await withTenant(t.appDb.db, tenantId, (tx) =>
    tx.select({ voucherId: tables.tdsDeductions.voucherId }).from(tables.tdsDeductions).where(and(eq(tables.tdsDeductions.id, commission[0]!.id), eq(tables.tdsDeductions.section, "194H"))));
  expect(stored[0]!.voucherId).toBe(bill.body.voucherId);
  const payable = ((await get("/accounts")) as { key: string | null; balance: string }[]).find((a) => a.key === "tds_payable");
  expect(payable!.balance).toBe("-800.00");
});

it("counts commission tax as deposited once its challan is filed, and stops warning of a mismatch", async () => {
  const before = await q26();
  expect(before.totals).toEqual({ deducted: "800.00", deposited: "0.00" });
  expect(before.warnings.map((w) => w.code)).toContain("deposit_mismatch");

  const rows = (await get("/tds/deductions")) as { id: string; section: string }[];
  const commission = rows.find((r) => r.section === "194H")!;
  const filed = await post("/tds/challans", { paidOn: "2027-01-07", amount: "800", accountId: id.cash, bsrCode: "0510308", challanSerial: "00099", kind: "tds", deductionIds: [commission.id] });
  expect(filed.status, JSON.stringify(filed.body)).toBe(201);

  const after = await q26();
  expect(after.totals).toEqual({ deducted: "800.00", deposited: "800.00" });
  expect(after.warnings.map((w) => w.code)).not.toContain("deposit_mismatch");
  // Reported once, not twice: the commission reaches the return through its deduction row, so the brokerage
  // bill must not be counted a second time beside it.
  expect(after.deductees).toHaveLength(1);
  expect(after.deductees[0]).toMatchObject({ name: "Deposit Broker", section: "194H", tds: "800.00", bsrCode: "0510308", challanSerial: "00099", depositedOn: "2027-01-07", depositedAmount: "800.00" });
});

it("takes the deduction off record when the bill is cancelled", async () => {
  const agent = await agentWithCommission("Cancelled Bill Broker", "2026-12-18");
  const bill = await post("/brokerage-bills", { agentId: agent, date: "2026-12-20" });
  expect(bill.status, JSON.stringify(bill.body)).toBe(201);
  const rows = (await get("/tds/deductions")) as { id: string; section: string; date: string; status: string }[];
  const added = rows.find((r) => r.section === "194H" && r.date === "2026-12-20")!;
  expect(added.status).toBe("posted");

  expect((await post(`/brokerage-bills/${bill.body.id}/cancel`, { reason: "billed in error" })).status).toBe(200);

  const afterRows = (await get("/tds/deductions")) as { id: string; status: string }[];
  expect(afterRows.find((r) => r.id === added.id)!.status).toBe("cancelled");
  // A cancelled deduction is out of the return, so the quarter is back to the one bill that stands.
  const after = await q26();
  expect(after.totals).toEqual({ deducted: "800.00", deposited: "800.00" });
});
