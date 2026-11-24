import { afterAll, beforeAll, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let cookie: string;
const ids: Record<string, string> = {};
const call = (method: string, path: string, payload?: unknown) => t.call(cookie, method, path, payload);
beforeAll(async () => {
  t = await testApp();
  cookie = (await t.signup("cash-flow-evidence")).cookie;
  const groups = (await call("GET", "/accounts/groups")).body as { id: string; key: string }[];
  for (const a of (await call("GET", "/accounts")).body) if (a.key) ids[a.key] = a.id;
  for (const [key, group] of [["bank", "bank_accounts"], ["expense", "indirect_expenses"], ["customer", "sundry_debtors"]]) {
    ids[key!] = (await call("POST", "/accounts", { name: `Evidence ${key}`, groupId: groups.find(g => g.key === group)!.id })).body.id;
  }
});
afterAll(async () => { await t?.close(); });
const post = async (date: string, lines: { accountId: string; debit?: string; credit?: string }[]) => {
  const r = await call("POST", "/vouchers", { type: "journal", date, lines });
  expect(r.status).toBe(201);
  return r.body.voucher ?? r.body;
};
const flow = async (date: string) => (await call("GET", `/reports/cash-flow?from=${date}&to=${date}`)).body;

it("keeps mixed cash and noncash voucher net without inventing gross classifications", async () => {
  const v = await post("2026-09-15", [
    { accountId: ids.cash, debit: "100" }, { accountId: ids.bank, credit: "80" },
    { accountId: ids.expense, debit: "20" }, { accountId: ids.sales, credit: "40" },
  ]);
  const f = await flow("2026-09-15");
  expect(f).toMatchObject({ moneyIn: "0.00", moneyOut: "0.00", net: "20.00", classifiedNet: "0.00", reviewNet: "20.00", reviewCount: 1, status: "review_required", basis: "ledger_cash_movement_with_classification_evidence" });
  expect(f.rows).toEqual([]);
  expect(f.reviewVouchers).toEqual([expect.objectContaining({ id: v.id, number: v.number, date: "2026-09-15", cashDebit: "100.00", cashCredit: "80.00", net: "20.00", reason: "mixed_cash_directions" })]);
});

it("does not hide offsetting external legs behind zero net or misclassify internal transfers", async () => {
  await post("2026-09-16", [{ accountId: ids.cash, debit: "100" }, { accountId: ids.bank, credit: "100" }, { accountId: ids.expense, debit: "40" }, { accountId: ids.sales, credit: "40" }]);
  expect(await flow("2026-09-16")).toMatchObject({ net: "0.00", reviewCount: 1, status: "review_required", rows: [] });
  await post("2026-09-17", [{ accountId: ids.cash, debit: "100" }, { accountId: ids.bank, credit: "100" }]);
  expect(await flow("2026-09-17")).toMatchObject({ net: "0.00", reviewCount: 0, status: "classified", rows: [] });
});

it("preserves the cash portion of a single-counterpart sale and flags competing counterpart evidence", async () => {
  await post("2026-09-18", [{ accountId: ids.cash, debit: "100" }, { accountId: ids.customer, debit: "50" }, { accountId: ids.sales, credit: "150" }]);
  expect(await flow("2026-09-18")).toMatchObject({ moneyIn: "100.00", moneyOut: "0.00", net: "100.00", reviewCount: 0 });
  await post("2026-09-19", [{ accountId: ids.cash, debit: "100" }, { accountId: ids.customer, debit: "50" }, { accountId: ids.sales, credit: "100" }, { accountId: ids.owners_capital, credit: "50" }]);
  expect(await flow("2026-09-19")).toMatchObject({ moneyIn: "0.00", moneyOut: "0.00", net: "100.00", reviewNet: "100.00", reviewCount: 1 });
});

it("classifies exact counterpart splits and reconciles classified plus reviewed movements", async () => {
  await post("2026-09-20", [{ accountId: ids.cash, debit: "100" }, { accountId: ids.sales, credit: "60" }, { accountId: ids.owners_capital, credit: "40" }]);
  let f = await flow("2026-09-20");
  expect(f).toMatchObject({ moneyIn: "100.00", moneyOut: "0.00", net: "100.00", reviewCount: 0 });
  expect(f.rows.map((r: { moneyIn: string }) => r.moneyIn).sort()).toEqual(["40.00", "60.00"]);
  await post("2026-09-20", [{ accountId: ids.cash, debit: "100" }, { accountId: ids.bank, credit: "80" }, { accountId: ids.expense, debit: "20" }, { accountId: ids.sales, credit: "40" }]);
  f = await flow("2026-09-20");
  expect(f).toMatchObject({ moneyIn: "100.00", moneyOut: "0.00", classifiedNet: "100.00", reviewNet: "20.00", net: "120.00", reviewCount: 1 });
  const cash = (await call("GET", "/reports/cash-book?kind=cash&from=2026-09-20&to=2026-09-20")).body;
  const bank = (await call("GET", "/reports/cash-book?kind=bank&from=2026-09-20&to=2026-09-20")).body;
  expect(Number(f.net)).toBe(Number(cash.receipts) - Number(cash.payments) + Number(bank.receipts) - Number(bank.payments));
});
