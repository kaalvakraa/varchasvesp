import { describe, expect, it } from "vitest";
import { checkAwards, paymentHoldVerdict, planBinTake, planOrderEdit, rfqGrid, stagedQty, type EditableLine } from "../src/index.js";

const line = (id: string, over: Partial<EditableLine> = {}): EditableLine => ({
  id, itemId: `item-${id}`, qty: "10", rate: "100", discount: "0", delivered: "0", invoiced: "0", onPickLists: "0", ...over,
});

describe("editing the lines of an open order", () => {
  it("lets an untouched line change freely and says what changed", () => {
    const r = planOrderEdit([line("a")], [{ id: "a", itemId: "item-a", qty: "12", rate: "110" }]);
    expect(r.errors).toEqual([]);
    expect(r.changes).toEqual([{ kind: "changed", lineId: "a", itemId: "item-a", before: { qty: "10.0000", rate: "100.0000", discount: "0.00" }, after: { qty: "12.0000", rate: "110.0000", discount: "0.00" } }]);
  });
  it("reports a line given back unchanged as the same", () => {
    expect(planOrderEdit([line("a")], [{ id: "a", itemId: "item-a", qty: "10", rate: "100" }]).changes[0]!.kind).toBe("same");
  });
  it("refuses a quantity below what has been delivered or invoiced, whichever is more", () => {
    const e = [line("a", { delivered: "4", invoiced: "6" })];
    expect(planOrderEdit(e, [{ id: "a", itemId: "item-a", qty: "5", rate: "100" }]).errors).toEqual([{ code: "below_delivered", lineId: "a", floor: "6.0000" }]);
    expect(planOrderEdit(e, [{ id: "a", itemId: "item-a", qty: "6", rate: "100" }]).errors).toEqual([]);
  });
  it("refuses a quantity below what an open pick list covers on top of what has left", () => {
    const e = [line("a", { delivered: "2", onPickLists: "5" })];
    expect(planOrderEdit(e, [{ id: "a", itemId: "item-a", qty: "6", rate: "100" }]).errors).toEqual([{ code: "below_pick_list", lineId: "a", floor: "7.0000" }]);
    expect(planOrderEdit(e, [{ id: "a", itemId: "item-a", qty: "7", rate: "100" }]).errors).toEqual([]);
  });
  it("removes a line nothing points at, and refuses to remove one that has activity", () => {
    expect(planOrderEdit([line("a"), line("b")], [{ id: "a", itemId: "item-a", qty: "10", rate: "100" }]).changes.map((c) => c.kind)).toEqual(["same", "removed"]);
    for (const over of [{ delivered: "1" }, { invoiced: "1" }, { onPickLists: "1" }, { referenced: true }]) {
      expect(planOrderEdit([line("a"), line("b", over)], [{ id: "a", itemId: "item-a", qty: "10", rate: "100" }]).errors).toEqual([{ code: "line_has_activity", lineId: "b" }]);
    }
  });
  it("adds a line, and rejects an unknown id, a changed item, a zero quantity and an empty order", () => {
    expect(planOrderEdit([line("a")], [{ id: "a", itemId: "item-a", qty: "10", rate: "100" }, { itemId: "new", qty: "3", rate: "50", discount: "5" }]).changes[1]).toMatchObject({ kind: "added", itemId: "new", after: { qty: "3.0000", rate: "50.0000", discount: "5.00" } });
    expect(planOrderEdit([line("a")], [{ id: "zzz", itemId: "item-a", qty: "1", rate: "1" }]).errors[0]).toEqual({ code: "unknown_line", lineId: "zzz" });
    expect(planOrderEdit([line("a")], [{ id: "a", itemId: "other", qty: "1", rate: "1" }]).errors[0]).toEqual({ code: "item_cannot_change", lineId: "a" });
    expect(planOrderEdit([line("a")], [{ id: "a", itemId: "item-a", qty: "0", rate: "1" }]).errors[0]).toEqual({ code: "qty_must_be_positive", lineId: "a" });
    expect(planOrderEdit([line("a")], []).errors).toEqual([{ code: "no_lines" }]);
  });
});

describe("taking pieces out of bins", () => {
  const holds = [
    { binId: "z", code: "Z-1", qty: "5", receiving: false },
    { binId: "r", code: "RCV", qty: "8", receiving: true },
    { binId: "a", code: "A-1", qty: "4", receiving: false },
  ];
  it("takes from the receiving bin first, then by code, never more than a bin holds", () => {
    expect(planBinTake("10", holds)).toEqual({ fromStaged: "0.0000", takes: [{ binId: "r", qty: "8.0000" }, { binId: "a", qty: "2.0000" }], unshelved: "0.0000" });
  });
  it("uses pieces already picked first, so they do not leave twice", () => {
    expect(planBinTake("10", holds, "6")).toEqual({ fromStaged: "6.0000", takes: [{ binId: "r", qty: "4.0000" }], unshelved: "0.0000" });
    expect(planBinTake("3", holds, "6")).toEqual({ fromStaged: "3.0000", takes: [], unshelved: "0.0000" });
  });
  it("reports what was never shelved instead of going below zero", () => {
    expect(planBinTake("30", holds)).toEqual({ fromStaged: "0.0000", takes: [{ binId: "r", qty: "8.0000" }, { binId: "a", qty: "4.0000" }, { binId: "z", qty: "5.0000" }], unshelved: "13.0000" });
    expect(planBinTake("5", [])).toEqual({ fromStaged: "0.0000", takes: [], unshelved: "5.0000" });
  });
  it("adds up picked pieces still waiting, ignoring lines that went over", () => {
    expect(stagedQty([{ picked: "5", dispatched: "2" }, { picked: "3", dispatched: "3" }, { picked: "2", dispatched: "4" }]).toFixed(4)).toBe("3.0000");
  });
});

describe("a request for quotation with several lines", () => {
  const q = (id: string, lineId: string, supplierId: string, rate: string, extra: Partial<{ extraCost: string; minQty: string | null; validUntil: string | null; leadDays: number | null }> = {}) => ({
    id, lineId, supplierId, supplier: supplierId.toUpperCase(), rate, extraCost: extra.extraCost ?? "0", minQty: extra.minQty ?? null, leadDays: extra.leadDays ?? null, validUntil: extra.validUntil ?? null, quotedOn: "2026-11-01",
  });
  const lines = [{ lineId: "L1", itemId: "i1", qty: "10" }, { lineId: "L2", itemId: "i2", qty: "20" }];
  it("ranks each line on its own and totals each supplier's basket", () => {
    const g = rfqGrid(lines, [q("1", "L1", "s1", "100"), q("2", "L1", "s2", "90"), q("3", "L2", "s1", "10"), q("4", "L2", "s2", "12")], "2026-11-16");
    expect(g.rows[0]!.cheapestId).toBe("2");
    expect(g.rows[1]!.cheapestId).toBe("3");
    // s1: 10*100 + 20*10 = 1200; s2: 10*90 + 20*12 = 1140
    expect(g.baskets.map((b) => [b.supplierId, b.total, b.complete])).toEqual([["s2", "1140.00", true], ["s1", "1200.00", true]]);
    expect(g.cheapestWholeSupplierId).toBe("s2");
  });
  it("does not count a supplier who left a line out, or whose answer is expired or above the quantity", () => {
    const g = rfqGrid(lines, [q("1", "L1", "s1", "100"), q("2", "L2", "s1", "10", { validUntil: "2026-11-10" }), q("3", "L1", "s2", "80"), q("4", "L2", "s2", "11", { minQty: "50" }), q("5", "L1", "s3", "95"), q("6", "L2", "s3", "13")], "2026-11-16");
    expect(g.baskets.find((b) => b.supplierId === "s1")).toMatchObject({ complete: false, quotedLines: 1 });
    expect(g.baskets.find((b) => b.supplierId === "s2")).toMatchObject({ complete: false, quotedLines: 1 });
    expect(g.cheapestWholeSupplierId).toBe("s3");
  });
  it("lets a line be split between suppliers but never over-awarded, and holds each part to the quote's minimum", () => {
    expect(checkAwards({ qty: "10" }, [{ qty: "6", minQty: null }, { qty: "4", minQty: "2" }])).toBe("ok");
    expect(checkAwards({ qty: "10" }, [{ qty: "6", minQty: null }, { qty: "5", minQty: null }])).toBe("over_awarded");
    expect(checkAwards({ qty: "10" }, [{ qty: "3", minQty: "5" }])).toBe("below_quote_moq");
    expect(checkAwards({ qty: "10" }, [{ qty: "0", minQty: null }])).toBe("qty_must_be_positive");
  });
});

describe("a payment to a supplier with a bill on hold", () => {
  const bills = [{ voucherId: "held", amount: "500", held: true }, { voucherId: "ok", amount: "800", held: false }];
  it("lets a payment through when no bill is on hold", () => {
    expect(paymentHoldVerdict("100", [{ voucherId: "ok", amount: "800", held: false }], [])).toEqual({ blocked: false, heldBills: [], reason: "none" });
    expect(paymentHoldVerdict("100", [{ voucherId: "paid", amount: "0", held: true }], [])).toEqual({ blocked: false, heldBills: [], reason: "none" });
  });
  it("blocks a free-form payment, because its unnamed part would settle the oldest bills first", () => {
    expect(paymentHoldVerdict("300", bills, [])).toEqual({ blocked: true, heldBills: ["held"], reason: "unnamed_part" });
  });
  it("blocks a payment that names the held bill", () => {
    expect(paymentHoldVerdict("300", bills, [{ billVoucherId: "held", amount: "300" }])).toEqual({ blocked: true, heldBills: ["held"], reason: "allocated_to_held" });
  });
  it("lets through a payment whose every rupee is set against bills that are not held", () => {
    expect(paymentHoldVerdict("300", bills, [{ billVoucherId: "ok", amount: "300" }]).blocked).toBe(false);
    expect(paymentHoldVerdict("300", bills, [{ billVoucherId: "ok", amount: "200" }]).blocked).toBe(true);
  });
});
