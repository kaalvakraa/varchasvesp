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

describe("styles with colour and size variants", () => {
  let style: { id: string; variants: { id: string; sku: string; barcode: string; color: string; size: string; name: string }[] };
  const colorId = async (name: string) => ((await get("/colors")) as { id: string; name: string }[]).find((c) => c.name === name)!.id;

  it("starts a business with size scales and colours", async () => {
    const scales = await get("/size-scales");
    expect(scales.map((s: { name: string }) => s.name)).toContain("Garments (XS to 3XL)");
    expect((await get("/colors")).length).toBeGreaterThan(10);
  });

  it("creates one item per colour and size, each with its own SKU and in-store barcode", async () => {
    const scale = (await get("/size-scales")).find((s: { name: string }) => s.name.startsWith("Garments"));
    const setup = await get("/inventory/setup");
    const r = await post("/styles", {
      code: "KT-101", name: "Cotton Kurta", brand: "Anvi", season: "Festive 2026", hsn: "6211", gstSlab: "apparel", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id,
      purchaseRate: "450", saleRate: "1299", mrp: "1499", sizeScaleId: scale.id, fits: null,
      colorIds: [await colorId("Navy"), await colorId("Maroon")], sizes: ["S", "M", "L", "XL"], sizePrices: { XL: { saleRate: "1399" } },
    });
    expect(r.status).toBe(201);
    style = r.body;
    expect(style.variants).toHaveLength(8);
    const navyM = style.variants.find((v) => v.color === "Navy" && v.size === "M")!;
    expect(navyM).toMatchObject({ name: "Cotton Kurta Navy M", sku: "KT-101-NVY-M", gstSlab: "apparel", saleRate: "1299.0000" });
    expect(style.variants.find((v) => v.color === "Navy" && v.size === "XL")).toMatchObject({ saleRate: "1399.0000" });
    // EAN-13 with a valid check digit, all different.
    for (const v of style.variants) {
      expect(v.barcode).toMatch(/^2\d{12}$/);
      const sum = [...v.barcode.slice(0, 12)].reduce((s, d, i) => s + Number(d) * (i % 2 ? 3 : 1), 0);
      expect(Number(v.barcode[12])).toBe((10 - (sum % 10)) % 10);
    }
    expect(new Set(style.variants.map((v) => v.barcode)).size).toBe(8);
    expect((await post("/styles", { code: "kt-101", name: "Copy", uomId: setup.uoms[0].id, colorIds: [await colorId("Navy")], sizes: ["M"] })).body.error).toBe("style_code_taken");
  });

  it("adds only the variants a style doesn't have", async () => {
    const r = await post(`/styles/${style.id}/variants`, { colorIds: [await colorId("Navy"), await colorId("Black")], sizes: ["M", "XXL"] });
    expect(r.body.map((v: { color: string; size: string }) => `${v.color} ${v.size}`).sort()).toEqual(["Black M", "Black XXL", "Navy XXL"]);
  });

  it("shows stock as a colour by size grid", async () => {
    const navy = style.variants.filter((v) => v.color === "Navy");
    await post("/stock-journals", { kind: "opening", lines: navy.map((v, i) => ({ itemId: v.id, warehouseId: id.main, qty: String(10 + i), rate: "450" })) });
    const s = await get(`/styles/${style.id}`);
    expect(s.sizes).toEqual(["S", "M", "L", "XL", "XXL"]);
    expect(s.colors).toEqual(expect.arrayContaining(["Navy", "Maroon", "Black"]));
    expect(s.variants.find((v: { color: string; size: string }) => v.color === "Navy" && v.size === "S").stockQty).toBe("10");
    expect((await get("/styles?search=kurta")).find((x: { id: string }) => x.id === style.id)).toMatchObject({ variants: 11, colors: 3, stockQty: "46" });
  });

  it("sells and buys a set as its pieces, priced per piece for GST", async () => {
    const pack = await post(`/styles/${style.id}/packs`, { colorId: await colorId("Navy"), ratio: { S: 1, M: 2, L: 2, XL: 1 } });
    expect(pack.status).toBe(201);
    expect(pack.body).toMatchObject({ isPack: true, slabPieces: 6, name: "Cotton Kurta Navy set S1-M2-L2-XL1", saleRate: "7894.0000" });
    const before = (await get(`/styles/${style.id}`)).variants.filter((v: { color: string }) => v.color === "Navy");
    const qty = (vs: { size: string; stockQty: string }[], size: string) => Number(vs.find((v) => v.size === size)!.stockQty);
    const inv = await post("/sales-invoices", { customerId: id.shop, date: "2026-10-12", lines: [{ itemId: pack.body.id, qty: "2", rate: "7800" }] });
    expect(inv.status).toBe(201);
    expect(Number((await get(`/sales-invoices/${inv.body.id}`)).lines[0].gstRate)).toBe(5); // Rs 1,300 a piece
    const after = (await get(`/styles/${style.id}`)).variants.filter((v: { color: string }) => v.color === "Navy");
    expect(qty(before, "M") - qty(after, "M")).toBe(4);
    expect(qty(before, "XL") - qty(after, "XL")).toBe(2);
    const bill = await post("/purchase-bills", { supplierId: id.mill, date: "2026-10-12", supplierInvoiceNo: "SG/202", supplierInvoiceDate: "2026-10-12", lines: [{ itemId: pack.body.id, qty: "3", rate: "2700" }] });
    expect(bill.status).toBe(201);
    const restocked = (await get(`/styles/${style.id}`)).variants.filter((v: { color: string }) => v.color === "Navy");
    expect(qty(restocked, "L") - qty(after, "L")).toBe(6);
  });

  it("changing the style's tax changes every variant", async () => {
    await patch(`/styles/${style.id}`, { gstSlab: null, gstRate: "12" });
    const s = await get(`/styles/${style.id}`);
    expect(s.variants.every((v: { gstSlab: string | null; gstRate: string }) => v.gstSlab === null && v.gstRate === "12.00")).toBe(true);
  });
});

describe("other units", () => {
  it("buys in dozens and keeps stock in pieces", async () => {
    const setup = await get("/inventory/setup");
    const doz = setup.uoms.find((u: { code: string }) => u.code === "DOZ").id;
    expect((await put(`/items/${id.belt}/units`, { units: [{ uomId: doz, factor: "12" }] })).body).toEqual([{ uomId: doz, code: "DOZ", factor: "12.0000" }]);
    const listed = (await get("/items")).find((i: { id: string }) => i.id === id.belt);
    expect(listed.units).toEqual([{ uomId: doz, code: "DOZ", factor: "12.0000" }]);
    expect((await put(`/items/${id.belt}/units`, { units: [{ uomId: listed.uomId, factor: "2" }] })).body.error).toBe("same_as_base_unit");
  });
});
