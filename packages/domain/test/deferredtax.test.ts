import { describe, expect, it } from "vitest";
import { deferredTax, depreciationTimingDifference } from "../src/index.js";

// AS 22 deferred tax on timing differences. Sign: positive difference -> DTL, negative -> DTA.
describe("deferred tax (AS 22)", () => {
  it("raises a deferred tax liability when the book WDV exceeds the tax WDV (depreciation)", () => {
    // Book WDV 800,000 vs tax WDV 600,000 -> taxable difference 200,000; at 25% -> 50,000 DTL.
    const td = depreciationTimingDifference("800000", "600000");
    expect(td).toBe("200000.00");
    const r = deferredTax([{ name: "Depreciation", taxableDifference: td }], "25");
    expect(r.timingDifference).toBe("200000.00");
    expect(r.closing).toBe("50000.00");
    expect(r.balanceKind).toBe("liability");
    expect(r.balanceAmount).toBe("50000.00");
    expect(r.charge).toBe("50000.00"); // full creation is this year's expense (opening 0)
    expect(r.chargeKind).toBe("expense");
  });

  it("raises a deferred tax asset for section 43B dues disallowed until paid", () => {
    // Unpaid PF/GST of 120,000 is deductible only when paid -> deductible difference -> DTA.
    const r = deferredTax([{ name: "s.43B dues unpaid", taxableDifference: "-120000" }], "25");
    expect(r.closing).toBe("-30000.00");
    expect(r.balanceKind).toBe("asset");
    expect(r.balanceAmount).toBe("30000.00");
    expect(r.chargeKind).toBe("credit");
  });

  it("nets items and charges only the movement from the opening balance", () => {
    // Depreciation DTL 200,000 and a provision DTA 40,000 net to a taxable difference of 160,000; at 25% -> 40,000 DTL.
    const r = deferredTax([
      { name: "Depreciation", taxableDifference: "200000" },
      { name: "Provision for doubtful debts", taxableDifference: "-40000" },
    ], "25", "30000"); // opening net DTL 30,000
    expect(r.timingDifference).toBe("160000.00");
    expect(r.closing).toBe("40000.00");
    expect(r.balanceKind).toBe("liability");
    expect(r.charge).toBe("10000.00"); // 40,000 - 30,000 opening
    expect(r.lines.find((l) => l.name === "Provision for doubtful debts")!.effect).toBe("asset");
  });
});

// CA-010: AS 22 asks for virtual certainty backed by convincing evidence before a deferred tax asset is recognised on
// unabsorbed depreciation or carried-forward losses. Without a recorded certainty assessment (a yes and a note), the
// DTA on those items is nil and the working says why.
describe("deferred tax asset on losses needs a certainty assessment (CA-010)", () => {
  const items = [
    { name: "Depreciation", taxableDifference: "200000" },
    { name: "Unabsorbed depreciation", taxableDifference: "-80000", kind: "loss" as const },
    { name: "Business loss carried forward", taxableDifference: "-40000", kind: "loss" as const },
  ];

  it("recognises no DTA on losses when no assessment is recorded, and says why", () => {
    const r = deferredTax(items, "25");
    const loss = r.lines.filter((l) => l.kind === "loss");
    expect(loss.map((l) => [l.deferredTax, l.recognised])).toEqual([["0.00", false], ["0.00", false]]);
    // Only the depreciation DTL is carried: 200,000 x 25%.
    expect(r.timingDifference).toBe("200000.00");
    expect(r.closing).toBe("50000.00");
    expect(r.lossDta).toMatchObject({ recognised: false, reason: "no_certainty_assessment", unrecognised: "30000.00", note: null });
    expect(r.lossDta.explanation).toMatch(/virtual certainty/i);
  });

  it("does not recognise it when the assessment says the losses are not virtually certain to be absorbed", () => {
    const r = deferredTax(items, "25", 0, { virtuallyCertain: false, note: "Order book does not cover the losses." });
    expect(r.closing).toBe("50000.00");
    expect(r.lossDta).toMatchObject({ recognised: false, reason: "not_virtually_certain", unrecognised: "30000.00", note: "Order book does not cover the losses." });
  });

  it("an assessment without a note does not count", () => {
    const r = deferredTax(items, "25", 0, { virtuallyCertain: true, note: "   " });
    expect(r.lossDta).toMatchObject({ recognised: false, reason: "no_certainty_assessment" });
  });

  it("recognises the DTA on losses once virtual certainty is recorded with a note", () => {
    const r = deferredTax(items, "25", 0, { virtuallyCertain: true, note: "Firm export orders for FY 2027-28 absorb the losses." });
    expect(r.lines.filter((l) => l.kind === "loss").map((l) => [l.deferredTax, l.recognised])).toEqual([["-20000.00", true], ["-10000.00", true]]);
    // (200,000 - 80,000 - 40,000) x 25% = 20,000 net DTL.
    expect(r.timingDifference).toBe("80000.00");
    expect(r.closing).toBe("20000.00");
    expect(r.lossDta).toMatchObject({ recognised: true, reason: null, unrecognised: "0.00" });
  });

  it("ordinary timing differences are unaffected by the gate", () => {
    const r = deferredTax([{ name: "s.43B dues unpaid", taxableDifference: "-120000" }], "25");
    expect(r.closing).toBe("-30000.00");
    expect(r.lines[0]).toMatchObject({ kind: "timing", recognised: true });
    expect(r.lossDta).toMatchObject({ recognised: true, reason: null, unrecognised: "0.00" });
  });
});
