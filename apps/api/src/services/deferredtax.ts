import { type Tx } from "@varchasv/db";
import { deferredTax, depreciationTimingDifference, type TimingItem } from "@varchasv/domain";
import { itSchedule } from "./assets.js";

export interface DeferredTaxInput {
  /** The effective tax rate the differences will reverse at (the firm's applicable rate), e.g. "25" or "30". */
  taxRatePct: string;
  /** Net book block of fixed assets at year end (cost less accumulated book depreciation), from the balance sheet. */
  bookWdv: string;
  /** Opening net deferred tax: positive = DTL brought forward, negative = DTA. */
  openingNet?: string | undefined;
  /** Other timing differences (s.43B dues unpaid, provisions) as taxable differences: positive -> DTL, negative -> DTA. */
  otherDifferences?: TimingItem[] | undefined;
}

/**
 * AS 22 deferred-tax working. The income-tax written-down value of the asset blocks is taken from the Form-3CD
 * clause-18 schedule (`itSchedule`); the net book block is supplied from the books. Their difference is the
 * depreciation timing difference, combined with any other timing differences the accountant enters.
 */
export async function deferredTaxWorking(tx: Tx, fyLabel: string, input: DeferredTaxInput) {
  const it = await itSchedule(tx, fyLabel);
  const taxWdv = it.totals.closingWdv;
  const depDifference = depreciationTimingDifference(input.bookWdv, taxWdv);
  const items: TimingItem[] = [
    { name: "Depreciation (book WDV vs income-tax WDV)", taxableDifference: depDifference },
    ...(input.otherDifferences ?? []),
  ];
  return {
    fy: fyLabel,
    bookWdv: input.bookWdv,
    taxWdv,
    ...deferredTax(items, input.taxRatePct, input.openingNet ?? 0),
  };
}
