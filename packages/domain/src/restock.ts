import { dec, money, type DecimalInput } from "./money.js";

/**
 * How much of an item to order now. It looks at what has sold lately, what is free to sell today (on hand less what is set aside for
 * orders), what is already on its way, and how long the supplier takes, then orders enough to last the cover period. An item that
 * has not sold lately but sits at or below its reorder level is ordered on that rule instead. Quantities go up to whole pieces.
 */
export interface RestockInput {
  onHand: DecimalInput; reserved: DecimalInput; incoming: DecimalInput;
  soldInWindow: DecimalInput; windowDays: number; coverDays: number; leadDays: number;
  reorderLevel?: DecimalInput | null | undefined; reorderQty?: DecimalInput | null | undefined; unitCost: DecimalInput;
}
export type RestockReason = "velocity" | "reorder_level" | "none";
export interface RestockRow { qty: string; reason: RestockReason; perDay: string; free: string; position: string; target: string; cashNeeded: string }

export function restockRow(i: RestockInput): RestockRow {
  const perDay = dec(i.soldInWindow).div(Math.max(1, i.windowDays));
  const free = dec(i.onHand).minus(i.reserved);
  const position = free.plus(i.incoming);
  const target = perDay.times(Math.max(0, i.coverDays) + Math.max(0, i.leadDays));
  const level = dec(i.reorderLevel ?? 0);
  const minOrder = dec(i.reorderQty ?? 0);
  let need = dec(0);
  let reason: RestockReason = "none";
  if (perDay.gt(0)) {
    need = target.minus(position);
    if (need.gt(0)) reason = "velocity";
  } else if (level.gt(0) && position.lte(level)) {
    need = minOrder.gt(0) ? minOrder : level.times(2).minus(position);
    if (need.gt(0)) reason = "reorder_level";
  }
  const base = { perDay: perDay.toFixed(2), free: free.toFixed(4), position: position.toFixed(4), target: target.toFixed(4) };
  if (need.lte(0)) return { qty: "0", reason: "none", ...base, cashNeeded: "0.00" };
  if (minOrder.gt(0) && need.lt(minOrder)) need = minOrder;
  const qty = need.ceil();
  return { qty: qty.toFixed(0), reason, ...base, cashNeeded: money(qty.times(i.unitCost)) };
}
