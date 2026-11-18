import { dec, money } from "./money.js";

/** A date moved on by whole months, keeping the day where the month has it and using the month's last day where it does not (31 January plus one month is 28 or 29 February). */
export function addMonthsIso(iso: string, n: number): string {
  const y = Number(iso.slice(0, 4)), m = Number(iso.slice(5, 7)) - 1, d = Number(iso.slice(8, 10));
  const last = new Date(Date.UTC(y, m + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m + n, Math.min(d, last))).toISOString().slice(0, 10);
}

/**
 * Loan repayment and the money the business has committed to spend. A loan is repaid in equal monthly instalments on a reducing
 * balance; the schedule is worked out from the terms alone (principal, yearly rate, number of months, first instalment date) so it can be
 * shown before a loan is even taken and checked against the lender's own schedule. Interest each month is on the balance at the start
 * of it, rounded to the paisa, and the last instalment clears whatever rounding left, so the closing balance is exactly zero.
 */
export interface EmiRow { n: number; date: string; emi: string; interest: string; principal: string; closing: string }

/** The equal monthly instalment, to the paisa. At a rate of zero it is the principal split evenly. */
export function emi(principal: string, annualRatePercent: string, months: number): string {
  if (!Number.isInteger(months) || months < 1) throw new Error("months_invalid");
  const p = dec(principal);
  const r = dec(annualRatePercent).div(1200);
  if (r.isZero()) return money(p.div(months));
  const grow = dec(1).plus(r).pow(months);
  return money(p.times(r).times(grow).div(grow.minus(1)));
}

export function emiSchedule(input: { principal: string; annualRatePercent: string; months: number; firstEmiOn: string }): EmiRow[] {
  const instalment = dec(emi(input.principal, input.annualRatePercent, input.months));
  const r = dec(input.annualRatePercent).div(1200);
  let balance = dec(input.principal);
  const rows: EmiRow[] = [];
  for (let n = 1; n <= input.months; n++) {
    const interest = dec(money(balance.times(r)));
    const last = n === input.months;
    const principalPart = last ? balance : instalment.minus(interest);
    const paid = last ? principalPart.plus(interest) : instalment;
    balance = balance.minus(principalPart);
    rows.push({ n, date: addMonthsIso(input.firstEmiOn, n - 1), emi: money(paid), interest: money(interest), principal: money(principalPart), closing: money(balance) });
  }
  return rows;
}

export interface LoanForForecast { id: string; name: string; principal: string; annualRatePercent: string; months: number; firstEmiOn: string }
export interface CapexForForecast { id: string; name: string; plannedOn: string; amount: string; fundedByLoanId: string | null }
export interface CommitmentMonth { month: string; principal: string; interest: string; capex: string; total: string }

/**
 * The cash going out month by month for `months` months from `fromMonth` (YYYY-MM): loan instalments, split into principal and interest,
 * and planned capital spending. Spending funded by a loan is left out of the cash outflow (the lender pays it); the loan's instalments
 * carry the cost instead.
 */
export function commitments(loans: readonly LoanForForecast[], capex: readonly CapexForForecast[], fromMonth: string, months: number): CommitmentMonth[] {
  const rows = Array.from({ length: months }, (_, i) => ({ month: addMonthsIso(`${fromMonth}-01`, i).slice(0, 7), principal: dec(0), interest: dec(0), capex: dec(0) }));
  const at = new Map(rows.map((r, i) => [r.month, i]));
  for (const l of loans) {
    for (const row of emiSchedule({ principal: l.principal, annualRatePercent: l.annualRatePercent, months: l.months, firstEmiOn: l.firstEmiOn })) {
      const i = at.get(row.date.slice(0, 7));
      if (i === undefined) continue;
      rows[i]!.principal = rows[i]!.principal.plus(row.principal);
      rows[i]!.interest = rows[i]!.interest.plus(row.interest);
    }
  }
  for (const c of capex) {
    if (c.fundedByLoanId) continue;
    const i = at.get(c.plannedOn.slice(0, 7));
    if (i !== undefined) rows[i]!.capex = rows[i]!.capex.plus(c.amount);
  }
  return rows.map((r) => ({ month: r.month, principal: money(r.principal), interest: money(r.interest), capex: money(r.capex), total: money(r.principal.plus(r.interest).plus(r.capex)) }));
}

/** What is still owed after `paid` instalments, from the schedule. */
export const balanceAfter = (schedule: readonly EmiRow[], paid: number) => (paid <= 0 ? schedule.length ? money(dec(schedule[0]!.closing).plus(schedule[0]!.principal)) : "0.00" : schedule[Math.min(paid, schedule.length) - 1]?.closing ?? "0.00");

export const totalInterest = (schedule: readonly EmiRow[]) => money(schedule.reduce((s, r) => s.plus(r.interest), dec(0)));
