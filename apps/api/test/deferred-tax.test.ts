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

// CA-010: no deferred tax asset on unabsorbed depreciation or carried-forward losses unless a certainty assessment with a
// note is recorded for the year.
describe("deferred tax asset on losses (CA-010)", () => {
  const body = {
    fy: "2026-27", taxRatePct: "25", bookWdv: "500000",
    otherDifferences: [{ name: "Unabsorbed depreciation", taxableDifference: "-200000", kind: "loss" }],
  };

  it("recognises none without a recorded assessment, and the working says why", async () => {
    expect((await get("/reports/deferred-tax/assessment?fy=2026-27")).assessment).toBeNull();
    const r = (await post("/reports/deferred-tax", body)).body;
    const loss = r.lines.find((l: { name: string }) => l.name === "Unabsorbed depreciation");
    expect(loss).toMatchObject({ kind: "loss", recognised: false, deferredTax: "0.00" });
    expect(r.closing).toBe("35000.00"); // only the 140,000 depreciation DTL at 25%
    expect(r.lossDta).toMatchObject({ recognised: false, reason: "no_certainty_assessment", unrecognised: "50000.00" });
    expect(r.lossDta.explanation).toMatch(/virtual certainty/);
  });

  it("needs a note to record an assessment", async () => {
    const bad = await t.call(c, "PUT", "/reports/deferred-tax/assessment", { fy: "2026-27", virtuallyCertain: true });
    expect(bad.status).toBe(400);
    expect(bad.body.issues.map((i: { path: unknown }) => String(i.path))).toContain("note");
  });

  it("an assessment of no virtual certainty keeps the asset out", async () => {
    const saved = await t.call(c, "PUT", "/reports/deferred-tax/assessment", { fy: "2026-27", virtuallyCertain: false, note: "No firm orders beyond the next quarter." });
    expect(saved.status, JSON.stringify(saved.body)).toBe(200);
    const r = (await post("/reports/deferred-tax", body)).body;
    expect(r.closing).toBe("35000.00");
    expect(r.lossDta).toMatchObject({ recognised: false, reason: "not_virtually_certain", note: "No firm orders beyond the next quarter." });
  });

  it("recognises the asset once virtual certainty is recorded with a note", async () => {
    await t.call(c, "PUT", "/reports/deferred-tax/assessment", { fy: "2026-27", virtuallyCertain: true, note: "Signed export contracts for FY 2027-28 absorb the losses." });
    expect((await get("/reports/deferred-tax/assessment?fy=2026-27")).assessment).toMatchObject({ virtuallyCertain: true });
    const r = (await post("/reports/deferred-tax", body)).body;
    // (140,000 - 200,000) x 25% = 15,000 net DTA.
    expect(r.lines.find((l: { name: string }) => l.name === "Unabsorbed depreciation")).toMatchObject({ recognised: true, deferredTax: "-50000.00" });
    expect(r.closing).toBe("-15000.00");
    expect(r.balanceKind).toBe("asset");
    expect(r.lossDta).toMatchObject({ recognised: true, reason: null });
  });
});
