import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Q14 (CA review): when a firm turns on "require invoice for supply", an actual-supply delivery challan may not
// leave without a tax invoice (s.31(1) r/w Rule 47). Rule 55 reasons (job work, goods on approval, not by way of
// supply) still move on a challan. The cut-off report (dispatchedNotBilled close check) already exists.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const today = businessDate();
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);
const challan = (reason: string) => post("/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, reason, lines: [{ itemId: id.shirt, qty: "1" }] });

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("dispatchctrl", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.shop = (await post("/accounts", { name: "Dispatch Shop", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.shirt = (await post("/items", { name: "Ctrl Shirt", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.shirt, warehouseId: id.main, qty: "100", rate: "300" }] });
});
afterAll(() => t.close());

describe("dispatch without invoice control (Q14)", () => {
  it("allows a supply challan by default (deliver-then-bill)", async () => {
    expect((await challan("supply")).status).toBe(201);
  });

  it("blocks a supply challan once the firm requires an invoice for supply", async () => {
    expect((await put("/settings/preferences", { "txn.requireInvoiceForSupply": true })).status).toBe(200);
    const r = await challan("supply");
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("supply_needs_tax_invoice");
  });

  it("still allows Rule 55 challans (job work, goods on approval) when the control is on", async () => {
    expect((await challan("job_work")).status).toBe(201);
    expect((await challan("approval")).status).toBe(201);
    expect((await challan("not_supply")).status).toBe(201);
  });

  it("lets a tax invoice move the goods directly", async () => {
    const inv = await post("/sales-invoices", { customerId: id.shop, date: today, lines: [{ itemId: id.shirt, qty: "1", rate: "500" }] });
    expect(inv.status).toBe(201);
  });
});
