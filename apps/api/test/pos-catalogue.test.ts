import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// QA-A-003: opening the counter loaded the whole catalogue with stock worked out for every item. Owner decision: a hybrid.
// The counter keeps a light index (barcode, id, name, price, and the other codes a scan can match) so scans are instant,
// and fetches full details and stock a page at a time, for the items scanned or on screen.

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = (url: string, cookie = c) => t.call(cookie, "GET", url);
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

type Page = { items: { id: string; name: string; stockQty: string; gstRate: string; uom: string; aliases: string[] }[]; nextCursor: string | null };

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("poscat", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const setup = (await get("/inventory/setup")).body;
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  id.main = setup.warehouses[0].id;
  id.shop = (await post("/warehouses", { name: "Shop 2" })).body.id;
  const item = async (name: string, extra: Record<string, unknown> = {}) => (await post("/items", { name, uomId: pcs, gstRate: "5", hsn: "6205", saleRate: "499.50", ...extra })).body.id as string;
  id.a = await item("Alpha shirt", { barcode: "8900000000011", sku: "ALP-1" });
  id.b = await item("Beta shirt", { barcode: "8900000000028" });
  id.c = await item("Gamma kurta");
  id.d = await item("Delta kurta");
  id.old = await item("Old stock shirt");
  expect((await t.call(c, "PATCH", `/items/${id.old}`, { archived: true })).status).toBe(200);
  expect((await post(`/items/${id.c}/barcodes`, { code: "SUPP-777" })).status).toBe(201);
  await post("/stock-journals", { kind: "opening", lines: [
    { itemId: id.a, warehouseId: id.main, qty: "7", rate: "200" }, { itemId: id.a, warehouseId: id.shop, qty: "3", rate: "200" }, { itemId: id.b, warehouseId: id.main, qty: "2", rate: "200" },
  ] });
});
afterAll(() => t.close());

describe("GET /pos/items/index", () => {
  it("is the light index: codes, name and price for every sellable item, without stock or tax details", async () => {
    const r = await get("/pos/items/index");
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    const rows = r.body as Record<string, unknown>[];
    expect(rows.map((x) => x.name)).toEqual(["Alpha shirt", "Beta shirt", "Delta kurta", "Gamma kurta"]); // the archived item is left out
    expect(rows[0]).toEqual({ id: id.a, name: "Alpha shirt", nameHi: null, barcode: "8900000000011", sku: "ALP-1", shortCode: null, aliases: [], saleRate: "499.5000", defaultQty: null });
    expect(rows.find((x) => x.id === id.c)!.aliases).toEqual(["SUPP-777"]);
  });
});

describe("GET /pos/items", () => {
  it("pages through the catalogue by name with a cursor, with full details and stock for the page only", async () => {
    const first = (await get("/pos/items?limit=2")).body as Page;
    expect(first.items.map((i) => i.name)).toEqual(["Alpha shirt", "Beta shirt"]);
    expect(first.items[0]).toMatchObject({ gstRate: "5.00", uom: "PCS", stockQty: "10.0000" });
    expect(first.nextCursor).toBeTruthy();
    const second = (await get(`/pos/items?limit=3&cursor=${encodeURIComponent(first.nextCursor!)}`)).body as Page;
    expect(second.items.map((i) => i.name)).toEqual(["Delta kurta", "Gamma kurta"]);
    expect(second.nextCursor).toBeNull(); // the last page says so
    expect(second.items[0]!.stockQty).toBe("0.0000");
  });

  it("defaults to 50 a page and refuses more", async () => {
    expect(((await get("/pos/items")).body as Page).items).toHaveLength(4);
    const r = await get("/pos/items?limit=51");
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("validation");
    expect((await get("/pos/items?cursor=not-a-cursor")).status).toBe(400);
  });

  it("searches by name, barcode, SKU or another code", async () => {
    const q = async (s: string) => ((await get(`/pos/items?q=${encodeURIComponent(s)}`)).body as Page).items.map((i) => i.name);
    expect(await q("kurta")).toEqual(["Delta kurta", "Gamma kurta"]);
    expect(await q("8900000000028")).toEqual(["Beta shirt"]);
    expect(await q("alp-1")).toEqual(["Alpha shirt"]);
    expect(await q("SUPP-777")).toEqual(["Gamma kurta"]);
    expect(await q("50%")).toEqual([]); // a wildcard in the search is taken literally
  });

  it("fetches the scanned items by id, with stock at the counter's store when asked", async () => {
    const all = ((await get(`/pos/items?ids=${id.a},${id.b}`)).body as Page).items;
    expect(all.map((i) => [i.name, i.stockQty])).toEqual([["Alpha shirt", "10.0000"], ["Beta shirt", "2.0000"]]);
    const shop = ((await get(`/pos/items?ids=${id.a},${id.b}&warehouseId=${id.shop}`)).body as Page).items;
    expect(shop.map((i) => [i.name, i.stockQty])).toEqual([["Alpha shirt", "3.0000"], ["Beta shirt", "0.0000"]]);
  });

  it("keeps businesses apart", async () => {
    const other = (await t.signup("poscat-other")).cookie as string;
    expect(((await get(`/pos/items?ids=${id.a}`, other)).body as Page).items).toEqual([]);
    expect((await get("/pos/items/index", other)).body).toEqual([]);
  });
});
