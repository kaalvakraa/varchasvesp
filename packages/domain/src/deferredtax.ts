import { dec, money, type DecimalInput } from "./money.js";

/**
 * Deferred tax under AS 22 (Accounting for Taxes on Income).
 *
 * Deferred tax arises on TIMING DIFFERENCES between book profit and taxable profit that originate in one period
 * and reverse in later ones. Each item is given as its taxable timing difference:
 *   - a POSITIVE difference is a taxable temporary difference -> deferred tax LIABILITY (DTL);
 *   - a NEGATIVE difference is a deductible temporary difference -> deferred tax ASSET (DTA).
 *
 * The commonest item is depreciation: the tax written-down value usually falls faster than the book value, so the
 * book carrying value exceeds the tax base and a DTL arises (use `depreciationTimingDifference`). Items disallowed
 * until paid (section 43B dues, provisions for gratuity/leave/doubtful debts) are deductible differences -> DTA.
 *
 * The balance is measured at the tax rate expected when the difference reverses (the firm's applicable rate, which
 * the caller supplies). The period's charge is the movement from the opening deferred-tax balance.
 */
export interface TimingItem {
  name: string;
  /** Taxable timing difference: positive -> DTL, negative -> DTA. */
  taxableDifference: DecimalInput;
}

/** Depreciation timing difference for AS 22: book carrying value minus the income-tax written-down value. */
export const depreciationTimingDifference = (bookWdv: DecimalInput, taxWdv: DecimalInput) => money(dec(bookWdv).minus(taxWdv));

export function deferredTax(items: TimingItem[], taxRatePct: DecimalInput, openingNet: DecimalInput = 0) {
  const rate = dec(taxRatePct).div(100);
  let td = dec(0);
  const lines = items.map((i) => {
    const diff = dec(i.taxableDifference);
    td = td.plus(diff);
    return {
      name: i.name,
      difference: money(diff),
      effect: diff.gte(0) ? ("liability" as const) : ("asset" as const),
      deferredTax: money(diff.times(rate)),
    };
  });
  // Net closing balance: positive = net DTL (credit), negative = net DTA (debit).
  const closingNet = td.times(rate);
  const opening = dec(openingNet);
  // P&L: a rise in the net DTL (or fall in net DTA) is a deferred-tax EXPENSE (+); the reverse is a CREDIT (-).
  const charge = closingNet.minus(opening);
  return {
    taxRatePct: dec(taxRatePct).toFixed(2),
    lines,
    timingDifference: money(td),
    opening: money(opening),
    closing: money(closingNet),
    balanceKind: closingNet.gte(0) ? ("liability" as const) : ("asset" as const),
    balanceAmount: money(closingNet.abs()),
    charge: money(charge),
    chargeKind: charge.gte(0) ? ("expense" as const) : ("credit" as const),
  };
}
