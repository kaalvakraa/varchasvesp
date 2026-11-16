import { dec, type DecimalInput } from "./money.js";

/**
 * A bill on payment hold must not be paid by a payment that was not made for it. A payment to a supplier goes through when the supplier
 * has no open bill on hold, or when every rupee of it is set against named bills that are not on hold. Anything else (a free-form payment,
 * or one whose unnamed part would settle the oldest bills first, held ones included) is refused unless someone with the right to
 * override gives a reason.
 */
export interface OpenBill { voucherId: string; amount: DecimalInput; held: boolean }
export type HoldVerdict = { blocked: boolean; heldBills: string[]; reason: "none" | "allocated_to_held" | "unnamed_part" };

export function paymentHoldVerdict(amount: DecimalInput, openBills: OpenBill[], allocations: { billVoucherId: string; amount: DecimalInput }[]): HoldVerdict {
  const held = openBills.filter((b) => b.held && dec(b.amount).gt(0));
  if (!held.length) return { blocked: false, heldBills: [], reason: "none" };
  const heldIds = new Set(held.map((b) => b.voucherId));
  const toHeld = allocations.filter((a) => heldIds.has(a.billVoucherId));
  if (toHeld.length) return { blocked: true, heldBills: toHeld.map((a) => a.billVoucherId), reason: "allocated_to_held" };
  const named = allocations.reduce((t, a) => t.plus(a.amount), dec(0));
  if (dec(amount).gt(named)) return { blocked: true, heldBills: held.map((b) => b.voucherId), reason: "unnamed_part" };
  return { blocked: false, heldBills: [], reason: "none" };
}
