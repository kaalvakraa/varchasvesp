import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// QA-C-005. The reconciliation screen showed a difference of Rs 2,98,376.00 that was not a difference. The
// arithmetic was right; the two sides measured different date sets. Only one statement had been imported
// (September 2026), so every book entry from the seventeen months before it was uncleared by construction —
// there was no line that could have cleared it — and each one was counted as an outstanding item. Those
// outstanding items were then set against the one statement balance, and the gap between the two date sets
// came out as an amount for the accountant to chase. It nets to zero once the missing statements are in.
//
// The entries stay listed: a cheque issued long ago and never presented is a genuine outstanding item, and
// without the missing statements the two cannot be told apart. What changes is that the comparison says the
// period is not reconciled instead of presenting a figure as a difference.

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown = {}) => t.call(c, "POST", url, body);
interface Brs {
  balancePerBooks: string; balancePerBank: string;
  notPresented: { total: string; rows: { number: string }[] };
  notCredited: { total: string; rows: { number: string }[] };
  statementCoverage: { from: string; to: string; lines: number } | null;
  uncoveredBooks: { payments: { count: number; total: string }; receipts: { count: number; total: string } } | null;
  statement: { date: string; balance: string; difference: string; reconciled: boolean } | null;
}
const brs = (asOf: string) => get(`/banking/accounts/${id.bank}/reconciliation?asOf=${asOf}`) as Promise<Brs>;

// September only, exactly as the owner's data had it: one month imported, with the closing balance.
const SEPTEMBER = [
  "HDFC BANK Ltd.,,,,,,",
  "Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance",
  // 97,000 = 100,000 opening, less the 5,000 the bank paid in April, plus this 2,000. The bank's own record
  // already carries the April payment; it is only the statement that shows it which was never imported.
  '30/09/26,NEFT CREDIT SEPT,,30/09/26,,"2,000.00","97,000.00"',
].join("\n");

// The month that was missing. Its closing balance carries the April payment, so the two sides agree once in.
const APRIL = [
  "HDFC BANK Ltd.,,,,,,",
  "Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance",
  '20/04/26,NEFT DEBIT APRIL RENT,,20/04/26,"5,000.00",,"95,000.00"',
].join("\n");

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("recon-coverage")).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  id.bank = (await post("/accounts", { name: "Coverage Bank", groupId: groups.find((g) => g.key === "bank_accounts")!.id, openingBalance: "100000" })).body.id;
  id.customer = (await post("/accounts", { name: "Coverage Customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  id.landlord = (await post("/accounts", { name: "Coverage Landlord", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27" })).body.id;

  // A payment in April, which is the month whose statement was never imported.
  id.april = (await post("/vouchers", { type: "payment", date: "2026-04-20", lines: [{ accountId: id.landlord, debit: "5000" }, { accountId: id.bank, credit: "5000" }] })).body.id;
  // A receipt in September, which the imported statement does cover and credits on the same day.
  id.sept = (await post("/vouchers", { type: "receipt", date: "2026-09-30", lines: [{ accountId: id.bank, debit: "2000" }, { accountId: id.customer, credit: "2000" }] })).body.id;

  expect((await post(`/banking/accounts/${id.bank}/statements`, { fileName: "sept.csv", csv: SEPTEMBER })).status).toBe(201);
  await matchIfNeeded("SEPT", id.sept!);
});

/** Importing a statement matches what it can by itself, so only a line left unmatched needs matching here. */
async function matchIfNeeded(mark: string, voucherId: string) {
  const line = ((await get(`/banking/accounts/${id.bank}/lines?status=unmatched`)) as { id: string; description: string }[])
    .find((l) => l.description.includes(mark));
  if (line) expect((await post(`/banking/lines/${line.id}/match`, { voucherIds: [voucherId] })).status).toBe(200);
}
afterAll(() => t.close());

describe("a reconciliation whose earlier statements were never imported", () => {
  it("does not treat pre-statement book items as outstanding, and does not call the gap a difference", async () => {
    const r = await brs("2026-09-30");

    // The April payment is still listed — it could be a cheque never presented — but it is also reported as
    // falling before any statement, so nobody chases it as though a statement had failed to show it.
    expect(r.notPresented.rows.map((x) => x.number)).toHaveLength(1);
    expect(r.uncoveredBooks).toMatchObject({ payments: { count: 1, total: "5000.00" }, receipts: { count: 0, total: "0.00" } });
    expect(r.statementCoverage).toMatchObject({ from: "2026-09-30", to: "2026-09-30", lines: 1 });

    // This is the phantom difference itself. The books are right (97,000) and the bank is right (97,000), but
    // the April payment is counted as outstanding on top, so the balance per bank comes out 5,000 too high
    // and the screen has a 5,000 difference in it. `reconciled: false` is what stops it being chased: the
    // figure is the gap between two date sets, not money anybody is missing.
    expect(r.balancePerBooks).toBe("97000.00");
    expect(r.balancePerBank).toBe("102000.00");
    expect(r.statement).toMatchObject({ balance: "97000.00", difference: "-5000.00", reconciled: false });
  });

  it("reconciles once the missing month is imported and its line is matched", async () => {
    expect((await post(`/banking/accounts/${id.bank}/statements`, { fileName: "april.csv", csv: APRIL })).status).toBe(201);
    await matchIfNeeded("APRIL", id.april!);

    const r = await brs("2026-09-30");
    expect(r.uncoveredBooks).toBeNull();
    expect(r.notPresented.rows).toEqual([]);
    expect(r.notCredited.rows).toEqual([]);
    expect(r.balancePerBank).toBe("97000.00");
    expect(r.statement).toMatchObject({ balance: "97000.00", difference: "0.00", reconciled: true });
  });

  it("says the period is not reconciled when the statement stops short of the date asked about", async () => {
    // Everything matches, but the bank's record reaches 30 September and the question is about 31 October.
    const r = await brs("2026-10-31");

    expect(r.uncoveredBooks).toBeNull();
    expect(r.statement).toMatchObject({ difference: "0.00", reconciled: false });
  });
});
