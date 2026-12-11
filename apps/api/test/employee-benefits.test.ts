import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// CA-005: gratuity and leave encashment are provided at every balance-sheet date (formula by default, the actuary's
// year-end figure when recorded), posting only the difference from the provision already held.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const acc: Record<string, string> = {};
const emp: Record<string, string> = {};

const get = async (url: string, cookie = c) => (await t.call(cookie, "GET", url)).body;
const post = (url: string, body: unknown, cookie = c) => t.call(cookie, "POST", url, body);
const put = (url: string, body: unknown, cookie = c) => t.call(cookie, "PUT", url, body);
type TbRow = { accountId: string; dr: string; cr: string };
const tb = async (asOf: string) => (await get(`/reports/trial-balance?asOf=${asOf}`)).rows as TbRow[];
const line = (rows: TbRow[], key: string) => rows.find((r) => r.accountId === acc[key]) ?? { dr: "0.00", cr: "0.00" };

async function person(tag: string, permissions: string[]) {
  const role = (await post("/roles", { name: `Role ${tag}`, permissions })).body;
  const invite = await post("/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: role.id });
  const token = invite.body.inviteUrl.split("/invite/")[1];
  return (await t.call("", "POST", "/invitations/accept", { token, name: `Person ${tag}`, password: "ledger-balanced-1" })).cookie as string;
}

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("empbenefits", { gstin: "27AAPFU0939F1ZV", booksFrom: "2025-04-01" });
  expect(s.status, JSON.stringify(s.body)).toBe(201);
  c = s.cookie;
  const mk = async (body: Record<string, unknown>) => {
    const r = await post("/employees", { gender: "male", workState: "27", ...body });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    return r.body.id as string;
  };
  // Ten years, permanent: wages 26,000 (basic is half of gross).
  emp.a = await mk({ name: "Asha Rao", joinedOn: "2016-04-01", components: [
    { code: "BASIC", name: "Basic", monthly: "26000", pfWage: true }, { code: "HRA", name: "HRA", monthly: "13000", hra: true }, { code: "SPL", name: "Special", monthly: "13000" },
  ] });
  // Fixed term, 8 months: basic 10,400 of gross 31,200, so the 50% rule makes wages 15,600.
  emp.b = await mk({ name: "Bilal Khan", joinedOn: "2025-08-01", fixedTerm: true, components: [
    { code: "BASIC", name: "Basic", monthly: "10400", pfWage: true }, { code: "HRA", name: "HRA", monthly: "10400", hra: true }, { code: "SPL", name: "Special", monthly: "10400" },
  ] });
  // Permanent, 4 years: no gratuity yet; wages 13,000.
  emp.c = await mk({ name: "Chitra Iyer", joinedOn: "2022-04-01", components: [
    { code: "BASIC", name: "Basic", monthly: "13000", pfWage: true }, { code: "HRA", name: "HRA", monthly: "13000", hra: true },
  ] });
  // Joins after the balance-sheet date: not in the provision.
  emp.d = await mk({ name: "Dev Shah", joinedOn: "2026-05-01", components: [{ code: "BASIC", name: "Basic", monthly: "20000", pfWage: true }] });
  const accounts = (await get("/accounts")) as { id: string; key: string | null }[];
  for (const k of ["gratuity_expense", "gratuity_provision", "leave_encashment_expense", "leave_encashment_provision"]) {
    acc[k] = accounts.find((a) => a.key === k)?.id ?? "";
    expect(acc[k], k).not.toBe("");
  }
});
afterAll(() => t.close());

describe("employee benefit provision (CA-005)", () => {
  it("works out the required provision per employee by formula", async () => {
    const w = await get("/employee-benefits/provision?asOf=2026-03-31");
    expect(w.gratuityCap).toBe("2000000.00"); // from the rule register (PAY.GRATUITY)
    const by = (code: string) => w.lines.find((l: { name: string }) => l.name === code);
    // 26,000 x 15/26 x 10 = 1,50,000; EL 15 days x 26,000/26 = 15,000.
    expect(by("Asha Rao")).toMatchObject({ wages: "26000.00", serviceYears: 10, eligible: true, gratuity: "150000.00", leaveDays: "15", leaveEncashment: "15000.00" });
    // Fixed term, 8 months counts as a year: 15,600 x 15/26 = 9,000; EL prorated to 10 days x 600 = 6,000.
    expect(by("Bilal Khan")).toMatchObject({ wages: "15600.00", fixedTerm: true, serviceYears: 1, eligible: true, gratuity: "9000.00", leaveEncashment: "6000.00" });
    // 3 years 11 months -> 4 years: not eligible; leave 15 x 500 = 7,500.
    expect(by("Chitra Iyer")).toMatchObject({ serviceYears: 4, eligible: false, gratuity: "0.00", leaveEncashment: "7500.00" });
    expect(by("Dev Shah")).toBeUndefined();
    expect(w.formula).toEqual({ gratuity: "159000.00", leaveEncashment: "28500.00" });
    expect(w.gratuity).toEqual({ basis: "formula", required: "159000.00", held: "0.00", change: "159000.00" });
    expect(w.leaveEncashment).toEqual({ basis: "formula", required: "28500.00", held: "0.00", change: "28500.00" });
  });

  it("posts a balanced journal for the difference against the provision held", async () => {
    const r = await post("/employee-benefits/provision", { asOf: "2026-03-31" });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    expect(r.body.voucherId).toBeTruthy();
    const rows = await tb("2026-03-31");
    expect(line(rows, "gratuity_expense")).toMatchObject({ dr: "159000.00", cr: "0.00" });
    expect(line(rows, "gratuity_provision")).toMatchObject({ dr: "0.00", cr: "159000.00" });
    expect(line(rows, "leave_encashment_expense")).toMatchObject({ dr: "28500.00", cr: "0.00" });
    expect(line(rows, "leave_encashment_provision")).toMatchObject({ dr: "0.00", cr: "28500.00" });
    const sum = (k: "dr" | "cr") => rows.reduce((s, x) => s + Math.round(Number(x[k]) * 100), 0);
    expect(sum("dr")).toBe(sum("cr"));
  });

  it("is idempotent: a second run for the same date posts nothing", async () => {
    const r = await post("/employee-benefits/provision", { asOf: "2026-03-31" });
    expect(r.status).toBe(200);
    expect(r.body.voucherId).toBeNull();
    expect(r.body.gratuity.change).toBe("0.00");
    expect(r.body.leaveEncashment.change).toBe("0.00");
    expect(line(await tb("2026-03-31"), "gratuity_provision").cr).toBe("159000.00");
  });

  it("trues the year-end provision up to the actuary's figure and posts only the difference", async () => {
    expect((await put("/employee-benefits/valuations", { fy: "2025-26", gratuity: "171000" })).status).toBe(400); // the note is required
    expect((await put("/employee-benefits/valuations", { fy: "2025-26", note: "Nothing given" })).body.error).toBe("valuation_empty");
    const saved = await put("/employee-benefits/valuations", { fy: "2025-26", gratuity: "171000", note: "Actuarial valuation report dated 15 Apr 2026" });
    expect(saved.status, JSON.stringify(saved.body)).toBe(200);
    expect(saved.body).toMatchObject({ fy: "2025-26", gratuity: "171000.00", leaveEncashment: null });

    const w = await get("/employee-benefits/provision?asOf=2026-03-31");
    expect(w.gratuity).toEqual({ basis: "actuarial", required: "171000.00", held: "159000.00", change: "12000.00" });
    expect(w.leaveEncashment).toMatchObject({ basis: "formula", change: "0.00" }); // no actuarial leave figure: stays on the formula
    const r = await post("/employee-benefits/provision", { asOf: "2026-03-31" });
    expect(r.body.voucherId).toBeTruthy();
    expect(line(await tb("2026-03-31"), "gratuity_provision").cr).toBe("171000.00");
    expect(line(await tb("2026-03-31"), "gratuity_expense").dr).toBe("171000.00");
    expect((await post("/employee-benefits/provision", { asOf: "2026-03-31" })).body.voucherId).toBeNull();

    // The actuary's figure is a year-end figure: a date inside the year is on the formula.
    expect((await get("/employee-benefits/provision?asOf=2026-02-28")).gratuity.basis).toBe("formula");
    expect((await get("/employee-benefits/valuations")).map((v: { fy: string }) => v.fy)).toEqual(["2025-26"]);
  });

  it("needs payroll access as well as the accounts right", async () => {
    const accountsOnly = await person("ebp-acc", ["accounts.view", "accounts.create", "accounts.edit"]);
    expect((await post("/employee-benefits/provision", { asOf: "2026-03-31" }, accountsOnly)).status).toBe(403);
    expect((await t.call(accountsOnly, "GET", "/employee-benefits/provision?asOf=2026-03-31")).status).toBe(403);
    const payrollOnly = await person("ebp-pay", ["payroll.view", "accounts.view"]);
    expect((await post("/employee-benefits/provision", { asOf: "2026-03-31" }, payrollOnly)).status).toBe(403);
    expect((await put("/employee-benefits/valuations", { fy: "2025-26", gratuity: "1", note: "Not allowed" }, payrollOnly)).status).toBe(403);
  });

  it("the exit settlement uses the same Labour Codes wages", async () => {
    const p = await get(`/employees/${emp.b}/settlement?leftOn=2026-03-31`);
    expect(p).toMatchObject({ wages: "15600.00", gratuity: { eligible: true, amount: "9000.00" } });
  });
});
