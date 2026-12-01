import { D, dec, money, type DecimalInput } from "./money.js";

/**
 * Advance tax and the interest for shortfall or deferment (Income-tax Act ss. 208-211, 234B, 234C).
 *
 * Advance tax is due when the tax payable (after TDS/TCS credit) is Rs 10,000 or more. It is paid in instalments
 * by 15 Jun / 15 Sep / 15 Dec / 15 Mar (cumulatively 15 / 45 / 75 / 100 percent); a presumptive assessee (s.44AD
 * / 44ADA) pays the whole amount by 15 Mar.
 *
 * Interest:
 *  - s.234C, for deferring an instalment: 1% per month on the shortfall in each instalment (3 months for the first
 *    three, 1 month for the last). The first two instalments carry no interest if at least 12% / 36% has been paid
 *    by 15 Jun / 15 Sep (the statutory relaxation), but when that is not met the interest is on the 15% / 45%
 *    shortfall. Shortfalls are rounded down to a multiple of 100 (Rule 119A).
 *  - s.234B, for not paying 90% of the assessed tax as advance tax: 1% per month from 1 April of the assessment
 *    year on the unpaid assessed tax, for the months given.
 */
export interface AdvanceTaxInput {
  /** Tax on total income, including surcharge and cess. */
  taxOnTotalIncome: DecimalInput;
  /** TDS/TCS and other pre-paid credits. */
  tdsTcsCredit?: DecimalInput;
  /** Advance tax paid CUMULATIVELY by each cut-off date. */
  paidByJun?: DecimalInput;
  paidBySep?: DecimalInput;
  paidByDec?: DecimalInput;
  paidByMar?: DecimalInput;
  /** Presumptive income (s.44AD / 44ADA): the whole advance tax is due by 15 March. */
  presumptive?: boolean;
  /** Months from 1 April of the assessment year to the date the balance is paid, for s.234B (0 = do not compute). */
  months234B?: number;
}

const floor100 = (v: ReturnType<typeof dec>) => (v.lte(0) ? dec(0) : v.div(100).toDecimalPlaces(0, D.ROUND_DOWN).times(100));

export function advanceTax(input: AdvanceTaxInput) {
  const assessedTax = dec(input.taxOnTotalIncome).minus(input.tdsTcsCredit ?? 0);
  const assessed = assessedTax.lt(0) ? dec(0) : assessedTax;
  const liable = assessed.gte(10000);
  const pct = (p: number) => assessed.times(p).div(100);
  // [cut-off, required cumulative %, 234C trigger %, months of 234C interest]
  const stages: [label: string, requiredPct: number, triggerPct: number, months: number][] = input.presumptive
    ? [["15 Mar", 100, 100, 1]]
    : [["15 Jun", 15, 12, 3], ["15 Sep", 45, 36, 3], ["15 Dec", 75, 75, 3], ["15 Mar", 100, 100, 1]];
  const paidAt: Record<string, ReturnType<typeof dec>> = {
    "15 Jun": dec(input.paidByJun ?? 0), "15 Sep": dec(input.paidBySep ?? input.paidByJun ?? 0),
    "15 Dec": dec(input.paidByDec ?? input.paidBySep ?? input.paidByJun ?? 0), "15 Mar": dec(input.paidByMar ?? input.paidByDec ?? input.paidBySep ?? input.paidByJun ?? 0),
  };
  let interest234C = dec(0);
  const schedule = stages.map(([label, requiredPct, triggerPct, months]) => {
    const required = pct(requiredPct);
    const paid = paidAt[label]!;
    const triggered = liable && paid.lt(pct(triggerPct));
    const shortfall = triggered ? floor100(required.minus(paid)) : dec(0);
    const interest = shortfall.times(months).div(100);
    interest234C = interest234C.plus(interest);
    return { by: label, requiredPct, required: money(required), paid: money(paid), shortfall: money(shortfall), interest: money(interest) };
  });
  // s.234B: 90% of assessed tax must be paid as advance tax by year end.
  const paidByYearEnd = paidAt["15 Mar"]!;
  const bShort = assessed.times(90).div(100).gt(paidByYearEnd) ? floor100(assessed.minus(paidByYearEnd)) : dec(0);
  const months234B = input.months234B ?? 0;
  const interest234B = liable ? bShort.times(months234B).div(100) : dec(0);
  return {
    assessedTax: money(assessed),
    liable,
    threshold: "10000.00",
    schedule,
    interest234C: money(interest234C),
    interest234B: money(interest234B),
    totalInterest: money(interest234C.plus(interest234B)),
  };
}
