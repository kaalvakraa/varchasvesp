import { describe, expect, it } from "vitest";
import { allocateIncoming, availableToPromise, incomingDate, isStaleIncoming } from "../src/index.js";

const lot = (id: string, qty: string, expectedOn: string | null, confirmedOn: string | null = null) => ({ id, qty, expectedOn, confirmedOn });
const base = { onHand: "100", held: "10", reserved: "30", today: "2026-11-16", asOf: "2026-11-20" };

describe("available to promise", () => {
  it("takes held and reserved off stock once, never going below zero", () => {
    const a = availableToPromise({ ...base, incoming: [] });
    expect(a.free).toBe("60.0000");
    expect(a.availableOnDate).toBe("60.0000");
    expect(availableToPromise({ ...base, reserved: "500", incoming: [] }).free).toBe("0.0000");
  });
  it("counts incoming only up to the date asked for, bucketed by date", () => {
    const incoming = [lot("a", "20", "2026-11-18"), lot("b", "5", "2026-11-18"), lot("c", "40", "2026-11-25")];
    const a = availableToPromise({ ...base, incoming });
    expect(a.incomingByDate).toEqual([{ date: "2026-11-18", qty: "25.0000" }, { date: "2026-11-25", qty: "40.0000" }]);
    expect(a.incomingByAsOf).toBe("25.0000");
    expect(a.availableOnDate).toBe("85.0000");
    expect(availableToPromise({ ...base, asOf: "2026-11-30", incoming }).availableOnDate).toBe("125.0000");
  });
  it("uses the confirmed date over the expected date", () => {
    expect(incomingDate(lot("a", "1", "2026-11-18", "2026-11-28"))).toBe("2026-11-28");
    const a = availableToPromise({ ...base, incoming: [lot("a", "20", "2026-11-18", "2026-11-28")] });
    expect(a.incomingByAsOf).toBe("0.0000");
    expect(a.incomingByDate).toEqual([{ date: "2026-11-28", qty: "20.0000" }]);
  });
  it("ignores a purchase order that is overdue and unconfirmed, but not one that is overdue and confirmed", () => {
    expect(isStaleIncoming(lot("a", "1", "2026-11-10"), "2026-11-16")).toBe(true);
    expect(isStaleIncoming(lot("a", "1", "2026-11-10", "2026-11-18"), "2026-11-16")).toBe(false);
    const a = availableToPromise({ ...base, incoming: [lot("a", "20", "2026-11-10"), lot("b", "7", "2026-11-10", "2026-11-19")] });
    expect(a.staleIncoming).toBe("20.0000");
    expect(a.incomingByAsOf).toBe("7.0000");
  });
  it("reports a purchase order with no date apart and does not add it to a dated total", () => {
    const a = availableToPromise({ ...base, incoming: [lot("a", "20", null)] });
    expect(a.undatedIncoming).toBe("20.0000");
    expect(a.incomingByAsOf).toBe("0.0000");
    expect(a.incomingByDate).toEqual([]);
  });
});

describe("sharing incoming goods among short order lines", () => {
  const d = (lineId: string, deliverBy: string | null, short: string, itemId = "i1") => ({ lineId, orderId: `o-${lineId}`, itemId, deliverBy, short });
  const po = (id: string, qty: string, date: string | null, itemId = "i1") => ({ id, itemId, qty, date, source: "po" as const });

  it("never lets one purchase order quantity cover two orders", () => {
    const r = allocateIncoming([d("L1", "2026-11-20", "30"), d("L2", "2026-11-22", "30")], [po("P1", "40", "2026-11-25")]);
    const l1 = r.lines.find((l) => l.lineId === "L1")!, l2 = r.lines.find((l) => l.lineId === "L2")!;
    expect(l1).toMatchObject({ covered: "30.0000", unmet: "0.0000", promisedOn: "2026-11-25" });
    expect(l2).toMatchObject({ covered: "10.0000", unmet: "20.0000" });
    expect(r.allocations.reduce((s, a) => s + Number(a.qty), 0)).toBe(40);
  });
  it("serves the earliest delivery date first, and a line with no date last", () => {
    const r = allocateIncoming([d("A", null, "10"), d("B", "2026-11-18", "10")], [po("P1", "10", "2026-11-20")]);
    expect(r.lines.find((l) => l.lineId === "B")!.unmet).toBe("0.0000");
    expect(r.lines.find((l) => l.lineId === "A")!.unmet).toBe("10.0000");
  });
  it("uses stock in hand before goods on order, and earlier arrivals first", () => {
    const stock = { id: "S", itemId: "i1", qty: "5", date: "2026-11-16", source: "stock" as const };
    const r = allocateIncoming([d("A", "2026-11-20", "12")], [po("P2", "10", "2026-11-30"), po("P1", "10", "2026-11-22"), stock]);
    expect(r.allocations.map((a) => [a.supplyId, a.qty])).toEqual([["S", "5.0000"], ["P1", "7.0000"]]);
    expect(r.lines[0]).toMatchObject({ promisedOn: "2026-11-22", unmet: "0.0000" });
  });
  it("keeps items apart and flags a covering lot with no date", () => {
    const r = allocateIncoming([d("A", "2026-11-20", "5", "i1"), d("B", "2026-11-20", "5", "i2")], [po("P1", "5", null, "i1")]);
    expect(r.lines.find((l) => l.lineId === "A")).toMatchObject({ covered: "5.0000", undated: true, promisedOn: null });
    expect(r.lines.find((l) => l.lineId === "B")).toMatchObject({ covered: "0.0000", unmet: "5.0000" });
  });
  it("gives the same answer whatever order the lines arrive in", () => {
    const lines = [d("L1", "2026-11-20", "30"), d("L2", "2026-11-20", "30")];
    const a = allocateIncoming(lines, [po("P", "40", "2026-11-25")]);
    const b = allocateIncoming([...lines].reverse(), [po("P", "40", "2026-11-25")]);
    const byId = (r: typeof a) => [...r.lines].sort((x, y) => x.lineId.localeCompare(y.lineId));
    expect(byId(a)).toEqual(byId(b));
  });
});
