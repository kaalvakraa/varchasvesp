import { describe, expect, it } from "vitest";
import { ageStock, fifoLots } from "../src/services/ownerreports.js";

// DEV-012: the owner's stock ageing report worked value and unit cost out in JavaScript numbers. 4 pieces
// worth 0.30 with 3 left are worth exactly 0.225, which rounds (half up, as everywhere else) to 0.23; in
// floating point 3 × (0.30 / 4) is 0.22499999999999998 and the report said 0.22. Each such row is a paisa out,
// and the bucket and dead-stock totals add the errors up.

const item = (id: string) => ({ i: { id, name: id, styleId: null, color: null, size: null, purchaseRate: "0" }, style: null });
const report = (moves: { item_id: string; date: string; net: string }[], positions: { itemId: string; qty: string; value: string }[], ids: string[]) =>
  ageStock({ lots: fifoLots(moves), positions, items: ids.map(item), lastSale: new Map(), asOf: "2026-12-01", deadDays: 90, all: true });

describe("stock ageing in exact decimals (DEV-012)", () => {
  it("values what is left at the average rate, to the paisa", () => {
    const r = report(
      [{ item_id: "a", date: "2026-11-01", net: "4" }, { item_id: "a", date: "2026-11-10", net: "-1" }],
      [{ itemId: "a", qty: "4", value: "0.30" }],
      ["a"],
    );
    expect(r.rows[0]).toMatchObject({ qty: "3", value: "0.23" });
    expect(r.total.value).toBe("0.23");
  });

  it("adds bucket values without drift", () => {
    // Three items each worth 0.1 + 0.2 in two receipts of different ages: every figure must be exact.
    const moves = ["x", "y", "z"].flatMap((id) => [
      { item_id: id, date: "2026-06-01", net: "1" },
      { item_id: id, date: "2026-11-20", net: "2" },
    ]);
    const positions = ["x", "y", "z"].map((id) => ({ itemId: id, qty: "3", value: "0.30" }));
    const r = report(moves, positions, ["x", "y", "z"]);
    expect(r.total.value).toBe("0.90");
    const sum = r.buckets.reduce((s, b) => s + Math.round(Number(b.value) * 100), 0);
    expect(sum).toBe(90);
  });

  it("consumes issues first in first out, leaving fractional quantities exact", () => {
    const lots = fifoLots([
      { item_id: "k", date: "2026-01-01", net: "0.3" },
      { item_id: "k", date: "2026-02-01", net: "0.3" },
      { item_id: "k", date: "2026-03-01", net: "-0.1" },
      { item_id: "k", date: "2026-03-02", net: "-0.2" },
    ]);
    expect(lots.get("k")!.map((l) => String(l.qty))).toEqual(["0.3"]);
  });
});
