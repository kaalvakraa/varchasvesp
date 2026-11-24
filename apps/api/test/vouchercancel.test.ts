import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { VOUCHER_LINKS, VOUCHER_OWNERS } from "../src/services/accounting.js";
import { OWNER_URL, testApp } from "./helpers.js";

// The generic voucher cancel is for vouchers that were typed in as vouchers; a voucher that belongs to a document is cancelled from the document.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let owner: ReturnType<typeof postgres>;
const id: Record<string, string> = {};
const today = new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown = {}) => t.call(c, "POST", url, body);
const cancelGeneric = (voucherId: string) => post(`/vouchers/${voucherId}/cancel`, { reason: "Trying the generic cancel" });
const tb = async () => { const r = await get(`/reports/trial-balance?asOf=${today}`); return JSON.stringify(r.rows.map((x: { accountId: string; closing: string }) => [x.accountId, x.closing]).sort()); };
const status = async (voucherId: string) => (await get(`/vouchers/${voucherId}`)).status as string;

beforeAll(async () => {
  t = await testApp();
  owner = postgres(OWNER_URL, { max: 1 });
  c = (await t.signup("vouchercancel", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.customer = (await post("/accounts", { name: "Cancel Customer", groupId: group("sundry_debtors"), stateCode: "27" })).body.id;
  id.supplier = (await post("/accounts", { name: "Cancel Supplier", groupId: group("sundry_creditors"), stateCode: "27", pan: "AAAFC1234C" })).body.id;
  for (const a of (await get("/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.item = (await post("/items", { name: "Cancel cloth", hsn: "5208", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500", purchaseRate: "300" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.main, qty: "50", rate: "300" }] });
  await t.call(c, "PATCH", `/accounts/${id.owners_capital}`, { openingBalance: "-15000.00" });
});
afterAll(async () => { await owner.end(); await t.close(); });

describe("the generic cancel refuses vouchers that belong to a document, and changes nothing", () => {
  it("refuses a sales invoice's voucher and leaves the invoice, stock and ledger standing", async () => {
    const inv = (await post("/sales-invoices", { customerId: id.customer, date: today, lines: [{ itemId: id.item, qty: "2", rate: "500" }] })).body;
    expect(inv.voucherId).toBeTruthy();
    const before = await tb();
    const r = await cancelGeneric(inv.voucherId);
    expect(r.status).toBe(409);
    expect(r.body.error).toBe("voucher_owned_by_document");
    const device = await post("/devices", {name: "Cancel boundary", platform: "windows"});
    const sync = await post("/sync/push", {deviceId: device.body.id, ops: [{opId: crypto.randomUUID(), kind: "voucher.cancel", payload: {id: inv.voucherId, reason: "Wrong customer"}}]});
    expect(sync.body.results[0]).toMatchObject({ok: false, error: "voucher_owned_by_document"});
    expect(await status(inv.voucherId)).toBe("posted");
    expect((await get(`/sales-invoices/${inv.id}`)).status).toBe("posted");
    expect(await tb()).toBe(before);
    // Cancelled from the invoice, everything goes together.
    expect((await post(`/sales-invoices/${inv.id}/cancel`, { reason: "Wrong customer" })).status).toBe(200);
    expect(await status(inv.voucherId)).toBe("cancelled");
  });

  it("refuses a purchase bill's voucher", async () => {
    const bill = (await post("/purchase-bills", { supplierId: id.supplier, date: today, supplierInvoiceNo: "VC-1", supplierInvoiceDate: today, lines: [{ itemId: id.item, qty: "5", rate: "300" }] })).body;
    const before = await tb();
    expect((await cancelGeneric(bill.voucherId)).body.error).toBe("voucher_owned_by_document");
    expect(await status(bill.voucherId)).toBe("posted");
    expect((await get(`/purchase-bills/${bill.id}`)).status).toBe("posted");
    expect(await tb()).toBe(before);
  });

  it("refuses a payroll run's voucher", async () => {
    await post("/employees", { name: "Cancel Person", gender: "male", dob: "1990-05-10", joinedOn: "2025-01-01", workState: "27", pan: "ABCPK1234F", components: [{ code: "basic", name: "Basic", monthly: "30000", pfWage: true }, { code: "HRA", name: "HRA", monthly: "15000", hra: true }] });
    const d = new Date(Date.parse(`${today}T00:00:00Z`)); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - 1);
    const run = (await post("/payroll-runs", { period: d.toISOString().slice(0, 7) })).body;
    expect((await post(`/payroll-runs/${run.id}/finalize`, {})).status).toBe(200);
    const voucherId = (await get(`/payroll-runs/${run.id}`)).voucherId as string;
    expect(voucherId).toBeTruthy();
    const before = await tb();
    expect((await cancelGeneric(voucherId)).body.error).toBe("voucher_owned_by_document");
    expect((await get(`/payroll-runs/${run.id}`)).status).toBe("finalized");
    expect(await tb()).toBe(before);
  });

  it("refuses the voucher of a TDS deduction, and a closing-stock journal (whose cancel has its own approval and order rules)", async () => {
    const ded = (await post("/tds/deductions", { deducteeId: id.supplier, section: "194C", date: today, base: "100000" })).body;
    expect(ded.voucherId).toBeTruthy();
    expect((await cancelGeneric(ded.voucherId)).body.error).toBe("voucher_owned_by_document");
    expect((await post("/stock-journals", { kind: "adjustment", date: today, lines: [{ itemId: id.item, warehouseId: id.main, qty: "4", direction: "in", rate: "310" }] })).status).toBe(201);
    const close = await post("/inventory/stock-ledger-reconciliations", { asOf: today, reason: "Cancel test close" });
    expect(close.status, JSON.stringify(close.body)).toBe(200);
    const before = await tb();
    expect((await cancelGeneric(close.body.voucherId)).body.error).toBe("voucher_owned_by_document");
    expect(await status(close.body.voucherId)).toBe("posted");
    expect(await tb()).toBe(before);
    // Through its own route it still works, with its own rule.
    expect((await post(`/inventory/stock-ledger-reconciliations/${close.body.voucherId}/cancel`, { reason: "Cancel test" })).status).toBe(200);
  });

  it("still cancels an ordinary manual voucher", async () => {
    const v = (await post("/vouchers", { type: "journal", date: today, narration: "Manual", lines: [{ accountId: id.cash, debit: "100" }, { accountId: id.owners_capital, credit: "100" }] })).body;
    expect((await cancelGeneric(v.id)).status).toBe(200);
    expect(await status(v.id)).toBe("cancelled");
    expect((await cancelGeneric(v.id)).body.error).toBe("already_cancelled");
  });
});

describe("every table that points at a voucher is classified", () => {
  it("matches the database's foreign keys to vouchers, so a new owning table cannot be forgotten", async () => {
    const fks = await owner<{ t: string; c: string }[]>`
      select c.conrelid::regclass::text as t, a.attname as c from pg_constraint c join pg_attribute a on a.attrelid = c.conrelid and a.attnum = any(c.conkey)
      where c.contype = 'f' and c.confrelid = 'vouchers'::regclass and cardinality(c.conkey) = 1 and c.conrelid::regclass::text not in ('voucher_lines', 'gl_entries', 'vouchers')`;
    const have = new Set(fks.map((r) => `${r.t}.${r.c}`));
    const known = new Set([...VOUCHER_OWNERS, ...VOUCHER_LINKS].map(([tbl, col]) => `${tbl}.${col}`));
    expect([...have].filter((x) => !known.has(x))).toEqual([]);      // a table added to the database but not classified
    expect([...known].filter((x) => !have.has(x))).toEqual([]);      // a classified table that no longer exists
  });
});
