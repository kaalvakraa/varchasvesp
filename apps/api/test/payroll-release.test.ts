import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Paying money out is an approval, not data entry. The HR role runs payroll (payroll.create, .submit)
// but does not hold payroll.approve, which is what finalising a pay run already demands. Loans,
// stipends and statutory challans were gated on the data-entry rights instead, so an HR user could
// release cash with nobody signing it off.

let t: Awaited<ReturnType<typeof testApp>>;
let owner = "";
let hr = "";
const id: Record<string, string> = {};

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("payrollrelease", { gstin: "27AAPFU0939F1ZV" })).cookie as string;

  const roles = (await t.call(owner, "GET", "/roles")).body as { id: string; key: string }[];
  const email = `hr-${t.run}@test.varchasv.in`;
  const inv = await t.call(owner, "POST", "/invitations", { email, roleId: roles.find((r) => r.key === "hr")!.id });
  expect(inv.status, JSON.stringify(inv.body)).toBe(201);
  const accept = await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Hema HR", password: "payroll-payroll-payroll" });
  expect(accept.status, JSON.stringify(accept.body)).toBe(200);
  hr = accept.cookie as string;

  for (const a of (await t.call(owner, "GET", "/accounts")).body as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  id.emp = (await t.call(owner, "POST", "/employees", {
    name: "Wants An Advance", gender: "male", joinedOn: "2026-09-01", workState: "27",
    components: [{ code: "BASIC", name: "Basic", monthly: "20000", pfWage: true }],
  })).body.id;
});
afterAll(() => t.close());

describe("releasing payroll money needs the approval right", () => {
  it("does not let the HR role pay out a loan, a stipend or a statutory challan", async () => {
    const perms = (await t.call(hr, "GET", "/auth/me")).body.permissions as string[];
    expect(perms).toContain("payroll.create");
    expect(perms).not.toContain("payroll.approve");

    expect((await t.call(hr, "POST", `/employees/${id.emp}/loans`, { kind: "advance", date: "2026-10-05", amount: "5000", instalment: "1000", accountId: id.cash })).status).toBe(403);
    expect((await t.call(hr, "POST", `/employees/${id.emp}/stipends`, { period: "102026", amount: "5000", date: "2026-10-05", accountId: id.cash })).status).toBe(403);
    expect((await t.call(hr, "POST", "/statutory/payments", { kind: "pf", period: "102026", amount: "1000", paidOn: "2026-10-15", accountId: id.cash })).status).toBe(403);
  });

  it("still lets someone who may approve payroll pay it out", async () => {
    const paid = await t.call(owner, "POST", `/employees/${id.emp}/loans`, { kind: "advance", date: "2026-10-05", amount: "5000", instalment: "1000", accountId: id.cash });
    expect(paid.status, JSON.stringify(paid.body)).toBe(201);
  });

  it("names entering a payroll and releasing its money as two jobs", async () => {
    const sod = (await t.call(owner, "GET", "/controls/sod")).body as { pairs: string[] };
    expect(sod.pairs).toContain("payrollRelease");
  });
});
