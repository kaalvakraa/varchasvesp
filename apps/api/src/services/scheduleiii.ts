import { type Tx } from "@varchasv/db";
import { dec, money } from "@varchasv/domain";
import { balanceSheet, profitAndLoss, resolveCompany } from "./accounting.js";

// Schedule III, Division I (Companies that keep books on Accounting Standards). Each account group maps to a
// Schedule III line on the face of the balance sheet. The ERP does not split a group into its long-term and
// short-term parts, so a group sits where it most commonly belongs; a current portion of long-term debt is a
// manual reclassification. Groups not named here fall to "Other" by side.
const EL_MAP: Record<string, [string, string]> = {
  capital: ["Shareholders' funds", "Share capital"],
  reserves: ["Shareholders' funds", "Reserves and surplus"],
  loans_liability: ["Non-current liabilities", "Long-term borrowings"],
  secured_loans: ["Non-current liabilities", "Long-term borrowings"],
  unsecured_loans: ["Non-current liabilities", "Long-term borrowings"],
  bank_od: ["Current liabilities", "Short-term borrowings"],
  sundry_creditors: ["Current liabilities", "Trade payables"],
  provisions: ["Current liabilities", "Short-term provisions"],
  duties_taxes: ["Current liabilities", "Other current liabilities"],
  current_liabilities: ["Current liabilities", "Other current liabilities"],
  suspense: ["Current liabilities", "Other current liabilities"],
};
const A_MAP: Record<string, [string, string]> = {
  fixed_assets: ["Non-current assets", "Property, plant and equipment and intangible assets"],
  investments: ["Non-current assets", "Non-current investments"],
  deposits_asset: ["Non-current assets", "Long-term loans and advances"],
  stock_in_hand: ["Current assets", "Inventories"],
  sundry_debtors: ["Current assets", "Trade receivables"],
  bank_accounts: ["Current assets", "Cash and cash equivalents"],
  cash_in_hand: ["Current assets", "Cash and cash equivalents"],
  loans_advances_asset: ["Current assets", "Short-term loans and advances"],
  current_assets: ["Current assets", "Other current assets"],
};
const EL_ORDER = ["Shareholders' funds", "Non-current liabilities", "Current liabilities"];
const A_ORDER = ["Non-current assets", "Current assets"];

interface Row { groupKey: string; amount: string }

function section(rows: Row[], map: Record<string, [string, string]>, fallback: string, order: string[]) {
  const buckets = new Map<string, Map<string, ReturnType<typeof dec>>>();
  const add = (sec: string, line: string, amt: string) => {
    if (!buckets.has(sec)) buckets.set(sec, new Map());
    const m = buckets.get(sec)!;
    m.set(line, (m.get(line) ?? dec(0)).plus(amt));
  };
  for (const r of rows) {
    const [sec, line] = map[r.groupKey] ?? [order[order.length - 1]!, fallback];
    add(sec, line, r.amount);
  }
  return { buckets, add };
}

/** The classified balance sheet in Schedule III order, built from the ledger balance sheet. */
export async function scheduleThreeBalanceSheet(tx: Tx, asOf: string) {
  const company = await resolveCompany(tx);
  const bs = await balanceSheet(tx, company.id, company.booksBeginOn, asOf);
  const el = section(bs.liabilities as Row[], EL_MAP, "Other current liabilities", EL_ORDER);
  // Profit for the period is carried to Reserves and surplus until closing entries are made.
  el.add("Shareholders' funds", "Reserves and surplus", bs.profitAndLoss);
  const as = section(bs.assets as Row[], A_MAP, "Other current assets", A_ORDER);
  // Register-basis closing stock is not a ledger row; add it to Inventories.
  if (dec(bs.closingStock).gt(0)) as.add("Current assets", "Inventories", bs.closingStock);

  const render = (b: ReturnType<typeof section>, order: string[]) => order.filter((s) => b.buckets.has(s)).map((s) => {
    const lines = [...b.buckets.get(s)!.entries()].filter(([, v]) => !v.isZero()).map(([line, v]) => ({ line, amount: money(v) }));
    return { section: s, lines, total: money(lines.reduce((t, l) => t.plus(l.amount), dec(0))) };
  });
  const elSections = render(el, EL_ORDER);
  const aSections = render(as, A_ORDER);
  return {
    asOf,
    equityAndLiabilities: elSections,
    assets: aSections,
    totalEquityAndLiabilities: money(elSections.reduce((t, s) => t.plus(s.total), dec(0))),
    totalAssets: money(aSections.reduce((t, s) => t.plus(s.total), dec(0))),
  };
}

/** The statement of profit and loss in Schedule III order, built from the ledger P&L (totals reconcile to net profit). */
export async function scheduleThreePandL(tx: Tx, from: string, to: string) {
  const company = await resolveCompany(tx);
  const pl = await profitAndLoss(tx, company.id, from, to);
  const sum = (xs: { amount: string }[]) => money(xs.reduce((t, x) => t.plus(x.amount), dec(0)));
  type Line = { accountKey: string | null; groupKey: string; amount: string };
  const revenueFromOperations = sum(pl.tradingIncome);
  const otherIncome = sum(pl.otherIncome);
  const totalRevenue = money(dec(revenueFromOperations).plus(otherIncome));

  const allExpense = [...pl.tradingExpense, ...pl.otherExpense] as Line[];
  const head = (name: string, pick: (r: Line) => boolean) => {
    const rows = allExpense.filter(pick);
    return { name, amount: sum(rows), rows: rows.map((r) => ({ accountKey: r.accountKey, amount: r.amount })) };
  };
  const EMP = new Set(["salaries", "employer_contributions", "gratuity_leave", "gratuity_expense", "leave_encashment_expense", "stipend"]);
  const isPurchase = (r: Line) => r.groupKey === "purchase_accounts";
  const isEmployee = (r: Line) => !!r.accountKey && EMP.has(r.accountKey);
  const isFinance = (r: Line) => (r.accountKey ?? "").includes("interest");
  const isDepreciation = (r: Line) => r.accountKey === "depreciation";
  const purchases = head("Purchases of stock-in-trade", isPurchase);
  const employee = head("Employee benefits expense", isEmployee);
  const finance = head("Finance costs", isFinance);
  const depreciation = head("Depreciation and amortisation expense", isDepreciation);
  // Everything not placed above (freight, discounts, round-off, ITC reversed, etc.) is Other expenses.
  const other = head("Other expenses", (r) => !isPurchase(r) && !isEmployee(r) && !isFinance(r) && !isDepreciation(r));
  // Changes in inventories of stock-in-trade: a fall in stock is an expense (opening less closing).
  const changesInInventories = money(dec(pl.openingStock).minus(pl.closingStock));
  const expenseHeads = [
    purchases,
    { name: "Changes in inventories of stock-in-trade", amount: changesInInventories, rows: [] as { accountKey: string | null; amount: string }[] },
    employee, finance, depreciation, other,
  ].filter((h) => !dec(h.amount).isZero());
  const totalExpenses = money(expenseHeads.reduce((t, h) => t.plus(h.amount), dec(0)));
  const profitBeforeTax = money(dec(totalRevenue).minus(totalExpenses));
  return {
    from, to,
    revenue: { revenueFromOperations, otherIncome, totalRevenue },
    expenses: { heads: expenseHeads, totalExpenses },
    profitBeforeTax,
    taxExpense: "0.00", // current/deferred tax is not posted in the books; the tax working carries it
    profitForThePeriod: profitBeforeTax,
  };
}
