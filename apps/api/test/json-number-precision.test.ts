import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Every amount, rate and quantity schema in the routes is a union: text matching a pattern that fixes the
// number of decimal places, or a plain JSON number carrying only a bound. Only the text branch counted the
// places, so a caller sending a number instead of a string skipped the rule and the database rounded the
// value without saying so. A purchase-order quantity of 0.00001 was stored as 0.0000 — the line became free
// goods — and a discount of 0.005 was stored as 0.01 while the tax on the same line was worked out from
// 0.005, putting the two a paisa apart. No field in any route allows more than four decimal places, so a
// number with more than four is refused for every route at once; the places a particular field allows are
// then its own schema's business.

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const order = (line: Record<string, unknown>) =>
  post("/purchase-orders", { supplierId: id.supplier, date: "2026-06-01", lines: [{ itemId: id.shirt, rate: "300", ...line }] });

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("jsonnumbers")).cookie as string;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.supplier = (await post("/accounts", { name: "Precision Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "29AAGCB7383J1Z4" })).body.id;
  const setup = await get("/inventory/setup");
  id.shirt = (await post("/items", { name: "Precision Shirt", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, purchaseRate: "300" })).body.id;
});
afterAll(() => t.close());

describe("a figure sent as a JSON number", () => {
  it("is refused when it carries more decimal places than any field allows", async () => {
    const tiny = await order({ qty: 0.00001 });
    expect(tiny.status, JSON.stringify(tiny.body)).toBe(400);
    const long = await order({ qty: 1.23456 });
    expect(long.status, JSON.stringify(long.body)).toBe(400);
  });

  it("is held to its own field's places, so a two-place amount refuses a third", async () => {
    const r = await order({ qty: 10, discount: 0.005 });
    expect(r.status, JSON.stringify(r.body)).toBe(400);
  });

  it("is still accepted within the places the field allows", async () => {
    const asNumber = await order({ qty: 1.5, discount: 12.34 });
    expect(asNumber.status, JSON.stringify(asNumber.body)).toBe(201);
    const fourPlaces = await order({ qty: 1.2345 });
    expect(fourPlaces.status, JSON.stringify(fourPlaces.body)).toBe(201);
  });

  it("is still accepted as text, which always carried the rule", async () => {
    const r = await order({ qty: "2.5000", discount: "12.34" });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
  });

  it("leaves a query string alone, where numbers arrive as text anyway", async () => {
    const r = await t.call(c, "GET", "/items?limit=5");
    expect(r.status).toBe(200);
  });
});
