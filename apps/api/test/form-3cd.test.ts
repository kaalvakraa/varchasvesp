import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Phase D: Form 3CD (tax audit) working. The books fill the clauses they can; the rest are listed for the auditor.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("form3cd", { gstin: "27AAPFU0939F1ZV" })).cookie;
  await post("/assets/classes", { preset: "computers" });
  await t.call(c, "PUT", "/assets/income-tax/openings", { fy: "2026-27", block: "computers", rate: "40", openingWdv: "600000" });
});
afterAll(() => t.close());

describe("Form 3CD working", () => {
  it("fills the data-backed clauses and lists the clauses the auditor completes", async () => {
    const r = await get("/reports/form-3cd?fy=2026-27");
    // Clause 14: stock valuation method from the company's cost formula.
    expect(["fifo", "average"]).toContain(r.clause14_stockValuation.method);
    // Clause 18: depreciation ties to the clause-18 income-tax schedule (600,000 - 40% = 360,000 closing WDV).
    expect(r.clause18_depreciation.totals.closingWdv).toBe("360000.00");
    expect(r.clause18_depreciation.totals.depreciation).toBe("240000.00");
    // Clause 40: ratios present (no turnover yet -> 0 and null).
    expect(r.clause40_ratios.totalTurnover).toBe("0.00");
    expect(r.clause40_ratios.grossProfitToTurnoverPct).toBeNull();
    // Auditor-input clauses include s.43B, TDS and the GST-registered expenditure break-up.
    const clauses = r.clausesForAuditorInput.map((x: { clause: string }) => x.clause);
    expect(clauses).toEqual(expect.arrayContaining(["26", "34", "44"]));
  });
});
