import { type Tx } from "@varchasv/db";
import { dec, fiscalYearFor, money } from "@varchasv/domain";
import { profitAndLoss, resolveCompany } from "./accounting.js";
import { itSchedule } from "./assets.js";

/**
 * Form 3CD (tax audit report, Rule 6G) assembly. The clauses the ERP can populate from its own data are filled
 * from the books; the rest are listed for the auditor to complete. This is a working paper, not a filed return:
 * the signing chartered accountant reviews and completes it.
 */
export async function form3cd(tx: Tx, fyLabel: string) {
  const company = await resolveCompany(tx);
  const fy = fiscalYearFor(Number(fyLabel.slice(0, 4)));
  const [pl, it] = await Promise.all([profitAndLoss(tx, company.id, fy.start, fy.end), itSchedule(tx, fyLabel)]);
  const sumAmt = (xs: { amount: string }[]) => xs.reduce((t, x) => t.plus(x.amount), dec(0));
  // Clause 40 turnover is the sales turnover (net of returns).
  const turnover = sumAmt(pl.tradingIncome.filter((r) => r.groupKey === "sales_accounts"));
  const ratio = (n: string) => (turnover.gt(0) ? dec(n).div(turnover).times(100).toDecimalPlaces(2).toFixed(2) : null);

  return {
    fy: fyLabel,
    assessee: { name: company.legalName ?? company.name, pan: company.pan ?? null },
    // Clause 13(b)/(d): method of accounting and any deviation — accrual by construction, stock on the chosen cost formula.
    clause13_methodOfAccounting: { basis: "mercantile", note: "The books are kept on the accrual (mercantile) basis." },
    // Clause 14: method of valuation of closing stock.
    clause14_stockValuation: {
      method: company.valuationMethod,
      note: `Closing stock is valued at cost on the ${company.valuationMethod === "fifo" ? "FIFO" : "weighted average"} formula; net realisable value write-downs are applied where lower.`,
      closingStock: pl.closingStock,
    },
    // Clause 18: depreciation allowable under the Income-tax Act, block-wise (the clause-18 schedule).
    clause18_depreciation: { blocks: it.rows, totals: it.totals },
    // Clause 40: accounting ratios for the year (preceding-year figures are added by the auditor).
    clause40_ratios: {
      totalTurnover: money(turnover),
      grossProfit: pl.grossProfit, netProfit: pl.netProfit, closingStock: pl.closingStock,
      grossProfitToTurnoverPct: ratio(pl.grossProfit),
      netProfitToTurnoverPct: ratio(pl.netProfit),
      stockInTradeToTurnoverPct: ratio(pl.closingStock),
    },
    // Clauses that need the auditor's judgement or facts the books do not hold on their own.
    clausesForAuditorInput: [
      { clause: "8/8a", title: "Relevant clause of s.44AB and whether opted for a tax regime (115BAA/BAC etc.)" },
      { clause: "12", title: "Presumptive income (44AD/44ADA/44AE) if applicable" },
      { clause: "16", title: "Amounts not credited to the profit and loss account" },
      { clause: "21", title: "Amounts debited to P&L that are inadmissible (personal, capital, penalties, 40(a), 40A(3) cash)" },
      { clause: "22", title: "Interest inadmissible under s.23 of the MSMED Act" },
      { clause: "26", title: "Sums under s.43B (statutory dues) paid / unpaid" },
      { clause: "31", title: "Loans/deposits accepted or repaid (s.269SS / 269T)" },
      { clause: "34", title: "TDS/TCS compliance (deducted, paid, late)" },
      { clause: "44", title: "Break-up of total expenditure by GST-registered / unregistered suppliers" },
    ],
  };
}
