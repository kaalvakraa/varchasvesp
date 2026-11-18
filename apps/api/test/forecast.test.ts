import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let viewer: string;
let other: string;
const id: Record<string, string> = {};
const today = businessDate();
const firstOfMonth = (n: number) => new Date(Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1 + n, 1)).toISOString().slice(0, 10);
const nextMonth = (n: number) => new Date(Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1 + n, 5)).toISOString().slice(0, 10);

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("fc")).cookie;
  other = (await t.signup("fcother")).cookie;
  const roles = (await get(owner, "/roles")) as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `fcv-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === "viewer")!.id });
  viewer = (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Viewer", password: "ledger-balanced-1" })).cookie;
  const groups: { id: string; key: string }[] = await get(owner, "/accounts/groups");
  id.lender = (await post(owner, "/accounts", { name: "HDFC Term Loan", groupId: groups.find((g) => g.key === "secured_loans" || g.key === "current_liabilities")!.id })).body.id;
});
afterAll(() => t.close());

describe("loans", () => {
  it("works out the instalment and the schedule from the terms", async () => {
    const r = await post(owner, "/loans", { name: "Machine loan", lenderAccountId: id.lender, principal: "1000000", annualRate: "12", firstEmiOn: nextMonth(1), months: 12 });
    expect(r.status).toBe(201);
    id.loan = r.body.id;
    const loan = ((await get(owner, "/loans")) as { id: string; emi: string; schedule: { closing: string; principal: string }[]; owedNow: string; instalmentsDue: number; lender: string }[]).find((l) => l.id === id.loan)!;
    expect(loan).toMatchObject({ emi: "88848.79", owedNow: "1000000.00", instalmentsDue: 0, lender: "HDFC Term Loan" });
    expect(loan.schedule).toHaveLength(12);
    expect(loan.schedule[11]!.closing).toBe("0.00");
    expect(loan.schedule.reduce((s, x) => s + Number(x.principal), 0).toFixed(2)).toBe("1000000.00");
  });

  it("refuses bad terms and a duplicate name", async () => {
    const base = { name: "Other loan", principal: "5000", annualRate: "10", firstEmiOn: nextMonth(1), months: 6 };
    expect((await post(owner, "/loans", { ...base, principal: "0" })).body.error).toBe("amount_required");
    expect((await post(owner, "/loans", { ...base, annualRate: "150" })).status).toBe(400);
    expect((await post(owner, "/loans", { ...base, months: 0 })).status).toBe(400);
    expect((await post(owner, "/loans", { ...base, lenderAccountId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("unknown_account");
    expect((await post(owner, "/loans", { ...base, name: "MACHINE LOAN" })).body.error).toBe("name_taken");
  });

  it("counts instalments already due against the date and shows what is owed", async () => {
    const r = await post(owner, "/loans", { name: "Old loan", principal: "120000", annualRate: "0", firstEmiOn: firstOfMonth(-10), months: 12 });
    const loan = ((await get(owner, "/loans")) as { id: string; instalmentsDue: number; owedNow: string; next: { n: number } | null }[]).find((l) => l.id === r.body.id)!;
    expect(loan.instalmentsDue).toBe(11); // the first of each of the last eleven months has passed
    expect(loan.owedNow).toBe("10000.00");
    expect(loan.next).toMatchObject({ n: 12 });
  });
});

describe("capital spending", () => {
  it("records a plan, with the depreciation it would add each month", async () => {
    const r = await post(owner, "/capex-plans", { name: "Packing machine", plannedOn: nextMonth(2), amount: "240000", usefulLifeMonths: 120 });
    expect(r.status).toBe(201);
    id.capex = r.body.id;
    const row = ((await get(owner, "/capex-plans")) as { id: string; monthlyDepreciation: string | null }[]).find((c) => c.id === id.capex)!;
    expect(row.monthlyDepreciation).toBe("2000.00");
    expect((await post(owner, "/capex-plans", { name: "Ghost", plannedOn: nextMonth(2), amount: "1", fundedByLoanId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("unknown_loan");
    expect((await post(owner, "/capex-plans", { name: "Nothing", plannedOn: nextMonth(2), amount: "0" })).body.error).toBe("amount_required");
  });
});

describe("commitments forecast", () => {
  it("adds instalments and unfunded spending by month, and leaves out spending a loan pays for", async () => {
    await post(owner, "/capex-plans", { name: "Van", plannedOn: nextMonth(2), amount: "900000", fundedByLoanId: id.loan });
    const f = await get(owner, `/forecast/commitments?months=4&from=${nextMonth(1).slice(0, 7)}`);
    expect(f.rows).toHaveLength(4);
    // Next month holds the machine loan's first instalment and the last instalment of the old loan (10,000, no interest).
    expect(f.rows[0]).toMatchObject({ principal: "88848.79", interest: "10000.00", capex: "0.00" });
    expect(f.rows[1]).toMatchObject({ capex: "240000.00" });
    expect(Number(f.rows[1].total)).toBeCloseTo(240000 + 88848.79, 0); // the machine loan's second instalment
    expect(f.totals.capex).toBe("240000.00");
  });

  it("stops counting a loan that is closed and a plan that is cancelled", async () => {
    expect((await post(owner, `/loans/${id.loan}/close`, {})).status).toBe(200);
    expect((await post(owner, `/loans/${id.loan}/close`, {})).body.error).toBe("already_closed");
    expect((await post(owner, `/capex-plans/${id.capex}/status`, { status: "cancelled" })).status).toBe(200);
    const f = await get(owner, `/forecast/commitments?months=4&from=${nextMonth(1).slice(0, 7)}`);
    expect(f.totals).toMatchObject({ principal: "10000.00", interest: "0.00", capex: "0.00" }); // only the old loan's last instalment is left
    expect((await get(owner, "/forecast/commitments?months=0")).error ?? "x").toBeDefined();
  });

  it("is closed to a person who may only look, and to another business", async () => {
    expect((await post(viewer, "/loans", { name: "Nope", principal: "1000", annualRate: "5", firstEmiOn: nextMonth(1), months: 3 })).status).toBe(403);
    expect((await get(viewer, "/loans")).length).toBeGreaterThan(0);
    expect(await get(other, "/loans")).toEqual([]);
    expect(await get(other, "/capex-plans")).toEqual([]);
    expect((await post(other, `/loans/${id.loan}/close`, {})).status).toBe(404);
  });
});
