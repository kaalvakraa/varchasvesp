import { describe, expect, it } from "vitest";
import { valueStock, type StockMove } from "../src/index.js";

// QA-B-010: goods sent back to the supplier leave at the cost of the lot they came in on, not the running average or the oldest FIFO layer.
const opening: StockMove = { qtyIn: "10", rate: "100" };
const receipt: StockMove = { qtyIn: "10", rate: "160" };
const returned: StockMove = { qtyOut: "2", rate: "160", atCost: true };

describe("an outgoing entry at its own cost", () => {
  it("average: removes qty x its rate, and the next issue is at the new average", () => {
    const r = valueStock([opening, receipt, returned, { qtyOut: "9" }], "average");
    expect(r.moves.map((m) => m.valueChange)).toEqual(["1000.00", "1600.00", "-320.00", "-1140.00"]); // 2280 / 18 = 126.67 a piece
    expect(r).toMatchObject({ qty: "9.0000", value: "1140.00" });
  });

  it("fifo: takes the pieces from the layer at that cost first, leaving older layers whole", () => {
    const r = valueStock([opening, receipt, returned, { qtyOut: "10" }], "fifo");
    expect(r.moves.map((m) => m.valueChange)).toEqual(["1000.00", "1600.00", "-320.00", "-1000.00"]);
    expect(r).toMatchObject({ qty: "8.0000", value: "1280.00" });
  });

  it("fifo: when no layer has that cost, the oldest layers go, at their own cost, as for any issue", () => {
    const r = valueStock([opening, receipt, { qtyOut: "2", rate: "150", atCost: true }], "fifo");
    expect(r.moves[2]!.valueChange).toBe("-200.00");
    expect(r.value).toBe("2400.00");
  });

  it("taking everything left still takes the whole value, so no paise are left on zero stock", () => {
    const r = valueStock([opening, receipt, { qtyOut: "20", rate: "160", atCost: true }], "average");
    expect(r).toMatchObject({ qty: "0.0000", value: "0.00" });
  });

  it("is ignored without the flag: an ordinary issue is valued by the method as before", () => {
    expect(valueStock([opening, receipt, { qtyOut: "2", rate: "160" }], "average").value).toBe("2340.00");
    expect(valueStock([opening, receipt, { qtyOut: "2", rate: "160" }], "fifo").value).toBe("2400.00");
  });
});
