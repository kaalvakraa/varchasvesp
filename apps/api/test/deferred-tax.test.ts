import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Phase D: AS 22 deferred-tax working. The income-tax WDV comes from the clause-18 block schedule; the net book
// block and tax rate are supplied, and the depreciation timing difference drives the DTA/DTL.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("deferredtax", { gstin: "27AAPFU0939F1ZV" })).cookie;
  await post("/assets/classes", { preset: "computers" }); // plant/computers block at 40%
  // Open the income-tax block with a brought-forward WDV so the schedule has a deterministic closing WDV.
  await t.call(c, "PUT", "/assets/income-tax/openings", { fy: "2026-27", block: "computers", rate: "40", openingWdv: "600000" });
});
afterAll(() => t.close());

describe("deferred tax working (AS 22)", () => {
  it("raises a DTL from the depreciation timing difference", async () => {
    const sched = await get("/assets/income-tax?fy=2026-27");
    const taxWdv = sched.totals.closingWdv; // 600000 - 40% = 360000
    expect(taxWdv).toBe("360000.00");

    const r = (await post("/reports/deferred-tax", { fy: "2026-27", taxRatePct: "25", bookWdv: "500000" })).body;
    expect(r.taxWdv).toBe("360000.00");
    expect(r.bookWdv).toBe("500000");
    // Book 500,000 - tax 360,000 = 140,000 taxable difference; at 25% -> 35,000 DTL.
    expect(r.timingDifference).toBe("140000.00");
    expect(r.closing).toBe("35000.00");
    expect(r.balanceKind).toBe("liability");
    expect(r.charge).toBe("35000.00");
  });

  it("nets an opening balance and a section 43B deductible difference", async () => {
    const r = (await post("/reports/deferred-tax", {
      fy: "2026-27", taxRatePct: "25", bookWdv: "500000", openingNet: "20000",
      otherDifferences: [{ name: "GST payable unpaid at year end (s.43B)", taxableDifference: "-40000" }],
    })).body;
    // (140,000 - 40,000) x 25% = 25,000 net DTL; charge = 25,000 - 20,000 opening = 5,000.
    expect(r.timingDifference).toBe("100000.00");
    expect(r.closing).toBe("25000.00");
    expect(r.charge).toBe("5000.00");
    expect(r.lines.find((l: { name: string }) => l.name.includes("43B"))!.effect).toBe("asset");
  });
});

describe("advance tax working (ss. 234B/234C)", () => {
  it("computes the instalment schedule and interest from the supplied figures", async () => {
    const r = (await post("/reports/advance-tax", { taxOnTotalIncome: "150000", tdsTcsCredit: "50000", months234B: 4 })).body;
    expect(r.assessedTax).toBe("100000.00");
    expect(r.liable).toBe(true);
    expect(r.interest234C).toBe("5050.00");
    expect(r.interest234B).toBe("4000.00");
    expect(r.totalInterest).toBe("9050.00");
  });
});
