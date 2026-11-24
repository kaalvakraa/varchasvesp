import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Phase 2 sweep: real parallel requests against the real database. Every case states the one outcome that is allowed.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const today = businessDate();

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);
const stock = async (itemId: string, warehouseId: string) => {
  const rows = (await get("/reports/stock-summary?asOf=2099-12-31")).rows as { itemId: string; warehouses: { warehouseId: string; qty: string }[] }[];
  return Number(rows.find((r) => r.itemId === itemId)?.warehouses.find((w) => w.warehouseId === warehouseId)?.qty ?? 0);
};

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("concsweep", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.cust = (await post("/accounts", { name: "Sweep Customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.shop = (await post("/warehouses", { name: "Sweep Shop" })).body.id;
  id.cust2 = (await post("/accounts", { name: "Sweep Customer Two", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  const item = async (name: string) => (await post("/items", { name, hsn: "6205", gstRate: "5", uomId: pcs, saleRate: "100", purchaseRate: "50" })).body.id as string;
  id.last = await item("Sweep last pieces");
  id.moved = await item("Sweep moved");
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.last, warehouseId: id.main, qty: "3", rate: "50" }, { itemId: id.moved, warehouseId: id.main, qty: "50", rate: "50" }] });
});
afterAll(() => t.close());

describe("the last pieces of stock", () => {
  it("is sold to three of six simultaneous buyers when the business refuses sales below zero", async () => {
    expect((await put("/settings/preferences", { "txn.blockNegativeStock": true })).status).toBe(200);
    const sell = () => post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.last, qty: "1", rate: "100" }] });
    const results = await Promise.all(Array.from({ length: 6 }, sell));
    const ok = results.filter((r) => r.status === 201).length;
    const refused = results.filter((r) => r.status === 400 && r.body.error === "insufficient_stock").length;
    expect({ ok, refused, other: results.length - ok - refused }).toEqual({ ok: 3, refused: 3, other: 0 });
    expect(await stock(id.last, id.main)).toBe(0);
  });
});

describe("a stock transfer in transit", () => {
  const send = async (qty: string) => {
    const r = await post("/stock-transfers", { fromWarehouseId: id.main, toWarehouseId: id.shop, date: "2026-10-10", lines: [{ itemId: id.moved, qty }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const line = (await get(`/stock-transfers/${r.body.id}`)).lines[0];
    return { id: r.body.id as string, lineId: line.id as string };
  };
  const transitId = async () => (await get("/inventory/setup")).warehouses.find((w: { name: string }) => w.name === "In transit")?.id as string;

  it("is received exactly once when two people receive it at the same moment", async () => {
    const tr = await send("10");
    const body = (received: string) => ({ date: "2026-10-12", lines: [{ lineId: tr.lineId, received }] });
    const [a, b] = await Promise.all([post(`/stock-transfers/${tr.id}/receive`, body("10")), post(`/stock-transfers/${tr.id}/receive`, body("10"))]);
    expect([a.status, b.status].sort()).toEqual([200, 409].sort());
    expect(await stock(id.moved, id.shop)).toBe(10);
    expect(await stock(id.moved, await transitId())).toBe(0);
  });

  it("is either received or called back when both happen at once, never both and never neither", async () => {
    const before = { main: await stock(id.moved, id.main), shop: await stock(id.moved, id.shop) };
    const tr = await send("5");
    const [rcv, cancel] = await Promise.all([
      post(`/stock-transfers/${tr.id}/receive`, { date: "2026-10-13", lines: [{ lineId: tr.lineId, received: "5" }] }),
      post(`/stock-transfers/${tr.id}/cancel`, { reason: "Race" }),
    ]);
    expect([rcv.status, cancel.status].filter((s) => s === 200)).toHaveLength(1);
    const after = { main: await stock(id.moved, id.main), shop: await stock(id.moved, id.shop), transit: await stock(id.moved, await transitId()) };
    expect(after.transit).toBe(0);
    // Received: five pieces moved from main to the shop. Called back: nothing moved.
    expect(rcv.status === 200 ? { main: after.main, shop: after.shop } : { main: after.main, shop: after.shop })
      .toEqual(rcv.status === 200 ? { main: before.main - 5, shop: before.shop + 5 } : { main: before.main, shop: before.shop });
  });
});

describe("cancelling a sales invoice", () => {
  const balance = async (accountId: string) => {
    const rows = (await get(`/reports/trial-balance?asOf=${today}`)).rows as { accountId: string; debit: string; credit: string }[];
    const r = rows.find((x) => x.accountId === accountId);
    return Number(r?.debit ?? 0) - Number(r?.credit ?? 0);
  };
  const make = async (qty = "2") => {
    const r = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.moved, qty, rate: "100" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const detail = await get(`/sales-invoices/${r.body.id}`);
    return { id: r.body.id as string, lineId: detail.lines[0].id as string };
  };

  it("takes effect once when two people cancel at the same moment", async () => {
    const stockBefore = await stock(id.moved, id.main);
    const balanceBefore = await balance(id.cust);
    const inv = await make();
    const [a, b] = await Promise.all([post(`/sales-invoices/${inv.id}/cancel`, { reason: "Duplicate" }), post(`/sales-invoices/${inv.id}/cancel`, { reason: "Duplicate" })]);
    expect([a.status, b.status].filter((s) => s === 200), JSON.stringify([a.body, b.body])).toHaveLength(1);
    expect([a.status, b.status].filter((s) => s >= 500)).toEqual([]);
    expect(await stock(id.moved, id.main)).toBe(stockBefore);
    expect(await balance(id.cust)).toBeCloseTo(balanceBefore, 2);
  });

  it("is either cancelled or credited when both are asked at once, never both and never half", async () => {
    const stockBefore = await stock(id.moved, id.main);
    const balanceBefore = await balance(id.cust);
    const inv = await make();
    const [cancel, credit] = await Promise.all([
      post(`/sales-invoices/${inv.id}/cancel`, { reason: "Race" }),
      post("/credit-notes", { invoiceId: inv.id, date: today, reason: "Race", lines: [{ invoiceLineId: inv.lineId, qty: "2" }] }),
    ]);
    expect([cancel.status, credit.status].filter((s) => s >= 500), JSON.stringify([cancel.body, credit.body])).toEqual([]);
    expect([cancel.status, credit.status].filter((s) => s === 200 || s === 201), JSON.stringify([cancel.body, credit.body])).toHaveLength(1);
    // Whichever won, the customer owes nothing for it and the pieces are back.
    expect(await stock(id.moved, id.main)).toBe(stockBefore);
    expect(await balance(id.cust)).toBeCloseTo(balanceBefore, 2);
  });
});

describe("cancelling a voucher", () => {
  it("takes effect once when two people cancel at the same moment", async () => {
    const v = await post("/vouchers", { type: "journal", date: today, lines: [{ accountId: id.cust, debit: "10" }, { accountId: id.cust2, credit: "10" }] });
    expect(v.status, JSON.stringify(v.body)).toBe(201);
    const [a, b] = await Promise.all([post(`/vouchers/${v.body.id}/cancel`, { reason: "Duplicate" }), post(`/vouchers/${v.body.id}/cancel`, { reason: "Duplicate" })]);
    expect([a.status, b.status].filter((s) => s === 200), JSON.stringify([a.body, b.body])).toHaveLength(1);
    expect([a.status, b.status].filter((s) => s >= 500)).toEqual([]);
  });
});
