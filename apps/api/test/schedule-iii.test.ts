import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Phase D: Schedule III (Division I) classified statements, reclassifying the ledger balance sheet and P&L.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const today = businessDate();
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("scheduleiii", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.item = (await post("/items", { name: "Sch3 shirt", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, purchaseRate: "300" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.main, qty: "100", rate: "300" }] }); // 30,000 stock
  const accounts = (await get("/accounts")) as { id: string; key: string | null }[];
  // Owner's capital stands behind the opening stock so the books balance.
  await t.call(c, "PATCH", `/accounts/${accounts.find((a) => a.key === "owners_capital")!.id}`, { openingBalance: "-30000" });
});
afterAll(() => t.close());

describe("Schedule III statements", () => {
  it("classifies the balance sheet into Schedule III sections and balances", async () => {
    const bs = await get(`/reports/schedule-iii/balance-sheet?asOf=${today}`);
    const sf = bs.equityAndLiabilities.find((s: { section: string }) => s.section === "Shareholders' funds");
    expect(sf.lines.find((l: { line: string }) => l.line === "Share capital").amount).toBe("30000.00");
    const ca = bs.assets.find((s: { section: string }) => s.section === "Current assets");
    expect(ca.lines.find((l: { line: string }) => l.line === "Inventories").amount).toBe("30000.00");
    // The classified statement balances: total equity and liabilities equals total assets.
    expect(bs.totalEquityAndLiabilities).toBe(bs.totalAssets);
    expect(bs.totalAssets).toBe("30000.00");
  });

  it("presents the profit and loss in Schedule III order and reconciles to profit", async () => {
    const pl = await get(`/reports/schedule-iii/profit-loss?from=2026-04-01&to=${today}`);
    expect(pl.revenue).toHaveProperty("totalRevenue");
    expect(pl.expenses).toHaveProperty("totalExpenses");
    // Profit before tax = total revenue - total expenses, and tax is not posted so the two profit lines agree.
    expect(pl.profitBeforeTax).toBe(pl.profitForThePeriod);
    const expected = (Number(pl.revenue.totalRevenue) - Number(pl.expenses.totalExpenses)).toFixed(2);
    expect(pl.profitBeforeTax).toBe(expected);
  });
});
