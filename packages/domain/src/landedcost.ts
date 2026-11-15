import { D, dec, type DecimalInput } from "./money.js";

/**
 * Splitting one inward charge (freight, loading, insurance) over the lines of a goods receipt. The split is worked out here, not
 * typed in by the client, and is exact to the paisa: every line gets its share rounded down, and the paise left over go one each
 * to the lines with the largest remainders (ties go to the earlier line), so the shares always add up to the charge.
 */
export type LandedBasis = "direct" | "weight" | "volume" | "net_value" | "units";
export const LANDED_BASES: readonly LandedBasis[] = ["direct", "weight", "volume", "net_value", "units"];

export class LandedCostError extends Error {
  constructor(public readonly code: string) { super(code); }
}

export interface LandedLine {
  key: number;
  /** Pieces that carry the cost: accepted plus on hold. */
  qty: DecimalInput;
  /** Cost per piece before the charge, for the net value basis. */
  rate?: DecimalInput | undefined;
  weightG?: DecimalInput | null | undefined;
  volumeCc?: DecimalInput | null | undefined;
}

export function allocateCharge(basis: LandedBasis, lines: LandedLine[], net: DecimalInput): { key: number; amount: string }[] {
  const netPaise = dec(net).times(100);
  if (!netPaise.isInteger() || !netPaise.gt(0)) throw new LandedCostError("landed_cost_amount_invalid");
  if (!lines.length) throw new LandedCostError("landed_cost_allocation_required");
  if (basis === "direct") {
    if (lines.length !== 1) throw new LandedCostError("landed_cost_direct_single_line");
    return [{ key: lines[0]!.key, amount: dec(net).toFixed(2) }];
  }
  const drivers = lines.map((l) => {
    const qty = dec(l.qty);
    if (qty.lt(0)) throw new LandedCostError("landed_cost_allocation_invalid");
    if (basis === "units") return qty;
    if (basis === "net_value") return qty.times(l.rate ?? 0);
    const per = basis === "weight" ? l.weightG : l.volumeCc;
    if (qty.gt(0) && (per === null || per === undefined || !dec(per).gt(0))) throw new LandedCostError(basis === "weight" ? "landed_cost_weight_missing" : "landed_cost_volume_missing");
    return qty.times(per ?? 0);
  });
  const total = drivers.reduce((t, d) => t.plus(d), dec(0));
  if (!total.gt(0)) throw new LandedCostError("landed_cost_driver_zero");
  const exact = drivers.map((d) => netPaise.times(d).div(total));
  const floors = exact.map((e) => e.toDecimalPlaces(0, D.ROUND_DOWN));
  let left = netPaise.minus(floors.reduce((t, f) => t.plus(f), dec(0))).toNumber();
  const order = exact.map((e, i) => ({ i, rem: e.minus(floors[i]!) })).sort((a, b) => b.rem.comparedTo(a.rem) || a.i - b.i);
  const extra = new Set<number>();
  for (const o of order) {
    if (left <= 0) break;
    if (o.rem.gt(0)) { extra.add(o.i); left -= 1; }
  }
  return lines.map((l, i) => ({ key: l.key, amount: floors[i]!.plus(extra.has(i) ? 1 : 0).div(100).toFixed(2) }));
}
