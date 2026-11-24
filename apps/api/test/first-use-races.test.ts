import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Phase 2: the first document of a financial year, and the first document of a type, are created by whoever gets there first. When two people arrive in the
// same moment each must still get a document with its own number, not an error and not a repeated number.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

/** The first day of the next financial year after today, so no financial year, and none of its series, exists yet. */
function nextYearStart(): string {
  const today = businessDate();
  const year = Number(today.slice(0, 4)) + (today.slice(5, 7) >= "04" ? 1 : 0);
  return `${year}-04-02`;
}

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("firstuse", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.cust = (await post("/accounts", { name: "First use customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.shop = (await post("/warehouses", { name: "First use shop" })).body.id;
  id.item = (await post("/items", { name: "First use item", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "100", purchaseRate: "50" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.main, qty: "100", rate: "50" }] });
});
afterAll(() => t.close());

describe("opening a financial year", () => {
  it("makes the year once when four people ask at the same moment, and nobody gets an error", async () => {
    const year = Number(nextYearStart().slice(0, 4));
    const results = await Promise.all(Array.from({ length: 4 }, () => post("/fiscal-years", { fromYear: year })));
    expect(results.map((r) => r.status), JSON.stringify(results.map((r) => r.body))).toEqual([201, 201, 201, 201]);
    expect(results.flatMap((r) => r.body.opened as string[])).toHaveLength(1);
  });
});

describe("the first documents of a type nobody has used yet", () => {
  it("are all saved, each with its own number, when four stock transfers are made at once", async () => {
    const results = await Promise.all(Array.from({ length: 4 }, () => post("/stock-transfers", { fromWarehouseId: id.main, toWarehouseId: id.shop, date: businessDate(), lines: [{ itemId: id.item, qty: "1" }] })));
    const statuses = results.map((r) => r.status);
    expect(statuses, JSON.stringify(results.map((r) => r.body?.error ?? r.body?.number))).toEqual([201, 201, 201, 201]);
    const numbers = results.map((r) => r.body.number as string);
    expect(new Set(numbers).size).toBe(4);
  });
});

describe("the same master created by four people at once", () => {
  const four = (url: string, body: unknown) => Promise.all(Array.from({ length: 4 }, () => post(url, body)));
  const outcome = (rs: { status: number; body: { error?: string } }[], what: string) => {
    expect(rs.filter((r) => r.status >= 500), `${what}: ${JSON.stringify(rs.map((r) => [r.status, r.body?.error]))}`).toEqual([]);
    expect(rs.filter((r) => r.status === 201), `${what}: ${JSON.stringify(rs.map((r) => [r.status, r.body?.error]))}`).toHaveLength(1);
  };
  it("makes one account and refuses the rest", async () => {
    const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
    outcome(await four("/accounts", { name: "Parallel Party", groupId: groups.find((g) => g.key === "sundry_debtors")!.id }), "account");
  });
  it("makes one item and refuses the rest", async () => {
    const setup = await get("/inventory/setup");
    outcome(await four("/items", { name: "Parallel Item", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "10" }), "item");
  });
  it("makes one warehouse and refuses the rest", async () => outcome(await four("/warehouses", { name: "Parallel Store" }), "warehouse"));
});
