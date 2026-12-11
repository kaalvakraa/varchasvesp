import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// The stock policy: FIFO valuation, closing stock posted to the trading account by a closing-stock journal at each period end.
let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
const ids: Record<string, string> = {};

const get = (url: string) => t.call(owner, "GET", url);
const post = (url: string, body: unknown) => t.call(owner, "POST", url, body);
const adjust = (date: string, qty: string, rate: string) => post("/stock-journals", { kind: "adjustment", date, lines: [{ itemId: ids.item, warehouseId: ids.wh, qty, direction: "in", rate }] });
const issue = (date: string, qty: string) => post("/stock-journals", { kind: "issue", date, lines: [{ itemId: ids.item, warehouseId: ids.wh, qty }] });
const close = (asOf: string) => post("/inventory/stock-ledger-reconciliations", { asOf, reason: "Month end stock reviewed" });
const tie = async (asOf: string) => (await get(`/reports/stock-ledger-reconciliation?asOf=${asOf}`)).body as { stockSubledgerValue: string; stockInHandLedgerValue: string; status: string; valuationMethod: string };
const tb = async (asOf: string) => (await get(`/reports/trial-balance?asOf=${asOf}`)).body as { totalDebit: string; totalCredit: string; openingStock: string };

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("stockpolicy", { gstin: "27AAPFU0939F1ZV" })).cookie;
  // This file is about FIFO costing; a new business starts on moving average (CA-009), so it chooses FIFO before any stock.
  expect((await t.call(owner, "PATCH", "/inventory/valuation-method", { method: "fifo", reason: "Testing FIFO costing" })).status).toBe(200);
  const setup = (await get("/inventory/setup")).body;
  ids.wh = setup.warehouses[0].id;
  ids.item = (await post("/items", { name: "Policy cloth", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, purchaseRate: "100" })).body.id;
  const accounts = (await get("/accounts")).body as { id: string; key: string | null }[];
  ids.capital = accounts.find((a) => a.key === "owners_capital")!.id;
  expect((await post("/stock-journals", { kind: "opening", lines: [{ itemId: ids.item, warehouseId: ids.wh, qty: "10", rate: "100" }] })).status).toBe(201);
  await t.call(owner, "PATCH", `/accounts/${ids.capital}`, { openingBalance: "-1000.00" });
});
afterAll(() => t.close());

describe("a new business starts on FIFO with its opening stock already in the ledger", () => {
  it("uses FIFO, and holds the opening stock once, in the Closing Stock ledger", async () => {
    expect((await get("/inventory/setup")).body).toMatchObject({ valuationMethod: "fifo" });
    expect(await tie("2026-09-05")).toMatchObject({ valuationMethod: "fifo", stockSubledgerValue: "1000.00", stockInHandLedgerValue: "1000.00", status: "reconciled" });
    const books = await tb("2026-09-05");
    expect(books.openingStock).toBe("0.00");
    expect(books.totalDebit).toBe(books.totalCredit);
  });
});

describe("month-end closes", () => {
  it("costs issues from the oldest receipt first, and posts the closing difference to the trading account", async () => {
    expect((await adjust("2026-09-10", "10", "120")).status).toBe(201);
    expect((await issue("2026-09-20", "12")).status).toBe(201);          // FIFO: 10 at 100 and 2 at 120 = 1240; moving average would take 1320
    const before = await tie("2026-09-30");
    expect(before).toMatchObject({ stockSubledgerValue: "960.00", stockInHandLedgerValue: "1000.00", status: "review_required" });   // 8 left at 120
    const posted = await close("2026-09-30");
    expect(posted.status, JSON.stringify(posted.body)).toBe(200);
    expect(posted.body).toMatchObject({ difference: "-40.00", ledgerValueBefore: "1000.00", ledgerValueAfter: "960.00" });
    expect(await tie("2026-09-30")).toMatchObject({ stockInHandLedgerValue: "960.00", status: "reconciled" });
    const books = await tb("2026-09-30");
    expect(books.totalDebit).toBe(books.totalCredit);
  });

  it("closes the next month although stock moved during it, without a close on the day before", async () => {
    expect((await adjust("2026-10-12", "5", "130")).status).toBe(201);
    expect((await issue("2026-10-25", "3")).status).toBe(201);           // 3 more from the 120 layer: 5 at 120 and 5 at 130 are left
    const posted = await close("2026-10-31");
    expect(posted.status, JSON.stringify(posted.body)).toBe(200);
    expect(posted.body).toMatchObject({ difference: "290.00", ledgerValueBefore: "960.00", ledgerValueAfter: "1250.00" });
    expect(await tie("2026-10-31")).toMatchObject({ stockSubledgerValue: "1250.00", stockInHandLedgerValue: "1250.00", status: "reconciled" });
    const books = await tb("2026-10-31");
    expect(books.totalDebit).toBe(books.totalCredit);
    expect((await close("2026-10-31")).body).toMatchObject({ noChange: true });
  });

  it("keeps the balance sheet balanced and its stock equal to the register on every date: before a close, on it, after it, and after later movements", async () => {
    const bs = async (asOf: string) => (await get(`/reports/balance-sheet?asOf=${asOf}`)).body as { closingStock: string; totalAssets: string; totalLiabilities: string; difference: string; assets: { groupKey: string }[] };
    const pl = async (to: string) => (await get(`/reports/profit-loss?from=2026-04-01&to=${to}`)).body as { openingStock: string; closingStock: string; grossProfit: string; netProfit: string };
    // 31 August, before any close: opening stock 1000 and nothing else.
    expect(await bs("2026-08-31")).toMatchObject({ closingStock: "1000.00", totalAssets: "1000.00", totalLiabilities: "1000.00", difference: "0.00" });
    // 30 September, the day of the first close (register 960).
    expect(await bs("2026-09-30")).toMatchObject({ closingStock: "960.00", difference: "0.00" });
    expect(await pl("2026-09-30")).toMatchObject({ openingStock: "1000.00", closingStock: "960.00", grossProfit: "-40.00" });
    // 31 October, the second close (register 1250), and the first month still reads as it did.
    expect(await bs("2026-10-31")).toMatchObject({ closingStock: "1250.00", totalAssets: "1250.00", totalLiabilities: "1250.00", difference: "0.00" });
    expect(await pl("2026-10-31")).toMatchObject({ closingStock: "1250.00", grossProfit: "250.00" });
    expect(await bs("2026-09-30")).toMatchObject({ closingStock: "960.00", difference: "0.00" });
    // 10 November, after stock moved again with no new close: the statements follow the register, not the last journal.
    expect((await adjust("2026-11-05", "2", "140")).status).toBe(201);
    const later = await bs("2026-11-10");
    expect(later).toMatchObject({ closingStock: "1530.00", difference: "0.00" });
    expect(later.assets.some((a) => a.groupKey === "stock_in_hand")).toBe(false);   // the ledger's own stock line is not added to the register's
    expect(await pl("2026-11-10")).toMatchObject({ closingStock: "1530.00", grossProfit: "530.00" });
  });

  it("refuses the next close when stock was entered into a month that is already closed", async () => {
    expect((await adjust("2026-09-25", "1", "100")).status).toBe(201);   // backdated into a closed month
    const refused = await close("2026-11-15");
    expect(refused.status).toBe(409);
    expect(refused.body.error).toBe("opening_stock_balance_mismatch");
  });
});
