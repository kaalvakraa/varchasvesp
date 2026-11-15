import { describe, expect, it } from "vitest";
import { restockRow, type RestockInput } from "../src/index.js";

const base: RestockInput = { onHand: "20", reserved: "0", incoming: "0", soldInWindow: "60", windowDays: 30, coverDays: 30, leadDays: 10, reorderLevel: null, reorderQty: null, unitCost: "150" };

describe("restockRow", () => {
  it("orders enough to last the cover period plus the supplier's lead time", () => {
    // 2 a day for 40 days = 80, 20 on hand: order 60
    expect(restockRow(base)).toMatchObject({ qty: "60", reason: "velocity", perDay: "2.00", cashNeeded: "9000.00" });
  });

  it("counts what is set aside for orders as gone, and what is on order as coming", () => {
    expect(restockRow({ ...base, reserved: "10" }).qty).toBe("70");
    expect(restockRow({ ...base, incoming: "40" }).qty).toBe("20");
    expect(restockRow({ ...base, incoming: "100" })).toMatchObject({ qty: "0", reason: "none", cashNeeded: "0.00" });
  });

  it("with no sales, falls back to the reorder level and the minimum order", () => {
    const quiet = { ...base, soldInWindow: "0", reorderLevel: "10", onHand: "6" };
    expect(restockRow(quiet)).toMatchObject({ qty: "14", reason: "reorder_level" });
    expect(restockRow({ ...quiet, reorderQty: "50" })).toMatchObject({ qty: "50", reason: "reorder_level", cashNeeded: "7500.00" });
    expect(restockRow({ ...quiet, onHand: "30" })).toMatchObject({ qty: "0", reason: "none" });
  });

  it("zero velocity and no reorder level orders nothing", () => {
    expect(restockRow({ ...base, soldInWindow: "0" })).toMatchObject({ qty: "0", reason: "none" });
  });

  it("raises a small need to the minimum order and rounds up to whole pieces", () => {
    expect(restockRow({ ...base, onHand: "79", reorderQty: "12" }).qty).toBe("12");
    expect(restockRow({ ...base, soldInWindow: "10", onHand: "0" }).qty).toBe("14");
  });
});
