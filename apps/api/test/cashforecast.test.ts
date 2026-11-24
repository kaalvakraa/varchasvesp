import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { emi } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let viewer: string;
let other: string;
const id: Record<string, string> = {};

const iso = (d: Date) => d.toISOString().slice(0, 10);
const today = iso(new Date(Date.now() + 5.5 * 3600_000)); // the business date in India
const plus = (n: number) => iso(new Date(Date.parse(`${today}T00:00:00Z`) + n * 86_400_000));
const get = (cookie: string, url: string) => t.call(cookie, "GET", url);
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
const journal = (lines: { accountId: string; debit?: string; credit?: string }[], date = today) => t.call(owner, "POST", "/vouchers", { type: "journal", date, lines });

type Week = { n: number; receiptsExisting: string; paymentsExisting: string; loans: string; capex: string; loanProceeds: string; closing: string };
type Result = { summary: { opening: string; closing: string; lowestClosing: string; weeksBelowZero: number[] }; weeks: Week[] };
type Run = { asOf: string; basis: Record<string, string | number>; baseline: Result; scenarios: (Result & { name: string; versusBase: { closing: string; lowestClosing: string } })[] };
const runCash = async (scenarios: unknown[] = [], cookie = owner) => (await post(cookie, "/forecast/cash-weeks", { scenarios })).body as Run;

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("cashfc")).cookie;
  other = (await t.signup("cashfcother")).cookie;
  const roles = (await get(owner, "/roles")).body as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `cashfc-v-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === "viewer")!.id });
  viewer = (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Viewer", password: "ledger-balanced-1" })).cookie;
  const groups = (await get(owner, "/accounts/groups")).body as { id: string; key: string }[];
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.bank = (await post(owner, "/accounts", { name: "Cash Forecast Bank", groupId: group("bank_accounts"), openingBalance: "50000" })).body.id;
  id.customer = (await post(owner, "/accounts", { name: "Forecast Customer", groupId: group("sundry_debtors"), stateCode: "27" })).body.id;
  id.supplier = (await post(owner, "/accounts", { name: "Forecast Supplier", groupId: group("sundry_creditors"), stateCode: "27" })).body.id;
  id.sales = (await post(owner, "/accounts", { name: "Forecast Sales", groupId: group("sales_accounts") })).body.id;
  id.purchases = (await post(owner, "/accounts", { name: "Forecast Purchases", groupId: group("purchase_accounts") })).body.id;
  // Open items: a customer owes 20000, we owe a supplier 8000, both dated a few days ago.
  expect((await journal([{ accountId: id.customer, debit: "20000" }, { accountId: id.sales, credit: "20000" }], plus(-5))).status).toBe(201);
  expect((await journal([{ accountId: id.purchases, debit: "8000" }, { accountId: id.supplier, credit: "8000" }], plus(-3))).status).toBe(201);
});
afterAll(() => t.close());

describe("the base case", () => {
  it("is built from the books and works out thirteen weeks", async () => {
    const r = await runCash();
    expect(r.asOf).toBe(today);
    expect(r.basis).toMatchObject({ openingCash: "50000.00", openReceivables: "20000.00", openPayables: "8000.00" });
    expect(r.baseline.weeks).toHaveLength(13);
    expect(r.baseline.summary).toMatchObject({ opening: "50000.00", closing: "62000.00", lowestClosing: "42000.00" }); // 50000 - 8000 paid, then + 20000 collected
    // Whatever is overdue falls in the weeks the defaults name: suppliers week 2, customers week 3 (or the due date if it is still ahead).
    const paid = r.baseline.weeks.filter((w) => w.paymentsExisting !== "0.00");
    expect(paid.map((w) => w.paymentsExisting)).toEqual(["8000.00"]);
    expect(r.baseline.weeks.filter((w) => w.receiptsExisting !== "0.00").map((w) => w.receiptsExisting)).toEqual(["20000.00"]);
  });
});

describe("what-ifs", () => {
  it("sets each scenario against the base with what it does to the lowest cash and to the closing cash", async () => {
    const r = await runCash([
      { name: "Equipment bought", assumptions: { newCapex: { amount: "70000.00", date: plus(10) } } },
      { name: "Customers pay late", assumptions: { collectionDelayDays: 28 } },
      { name: "Loan in week 2", assumptions: { newLoan: { amount: "100000.00", annualRatePercent: "12", months: 12, startDate: plus(7) } } },
    ]);
    const [capex, late, loan] = r.scenarios;
    expect(capex!.versusBase.closing).toBe("-70000.00");
    expect(capex!.summary.weeksBelowZero.length).toBeGreaterThan(0);
    expect(capex!.weeks.find((w) => w.capex !== "0.00")!.capex).toBe("70000.00");
    expect(late!.summary.closing).toBe(r.baseline.summary.closing);       // still collected inside the thirteen weeks
    expect(Number(late!.weeks[4]!.closing)).toBeLessThanOrEqual(Number(r.baseline.weeks[4]!.closing));
    const instalment = Number(emi("100000.00", "12", 12));
    const repaid = loan!.weeks.filter((w) => w.loans !== "0.00").length;   // one instalment a month from the month after the start
    expect(loan!.weeks.find((w) => w.loanProceeds !== "0.00")!.loanProceeds).toBe("100000.00");
    expect(Number(loan!.versusBase.closing)).toBeCloseTo(100000 - repaid * instalment, 2);
    expect(repaid).toBeGreaterThanOrEqual(2);
  });

  it("refuses assumptions that make no sense, and more than six scenarios", async () => {
    const bad = (assumptions: unknown) => post(owner, "/forecast/cash-weeks", { scenarios: [{ name: "x", assumptions }] });
    expect((await bad({ collectionDelayDays: 999 })).status).toBe(400);
    expect((await bad({ overdueReceiptWeek: 14 })).status).toBe(400);
    expect((await bad({ newLoan: { amount: "abc", annualRatePercent: "12", months: 12, startDate: today } })).status).toBe(400);
    expect((await bad({ newCapex: { amount: "10", date: "next week" } })).status).toBe(400);
    expect((await post(owner, "/forecast/cash-weeks", { scenarios: Array.from({ length: 7 }, (_, i) => ({ name: `s${i}`, assumptions: {} })) })).status).toBe(400);
  });
});

describe("the loan and capital plans feed the weeks", () => {
  it("includes loan instalments and planned equipment from the plans, and a scenario can leave them out", async () => {
    const loan = await post(owner, "/loans", { name: "Term loan", principal: "60000", annualRate: "12", firstEmiOn: plus(10), months: 12 });
    expect(loan.status).toBe(201);
    expect((await post(owner, "/capex-plans", { name: "New machine", plannedOn: plus(20), amount: "15000" })).status).toBe(201);
    const r = await runCash([{ name: "Plans left out", assumptions: { includeCommitments: false } }]);
    const instalment = emi("60000.00", "12", 12);
    expect(Number(r.basis.loanInstalments)).toBeCloseTo(Number(instalment) * 3, 2);   // the 10th, 40th and 71st day fall inside the thirteen weeks; the next does not
    expect(r.baseline.weeks.filter((w) => w.loans === instalment)).toHaveLength(3);
    const withPlans = r.baseline.weeks;
    expect(withPlans.some((w) => w.loans === instalment)).toBe(true);
    expect(withPlans.some((w) => w.capex === "15000.00")).toBe(true);
    const left = r.scenarios[0]!;
    expect(left.weeks.every((w) => w.loans === "0.00" && w.capex === "0.00")).toBe(true);
    const outflow = Number(r.basis.loanInstalments) + Number(r.basis.plannedCapex);
    expect(outflow).toBeGreaterThan(15000);
    expect(Number(left.versusBase.closing)).toBeCloseTo(outflow, 2);
    // A capital item paid for by the loan is not counted twice.
    expect((await post(owner, "/capex-plans", { name: "Funded press", plannedOn: plus(15), amount: "9999", fundedByLoanId: loan.body.id })).status).toBe(201);
    expect((await runCash()).basis.plannedCapex).toBe("15000.00");
  });
});

describe("saved scenarios, rights and isolation", () => {
  it("saves a scenario by name, refuses the same name again, lists it and deletes it", async () => {
    const body = { name: "Slow customers", assumptions: { collectionDelayDays: 30, salesGrowthPct: -10 }, note: "If the big customer stretches payment" };
    const saved = await post(owner, "/forecast/cash-scenarios", body);
    expect(saved.status).toBe(201);
    expect((await post(owner, "/forecast/cash-scenarios", { ...body, name: "SLOW CUSTOMERS" })).body.error).toBe("scenario_name_taken");
    expect((await post(owner, "/forecast/cash-scenarios", { ...body, name: "Bad", assumptions: { collectionDelayDays: 999 } })).status).toBe(400);
    const list = (await get(owner, "/forecast/cash-scenarios")).body as { id: string; name: string; assumptions: Record<string, number>; note: string }[];
    expect(list).toEqual([expect.objectContaining({ name: "Slow customers", note: "If the big customer stretches payment", assumptions: { collectionDelayDays: 30, salesGrowthPct: -10 } })]);
    expect((await get(other, "/forecast/cash-scenarios")).body).toEqual([]);
    expect((await t.call(other, "DELETE", `/forecast/cash-scenarios/${list[0]!.id}`)).status).toBe(404);
    expect((await t.call(viewer, "DELETE", `/forecast/cash-scenarios/${list[0]!.id}`)).status).toBe(403);
    expect((await t.call(owner, "DELETE", `/forecast/cash-scenarios/${list[0]!.id}`)).status).toBe(200);
    expect((await get(owner, "/forecast/cash-scenarios")).body).toEqual([]);
  });

  it("lets a viewer look but not save, keeps businesses apart, and needs a sign-in", async () => {
    expect((await post(viewer, "/forecast/cash-weeks", { scenarios: [] })).status).toBe(200);
    expect((await post(viewer, "/forecast/cash-scenarios", { name: "Nope", assumptions: {} })).status).toBe(403);
    const mine = await runCash();
    const theirs = await runCash([], other);
    expect(theirs.basis.openReceivables).toBe("0.00");
    expect(theirs.baseline.summary.opening).toBe("0.00");
    expect(mine.basis.openReceivables).toBe("20000.00");
    expect((await post("", "/forecast/cash-weeks", { scenarios: [] })).status).toBe(401);
  });
});

describe("running costs as cash, and payroll on its dates", () => {
  let c: string;
  const ids: Record<string, string> = {};
  const jr = (lines: { accountId: string; debit?: string; credit?: string }[], date = plus(-30)) => t.call(c, "POST", "/vouchers", { type: "journal", date, lines });
  const run = async () => (await post(c, "/forecast/cash-weeks", { scenarios: [] })).body as Run;
  const prevMonth = () => { const d = new Date(Date.parse(`${today}T00:00:00Z`)); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - 1); return d.toISOString().slice(0, 7); };

  beforeAll(async () => {
    c = (await t.signup("cashfcpay", { gstin: "27AAPFU0939F1ZV" })).cookie;
    const groups = (await get(c, "/accounts/groups")).body as { id: string; key: string }[];
    const group = (k: string) => groups.find((g) => g.key === k)!.id;
    const accounts = (await get(c, "/accounts")).body as { id: string; name: string }[];
    ids.depreciation = accounts.find((a) => a.name === "Depreciation")!.id;
    ids.bank = (await post(c, "/accounts", { name: "Pay Bank", groupId: group("bank_accounts"), openingBalance: "2000000" })).body.id;
    ids.rent = (await post(c, "/accounts", { name: "Shop Rent", groupId: group("indirect_expenses") })).body.id;
    ids.interest = (await post(c, "/accounts", { name: "Interest on Term Loan", groupId: group("indirect_expenses") })).body.id;
    expect((await jr([
      { accountId: ids.depreciation!, debit: "52000" }, { accountId: ids.rent!, debit: "52000" }, { accountId: ids.interest!, debit: "26000" }, { accountId: ids.bank!, credit: "130000" },
    ])).status).toBe(201);
  });

  it("leaves depreciation out of the weekly cost and keeps interest while no loan plan carries it", async () => {
    const r = await run();
    expect(r.basis).toMatchObject({ runningCostsBooked: "130000.00", excludedDepreciation: "52000.00", excludedInterest: "0.00", excludedPayroll: "0.00", weeklyCosts: "1500.00", payDay: 0 });
  });

  it("leaves interest out once an active loan plan has the instalments", async () => {
    expect((await post(c, "/loans", { name: "Term loan", principal: "60000", annualRate: "12", firstEmiOn: plus(10), months: 12 })).status).toBe(201);
    const r = await run();
    expect(r.basis).toMatchObject({ excludedInterest: "26000.00", weeklyCosts: "1000.00" });
  });

  it("dates salaries and the statutory dues from the payroll runs and takes salaries out of the weekly cost", async () => {
    const e = await post(c, "/employees", {
      name: "Payday Person", gender: "male", dob: "1990-05-10", joinedOn: "2025-01-01", workState: "27", pan: "ABCPK1234F",
      components: [{ code: "basic", name: "Basic", monthly: "30000", pfWage: true }, { code: "HRA", name: "HRA", monthly: "15000", hra: true }, { code: "SPECIAL", name: "Special", monthly: "25000" }],
    });
    expect(e.status).toBe(201);
    const period = prevMonth();
    const created = await post(c, "/payroll-runs", { period });
    expect(created.status).toBe(201);
    expect((await post(c, `/payroll-runs/${created.body.id}/finalize`, {})).status).toBe(200);
    const paidOn = plus(-1);
    expect((await post(c, `/payroll-runs/${created.body.id}/pay`, { accountId: ids.bank, date: paidOn })).status).toBe(200);
    const net = ((await get(c, `/payroll-runs/${created.body.id}`)).body as { netPay: string }).netPay;
    const r = await run();
    expect(r.basis.salaryPerMonth).toBe(net);
    expect(r.basis.payDay).toBe(Math.min(28, Number(paidOn.slice(8, 10))));
    expect(r.basis.payDayObserved).toBe(1);
    expect(Number(r.basis.excludedPayroll)).toBeGreaterThan(0);
    expect(r.basis.weeklyCosts).toBe("1000.00");                       // rent only: payroll no longer spread over the weeks
    const payroll = r.baseline.weeks.map((w) => Number((w as unknown as { payroll: string }).payroll));
    expect(payroll.reduce((s, v) => s + v, 0)).toBeGreaterThanOrEqual(Number(net));
    expect(payroll.filter((v) => v > 0).length).toBeGreaterThanOrEqual(2);   // salary and the dues fall in different weeks
  });

  it("lets a scenario move the pay day, and refuses a day that does not exist", async () => {
    // Moving a date within the same seven-day bucket legitimately leaves weekly totals unchanged.
    // Choose the opposite half of the month from the independently seeded payment date.
    const seededPayDay=Math.min(28,Number(plus(-1).slice(8,10)));
    const movedPayDay=seededPayDay<=14?28:1;
    const moved = (await post(c, "/forecast/cash-weeks", { scenarios: [{ name: "Move payroll to the opposite half-month", assumptions: { salaryPayDay: movedPayDay } }] })).body as Run;
    const weeks = (r: Result) => r.weeks.map((w) => Number((w as unknown as { payroll: string }).payroll));
    expect(weeks(moved.scenarios[0]!)).not.toEqual(weeks(moved.baseline));
    expect((await post(c, "/forecast/cash-weeks", { scenarios: [{ name: "x", assumptions: { salaryPayDay: 31 } }] })).status).toBe(400);
  });
});
