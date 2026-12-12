import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let main: string;
let pcs: string;
const today = businessDate();

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("pos-audit", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const setup = await get("/inventory/setup");
  main = setup.warehouses[0].id;
  pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
});
afterAll(() => t.close());

describe("pos audit: settings percentages", () => {
  it("refuses a percentage over 100 whether it is sent as text or as a number", async () => {
    for (const body of [{ maxLineDiscountPct: "150" }, { loyaltyMaxRedeemPct: "250" }, { helperSharePct: "500" }, { maxBillDiscountPct: 101 }]) {
      const r = await put("/pos/settings", body);
      expect(r.status).toBe(400);
      expect(r.body.issues[0].message).toBe("invalid_pct");
    }
    const ok = await put("/pos/settings", { maxLineDiscountPct: "100", loyaltyMaxRedeemPct: "12.5" });
    expect(ok.status).toBe(200);
    expect(ok.body).toMatchObject({ maxLineDiscountPct: "100.00", loyaltyMaxRedeemPct: "12.50" });
  });
});

describe("pos audit: counters", () => {
  it("refuses a second live counter with the same name", async () => {
    const a = await post("/pos/terminals", { name: "Billing desk" });
    expect(a.status).toBe(201);
    expect((await post("/pos/terminals", { name: "billing DESK" })).body.error).toBe("terminal_name_taken");
    const b = await post("/pos/terminals", { name: "Billing desk 2" });
    expect((await put(`/pos/terminals/${b.body.id}`, { name: "Billing desk" })).body.error).toBe("terminal_name_taken");
    // Once the first is archived, its name is free again.
    expect((await put(`/pos/terminals/${a.body.id}`, { name: "Billing desk", archived: true })).status).toBe(200);
    expect((await put(`/pos/terminals/${b.body.id}`, { name: "Billing desk" })).status).toBe(200);
  });

  it("refuses an archived store, or one that holds no saleable stock, as a counter's store", async () => {
    const spare = (await post("/warehouses", { name: "Old godown" })).body;
    expect((await t.call(c, "PATCH", `/warehouses/${spare.id}`, { archived: true })).status).toBe(200);
    expect((await post("/pos/terminals", { name: "Godown counter", warehouseId: spare.id })).body.error).toBe("warehouse_archived");
    // Sending stock between stores makes the company's "In transit" store; nothing can be sold from it.
    const shop = (await post("/warehouses", { name: "Bandra shop" })).body;
    const item = (await post("/items", { name: "Transit tee", uomId: pcs, hsn: "6109", gstRate: "5", saleRate: "300" })).body;
    await post("/stock-journals", { kind: "opening", lines: [{ itemId: item.id, warehouseId: main, qty: "5", rate: "150" }] });
    expect((await post("/stock-transfers", { fromWarehouseId: main, toWarehouseId: shop.id, date: today, lines: [{ itemId: item.id, qty: "2" }] })).status).toBe(201);
    const transit = (await get("/inventory/setup")).warehouses.find((w: { inTransit: boolean }) => w.inTransit);
    expect(transit).toBeTruthy();
    expect((await post("/pos/terminals", { name: "Road counter", warehouseId: transit.id })).body.error).toBe("warehouse_not_for_sale");
    expect((await post("/pos/terminals", { name: "Bandra counter", warehouseId: shop.id })).status).toBe(201);
  });

  it("keeps a counter with an open shift from being archived or moved, and always lets the shift close", async () => {
    const shop = (await post("/warehouses", { name: "Juhu shop" })).body;
    const term = (await post("/pos/terminals", { name: "Juhu counter" })).body;
    const shift = (await post("/pos/sessions", { terminalId: term.id, openingCash: "500" })).body;
    expect((await put(`/pos/terminals/${term.id}`, { name: "Juhu counter", archived: true })).body.error).toBe("close_shift_first");
    expect((await put(`/pos/terminals/${term.id}`, { name: "Juhu counter", warehouseId: shop.id })).body.error).toBe("close_shift_first");
    // Renaming mid-shift is harmless.
    expect((await put(`/pos/terminals/${term.id}`, { name: "Juhu front counter" })).status).toBe(200);
    // Cash short by 20: posted to Cash Short / Excess.
    const closed = await post(`/pos/sessions/${shift.id}/close`, { countedCash: "480" });
    expect(closed.status).toBe(200);
    expect(closed.body).toMatchObject({ status: "closed", expectedCash: "500.00", countedCash: "480.00", difference: "-20.00" });
    expect((await post(`/pos/sessions/${shift.id}/close`, { countedCash: "480" })).body.error).toBe("session_closed");
    expect((await put(`/pos/terminals/${term.id}`, { name: "Juhu front counter", warehouseId: shop.id, archived: true })).status).toBe(200);
  });
});

describe("pos audit: bill, return and void keep stock and tax right", () => {
  it("bills 2 pieces at 180 with 5% GST inside, takes 1 back, and voids a second bill", async () => {
    const item = (await post("/items", { name: "Poplin metre", uomId: pcs, hsn: "5208", gstRate: "5", saleRate: "180" })).body;
    await post("/stock-journals", { kind: "opening", lines: [{ itemId: item.id, warehouseId: main, qty: "10", rate: "100" }] });
    await put("/pos/settings", { pricesIncludeTax: true });
    const term = (await post("/pos/terminals", { name: "Tax counter" })).body;
    await post("/pos/sessions", { terminalId: term.id, openingCash: "0" });
    const stockOf = async () => Number(((await get("/items")) as { id: string; stockQty: string }[]).find((i) => i.id === item.id)!.stockQty);

    // 360 × 100 / 105 = 342.857 → 342.86 taxable; 342.86 × 2.5% = 8.57 CGST and 8.57 SGST; the customer pays exactly 360.
    const bill = await post("/pos/bills", { terminalId: term.id, lines: [{ itemId: item.id, qty: "2" }], payments: [{ mode: "cash", amount: "500" }] });
    expect(bill.status).toBe(201);
    expect(bill.body).toMatchObject({ taxable: "342.86", cgst: "8.57", sgst: "8.57", total: "360.00", change: "140.00" });
    expect(await stockOf()).toBe(8);

    // One piece back: half the line's taxable value and tax.
    const lineId = (await get(`/pos/bills/${bill.body.id}`)).lines[0].id;
    expect((await post("/pos/returns", { billId: bill.body.id, terminalId: term.id, refundMode: "cash", lines: [{ lineId, qty: "3", reason: "size", grade: "A" }] })).body.error).toBe("over_return");
    const ret = await post("/pos/returns", { billId: bill.body.id, terminalId: term.id, refundMode: "cash", lines: [{ lineId, qty: "1", reason: "size", grade: "A" }] });
    expect(ret.status).toBe(201);
    expect(ret.body).toMatchObject({ taxable: "171.43", cgst: "4.29", sgst: "4.29", total: "180.00" });
    expect(await stockOf()).toBe(9);
    expect((await get(`/pos/bills/${bill.body.id}`)).lines[0].returnedQty).toBe("1.0000");
    expect((await post(`/pos/bills/${bill.body.id}/void`, { reason: "wrong bill" })).body.error).toBe("bill_has_returns");

    const second = await post("/pos/bills", { terminalId: term.id, lines: [{ itemId: item.id, qty: "1" }], payments: [{ mode: "upi", amount: "180", reference: "UPI1" }] });
    expect(await stockOf()).toBe(8);
    expect((await post(`/pos/bills/${second.body.id}/void`, { reason: "customer left" })).status).toBe(200);
    expect(await stockOf()).toBe(9);
    expect((await post(`/pos/bills/${second.body.id}/void`, { reason: "customer left" })).body.error).toBe("already_cancelled");
  });
});
