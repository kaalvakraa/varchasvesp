import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const patch = (url: string, body: unknown) => t.call(c, "PATCH", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("apparel", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.shop = (await post("/accounts", { name: "Mumbai Fashion House", groupId: group("sundry_debtors"), stateCode: "27" })).body.id;
  id.mill = (await post("/accounts", { name: "Surat Garments", groupId: group("sundry_creditors"), stateCode: "24" })).body.id;
  const setup = await get("/inventory/setup");
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  id.main = setup.warehouses[0].id;
  id.kurta = (await post("/items", { name: "Silk Kurta", hsn: "6206", gstRate: "5", gstSlab: "apparel", uomId: pcs, saleRate: "3200" })).body.id;
  id.set = (await post("/items", { name: "Kids Set of 4", hsn: "6111", gstRate: "5", gstSlab: "apparel", slabPieces: 4, uomId: pcs, saleRate: "8000" })).body.id;
  id.belt = (await post("/items", { name: "Leather Belt", hsn: "4203", gstRate: "18", uomId: pcs, saleRate: "900" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [id.kurta, id.set, id.belt].map((itemId) => ({ itemId, warehouseId: id.main, qty: "50", rate: "500" })) });
});
afterAll(() => t.close());

describe("GST by price per piece", () => {
  it("picks 5% or 18% on each invoice line from its value after discount", async () => {
    const r = await post("/sales-invoices", {
      customerId: id.shop, date: "2026-10-10",
      lines: [
        { itemId: id.kurta, qty: "2", rate: "3200" }, // Rs 3,200 a piece: 18%
        { itemId: id.kurta, qty: "2", rate: "3200", discount: "1600" }, // Rs 2,400 a piece after discount: 5%
        { itemId: id.set, qty: "1", rate: "8000" }, // Rs 2,000 a piece across four: 5%
        { itemId: id.belt, qty: "1", rate: "900" }, // no slab: the item's own 18%
      ],
    });
    expect(r.status).toBe(201);
    const lines = (await get(`/sales-invoices/${r.body.id}`)).lines as { gstRate: string }[];
    expect(lines.map((l) => Number(l.gstRate))).toEqual([18, 5, 5, 18]);
  });

  it("applies to purchase bills too", async () => {
    const r = await post("/purchase-bills", { supplierId: id.mill, date: "2026-10-05", supplierInvoiceNo: "SG/101", supplierInvoiceDate: "2026-10-05", lines: [{ itemId: id.kurta, qty: "10", rate: "1500" }, { itemId: id.kurta, qty: "1", rate: "2600" }] });
    expect(r.status).toBe(201);
    expect(((await get(`/purchase-bills/${r.body.id}`)).lines as { gstRate: string }[]).map((l) => Number(l.gstRate))).toEqual([5, 18]);
  });

  it("works at the counter after the bill discount is spread, with prices that include GST", async () => {
    await put("/pos/settings", { pricesIncludeTax: true });
    const terminal = (await post("/pos/terminals", { name: "Front counter" })).body.id;
    await post("/pos/sessions", { terminalId: terminal, openingCash: "0" });
    const bill = await post("/pos/bills", {
      terminalId: terminal, billDiscount: "600",
      lines: [{ itemId: id.kurta, qty: "1", price: "2600" }, { itemId: id.kurta, qty: "1", price: "3200" }],
      payments: [{ mode: "cash", amount: "5200" }],
    });
    expect(bill.status).toBe(201);
    const detail = await get(`/pos/bills/${bill.body.id}`);
    expect(detail.lines.map((l: { gstRate: string }) => Number(l.gstRate))).toEqual([5, 18]);
  });
});

describe("partial updates", () => {
  it("renaming an item leaves its tax and prices alone", async () => {
    expect((await patch(`/items/${id.belt}`, { name: "Leather Belt Brown" })).status).toBe(200);
    const item = (await get("/items")).find((i: { id: string }) => i.id === id.belt);
    expect(item).toMatchObject({ name: "Leather Belt Brown", gstRate: "18.00", saleRate: "900.0000" });
    const kurta = (await patch(`/items/${id.kurta}`, { mrp: "3500" })).body;
    expect(kurta).toMatchObject({ gstSlab: "apparel", slabPieces: 1, gstRate: "5.00" });
  });
});
