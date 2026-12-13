import { dec, money, type DecimalInput } from "./money.js";

/**
 * Deferred tax under AS 22 (Accounting for Taxes on Income), or Ind AS 12 for a company that reports under Ind AS.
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
  /** "loss": unabsorbed depreciation or a carried-forward business loss (CA-010 gate below). Default "timing". */
  kind?: "timing" | "loss" | undefined;
}

/** A recorded assessment of whether there is virtual certainty that future taxable income will absorb the losses. */
export interface CertaintyAssessment {
  virtuallyCertain: boolean;
  /** The evidence relied on. Required: an assessment with no note does not count. */
  note: string;
}

/** Depreciation timing difference for AS 22: book carrying value minus the income-tax written-down value. */
export const depreciationTimingDifference = (bookWdv: DecimalInput, taxWdv: DecimalInput) => money(dec(bookWdv).minus(taxWdv));

/**
 * CA-010. AS 22 (paras 17-18) allows a deferred tax asset on unabsorbed depreciation or carried-forward losses only where
 * there is virtual certainty, backed by convincing evidence, of future taxable income to absorb them (Ind AS 12 uses
 * "probable"). Per the owner's decision sheet (8 Dec 2026, pending the CA's sign-off) the default is not to recognise it:
 * the DTA on "loss" items is nil unless an assessment saying virtually certain, with a note, is recorded. Ordinary
 * timing differences are not gated here.
 */
export type ReportingFramework = "AS" | "Ind AS";

/**
 * CA-10 (CA answers of 9 Dec 2026): which certainty test gates a deferred tax asset on losses.
 * - AS 22 (Companies (Accounting Standards) Rules 2021), paras 15-17: reasonable certainty for ordinary timing
 *   differences; virtual certainty backed by convincing evidence where there is unabsorbed depreciation or a
 *   carried-forward loss.
 * - Ind AS 12, paras 24 and 34-36: a deferred tax asset on unused tax losses is recognised to the extent that future
 *   taxable profit is probable.
 * The recorded assessment answers the test of the company's framework: "virtually certain" under AS, "probable" under Ind AS.
 * The default stays: no asset on losses without a recorded assessment with a note.
 */
export const CERTAINTY_TEST: Record<ReportingFramework, { test: "virtual_certainty" | "probable"; standard: string }> = {
  AS: { test: "virtual_certainty", standard: "AS 22, paras 15-17" },
  "Ind AS": { test: "probable", standard: "Ind AS 12, paras 24 and 34-36" },
};

export function deferredTax(items: TimingItem[], taxRatePct: DecimalInput, openingNet: DecimalInput = 0, lossAssessment?: CertaintyAssessment | null, framework: ReportingFramework = "AS") {
  const rate = dec(taxRatePct).div(100);
  const assessed = !!lossAssessment && lossAssessment.note.trim().length > 0;
  const lossesAllowed = assessed && lossAssessment!.virtuallyCertain;
  let td = dec(0);
  let unrecognised = dec(0);
  const lines = items.map((i) => {
    const diff = dec(i.taxableDifference);
    const kind = i.kind ?? "timing";
    const recognised = !(kind === "loss" && diff.lt(0) && !lossesAllowed);
    if (recognised) td = td.plus(diff);
    else unrecognised = unrecognised.plus(diff.neg().times(rate));
    return {
      name: i.name,
      kind,
      difference: money(diff),
      effect: diff.gte(0) ? ("liability" as const) : ("asset" as const),
      recognised,
      deferredTax: money(recognised ? diff.times(rate) : 0),
    };
  });
  const hasLoss = lines.some((l) => !l.recognised);
  const indAs = framework === "Ind AS";
  const reason = !hasLoss ? null : !assessed ? ("no_certainty_assessment" as const) : indAs ? ("not_probable" as const) : ("not_virtually_certain" as const);
  const lossDta = {
    recognised: !hasLoss,
    reason,
    unrecognised: money(unrecognised),
    note: assessed ? lossAssessment!.note.trim() : null,
    explanation: reason === "no_certainty_assessment"
      ? indAs
        ? "No deferred tax asset is recognised on unused tax losses: Ind AS 12 recognises one only to the extent that future taxable profit is probable, and no assessment with a note is recorded for this year."
        : "No deferred tax asset is recognised on unabsorbed depreciation or carried-forward losses: AS 22 requires virtual certainty backed by convincing evidence, and no certainty assessment with a note is recorded for this year."
      : reason === "not_virtually_certain"
        ? "No deferred tax asset is recognised on unabsorbed depreciation or carried-forward losses: the recorded certainty assessment does not find virtual certainty of future taxable income (AS 22)."
        : reason === "not_probable"
          ? "No deferred tax asset is recognised on unused tax losses: the recorded assessment does not find future taxable profit probable (Ind AS 12)."
          : null,
  };
  // Net closing balance: positive = net DTL (credit), negative = net DTA (debit).
  const closingNet = td.times(rate);
  const opening = dec(openingNet);
  // P&L: a rise in the net DTL (or fall in net DTA) is a deferred-tax EXPENSE (+); the reverse is a CREDIT (-).
  const charge = closingNet.minus(opening);
  return {
    taxRatePct: dec(taxRatePct).toFixed(2),
    framework, certaintyTest: CERTAINTY_TEST[framework].test, standard: CERTAINTY_TEST[framework].standard,
    lines,
    timingDifference: money(td),
    opening: money(opening),
    closing: money(closingNet),
    balanceKind: closingNet.gte(0) ? ("liability" as const) : ("asset" as const),
    balanceAmount: money(closingNet.abs()),
    charge: money(charge),
    chargeKind: charge.gte(0) ? ("expense" as const) : ("credit" as const),
    lossDta,
  };
}
