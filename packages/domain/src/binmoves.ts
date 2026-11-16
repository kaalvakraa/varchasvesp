import { dec, type Dec, type DecimalInput } from "./money.js";

/**
 * Where pieces come from when stock leaves a godown. Bins are a register of places, never the stock itself: a bin can only be emptied of
 * what it holds, so when the bins hold less than leaves (stock that was never put away) the bins give what they have and the rest simply
 * was not shelved. Pieces already picked and waiting on a pick list have left their bin and are used up first, so they do not leave twice.
 */
export interface BinHolds { binId: string; code: string; qty: DecimalInput; receiving: boolean }
export interface BinTake { binId: string; qty: string }

export function planBinTake(want: DecimalInput, holds: BinHolds[], staged: DecimalInput = 0): { fromStaged: string; takes: BinTake[]; unshelved: string } {
  let left = dec(want);
  const stagedQty = dec(staged).gt(0) ? dec(staged) : dec(0);
  const fromStaged = left.lt(stagedQty) ? left : stagedQty;
  left = left.minus(fromStaged);
  const takes: BinTake[] = [];
  // The receiving bin first (the oldest pieces are usually there), then the rest by code.
  const order = [...holds].sort((a, b) => Number(b.receiving) - Number(a.receiving) || a.code.localeCompare(b.code));
  for (const h of order) {
    if (!left.gt(0)) break;
    const have = dec(h.qty);
    if (!have.gt(0)) continue;
    const t: Dec = have.lt(left) ? have : left;
    takes.push({ binId: h.binId, qty: t.toFixed(4) });
    left = left.minus(t);
  }
  return { fromStaged: fromStaged.toFixed(4), takes, unshelved: left.gt(0) ? left.toFixed(4) : "0.0000" };
}

/** Picked pieces still waiting to leave on a challan or invoice, from the pick list lines of an order. */
export function stagedQty(lines: { picked: DecimalInput; dispatched: DecimalInput }[]): Dec {
  return lines.reduce((t, l) => {
    const w = dec(l.picked).minus(l.dispatched);
    return w.gt(0) ? t.plus(w) : t;
  }, dec(0));
}
