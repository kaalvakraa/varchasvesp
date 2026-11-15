import { expect, test } from "vitest";
import { buildLedgerView, ledgerCsv } from "../src/ledger-statement.js";

const entry = (id: number, date: string, debit: string, credit: string, balance: string, narration: string, type = "journal", isReversal = false) => ({ id, date, debit, credit, balance, narration, type, isReversal, voucherId: `voucher-${id}`, number: `JV-${id}`, counterparts: "Sales" });
const statement = { account: { id: "party", name: "Textile QA" }, from: "2026-10-01", to: "2026-11-30", opening: "100.00", closing: "100.30", rows: [
  entry(1, "2026-10-01", "0.10", "0.00", "100.10", "Goods invoice"),
  entry(2, "2026-10-03", "0.20", "0.00", "100.30", "Freight"),
  entry(3, "2026-11-01", "0.00", "20.00", "80.30", "Payment", "receipt"),
  entry(4, "2026-11-02", "20.00", "0.00", "100.30", "Payment cancelled", "receipt", true),
] };

test("sums paise exactly and retains the full opening-to-closing equation", () => {
  const view = buildLedgerView(statement);
  expect(view.period).toMatchObject({ debit: "20.30", credit: "20.00", opening: "100.00", closing: "100.30", consistent: true });
  expect(view.months.map((m) => [m.key, m.debit, m.credit])).toEqual([["2026-10", "0.30", "0.00"], ["2026-11", "20.00", "20.00"]]);
});
test("search and voucher/side filters preserve original running balances and full-period totals", () => {
  const view = buildLedgerView(statement, { q: "PAYMENT", type: "receipt", side: "credit" });
  expect(view.rows.map((r) => [r.id, r.balance])).toEqual([[3, "80.30"]]);
  expect(view.filtered).toMatchObject({ debit: "0.00", credit: "20.00", count: 1 });
  expect(view.period.closing).toBe("100.30");
  expect(view.isFiltered).toBe(true);
});
test("empty filters and empty periods keep honest zero totals", () => {
  expect(buildLedgerView(statement, { q: "not present" }).filtered).toEqual({ debit: "0.00", credit: "0.00", count: 0 });
  expect(buildLedgerView({ ...statement, rows: [], closing: "100.00" }).period.consistent).toBe(true);
  expect(buildLedgerView({ ...statement, closing: "101.00" }).period.consistent).toBe(false);
});
test("CSV separates the filtered view from the full closing and neutralises text formulas", () => {
  const csv = ledgerCsv({ ...statement, account: { id: "party", name: "=HYPERLINK(\"bad\")" } }, { q: "Payment", side: "credit" });
  expect(csv).toContain("Closing balance (full period),100.30");
  expect(csv).toContain("Filtered credit,20.00");
  expect(csv).toContain("80.30,Dr");
  expect(csv).toContain("'=HYPERLINK");
  expect(csv).not.toContain("Payment cancelled");
});
test("reversals remain in the report and credit balances retain their side", () => {
  const creditStatement = { ...statement, opening: "-100.00", closing: "-100.00", rows: [entry(1, "2026-10-01", "0.00", "20.00", "-120.00", "Credit"), entry(2, "2026-10-02", "20.00", "0.00", "-100.00", "Credit reversed", "journal", true)] };
  expect(buildLedgerView(creditStatement).rows).toHaveLength(2);
  expect(ledgerCsv(creditStatement)).toContain("100.00,Cr");
  expect(ledgerCsv(creditStatement)).toContain("Yes");
});
