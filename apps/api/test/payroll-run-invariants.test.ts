import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Payroll end-to-end invariants the component suite does not assert: the finalize salary voucher balances (trial balance ties), a loan recovery flows through
// finalize without unbalancing it or double-counting, each payslip's net equals gross minus its deductions, a finalized payslip is immutable, loan recovery
// cannot exceed the outstanding balance, and paying nets the salary-payable to zero.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const num = (v: unknown) => Number(v ?? 0);
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const patch = (url: string, body: unknown) => t.call(c, "PATCH", url, body);
const tbTies = async () => {
  const r = await get("/reports/trial-balance?asOf=2027-03-31");
  expect(Math.abs(num(r.totalDebit) - num(r.totalCredit)), `trial balance ties (dr ${r.totalDebit} cr ${r.totalCredit})`).toBeLessThan(0.01);
  expect(num(r.openingDifference)).toBe(0);
};
const ledger = async (key: string) => {
  const accountId = id[key];
  const row = (await get("/reports/trial-balance?asOf=2027-03-31")).rows.find((x: { accountId: string }) => x.accountId === accountId);
  return row ? num(row.dr) - num(row.cr) : 0;
};

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("payrollinv", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  for (const a of (await get("/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  id.emp = (await post("/employees", {
    name: "Test Worker", gender: "male", joinedOn: "2026-04-01", workState: "27", pan: "abcpk1234f",
    components: [{ code: "basic", name: "Basic", monthly: "20000", pfWage: true }, { code: "SPECIAL", name: "Special", monthly: "10000" }],
  })).body.id;
  // A loan of 5,000 recovered at 1,000 a month from September.
  id.loan = (await post(`/employees/${id.emp}/loans`, { kind: "advance", date: "2026-09-01", amount: "5000", instalment: "1000", startPeriod: "2026-09", accountId: id.cash })).body.id;
});
afterAll(() => t.close());

describe("payroll run end-to-end (invariants)", () => {
  let runId = "";
  it("builds a draft whose every payslip's net equals gross minus its deductions", async () => {
    const run = await post("/payroll-runs", { period: "2026-09" });
    expect(run.status, JSON.stringify(run.body)).toBe(201);
    runId = run.body.id;
    const full = await get(`/payroll-runs/${runId}`);
    for (const p of full.payslips as { gross: string; totalDeductions: string; netPay: string }[]) {
      expect(num(p.netPay)).toBeCloseTo(num(p.gross) - num(p.totalDeductions), 2);
    }
    // The loan instalment is present as a recovery on the payslip.
    const slip = await get(`/payslips/${full.payslips[0].id}`);
    expect((slip.loanRecoveries as { amount: string }[]).reduce((s, l) => s + num(l.amount), 0)).toBeCloseTo(1000, 2);
  });

  it("caps a loan-recovery override at the outstanding balance", async () => {
    const full = await get(`/payroll-runs/${runId}`);
    const payslipId = full.payslips[0].id;
    await patch(`/payroll-runs/${runId}/payslips/${payslipId}`, { loanRecoveries: [{ loanId: id.loan, amount: "99999" }] });
    const slip = await get(`/payslips/${payslipId}`);
    const rec = (slip.loanRecoveries as { amount: string }[]).reduce((s, l) => s + num(l.amount), 0);
    expect(rec, "recovery capped at the 5,000 outstanding").toBeLessThanOrEqual(5000);
    // Put it back to the normal instalment for the finalize checks.
    await patch(`/payroll-runs/${runId}/payslips/${payslipId}`, { loanRecoveries: [{ loanId: id.loan, amount: null }] });
  });

  it("finalizes with the salary voucher balanced and the trial balance tied", async () => {
    const f = await post(`/payroll-runs/${runId}/finalize`, {});
    expect(f.body.status, JSON.stringify(f.body)).toBe("finalized");
    for (const a of (await get("/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id; // payroll ledgers are created on finalize
    // The whole trial balance ties, which proves the salary voucher is balanced (debits = credits).
    await tbTies();
    // Salary payable (credited only by finalize, cleared by pay) equals the sum of payslip net pay — independent of the loan-disbursement debit sitting in salary advances.
    const run = await get(`/payroll-runs/${runId}`);
    const sumNet = (run.payslips as { netPay: string }[]).reduce((s, p) => s + num(p.netPay), 0);
    expect(-(await ledger("salary_payable"))).toBeCloseTo(sumNet, 2);
    // Salaries debited equal the gross of all payslips.
    const sumGross = (run.payslips as { gross: string }[]).reduce((s, p) => s + num(p.gross), 0);
    expect(await ledger("salaries")).toBeCloseTo(sumGross, 2);
  });

  it("records the loan recovery once against the loan, not twice", async () => {
    const loans = await get(`/employees/${id.emp}/loans`);
    const loan = (loans as { id: string; recovered: string; amount: string }[]).find((l) => l.id === id.loan)!;
    expect(num(loan.recovered), "exactly the one instalment recovered").toBeCloseTo(1000, 2);
  });

  it("refuses to change a finalized payslip or finalize again", async () => {
    const run = await get(`/payroll-runs/${runId}`);
    const payslipId = run.payslips[0].id;
    const adj = await patch(`/payroll-runs/${runId}/payslips/${payslipId}`, { otherDeductions: [{ name: "Late", amount: "100" }] });
    expect(adj.status >= 400 && adj.status < 500, `adjust after finalize refused (${adj.status})`).toBe(true);
    const again = await post(`/payroll-runs/${runId}/finalize`, {});
    expect(again.status >= 400 && again.status < 500, `second finalize refused (${again.status})`).toBe(true);
  });

  it("pays net salary and clears the salary-payable", async () => {
    const paid = await post(`/payroll-runs/${runId}/pay`, { accountId: id.cash, date: "2026-09-30" });
    expect(paid.body.status).toBe("paid");
    expect(Math.abs(await ledger("salary_payable")), "salary payable cleared").toBeLessThan(0.01);
    await tbTies();
  });
});
