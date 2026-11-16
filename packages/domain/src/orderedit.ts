import { dec, type DecimalInput } from "./money.js";

/**
 * Editing the lines of an open sales order. A line that has been delivered or invoiced cannot go below what left, and cannot be
 * removed; a line on an open pick list cannot go below what the list still covers, and cannot be removed; a line that nothing
 * has touched may change freely. A new line may be added to any open order. Pure rules; the API reads the figures and applies the result.
 */
export interface EditableLine {
  id: string; itemId: string; qty: DecimalInput; rate: DecimalInput; discount: DecimalInput;
  delivered: DecimalInput; invoiced: DecimalInput;
  /** Quantity on open pick lists plus picked and not yet sent, which the line may not fall below (on top of what has left). */
  onPickLists: DecimalInput;
  /** Any pick list (even a cancelled one), delivery order, challan or invoice points at the line: it can be changed but not removed. */
  referenced?: boolean | undefined;
}
export interface ProposedLine { id?: string | undefined; itemId: string; qty: DecimalInput; rate: DecimalInput; discount?: DecimalInput | undefined }

export type OrderEditError =
  | { code: "no_lines" }
  | { code: "qty_must_be_positive"; lineId?: string }
  | { code: "unknown_line"; lineId: string }
  | { code: "item_cannot_change"; lineId: string }
  | { code: "below_delivered"; lineId: string; floor: string }
  | { code: "below_pick_list"; lineId: string; floor: string }
  | { code: "line_has_activity"; lineId: string };

export interface OrderEditChange {
  kind: "added" | "changed" | "removed" | "same";
  lineId?: string; itemId: string;
  before?: { qty: string; rate: string; discount: string };
  after?: { qty: string; rate: string; discount: string };
}

const figures = (qty: DecimalInput, rate: DecimalInput, discount: DecimalInput) => ({ qty: dec(qty).toFixed(4), rate: dec(rate).toFixed(4), discount: dec(discount).toFixed(2) });

export function planOrderEdit(existing: EditableLine[], proposed: ProposedLine[]): { errors: OrderEditError[]; changes: OrderEditChange[] } {
  const errors: OrderEditError[] = [];
  const changes: OrderEditChange[] = [];
  if (!proposed.length) return { errors: [{ code: "no_lines" }], changes };
  const byId = new Map(existing.map((l) => [l.id, l]));
  const seen = new Set<string>();
  for (const p of proposed) {
    if (!dec(p.qty).gt(0)) { errors.push({ code: "qty_must_be_positive", ...(p.id ? { lineId: p.id } : {}) }); continue; }
    if (!p.id) { changes.push({ kind: "added", itemId: p.itemId, after: figures(p.qty, p.rate, p.discount ?? 0) }); continue; }
    const cur = byId.get(p.id);
    if (!cur || seen.has(p.id)) { errors.push({ code: "unknown_line", lineId: p.id }); continue; }
    seen.add(p.id);
    if (cur.itemId !== p.itemId) { errors.push({ code: "item_cannot_change", lineId: p.id }); continue; }
    const done = dec(cur.delivered).gt(cur.invoiced) ? dec(cur.delivered) : dec(cur.invoiced);
    if (dec(p.qty).lt(done)) { errors.push({ code: "below_delivered", lineId: p.id, floor: done.toFixed(4) }); continue; }
    const pickFloor = done.plus(cur.onPickLists);
    if (dec(p.qty).lt(pickFloor)) { errors.push({ code: "below_pick_list", lineId: p.id, floor: pickFloor.toFixed(4) }); continue; }
    const before = figures(cur.qty, cur.rate, cur.discount);
    const after = figures(p.qty, p.rate, p.discount ?? cur.discount);
    const same = before.qty === after.qty && before.rate === after.rate && before.discount === after.discount;
    changes.push({ kind: same ? "same" : "changed", lineId: cur.id, itemId: cur.itemId, before, after });
  }
  for (const cur of existing) {
    if (seen.has(cur.id)) continue;
    if (dec(cur.delivered).gt(0) || dec(cur.invoiced).gt(0) || dec(cur.onPickLists).gt(0) || cur.referenced) { errors.push({ code: "line_has_activity", lineId: cur.id }); continue; }
    changes.push({ kind: "removed", lineId: cur.id, itemId: cur.itemId, before: figures(cur.qty, cur.rate, cur.discount) });
  }
  return { errors, changes };
}
