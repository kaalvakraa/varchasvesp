import { describe, expect, it } from "vitest";
import { LandedCostError, allocateCharge, dec, type LandedBasis, type LandedLine } from "../src/index.js";

const sum = (rows: { amount: string }[]) => rows.reduce((t, r) => t.plus(r.amount), dec(0)).toFixed(2);
const code = (fn: () => unknown) => { try { fn(); } catch (e) { return (e as LandedCostError).code; } return null; };

describe("allocateCharge", () => {
  it("splits by net value and by units exactly", () => {
    const lines: LandedLine[] = [{ key: 0, qty: "2", rate: "100" }, { key: 1, qty: "1", rate: "300" }];
    expect(allocateCharge("net_value", lines, "50.00")).toEqual([{ key: 0, amount: "20.00" }, { key: 1, amount: "30.00" }]);
    expect(allocateCharge("units", lines, "30.00")).toEqual([{ key: 0, amount: "20.00" }, { key: 1, amount: "10.00" }]);
  });

  it("splits by weight and volume from the item data", () => {
    const lines: LandedLine[] = [{ key: 0, qty: "10", weightG: "200", volumeCc: "1000" }, { key: 1, qty: "5", weightG: "600", volumeCc: "500" }];
    expect(allocateCharge("weight", lines, "100.00")).toEqual([{ key: 0, amount: "40.00" }, { key: 1, amount: "60.00" }]);
    expect(allocateCharge("volume", lines, "90.00")).toEqual([{ key: 0, amount: "72.00" }, { key: 1, amount: "18.00" }]);
  });

  it("gives the leftover paise to the largest remainders, ties to the earlier line", () => {
    const lines: LandedLine[] = [{ key: 0, qty: "1" }, { key: 1, qty: "1" }, { key: 2, qty: "1" }];
    expect(allocateCharge("units", lines, "100.00")).toEqual([{ key: 0, amount: "33.34" }, { key: 1, amount: "33.33" }, { key: 2, amount: "33.33" }]);
    expect(allocateCharge("units", lines, "0.01")).toEqual([{ key: 0, amount: "0.01" }, { key: 1, amount: "0.00" }, { key: 2, amount: "0.00" }]);
  });

  it("direct puts the whole charge on the one line", () => {
    expect(allocateCharge("direct", [{ key: 4, qty: "3" }], "12.50")).toEqual([{ key: 4, amount: "12.50" }]);
    expect(code(() => allocateCharge("direct", [{ key: 0, qty: "1" }, { key: 1, qty: "1" }], "10"))).toBe("landed_cost_direct_single_line");
  });

  it("refuses a zero, negative or part-paisa charge, and a basis with no data", () => {
    const lines: LandedLine[] = [{ key: 0, qty: "1", rate: "10" }];
    expect(code(() => allocateCharge("units", lines, "0"))).toBe("landed_cost_amount_invalid");
    expect(code(() => allocateCharge("units", lines, "-5"))).toBe("landed_cost_amount_invalid");
    expect(code(() => allocateCharge("units", lines, "1.005"))).toBe("landed_cost_amount_invalid");
    expect(code(() => allocateCharge("weight", lines, "10"))).toBe("landed_cost_weight_missing");
    expect(code(() => allocateCharge("volume", lines, "10"))).toBe("landed_cost_volume_missing");
    expect(code(() => allocateCharge("net_value", [{ key: 0, qty: "1", rate: "0" }], "10"))).toBe("landed_cost_driver_zero");
    expect(code(() => allocateCharge("units", [], "10"))).toBe("landed_cost_allocation_required");
  });

  it("is deterministic and always adds up, for any mix of lines (property)", () => {
    let seed = 12345;
    const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const bases: LandedBasis[] = ["weight", "volume", "net_value", "units"];
    for (let n = 0; n < 300; n++) {
      const count = 1 + Math.floor(rnd() * 7);
      const lines: LandedLine[] = Array.from({ length: count }, (_, key) => ({
        key, qty: (1 + Math.floor(rnd() * 500)).toString(), rate: (1 + rnd() * 900).toFixed(4), weightG: (1 + rnd() * 2000).toFixed(3), volumeCc: (1 + rnd() * 9000).toFixed(3),
      }));
      const paise = 1 + Math.floor(rnd() * 5_000_000);
      const net = (paise / 100).toFixed(2);
      for (const basis of bases) {
        const a = allocateCharge(basis, lines, net);
        expect(sum(a)).toBe(net);
        expect(a.every((r) => dec(r.amount).gte(0))).toBe(true);
        expect(allocateCharge(basis, lines, net)).toEqual(a);
      }
    }
  });
});
