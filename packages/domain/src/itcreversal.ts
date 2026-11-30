import { dec, money, type DecimalInput } from "./money.js";

/**
 * Rules 42 and 43 of the CGST Rules — proportionate reversal of common input tax credit used for both taxable and
 * exempt (or non-business) supplies (CA review Q26/Q20). These are pure computations of the statutory formula; the
 * caller supplies the components from the books and posts the reversal. Rule 42 is for inputs and input services
 * (monthly, with an annual true-up by 30 September of the next year); Rule 43 is for capital goods (spread over 60
 * months). "Exempt" turnover for E includes nil-rated, wholly-exempt and non-GST supplies and, for this purpose,
 * reverse-charge outward supplies, per Explanation 1 to Rule 42.
 */

export interface Rule42Input {
  /** T — total ITC on inputs and input services in the period. */
  totalItc: DecimalInput;
  /** T1 — ITC on inputs used exclusively for non-business purposes. */
  nonBusinessExclusive: DecimalInput;
  /** T2 — ITC on inputs used exclusively for exempt supplies. */
  exemptExclusive: DecimalInput;
  /** T3 — ITC blocked under section 17(5). */
  blocked: DecimalInput;
  /** T4 — ITC on inputs used exclusively for taxable (including zero-rated) supplies. */
  taxableExclusive: DecimalInput;
  /** E — aggregate value of exempt supplies in the period. */
  exemptTurnover: DecimalInput;
  /** F — total turnover (taxable + exempt) in the period. */
  totalTurnover: DecimalInput;
  /** Whether common inputs are also used partly for non-business purposes (adds D2 = 5% of C2). */
  nonBusinessUse?: boolean | undefined;
}

export interface Rule42Result {
  /** C1 — ITC credited to the electronic credit ledger (T − T1 − T2 − T3). */
  c1: string;
  /** C2 — common credit (C1 − T4). */
  commonCredit: string;
  /** D1 — common credit attributable to exempt supplies (E ÷ F × C2). */
  d1Exempt: string;
  /** D2 — 5% of C2, for part non-business use (0 when there is none). */
  d2NonBusiness: string;
  /** C3 — eligible common credit (C2 − D1 − D2). */
  c3Eligible: string;
  /** The amount to reverse / add to output tax this period (D1 + D2). */
  reversal: string;
}

/** Rule 42 for one period. When total turnover is zero the exempt ratio is treated as zero (nothing to apportion). */
export function rule42(input: Rule42Input): Rule42Result {
  const t = dec(input.totalItc);
  const c1 = t.minus(input.nonBusinessExclusive).minus(input.exemptExclusive).minus(input.blocked);
  const c2 = c1.minus(input.taxableExclusive);
  const f = dec(input.totalTurnover);
  const ratio = f.lte(0) ? dec(0) : dec(input.exemptTurnover).div(f);
  // D1 and D2 are never negative and never exceed the common credit.
  const c2nn = c2.lt(0) ? dec(0) : c2;
  const d1 = ratio.times(c2nn);
  const d2 = input.nonBusinessUse ? c2nn.times(5).div(100) : dec(0);
  const c3 = c2.minus(d1).minus(d2);
  return {
    c1: money(c1),
    commonCredit: money(c2),
    d1Exempt: money(d1),
    d2NonBusiness: money(d2),
    c3Eligible: money(c3),
    reversal: money(d1.plus(d2)),
  };
}

/** The annual true-up under Rule 42(2): the year's reversal recomputed on annual figures, less what was reversed month by month. Positive = pay (with interest to 30 Sep); negative = reclaim. */
export function rule42AnnualTrueUp(annual: Rule42Input, reversedDuringYear: DecimalInput): { annualReversal: string; difference: string; direction: "pay" | "reclaim" | "nil" } {
  const annualReversal = dec(rule42(annual).reversal);
  const diff = annualReversal.minus(reversedDuringYear);
  return { annualReversal: money(annualReversal), difference: money(diff.abs()), direction: diff.gt(0) ? "pay" : diff.lt(0) ? "reclaim" : "nil" };
}

export interface Rule43Input {
  /** Tc — common capital-goods ITC (used for both taxable and exempt supplies). */
  commonCapitalItc: DecimalInput;
  /** E — exempt turnover in the period. */
  exemptTurnover: DecimalInput;
  /** F — total turnover in the period. */
  totalTurnover: DecimalInput;
}

/** Rule 43 for one period: a capital good's common credit is spread over 60 months (Tm = Tc ÷ 60) and the exempt share (Te = E ÷ F × Tm) is reversed each month. */
export function rule43(input: Rule43Input): { monthlyCredit: string; reversal: string } {
  const tm = dec(input.commonCapitalItc).div(60);
  const f = dec(input.totalTurnover);
  const ratio = f.lte(0) ? dec(0) : dec(input.exemptTurnover).div(f);
  return { monthlyCredit: money(tm), reversal: money(ratio.times(tm)) };
}

/**
 * The section 16(4) last date to claim ITC on a purchase invoice: 30 November following the end of the financial
 * year (April–March) to which the invoice pertains (or the date of furnishing the annual return, if earlier — the
 * caller applies that). CA review Q26. Example: an invoice of 15 Jun 2025 (FY 2025-26) must have its ITC claimed by
 * 30 Nov 2026; an invoice of 10 Jan 2026 is also FY 2025-26, same deadline.
 */
export function itc16_4Deadline(invoiceDate: string): string {
  const year = Number(invoiceDate.slice(0, 4));
  const month = Number(invoiceDate.slice(5, 7));
  const fyEndYear = month >= 4 ? year + 1 : year; // the calendar year in which the invoice's FY ends (31 March)
  return `${fyEndYear}-11-30`;
}
