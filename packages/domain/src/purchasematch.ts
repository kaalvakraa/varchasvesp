import { dec, money, type DecimalInput } from "./money.js";

/**
 * Ordered, received and billed, line by line. A purchase order line is checked against the goods receipts and the supplier
 * bills raised on it: how much arrived, how much was billed, whether the billed rate is the ordered rate (and the rate the
 * goods were received at), whether the tax rate is the ordered one, and what came short, damaged or went on hold. Pure; the API
 * reads the figures and this decides what to flag.
 */
export type MatchFlag =
  | "billed_more_than_received" | "received_not_billed" | "rate_differs" | "rate_differs_from_receipt" | "tax_rate_differs"
  | "short_supply" | "damaged" | "on_hold" | "not_yet_received";

/** How far apart two figures may be before they are flagged. Zero means exact (apart from the half-paisa that rounding leaves). */
export interface MatchTolerance {
  /** Billed above received, as a percent of received. */
  qtyPct?: DecimalInput;
  /** Billed rate away from the ordered or received rate, as a percent of that rate. */
  ratePct?: DecimalInput;
  /** A rate difference is let through when what it costs on the billed quantity is no more than this amount. */
  amount?: DecimalInput;
}

export interface MatchLine {
  ordered: DecimalInput; received: DecimalInput; billed: DecimalInput;
  orderRate: DecimalInput;
  /** Quantity-weighted rate of the posted bills on this line; null when nothing is billed. */
  billedRate: DecimalInput | null;
  /** Quantity-weighted rate the goods were received at; null when nothing was received on a receipt line. */
  receiptRate?: DecimalInput | null;
  short: DecimalInput; damaged: DecimalInput; hold: DecimalInput;
  /** The order is closed or fully received, so what has not arrived will not arrive. */
  orderDone: boolean;
  /** GST rate on the order line and on the bills, and the taxable value and tax the bills carried. */
  orderGstRate?: DecimalInput | null;
  billedGstRate?: DecimalInput | null;
  billedTaxable?: DecimalInput | null;
  billedTax?: DecimalInput | null;
  tolerance?: MatchTolerance | undefined;
}

export interface MatchResult {
  flags: MatchFlag[];
  status: "matched" | "open" | "exception";
  /** Billed rate less ordered rate, per unit; "0.00" when there is nothing to compare. */
  rateDifference: string;
  /** What the rate difference costs on the billed quantity (positive: billed above the order). */
  rateCost: string;
  /** Billed quantity above what was received. */
  excessBilled: string;
  /** Billed rate less the rate the goods were received at, per unit. */
  receiptRateDifference: string;
  /** Tax billed less the tax the ordered rate would have given on the billed taxable value (positive: billed more tax). */
  taxDifference: string;
}

const EPS = "0.0001";
const HALF_PAISA = "0.005";

/** The most a rate may differ from `base` before it is flagged: a percent of the rate, never less than rounding leaves. */
function rateLimit(base: DecimalInput, pct: DecimalInput | undefined) {
  const byPct = dec(base).abs().times(pct ?? 0).div(100);
  return byPct.gt(HALF_PAISA) ? byPct : dec(HALF_PAISA);
}

export function matchLine(l: MatchLine): MatchResult {
  const ordered = dec(l.ordered), received = dec(l.received), billed = dec(l.billed);
  const tol = l.tolerance ?? {};
  const flags: MatchFlag[] = [];
  const excess = billed.minus(received);
  const byPct = received.times(tol.qtyPct ?? 0).div(100);
  const qtyLimit = byPct.gt(EPS) ? byPct : dec(EPS);
  if (excess.gt(qtyLimit)) flags.push("billed_more_than_received");
  if (received.minus(billed).gt(EPS)) flags.push("received_not_billed");
  const amountLimit = dec(tol.amount ?? 0);
  const diff = l.billedRate === null ? dec(0) : dec(l.billedRate).minus(l.orderRate);
  if (l.billedRate !== null && diff.abs().gt(rateLimit(l.orderRate, tol.ratePct)) && diff.abs().times(billed).gt(amountLimit)) flags.push("rate_differs");
  const receiptDiff = l.billedRate === null || l.receiptRate == null ? dec(0) : dec(l.billedRate).minus(l.receiptRate);
  if (l.billedRate !== null && l.receiptRate != null && !flags.includes("rate_differs")
    && receiptDiff.abs().gt(rateLimit(l.receiptRate, tol.ratePct)) && receiptDiff.abs().times(billed).gt(amountLimit)) flags.push("rate_differs_from_receipt");
  let taxDiff = dec(0);
  if (l.billedGstRate != null && l.orderGstRate != null && dec(l.billedGstRate).minus(l.orderGstRate).abs().gt(EPS)) flags.push("tax_rate_differs");
  if (l.billedTax != null && l.billedTaxable != null && l.orderGstRate != null) taxDiff = dec(l.billedTax).minus(dec(l.billedTaxable).times(l.orderGstRate).div(100));
  if (dec(l.short).gt(0) || (l.orderDone && ordered.minus(received).gt(EPS))) flags.push("short_supply");
  if (dec(l.damaged).gt(0)) flags.push("damaged");
  if (dec(l.hold).gt(0)) flags.push("on_hold");
  if (!l.orderDone && ordered.minus(received).gt(EPS)) flags.push("not_yet_received");
  const exception = flags.some((f) => ["billed_more_than_received", "rate_differs", "rate_differs_from_receipt", "tax_rate_differs", "short_supply", "damaged", "on_hold"].includes(f));
  const open = flags.some((f) => f === "received_not_billed" || f === "not_yet_received");
  return {
    flags, status: exception ? "exception" : open ? "open" : "matched",
    rateDifference: money(diff), rateCost: money(diff.times(billed)), excessBilled: money(excess.gt(0) ? excess : 0),
    receiptRateDifference: money(receiptDiff), taxDifference: money(taxDiff),
  };
}

/** The status of a whole order: the worst of its lines. */
export function matchOrder(lines: Pick<MatchResult, "status">[]): "matched" | "open" | "exception" {
  if (lines.some((x) => x.status === "exception")) return "exception";
  if (lines.some((x) => x.status === "open")) return "open";
  return "matched";
}

/**
 * The status of a supplier bill, from the lines that were billed on an order or a receipt: a line that is wrong in what the bill itself says
 * (quantity, rate, tax) makes it an exception. Quantities still to come, or still to bill, are not the bill's fault.
 */
export function billMatchStatus(lines: Pick<MatchResult, "flags">[]): "matched" | "exception" {
  const BILL_FLAGS: MatchFlag[] = ["billed_more_than_received", "rate_differs", "rate_differs_from_receipt", "tax_rate_differs"];
  return lines.some((r) => r.flags.some((f) => BILL_FLAGS.includes(f))) ? "exception" : "matched";
}
