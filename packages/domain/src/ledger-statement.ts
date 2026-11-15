import { dec, money } from "./money.js";
import { toCsv } from "./schedule.js";

export interface LedgerEntry {
  id: number; date: string; debit: string; credit: string; balance: string;
  isReversal: boolean; voucherId: string; number: string; type: string;
  narration: string | null; counterparts: string | null;
}
export interface LedgerStatementData {
  account: { id: string; name: string; nameHi?: string | null | undefined };
  from?: string | undefined; to?: string | undefined;
  opening: string; closing: string; rows: LedgerEntry[];
}
export interface LedgerViewFilters {
  q?: string | undefined; type?: string | undefined; side?: "all" | "debit" | "credit" | undefined;
}
const total = (rows: LedgerEntry[], key: "debit" | "credit") => money(rows.reduce((sum, row) => sum.plus(row[key]), dec(0)));

/** Filtering changes the displayed movements, never the original book balances. */
export function buildLedgerView(statement: LedgerStatementData, filters: LedgerViewFilters = {}) {
  const q = (filters.q ?? "").trim().normalize("NFKC").toLowerCase();
  const rows = statement.rows.filter((row) => {
    if (filters.type && row.type !== filters.type) return false;
    if (filters.side === "debit" && dec(row.debit).isZero()) return false;
    if (filters.side === "credit" && dec(row.credit).isZero()) return false;
    return !q || [row.number, row.type, row.narration, row.counterparts, row.date].some((v) => v?.normalize("NFKC").toLowerCase().includes(q));
  });
  const months: { key: string; rows: LedgerEntry[]; debit: string; credit: string; lastVisibleBalance: string }[] = [];
  for (const row of rows) {
    const key = row.date.slice(0, 7);
    const last = months[months.length - 1];
    if (last?.key === key) last.rows.push(row);
    else months.push({ key, rows: [row], debit: "0.00", credit: "0.00", lastVisibleBalance: row.balance });
  }
  for (const month of months) {
    month.debit = total(month.rows, "debit"); month.credit = total(month.rows, "credit");
    month.lastVisibleBalance = month.rows[month.rows.length - 1]!.balance;
  }
  const debit = total(statement.rows, "debit"), credit = total(statement.rows, "credit");
  return {
    rows, months, types: [...new Set(statement.rows.map((r) => r.type))].sort(),
    isFiltered: Boolean(q || filters.type || (filters.side && filters.side !== "all")),
    period: { opening: money(statement.opening), closing: money(statement.closing), debit, credit, count: statement.rows.length, consistent: dec(statement.opening).plus(debit).minus(credit).eq(statement.closing) },
    filtered: { debit: total(rows, "debit"), credit: total(rows, "credit"), count: rows.length },
  };
}

/** A self-contained CSV workpaper. Text cells use the shared formula-safe encoder. */
export function ledgerCsv(statement: LedgerStatementData, filters: LedgerViewFilters = {}) {
  const view = buildLedgerView(statement, filters);
  const side = (balance: string) => dec(balance).gt(0) ? "Dr" : dec(balance).lt(0) ? "Cr" : "";
  return toCsv([
    ["Ledger", statement.account.name], ["From", statement.from ?? "", "To", statement.to ?? ""],
    ["Opening balance (full period)", view.period.opening], ["Debit (full period)", view.period.debit],
    ["Credit (full period)", view.period.credit], ["Closing balance (full period)", view.period.closing],
    ["Scope", view.isFiltered ? "Filtered entries" : "All entries"],
    ["Search", filters.q ?? "", "Voucher type", filters.type ?? "", "Entry side", filters.side ?? "all"],
    ["Filtered debit", view.filtered.debit], ["Filtered credit", view.filtered.credit],
    ["Note", "Running balances remain the original ledger balances, including entries hidden by filters."], [],
    ["Date", "Particulars", "Narration", "Voucher type", "Voucher number", "Debit (INR)", "Credit (INR)", "Running balance (INR)", "Balance side", "Reversal"],
    ...view.rows.map((row) => [row.date, row.counterparts, row.narration, row.type, row.number, money(row.debit), money(row.credit), money(dec(row.balance).abs()), side(row.balance), row.isReversal ? "Yes" : "No"]),
  ]);
}
