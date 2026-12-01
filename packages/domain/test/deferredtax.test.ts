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
