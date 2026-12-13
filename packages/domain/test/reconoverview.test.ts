import { describe, expect, it } from "vitest";
import { bankRow, compareFigures, overallState, registerStockRow, waitingRow } from "../src/index.js";

describe("reconciliation overview", () => {
  it("two figures that agree within a rupee are ok, and anything else differs by the exact amount", () => {
    expect(compareFigures("customers", "125000.00", "125000.50")).toMatchObject({ state: "ok", difference: "-0.50" });
    expect(compareFigures("suppliers", "90000", "88000")).toMatchObject({ state: "differs", difference: "2000.00", left: "90000.00", right: "88000.00" });
  });

  it("bank has no second figure: it is ok only when no statement line is left unmatched", () => {
    expect(bankRow(0, 2)).toMatchObject({ state: "ok", open: 0 });
    expect(bankRow(7, 2)).toMatchObject({ state: "differs", open: 7 });
    expect(bankRow(0, 0).state).toBe("waiting");
  });

  it("the overall state is the worst of the areas that could be compared", () => {
    const ok = compareFigures("stock", "10", "10");
    expect(overallState([ok, waitingRow("gst")])).toBe("ok");
    expect(overallState([ok, compareFigures("customers", "10", "50")])).toBe("differs");
    expect(overallState([waitingRow("gst"), waitingRow("bank")])).toBe("waiting");
  });
});

// QA-2: under the stock-register basis the ledger moves only at each closing-stock journal, so today's register and
// ledger differ by design. The check is on the opening bridge; today's gap is the movement since the last close.
describe("stock row under the register basis (QA-2)", () => {
  it("is ok when the opening bridge agreed, and shows today's gap as movement since the last close", () => {
    // Demo business: register 27,02,459.34 and ledger 21,57,220.00 today; both 21,57,220.00 on the day before 1 Apr 2026.
    const r = registerStockRow("2702459.34", "2157220.00", { effectiveFrom: "2026-04-01", ledgerOpening: "2157220.00", registerOpening: "2157220.00" });
    expect(r).toMatchObject({ state: "ok", difference: "0.00", left: "2702459.34", right: "2157220.00", register: { sinceClose: "545239.34" } });
  });
  it("differs when the opening bridge itself has moved", () => {
    const r = registerStockRow("100", "100", { effectiveFrom: "2026-04-01", ledgerOpening: "100.00", registerOpening: "98.50" });
    expect(r).toMatchObject({ state: "differs", difference: "-1.50" });
  });
});
