import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { fiscalYearOf } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let s: Awaited<ReturnType<Awaited<ReturnType<typeof testApp>>["signup"]>>;
const id: Record<string, string> = {};
const today = new Date().toISOString().slice(0, 10);
const fy = fiscalYearOf(today);

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);
const stock = async (itemId: string) => ((await get(`/reports/stock-summary?asOf=${today}`)).rows as { itemId: string; qty: string }[]).find((r) => r.itemId === itemId)?.qty;
const tb = async (key: string) => ((await get(`/reports/trial-balance?asOf=${today}`)).rows as { accountId: string; dr: string; cr: string }[]).find((r) => r.accountId === id[key]) ?? { dr: "0.00", cr: "0.00" };

beforeAll(async () => {
  t = await testApp();
  s = await t.signup("cafe", { gstin: "27AAPFU0939F1ZV" });
  c = s.cookie;
  const setup = await get("/inventory/setup");
  const uom = (code: string) => setup.uoms.find((u: { code: string }) => u.code === code).id;
  id.main = setup.warehouses[0].id;
  id.batter = (await post("/items", { name: "Dosa batter", uomId: uom("KGS"), gstRate: "5", hsn: "1106", purchaseRate: "80" })).body.id;
  id.dosa = (await post("/items", { name: "Masala dosa", uomId: uom("PCS"), gstRate: "5", hsn: "996331", saleRate: "110", recipeOnSale: true })).body.id;
  id.coke = (await post("/items", { name: "Cola 300ml", uomId: uom("PCS"), gstRate: "18", cessRate: "0", hsn: "2202", saleRate: "40", barcode: "8901234567890" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.batter, warehouseId: id.main, qty: "10", rate: "80" }, { itemId: id.coke, warehouseId: id.main, qty: "24", rate: "25" }] });
  await post("/boms", { itemId: id.dosa, outputQty: "1", lines: [{ itemId: id.batter, qty: "0.25" }] });
  await put("/pos/settings", { pricesIncludeTax: true, loyaltyEnabled: true, loyaltyPointsPer100: 2, loyaltyPointValue: "0.5", loyaltyMaxRedeemPct: "20", restaurant: true });
  id.t1 = (await post("/pos/terminals", { name: "Front counter" })).body.id;
});
afterAll(() => t.close());

describe("counter billing", () => {
  let session = "";
  let first = "";

  it("needs an open shift", async () => {
    expect((await post("/pos/bills", { terminalId: id.t1, lines: [{ itemId: id.coke, qty: "1" }], payments: [{ mode: "cash", amount: "40" }] })).body.error).toBe("session_not_open");
    session = (await post("/pos/sessions", { terminalId: id.t1, openingCash: "500" })).body.id;
    expect((await post("/pos/sessions", { terminalId: id.t1 })).body.error).toBe("session_already_open");
  });

  it("bills at menu prices with GST inside, gives change, earns points and uses the recipe", async () => {
    const r = await post("/pos/bills", {
      terminalId: id.t1, customerPhone: "9876543210", customerName: "Asha",
      lines: [{ itemId: id.dosa, qty: "2" }, { itemId: id.coke, qty: "1" }], payments: [{ mode: "cash", amount: "300" }],
    });
    expect(r.status).toBe(201);
    first = r.body.id;
    // Dosa 220 → 209.52 + 5.24 + 5.24; cola 40 → 33.90 + 3.05 + 3.05
    expect(r.body).toMatchObject({ number: `T1/${fy.short}/00001`, taxable: "243.42", cgst: "8.29", sgst: "8.29", total: "260.00", change: "40.00", loyaltyEarned: 4 });
    expect(await stock(id.coke)).toBe("23.0000");
    expect(await stock(id.batter)).toBe("9.5000"); // 2 dosas × 0.25 kg; the dish itself isn't stocked
    for (const a of await get("/accounts") as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
    expect((await tb("cash")).dr).toBe("260.00");
    expect((await tb("sales")).cr).toBe("243.42");
    expect((await tb("output_cgst")).cr).toBe("8.29");
  });

  it("redeems points as a discount, within the limit", async () => {
    expect((await post("/pos/bills", { terminalId: id.t1, customerPhone: "9876543210", redeemPoints: 5, lines: [{ itemId: id.dosa, qty: "1" }], payments: [{ mode: "upi", amount: "108" }] })).body.error).toBe("too_many_points");
    const r = await post("/pos/bills", { terminalId: id.t1, customerPhone: "9876543210", redeemPoints: 4, lines: [{ itemId: id.dosa, qty: "1" }], payments: [{ mode: "upi", amount: "108", reference: "UPI123" }] });
    expect(r.body).toMatchObject({ total: "108.00", discount: "2.00", taxable: "102.86", loyaltyRedeemed: 4, loyaltyEarned: 2 });
    expect((await get("/pos/loyalty/9876543210")).points).toBe(2);
    expect((await tb("upi_clearing")).dr).toBe("108.00");
    expect((await post("/pos/bills", { terminalId: id.t1, lines: [{ itemId: id.coke, qty: "1" }], payments: [{ mode: "card", amount: "50" }] })).body.error).toBe("overpaid_non_cash");
  });

  it("closes the shift: 5 short of the 760 expected", async () => {
    const closed = await post(`/pos/sessions/${session}/close`, { countedCash: "755" });
    expect(closed.body).toMatchObject({ expectedCash: "760.00", countedCash: "755.00", difference: "-5.00", totals: { bills: "2", cash: "260.00", upi: "108.00" } });
    expect((await tb("cash_short_excess")).dr).toBe("5.00");
    expect((await post(`/pos/bills/${first}/void`, { reason: "Wrong table" })).body.error).toBe("session_closed");
  });

  it("voids a bill in an open shift, putting back stock and points", async () => {
    await post("/pos/sessions", { terminalId: id.t1, openingCash: "0" });
    const r = await post("/pos/bills", { terminalId: id.t1, customerPhone: "9876543210", lines: [{ itemId: id.coke, qty: "3" }], payments: [{ mode: "cash", amount: "120" }] });
    expect(await stock(id.coke)).toBe("20.0000"); // ₹120 earns 2 points
    expect((await get("/pos/loyalty/9876543210")).points).toBe(4);
    await post(`/pos/bills/${r.body.id}/void`, { reason: "Customer changed mind" });
    expect(await stock(id.coke)).toBe("23.0000");
    expect((await get("/pos/loyalty/9876543210")).points).toBe(2);
    const summary = await get(`/pos/summary?date=${today}`);
    expect(summary).toMatchObject({ bills: 2, voided: 1, total: "368.00", cash: "260.00", upi: "108.00" });
    expect(summary.topItems[0]).toMatchObject({ name: "Masala dosa", qty: "3", amount: "328.00" });
  });
});

describe("restaurant", () => {
  it("takes a table's order on KOTs and bills only what wasn't cancelled", async () => {
    const table = (await post("/pos/tables", { name: "T1", area: "Ground floor", seats: 4 })).body.id;
    const order = (await post("/pos/orders", { terminalId: id.t1, tableId: table, covers: 2 })).body.id;
    expect((await post("/pos/orders", { terminalId: id.t1, tableId: table })).body.error).toBe("table_occupied");
    const k1 = (await post(`/pos/orders/${order}/kots`, { lines: [{ itemId: id.dosa, qty: "2", note: "Less spicy" }] })).body;
    const k2 = (await post(`/pos/orders/${order}/kots`, { lines: [{ itemId: id.coke, qty: "1" }] })).body;
    expect(k2.number).toBe(k1.number + 1);
    expect((await get("/pos/kitchen")).length).toBe(2);
    await post(`/pos/kots/${k2.id}/status`, { status: "cancelled" });
    await post(`/pos/kots/${k1.id}/status`, { status: "served" });
    const tables = await get("/pos/tables");
    expect(tables[0].order).toMatchObject({ covers: 2, amount: "220.00" });
    const bill = await post(`/pos/orders/${order}/bill`, { payments: [{ mode: "card", amount: "220", reference: "4242" }] });
    expect(bill.body).toMatchObject({ total: "220.00", orderId: order });
    expect((await get("/pos/tables"))[0].order).toBeNull();
  });

  it("puts POS sales in GSTR-1 as B2C small, with each terminal's series in the document summary", async () => {
    const fp = `${today.slice(5, 7)}${today.slice(0, 4)}`;
    const r = await get(`/gst/gstr1?period=${fp}`);
    expect(r.summary.POS).toMatchObject({ count: 3, taxable: "555.80" }); // the voided bill is left out
    const b2cs = Object.fromEntries(r.json.b2cs.map((x: { rt: number; txval: number }) => [x.rt, x.txval]));
    expect(b2cs).toEqual({ 5: 521.9, 18: 33.9 }); // 209.52 + 102.86 + 209.52; cola 33.90
    expect(r.json.doc_issue.doc_det[0].docs).toEqual([expect.objectContaining({ from: `T1/${fy.short}/00001`, to: `T1/${fy.short}/00004`, totnum: 4, cancel: 1, net_issue: 3 })]);
  });
});

describe("offline POS device", () => {
  it("numbers its own bills; the server checks the total and flags a difference", async () => {
    const token = (await t.call("", "POST", "/auth/login", { email: s.email, password: "correct horse battery", client: "app" })).body.token;
    const device = async (method: string, url: string, payload?: unknown) => {
      const res = await t.app.inject({ method: method as "GET", url, headers: { authorization: `Bearer ${token}` }, payload: payload as object });
      return res.json();
    };
    const dev = await device("POST", "/devices", { name: "Tablet", platform: "android" });
    const term = (await post("/pos/terminals", { name: "Tablet counter", deviceId: dev.id })).body;
    const pull = await device("GET", `/sync/pull?deviceId=${dev.id}`);
    expect(pull.posTerminals).toEqual([expect.objectContaining({ id: term.id, code: "T2", lastNumber: null })]);
    expect(pull.items.find((i: { id: string }) => i.id === id.coke)).toMatchObject({ barcode: "8901234567890", saleRate: "40.0000", uom: "PCS" });
    expect(pull.posSettings).toMatchObject({ pricesIncludeTax: true });
    const bill = (n: number, total: string) => ({
      opId: crypto.randomUUID(), kind: "pos.bill",
      payload: { id: crypto.randomUUID(), terminalId: term.id, number: `T2/${fy.short}/0000${n}`, date: today, total, lines: [{ itemId: id.coke, qty: "2", price: "40" }], payments: [{ mode: "cash", amount: "80" }] },
    });
    const ops = [bill(1, "80.00"), bill(2, "79.00")];
    const r = await device("POST", "/sync/push", { deviceId: dev.id, ops });
    expect(r.results.map((x: { ok: boolean; result: { mismatch: unknown } }) => [x.ok, x.result.mismatch])).toEqual([[true, null], [true, { deviceTotal: "79.00", serverTotal: "80.00" }]]);
    const again = await device("POST", "/sync/push", { deviceId: dev.id, ops: [ops[0]] });
    expect(again.results[0].result.replayed).toBe(true);
    expect((await device("POST", "/sync/push", { deviceId: dev.id, ops: [{ ...bill(1, "80.00"), opId: crypto.randomUUID(), payload: { ...bill(1, "80.00").payload } }] })).results[0].error).toBe("bill_number_taken");
    expect((await post("/pos/bills", { terminalId: term.id, lines: [{ itemId: id.coke, qty: "1" }], payments: [{ mode: "cash", amount: "40" }] })).body.error).toBe("terminal_on_other_device");
  });
});
