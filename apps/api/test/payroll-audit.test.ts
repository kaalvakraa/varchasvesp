import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { dueDate } from "../src/services/statutory.js";
import { testApp } from "./helpers.js";

// Module 9 audit (payroll), for an Assam business.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const acc: Record<string, string> = {};
const emp: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);
const bal = async (key: string, asOf: string) => {
  const r = ((await get(`/reports/trial-balance?asOf=${asOf}`)).rows as { accountId: string; dr: string; cr: string }[]).find((x) => x.accountId === acc[key]);
  return r ? Math.round((Number(r.dr) - Number(r.cr)) * 100) / 100 : 0;
};

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("payaudit", { gstin: "18AAPFU0939F1ZU", stateCode: "18", booksFrom: "2025-04-01" });
  expect(s.status, JSON.stringify(s.body)).toBe(201);
  c = s.cookie;
  const r = await post("/employees", { name: "Asha Rao", gender: "female", workState: "18", joinedOn: "2016-04-01", components: [
    { code: "BASIC", name: "Basic", monthly: "26000", pfWage: true }, { code: "HRA", name: "HRA", monthly: "13000", hra: true }, { code: "SPL", name: "Special", monthly: "13000" },
  ] });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  emp.a = r.body.id;
  const accounts = (await get("/accounts")) as { id: string; key: string | null }[];
  for (const k of ["gratuity_expense", "gratuity_provision", "leave_encashment_expense", "leave_encashment_provision"]) acc[k] = accounts.find((a) => a.key === k)!.id;
});
afterAll(() => t.close());

describe("payroll audit (module 9)", () => {
  it("keeps a day marked present as a mark, with its note, instead of deleting it (QA-D-008)", async () => {
    expect((await put("/attendance", { entries: [{ employeeId: emp.a, date: "2026-11-03", status: "absent" }] })).status).toBe(200);
    expect((await put("/attendance", { entries: [{ employeeId: emp.a, date: "2026-11-03", status: "present", note: "Came after the doctor" }, { employeeId: emp.a, date: "2026-11-04", status: "present" }] })).status).toBe(200);
    const sheet = await get("/attendance?period=2026-11");
    const days = sheet.employees.find((e: { id: string }) => e.id === emp.a).days;
    expect(days["2026-11-03"]).toMatchObject({ status: "present" });
    expect(days["2026-11-04"]).toMatchObject({ status: "present" });
    expect(sheet.employees.find((e: { id: string }) => e.id === emp.a).lopDays).toBe(0);
  });

  it("dates Assam professional tax by the last day of the next month (Rule 12), and no other state's", () => {
    expect(dueDate("pt", "2026-11", "18")).toBe("2026-12-31");
    expect(dueDate("pt", "2027-01", "18")).toBe("2027-02-28");
    expect(dueDate("pt", "2026-12", "18")).toBe("2027-01-31");
    expect(dueDate("pt", "2026-11", "27")).toBeNull();
    expect(dueDate("pf", "2026-11", "18")).toBe("2026-12-15");
  });

  // CA-8 and the exit-settlement answer of 9 Dec 2026. Worked example: wages 26,000 (basic is half of gross 52,000), joined 1 Apr 2016.
  // Provision at 31 Mar 2026: gratuity 26,000 x 15/26 x 10 = 1,50,000; leave 15 days x 26,000/26 = 15,000.
  // Exit on 30 Apr 2026 with 20 days to encash: gratuity 1,50,000 (all from the provision); leave 20 x 1,000 = 20,000, 15,000 from the
  // provision and 5,000 this year's expense. Before: leave at 26,000/30 = 17,333.33, and the whole 1,70,000 went to expense.
  it("pays a leaver out of the provisions, with one leave divisor (26 by default)", async () => {
    const posted = await post("/employee-benefits/provision", { asOf: "2026-03-31" });
    expect(posted.status, JSON.stringify(posted.body)).toBe(200);
    expect([posted.body.gratuity.required, posted.body.leaveEncashment.required]).toEqual(["150000.00", "15000.00"]);
    const preview = await get(`/employees/${emp.a}/settlement?leftOn=2026-04-30&leaveDays=20`);
    expect([preview.gratuity.amount, preview.leaveEncashment]).toEqual(["150000.00", "20000.00"]);
    const expBefore = await bal("leave_encashment_expense", "2026-04-30");
    const settled = await post(`/employees/${emp.a}/settle`, { leftOn: "2026-04-30", leaveDays: "20" });
    expect(settled.status, JSON.stringify(settled.body)).toBe(200);
    expect(settled.body.total).toBe("170000.00");
    expect(await bal("gratuity_provision", "2026-04-30"), "gratuity provision used up").toBe(0);
    expect(await bal("leave_encashment_provision", "2026-04-30"), "leave provision used up").toBe(0);
    expect(await bal("gratuity_expense", "2026-04-30"), "no second gratuity expense").toBe(150000);
    expect((await bal("leave_encashment_expense", "2026-04-30")) - expBefore, "only the shortfall is expensed").toBe(5000);
  });

  // QA-D-017: each pay head carries its s.2(y) clause; the business picks how untagged heads are read, and keeps the
  // reading used so far ("basic_da") until the CA approves the s.2(y) recommendation. Worked example (November 2026,
  // PF ceiling 25,000): basic 20,000, special allowance 5,000 (untagged), HRA 15,000, conveyance 10,000 tagged (d).
  it("tags pay heads with their s.2(y) clause and reads untagged heads by the business's wage test", async () => {
    const bad = await post("/employees", { name: "Bad Tag", gender: "male", workState: "18", joinedOn: "2026-04-01", components: [{ code: "BASIC", name: "Basic", monthly: "20000", pfWage: true, wageClause: "a" }] });
    expect(bad.body.error).toBe("basic_excluded");
    const r = await post("/employees", { name: "Bikash Das", gender: "male", workState: "18", joinedOn: "2026-04-01", pfMember: true, epsEligible: true, components: [
      { code: "BASIC", name: "Basic", monthly: "20000", pfWage: true }, { code: "SPL", name: "Special", monthly: "5000" },
      { code: "HRA", name: "HRA", monthly: "15000", hra: true }, { code: "CONV", name: "Conveyance", monthly: "10000", wageClause: "d" },
    ] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const saved = (await get(`/employees/${r.body.id}`)).structures?.[0]?.components ?? (await get(`/employees/${r.body.id}`)).structure?.components;
    expect(saved.find((c: { code: string }) => c.code === "CONV").wageClause).toBe("d");
    const run = await post("/payroll-runs", { period: "2026-11" });
    expect(run.status, JSON.stringify(run.body)).toBe(201);
    const pfWagesFor = async () => {
      expect((await post(`/payroll-runs/${run.body.id}/refresh`, {})).status).toBe(200);
      return (await get(`/payroll-runs/${run.body.id}`)).payslips.find((p: { name: string }) => p.name === "Bikash Das").pfWages;
    };
    // basic_da: wages 20,000; exclusions 30,000; total 50,000; add-back 5,000 -> 25,000.
    expect(await pfWagesFor()).toBe("25000.00");
    expect((await put("/payroll/settings", { wageTest: "s2y" })).status).toBe(200);
    // s2y: wages 25,000; exclusions 25,000 + employer PF 3,000 = 28,000; total 53,000; add-back 1,500 -> 26,500.
    expect(await pfWagesFor()).toBe("26500.00");
    expect((await put("/payroll/settings", { wageTest: "basic_da" })).status).toBe(200);
    // The month's PT is all owed to Assam, so the dues screen dates it by the last day of the next month (Rule 12).
    expect((await post(`/payroll-runs/${run.body.id}/refresh`, {})).status).toBe(200);
    const fin = await post(`/payroll-runs/${run.body.id}/finalize`, {});
    expect(fin.status, JSON.stringify(fin.body)).toBe(200);
    const pt = (await get("/statutory/dues?fy=2026-27")).rows.find((r: { period: string; kind: string }) => r.period === "2026-11" && r.kind === "pt");
    expect(pt).toMatchObject({ dueDate: "2026-12-31" });
  });
});
