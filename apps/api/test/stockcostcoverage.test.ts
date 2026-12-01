import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

process.env.ENABLE_STOCK_CLOSE_JOURNAL = "true";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
const ids: Record<string, string> = {};
const today = businessDate();

const get = (url: string) => t.call(owner, "GET", url);
const post = (url: string, body: unknown) => t.call(owner, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  const signup = await t.signup("stockcostcoverage", { gstin: "27AAPFU0939F1ZV" });
  expect(signup.status, JSON.stringify(signup.body)).toBe(201);
  owner = signup.cookie;
  const setupResponse = await get("/inventory/setup");
  expect(setupResponse.status).toBe(200);
  const setup = setupResponse.body;
  expect(setup.valuationMethodLocked).toBe(false);
  ids.warehouse = setup.warehouses[0].id;
  ids.covered = (await post("/items", { name: "Costed stock", uomId: setup.uoms[0].id, purchaseRate: "12" })).body.id;
  ids.uncovered = (await post("/items", { name: "Zero value stock", uomId: setup.uoms[0].id, purchaseRate: "12" })).body.id;
  ids.soldOut = (await post("/items", { name: "Sold out stock", uomId: setup.uoms[0].id })).body.id;
  await t.call(owner, "PATCH", "/inventory/valuation-method", { method: "fifo", reason: "Test setup uses FIFO" });
  await post("/stock-journals", { kind: "opening", lines: [
    { itemId: ids.covered, warehouseId: ids.warehouse, qty: "5", rate: "12" },
    { itemId: ids.uncovered, warehouseId: ids.warehouse, qty: "3", rate: "0" },
  ] });
});

afterAll(() => t.close());

describe("stock cost coverage report", () => {
  it("lists positive stock positions and flags those with no carrying value using the active valuation method", async () => {
    const response = await get(`/reports/stock-cost-coverage?asOf=${today}`);

    expect(response.status).toBe(200);
    expect(response.body.method).toBe("fifo");
    expect(response.body.asOf).toBe(today);
    expect(response.body.summary).toMatchObject({
      positivePositions: 2,
      positionsWithZeroValue: 1,
      zeroValueQty: "3.0000",
      positivePositionValue: "60.00",
    });
    expect(response.body.rows).toEqual(expect.arrayContaining([
      expect.objectContaining({ itemId: ids.covered, qty: "5.0000", value: "60.00", hasPositiveCarryingValue: true }),
      expect.objectContaining({ itemId: ids.uncovered, qty: "3.0000", value: "0.00", hasPositiveCarryingValue: false }),
    ]));
    expect(response.body.rows).not.toEqual(expect.arrayContaining([expect.objectContaining({ itemId: ids.soldOut })]));
  });

  it("carries a nil-cost position at a flagged provisional cost (Q11)", async () => {
    const response = await get(`/reports/stock-cost-coverage?asOf=${today}`);
    const uncovered = response.body.rows.find((r: { itemId: string }) => r.itemId === ids.uncovered);
    // Opened at rate 0 but the item's standard cost is 12: carried provisionally at 12 x 3 = 36, flagged.
    expect(uncovered).toMatchObject({ value: "0.00", provisional: true, provisionalRate: "12.0000", provisionalValue: "36.00" });
  });

  it("blocks the month close while stock is carried at a provisional cost (Q11)", async () => {
    const checklist = await get(`/close/checklist?period=${today.slice(0, 7)}`);
    expect(checklist.status).toBe(200);
    const item = checklist.body.items.find((i: { key: string }) => i.key === "provisionalCost");
    expect(item, "a provisionalCost close check").toBeTruthy();
    expect(item.severity).toBe("warn");
    expect(item.clear).toBe(false);
    expect(item.count).toBeGreaterThanOrEqual(1);
    expect(checklist.body.ready).toBe(false);
  });

  it("supports a single warehouse filter", async () => {
    const scoped = await get(`/reports/stock-cost-coverage?asOf=${today}&warehouseId=${ids.warehouse}`);
    expect(scoped.status).toBe(200);
    expect(scoped.body.rows.every((row: { warehouseId: string }) => row.warehouseId === ids.warehouse)).toBe(true);
  });

  it("starts the Stock-in-Hand ledger at the opening stock value and shows it beside the stock register", async () => {
    const response = await get(`/reports/stock-ledger-reconciliation?asOf=${today}`);
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      accountingMethod: "periodic", valuationMethod: "fifo", stockSubledgerValue: "60.00",
      stockInHandLedgerValue: "60.00", difference: "0.00", status: "reconciled",   // the ledger opens with the opening stock by itself
    });
    expect(response.body.stockInHandAccounts).toEqual([expect.objectContaining({ name: "Closing Stock", balance: "60.00" })]);
  });

  it("posts a reviewed closing-stock journal and makes an unchanged repeat idempotent", async () => {
    const initialTieout = await get(`/reports/stock-ledger-reconciliation?asOf=${today}`);
    // No manual entry of the opening stock in the ledger is needed: it was put there when the opening stock was posted.
    // The business's capital stands behind its opening stock, as it would in real books; the stock itself needs no manual entry.
    const accounts = (await t.call(owner, "GET", "/accounts")).body as { id: string; key: string | null }[];
    await t.call(owner, "PATCH", `/accounts/${accounts.find((account) => account.key === "owners_capital")!.id}`, { openingBalance: "-60.00" });
    const movement = await post("/stock-journals", { kind: "adjustment", date: today, lines: [{ itemId: ids.covered, warehouseId: ids.warehouse, qty: "1", direction: "in", rate: "12" }] });
    expect(movement.status).toBe(201);
    expect(initialTieout.body.stockSubledgerValue).toBe("60.00");
    expect(initialTieout.body.landedChargesWithoutBill).toMatchObject({ count: 0, total: "0.00" });
    const posted = await post("/inventory/stock-ledger-reconciliations", { asOf: today, reason: "Month-end stock count reviewed", });
    expect(posted.status, JSON.stringify(posted.body)).toBe(200);
    expect(posted.body).toMatchObject({ difference: "12.00", ledgerValueBefore: "60.00", ledgerValueAfter: "72.00" });
    expect(posted.body.voucherId).toBeTruthy();
    const tieout = await get(`/reports/stock-ledger-reconciliation?asOf=${today}`);
    expect(tieout.body).toMatchObject({ stockSubledgerValue: "72.00", stockInHandLedgerValue: "72.00", difference: "0.00", status: "reconciled" });
    const books = await get(`/reports/profit-loss?from=2026-04-01&to=${today}`);
    expect(books.body).toMatchObject({ grossProfit: "12.00", netProfit: "12.00", openingStock: "60.00", closingStock: "72.00" });   // always the register's value, journal or not
    const balanceSheet = await get(`/reports/balance-sheet?asOf=${today}`);
    expect(balanceSheet.body).toMatchObject({ closingStock: "72.00", totalAssets: "72.00", totalLiabilities: "72.00", difference: "0.00" });
    const trialBalance = await get(`/reports/trial-balance?asOf=${today}`);
    expect(trialBalance.body.totalDebit).toBe(trialBalance.body.totalCredit);

    const repeated = await post("/inventory/stock-ledger-reconciliations", { asOf: today, reason: "No change since prior review", });
    expect(repeated.status).toBe(200);
    expect(repeated.body).toMatchObject({ noChange: true, voucherId: null, difference: "0.00" });

    // A closing-stock journal is cancelled through its own route (approval right, newest first); the generic voucher cancel refuses it.
    expect((await post(`/vouchers/${posted.body.voucherId}/cancel`, { reason: "Closing journal entered in the wrong period" })).body.error).toBe("voucher_owned_by_document");
    const cancelled = await post(`/inventory/stock-ledger-reconciliations/${posted.body.voucherId}/cancel`, { reason: "Closing journal entered in the wrong period" });
    expect(cancelled.status).toBe(200);
    const reopenedPl = await get(`/reports/profit-loss?from=2026-04-01&to=${today}`);
    expect(reopenedPl.body.grossProfit).toBe("12.00");
  });

  it("carries opening stock once, in the Closing Stock ledger, even when inventory was sold out without a close journal", async () => {
    const emptied = await post("/stock-journals", { kind: "issue", date: today, lines: [{ itemId: ids.covered, warehouseId: ids.warehouse, qty: "6" }] });
    expect(emptied.status).toBe(201);
    const trialBalance = await get(`/reports/trial-balance?asOf=${today}`);
    expect(trialBalance.body.openingStock).toBe("0.00");                  // no separate opening row: the ledger holds it
    const stockRow = trialBalance.body.rows.find((r: { accountKey: string | null }) => r.accountKey === "closing_stock");
    expect(stockRow).toMatchObject({ dr: "60.00" });
    expect(trialBalance.body.totalDebit).toBe("60.00");
  });

  it("prevents changing the cost formula after stock transactions exist", async () => {
    expect((await get("/inventory/setup")).body.valuationMethodLocked).toBe(true);
    const response = await t.call(owner, "PATCH", "/inventory/valuation-method", { method: "average", reason: "Trying to switch back" });
    expect(response.status).toBe(409);
    expect(response.body.error).toBe("valuation_method_locked");
  });
});
