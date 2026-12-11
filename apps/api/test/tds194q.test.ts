import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Section 194Q: a buyer deducts 0.1% on purchases from one seller above Rs 50 lakh in the year.
// The limit is allowed once. The tracker used to take it off a second time, so a supplier just
// over the limit showed nothing due. These cases pin the arithmetic at and above the limit.

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

type TrackerRow = { supplier: string; purchases: string; overLimit: string; headroom: string; due: string };
const row = async (name: string): Promise<TrackerRow> => {
  const r = await get("/tds/194q?fy=2026-27");
  return (r.rows as TrackerRow[]).find((x) => x.supplier === name)!;
};

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("tds194q")).cookie as string;
  await t.call(c, "POST", "/fiscal-years", { fromYear: 2026, toYear: 2028 });
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  const creditors = groups.find((g) => g.key === "sundry_creditors")!.id;
  // The GSTIN carries the PAN, so the tracker sees a payee with a PAN and uses the 0.1% rate.
  id.over = (await post("/accounts", { name: "Over Limit Mills", groupId: creditors, gstin: "29AAGCB7383J1Z4", pan: "AAGCB7383J" })).body.id;
  id.at = (await post("/accounts", { name: "Exactly Fifty Mills", groupId: creditors, gstin: "18AABCU9603R1ZM", pan: "AABCU9603R" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.cloth = (await post("/items", { name: "Tracker Cloth", hsn: "5208", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, purchaseRate: "300" })).body.id;
});
afterAll(() => t.close());

describe("the 194Q tracker takes the Rs 50 lakh limit off once", () => {
  it("asks for 0.1% of the part above the limit, not of the part above twice the limit", async () => {
    // 20,000 x 300 = Rs 60,00,000 taxable: Rs 10,00,000 over the limit, so Rs 1,000 due.
    const bill = await post("/purchase-bills", {
      supplierId: id.over, date: "2026-06-10", supplierInvoiceNo: "194Q/OVER/1", supplierInvoiceDate: "2026-06-10",
      lines: [{ itemId: id.cloth, qty: "20000", rate: "300", warehouseId: id.main }],
    });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);

    const r = await row("Over Limit Mills");
    expect(r.purchases).toBe("6000000.00");
    expect(r.overLimit).toBe("1000000.00");
    expect(r.due).toBe("1000.00");
  });

  it("asks for nothing from a supplier at exactly the limit, because the tax is on the part over it", async () => {
    // 50,000 x 100 = Rs 50,00,000 taxable: at the limit, not over it.
    const bill = await post("/purchase-bills", {
      supplierId: id.at, date: "2026-06-11", supplierInvoiceNo: "194Q/AT/1", supplierInvoiceDate: "2026-06-11",
      lines: [{ itemId: id.cloth, qty: "50000", rate: "100", warehouseId: id.main }],
    });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);

    const r = await row("Exactly Fifty Mills");
    expect(r.purchases).toBe("5000000.00");
    expect(r.overLimit).toBe("0.00");
    expect(r.headroom).toBe("0.00");
    expect(r.due).toBe("0.00");
  });
});
