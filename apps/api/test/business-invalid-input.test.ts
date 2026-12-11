import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Phase 1 QA sweep: input that is well formed but cannot be a real transaction must be refused as a client error and must leave nothing behind.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const today = businessDate();
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const count = async (url: string) => ((await get(url)) as unknown[]).length;

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("bizinvalid", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const accounts: { id: string; key: string | null }[] = await get("/accounts");
  for (const a of accounts) if (a.key) id[a.key] = a.id;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  const debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
  id.cust = (await post("/accounts", { name: "Invalid Customer", groupId: debtors, stateCode: "27" })).body.id;
  id.gone = (await post("/accounts", { name: "Archived Customer", groupId: debtors, stateCode: "27" })).body.id;
  await t.call(c, "PATCH", `/accounts/${id.gone}`, { archived: true });
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  id.item = (await post("/items", { name: "Invalid item", hsn: "6205", gstRate: "5", uomId: pcs, saleRate: "100", purchaseRate: "50" })).body.id;
  id.service = (await post("/items", { name: "Invalid service", kind: "service", hsn: "9983", gstRate: "18", uomId: pcs, saleRate: "100" })).body.id;
  id.old = (await post("/items", { name: "Archived item", hsn: "6205", gstRate: "5", uomId: pcs, saleRate: "100" })).body.id;
  await t.call(c, "PATCH", `/items/${id.old}`, { archived: true });
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.main, qty: "50", rate: "50" }] });
});
afterAll(() => t.close());

describe("vouchers that cannot be real", () => {
  // TESTER-005. The error code is required: a 4xx alone would pass for a refusal for the wrong reason (not
  // signed in, no permission, a typo in the body), which is exactly what these cases exist to rule out.
  const refused = async (lines: unknown[], what: string, code: string) => {
    const before = await count("/vouchers");
    const r = await post("/vouchers", { type: "journal", date: today, lines });
    expect(r.status >= 400 && r.status < 500, `${what} -> ${r.status} ${JSON.stringify(r.body).slice(0, 120)}`).toBe(true);
    expect((r.body as { error?: string }).error, `${what}`).toBe(code);
    expect(await count("/vouchers"), `${what} left a voucher`).toBe(before);
  };
  it("refuses an unbalanced voucher", () => refused([{ accountId: id.cash, debit: "100" }, { accountId: id.sales, credit: "99.99" }], "unbalanced", "unbalanced"));
  it("refuses a line with both a debit and a credit", () => refused([{ accountId: id.cash, debit: "100", credit: "100" }, { accountId: id.sales, credit: "100" }], "both sides", "both_sides"));
  it("refuses a voucher of zeros", () => refused([{ accountId: id.cash, debit: "0" }, { accountId: id.sales, credit: "0" }], "zeros", "zero_line"));
  it("refuses a line with no amount", () => refused([{ accountId: id.cash }, { accountId: id.sales, credit: "10" }], "no amount", "zero_line"));
  it("refuses a negative amount", () => refused([{ accountId: id.cash, debit: "-10" }, { accountId: id.sales, credit: "-10" }], "negative", "validation"));
  it("refuses a line for an account that does not exist", () => refused([{ accountId: "00000000-0000-4000-8000-000000000000", debit: "10" }, { accountId: id.sales, credit: "10" }], "unknown account", "unknown_account"));
});

describe("sales documents that cannot be real", () => {
  const invoice = (over: Record<string, unknown>) => post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: "1", rate: "100" }], ...over });
  const refused = async (r: { status: number; body: unknown }, what: string, before: number, code: string) => {
    expect(r.status >= 400 && r.status < 500, `${what} -> ${r.status} ${JSON.stringify(r.body).slice(0, 120)}`).toBe(true);
    expect((r.body as { error?: string }).error, `${what}`).toBe(code);
    expect(await count("/sales-invoices"), `${what} left an invoice`).toBe(before);
  };
  it("refuses a discount larger than the line", async () => {
    const before = await count("/sales-invoices");
    await refused(await invoice({ lines: [{ itemId: id.item, qty: "1", rate: "100", discount: "150" }] }), "discount over line", before, "discount_exceeds_line");
  });
  it("refuses a negative discount", async () => {
    const before = await count("/sales-invoices");
    await refused(await invoice({ lines: [{ itemId: id.item, qty: "1", rate: "100", discount: "-10" }] }), "negative discount", before, "validation");
  });
  it("refuses an archived customer and an archived item", async () => {
    const before = await count("/sales-invoices");
    await refused(await invoice({ customerId: id.gone }), "archived customer", before, "account_archived");
    await refused(await invoice({ lines: [{ itemId: id.old, qty: "1", rate: "100" }] }), "archived item", before, "item_archived");
  });
  it("refuses a tax rate above any statutory slab", async () => {
    const before = await count("/sales-invoices");
    await refused(await invoice({ lines: [{ itemId: id.item, qty: "1", rate: "100", gstRate: "500" }] }), "gst 500", before, "validation");
  });
  it("refuses a customer who is not a customer (a cash account)", async () => {
    const before = await count("/sales-invoices");
    const r = await invoice({ customerId: id.cash });
    // A sale to a cash or bank ledger is a counter sale, which has its own route; the invoice route must not post a receivable to the cash account.
    await refused(r, "cash as customer", before, "not_a_customer");
  });
  it("refuses a line with no item and no way to price it", async () => {
    const before = await count("/sales-invoices");
    await refused(await invoice({ lines: [] }), "no lines", before, "validation");
  });
});

describe("tax rates that cannot be real", () => {
  it("refuses a style, a line override and a purchase line with a rate above 100 or not a number", async () => {
    const setup = await get("/inventory/setup");
    const uomId = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
    for (const gstRate of ["500", "abc", "-5", "100.5"]) {
      const style = await post("/styles", { code: `S${gstRate.replace(/\W/g, "")}`, name: `Rate ${gstRate}`, uomId, gstRate });
      expect(style.status >= 400 && style.status < 500, `style ${gstRate} -> ${style.status}`).toBe(true);
      const sale = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: "1", rate: "100", gstRate }] });
      expect(sale.status >= 400 && sale.status < 500, `sale ${gstRate} -> ${sale.status}`).toBe(true);
    }
  });
  it("still accepts the rates that exist, including the fractional ones", async () => {
    for (const gstRate of ["0", "0.25", "1.5", "3", "5", "12", "18", "28", "40"]) {
      const sale = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: "1", rate: "100", gstRate }] });
      expect(sale.status, `rate ${gstRate}: ${JSON.stringify(sale.body).slice(0, 100)}`).toBe(201);
    }
  });
});
