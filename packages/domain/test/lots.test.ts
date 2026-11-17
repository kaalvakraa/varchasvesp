import { describe, expect, it } from "vitest";
import { replayLots, type LotEvent } from "../src/index.js";

const inn = (id: number, qty: string, unit: string, extra: Partial<LotEvent> = {}): LotEvent => ({ id, qtyIn: qty, qtyOut: "0", unitCost: unit, ...extra });
const out = (id: number, qty: string, extra: Partial<LotEvent> = {}): LotEvent => ({ id, qtyIn: "0", qtyOut: qty, ...extra });

describe("replayLots", () => {
  it("uses the oldest lot first and the last piece of a lot takes the cost left in it", () => {
    const r = replayLots([inn(1, "10", "100"), inn(2, "10", "120"), out(3, "15")]);
    expect(r.consumptions).toEqual([
      { lotLedgerId: 1, outLedgerId: 3, qty: "10.0000", cost: "1000.00", uncosted: false },
      { lotLedgerId: 2, outLedgerId: 3, qty: "5.0000", cost: "600.00", uncosted: false },
    ]);
    expect(r.lots.map((l) => l.qtyRemaining)).toEqual(["0.0000", "5.0000"]);
  });

  it("a lot's consumptions add up to exactly what it cost, however it is split", () => {
    const r = replayLots([inn(1, "3", "0", { totalCost: "100.00" }), out(2, "1"), out(3, "1"), out(4, "1")]);
    const total = r.consumptions.reduce((t, c) => t + Number(c.cost), 0);
    expect(total.toFixed(2)).toBe("100.00");
    expect(r.consumptions.map((c) => c.cost)).toEqual(["33.33", "33.34", "33.33"]);
    expect(r.lots[0]!.qtyRemaining).toBe("0.0000");
  });

  it("takes from the named batch first, then the rest", () => {
    const r = replayLots([inn(1, "5", "10", { batchNo: "A" }), inn(2, "5", "20", { batchNo: "B" }), out(3, "3", { batchNo: "B" }), out(4, "4", { batchNo: "B" })]);
    expect(r.consumptions.filter((c) => c.outLedgerId === 3)).toEqual([{ lotLedgerId: 2, outLedgerId: 3, qty: "3.0000", cost: "60.00", uncosted: false }]);
    expect(r.consumptions.filter((c) => c.outLedgerId === 4).map((c) => [c.lotLedgerId, c.qty, c.cost])).toEqual([[2, "2.0000", "40.00"], [1, "2.0000", "20.00"]]);
  });

  it("marks stock that goes out before it comes in as uncosted, then covers it from the next receipt", () => {
    const first = replayLots([inn(1, "2", "10"), out(2, "5")]);
    expect(first.consumptions.at(-1)).toEqual({ lotLedgerId: null, outLedgerId: 2, qty: "3.0000", cost: "0.00", uncosted: true });
    const second = replayLots([inn(1, "2", "10"), out(2, "5"), inn(3, "10", "30")]);
    expect(second.consumptions.some((c) => c.uncosted)).toBe(false);
    expect(second.consumptions.find((c) => c.lotLedgerId === 3)).toEqual({ lotLedgerId: 3, outLedgerId: 2, qty: "3.0000", cost: "90.00", uncosted: false });
    expect(second.lots.find((l) => l.ledgerId === 3)!.qtyRemaining).toBe("7.0000");
  });

  it("a zero-cost lot is costed at zero, not uncosted", () => {
    const r = replayLots([inn(1, "4", "0"), out(2, "4")]);
    expect(r.consumptions).toEqual([{ lotLedgerId: 1, outLedgerId: 2, qty: "4.0000", cost: "0.00", uncosted: false }]);
  });

  it("a back-dated receipt placed first changes which lot goes first", () => {
    const late = replayLots([inn(1, "5", "10"), out(3, "5")]);
    const back = replayLots([inn(2, "5", "7"), inn(1, "5", "10"), out(3, "5")]);
    expect(late.consumptions[0]!.cost).toBe("50.00");
    expect(back.consumptions[0]!.cost).toBe("35.00");
  });
});

describe("replayLots: a return goes back into the lots its goods were sold from", () => {
  it("restores each lot's pieces and cost, in the order they were taken, and leaves no lot of its own", () => {
    const r = replayLots([
      inn(1, "10", "100"), inn(2, "10", "200"), out(3, "12"),
      inn(4, "3", "100", { restore: [{ lotLedgerId: 1, qty: "3", cost: "300" }] }),
    ]);
    expect(r.lots.map((l) => [l.ledgerId, l.qtyRemaining])).toEqual([[1, "3.0000"], [2, "8.0000"]]);
    expect(r.lots.find((l) => l.ledgerId === 1)!.totalCost).toBe("1000.00");
    expect(r.restored).toEqual([{ returnLedgerId: 4, lotLedgerId: 1, qty: "3.0000", cost: "300.00" }]);
    // The restored cost is back in the lot: selling all of it again costs what it did.
    const again = replayLots([inn(1, "10", "100"), out(3, "10"), inn(4, "3", "100", { restore: [{ lotLedgerId: 1, qty: "3", cost: "300" }] }), out(5, "3")]);
    expect(again.consumptions.reduce((s, c) => s + Number(c.cost), 0).toFixed(2)).toBe("1300.00");
  });

  it("never puts back more than the lot gave, and the rest becomes a lot of its own at the cost it left at", () => {
    const r = replayLots([
      inn(1, "10", "100"), out(2, "4"),
      inn(3, "6", "100", { totalCost: "600.00", restore: [{ lotLedgerId: 1, qty: "6", cost: "600" }] }),
    ]);
    // Only 4 had left the lot, so only 4 fit back; the other 2 make a lot.
    expect(r.lots.find((l) => l.ledgerId === 1)!.qtyRemaining).toBe("10.0000");
    expect(r.restored[0]).toMatchObject({ qty: "4.0000" });
    expect(r.lots.find((l) => l.ledgerId === 3)).toMatchObject({ qtyReceived: "2.0000", qtyRemaining: "2.0000" });
  });

  it("makes a lot when the lot named is not in this store", () => {
    const r = replayLots([inn(3, "2", "100", { restore: [{ lotLedgerId: 99, qty: "2", cost: "200" }] })]);
    expect(r.restored).toEqual([]);
    expect(r.lots).toHaveLength(1);
  });
});
