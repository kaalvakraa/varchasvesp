import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Q35 (CA review): each non-statutory deduction posts to its own ledger (advance -> Salary Advances, fine ->
// Fines Fund, recovery/other -> Staff Recoveries), and the Payment of Wages Act caps are enforced (fines <= 3%
// of wages s.8, total deductions <= 50% s.7(3)).
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
let runId: string;
let slipId: string;

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const patch = (url: string, body: unknown) => t.call(c, "PATCH", url, body);
const tb = async (key: string) => ((await get("/reports/trial-balance?asOf=2026-09-30")).rows as { accountId: string; dr: string; cr: string }[]).find((r) => r.accountId === id[key]) ?? { dr: "0.00", cr: "0.00" };

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("payroll-deductions", { gstin: "27AAPFU0939F1ZV" })).cookie;
  // Gross 20,000: 3% fine cap = 600, 50% total cap = 10,000.
  id.emp = (await post("/employees", {
    name: "Deduction Worker", gender: "male", joinedOn: "2026-04-01", workState: "27",
    components: [{ code: "BASIC", name: "Basic", monthly: "20000", pfWage: true }],
  })).body.id;
  runId = (await post("/payroll-runs", { period: "2026-09" })).body.id;
  slipId = (await get(`/payroll-runs/${runId}`)).payslips.find((p: { employeeId: string }) => p.employeeId === id.emp).id;
  for (const a of await get("/accounts") as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
});
afterAll(() => t.close());

describe("payroll deduction ledgers and statutory caps (Q35)", () => {
  it("refuses a fine above 3% of wages (Payment of Wages Act s.8)", async () => {
    const r = await patch(`/payroll-runs/${runId}/payslips/${slipId}`, { otherDeductions: [{ name: "Late penalty", amount: "700", kind: "fine" }] });
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("fine_cap_exceeded");
  });

  it("refuses total deductions above 50% of wages (s.7(3))", async () => {
    const r = await patch(`/payroll-runs/${runId}/payslips/${slipId}`, { otherDeductions: [{ name: "Big recovery", amount: "11000", kind: "recovery" }] });
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("deduction_cap_exceeded");
  });

  it("posts each deduction kind to its own ledger on finalize", async () => {
    const r = await patch(`/payroll-runs/${runId}/payslips/${slipId}`, { otherDeductions: [
      { name: "Advance recovery", amount: "300", kind: "advance" },
      { name: "Breakage fine", amount: "500", kind: "fine" },
      { name: "Lost tool", amount: "1000", kind: "recovery" },
      { name: "Uniform", amount: "200", kind: "other" },
    ] });
    expect(r.status).toBe(200);
    expect((await post(`/payroll-runs/${runId}/finalize`, {})).body.status).toBe("finalized");
    expect((await tb("salary_advances")).cr).toBe("300.00");
    expect((await tb("fines_fund")).cr).toBe("500.00");
    // recovery 1000 + other 200 both land in Staff Recoveries.
    expect((await tb("staff_recoveries")).cr).toBe("1200.00");
  });
});
