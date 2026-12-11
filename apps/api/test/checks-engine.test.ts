import { readFileSync } from "node:fs";
import { join } from "node:path";
import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { runDueChecks } from "../src/services/checkruns.js";
import { ALL_CHECKS, CLOSE_CHECKS, INTEGRITY_CHECKS, SUPPLY_CHECKS } from "../src/services/checks.js";
import { OWNER_URL, testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let sql: ReturnType<typeof postgres>;
let owner: string, other: string, viewer: string;
let tenantA = "", tenantB = "";
const id: Record<string, string> = {};
const today = businessDate();

const call = (c: string, m: string, u: string, b?: unknown) => t.call(c, m, u, b);
const post = (c: string, u: string, b: unknown = {}) => call(c, "POST", u, b);
const get = (c: string, u: string) => call(c, "GET", u);

interface R { key: string; severity: string; group: string; ok: boolean; count: number; difference: string | null; items: { ref: string; detail: string; amount?: string }[] }
const run = async (c: string, group?: string) => (await get(c, `/reports/checks${group ? `?group=${group}` : ""}`)).body as { asOf: string; ok: boolean; checks: R[] };
const one = async (c: string, key: string) => (await run(c)).checks.find((x) => x.key === key)!;

async function invite(role: string, tag: string) {
  const roles = (await get(owner, "/roles")).body as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === role)!.id });
  return (await call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: tag, password: "ledger-balanced-1" })).cookie as string;
}

async function item(c: string, name: string, barcode: string, stock: string, warehouseId: string) {
  const setup = (await get(c, "/inventory/setup")).body;
  const r = await post(c, "/items", { name, hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500", purchaseRate: "300", barcode });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  if (stock !== "0") await post(c, "/stock-journals", { kind: "opening", lines: [{ itemId: r.body.id, warehouseId, qty: stock, rate: "300" }] });
  return r.body.id as string;
}

const salesOrder = async (c: string, customerId: string, itemId: string, qty: string) => {
  const o = await post(c, "/sales-orders", { customerId, date: today, lines: [{ itemId, qty, rate: "500" }] });
  expect(o.status, JSON.stringify(o.body)).toBe(201);
  const detail = (await get(c, `/sales-orders/${o.body.id}`)).body;
  return { id: o.body.id as string, number: detail.number as string, lineId: detail.lines[0].id as string };
};

beforeAll(async () => {
  t = await testApp();
  sql = postgres(OWNER_URL, { max: 1 });
  owner = (await t.signup("chkeng", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  other = (await t.signup("chkengother", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  viewer = await invite("viewer", "chkviewer");
  tenantA = (await get(owner, "/auth/me")).body.tenantId;
  tenantB = (await get(other, "/auth/me")).body.tenantId;
  const groups: { id: string; key: string }[] = (await get(owner, "/accounts/groups")).body;
  id.shop = (await post(owner, "/accounts", { name: "Check Shop", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  id.sup = (await post(owner, "/accounts", { name: "Check Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "29AAGCB7383J1Z4" })).body.id;
  id.main = (await get(owner, "/inventory/setup")).body.warehouses[0].id;
  id.second = (await post(owner, "/warehouses", { name: "Check Second Godown" })).body.id;
  id.mainB = (await get(other, "/inventory/setup")).body.warehouses[0].id;
});
afterAll(async () => {
  await sql.end();
  await t.close();
});

describe("the registry", () => {
  it("has each check once, with the groups the screens expect", () => {
    const keys = ALL_CHECKS.map((c) => c.key);
    expect(new Set(keys).size).toBe(keys.length);
    expect(INTEGRITY_CHECKS.map((c) => c.key)).toEqual(["vouchersBalance", "trialBalance", "invoicesMatchLedger", "billsMatchLedger", "documentsPosted", "cancelledReversed", "receivablesMatch", "payablesMatch", "giftVoucherLiability", "gstMatchesInvoices", "payrollMatchesLedger", "negativeStock"]);
    expect(CLOSE_CHECKS).toHaveLength(19); // + bankNotCovered: book entries no statement period covers (QA-C-006)
    expect(SUPPLY_CHECKS.map((c) => c.key)).toEqual(["doublePromises", "reservationIdentity", "staleAvailability", "pickPackVariance", "binsMatchStock", "freightMismatch", "unbilledDispatchQty", "billedNotDispatched", "threeWayBreaks", "stockPosting", "stockVsLedger"]);
    expect(ALL_CHECKS.filter((c) => c.group === "supply")).toHaveLength(10);
  });

  it("has a plain-English name on the checks page for every check", () => {
    const en = JSON.parse(readFileSync(join(__dirname, "..", "..", "..", "packages", "i18n", "messages", "en.json"), "utf8")) as { checks: { record: { keys: Record<string, string>; groups: Record<string, string> } } };
    const names = en.checks.record.keys;
    expect(ALL_CHECKS.filter((c) => !names[c.key]).map((c) => c.key)).toEqual([]);
    expect([...new Set(ALL_CHECKS.map((c) => c.group))].filter((g) => !en.checks.record.groups[g])).toEqual([]);
  });
});

describe("running them", () => {
  it("runs every check once for a business with nothing wrong, with no failing error", async () => {
    const r = await run(owner);
    expect(r.checks.map((c) => c.key)).toEqual(ALL_CHECKS.map((c) => c.key));
    expect(r.checks.filter((c) => !c.ok && c.severity === "error")).toEqual([]);
    expect(r.ok).toBe(true);
  });

  it("limits a run to one group, and refuses an unknown group or a bad date", async () => {
    const r = await run(owner, "supply");
    expect(new Set(r.checks.map((c) => c.group))).toEqual(new Set(["supply"]));
    expect((await get(owner, "/reports/checks?group=nonsense")).status).toBe(400);
    expect((await get(owner, "/reports/checks?asOf=yesterday")).status).toBe(400);
  });

  it("answers an anonymous caller with 401", async () => {
    expect((await call("", "GET", "/reports/checks")).status).toBe(401);
    expect((await call("", "POST", "/reports/checks/run")).status).toBe(401);
  });
});

describe("doublePromises and reservationIdentity", () => {
  it("catches stock promised to orders that is no longer there, naming the order, and not another business", async () => {
    id.shirt = await item(owner, "Check Shirt", "8902000000011", "10", id.main);
    const o = await salesOrder(owner, id.shop, id.shirt, "8");
    expect((await post(owner, `/sales-orders/${o.id}/reserve`)).status).toBe(200);
    expect((await one(owner, "doublePromises")).ok).toBe(true);
    // Five pieces go missing from the godown after the order was promised eight.
    await sql`insert into stock_ledger (tenant_id, company_id, item_id, warehouse_id, date, qty_in, qty_out, rate, source_type, source_id)
      select tenant_id, company_id, item_id, warehouse_id, date, 0, 5, 0, 'stock_journal', gen_random_uuid() from stock_ledger where item_id = ${id.shirt} and warehouse_id = ${id.main} order by id limit 1`;
    const bad = await one(owner, "doublePromises");
    expect(bad.ok).toBe(false);
    expect(bad.items[0]).toMatchObject({ ref: "Check Shirt", amount: "3" });
    expect(bad.items[0]!.detail).toContain(o.number);
    expect((await one(other, "doublePromises")).ok).toBe(true);
  });

  it("catches a transfer on the road that did not leave its source for the quantity it carries", async () => {
    expect((await one(owner, "reservationIdentity")).ok).toBe(true);
    const [tr] = await sql<{ id: string }[]>`insert into stock_transfers (tenant_id, company_id, number, date, from_warehouse_id, to_warehouse_id, status)
      select ${tenantA}::uuid, company_id, 'TR/CHK/1', ${today}::date, ${id.main}::uuid, ${id.second}::uuid, 'in_transit' from warehouses where id = ${id.main}::uuid returning id`;
    await sql`insert into stock_transfer_lines (tenant_id, transfer_id, line_no, item_id, qty) values (${tenantA}::uuid, ${tr!.id}::uuid, 1, ${id.shirt}::uuid, 4)`;
    const bad = await one(owner, "reservationIdentity");
    expect(bad.ok).toBe(false);
    expect(bad.items.find((i) => i.ref === "TR/CHK/1")).toMatchObject({ amount: "4" });
    expect((await one(other, "reservationIdentity")).ok).toBe(true);
    await sql`update stock_transfers set status = 'cancelled' where id = ${tr!.id}::uuid`;
    expect((await one(owner, "reservationIdentity")).ok).toBe(true);
  });
});

describe("staleAvailability", () => {
  it("catches a date given for an order that has passed, and a date resting on a cancelled purchase order", async () => {
    const o = await salesOrder(owner, id.shop, id.shirt, "2");
    expect((await one(owner, "staleAvailability")).items.map((i) => i.ref)).not.toContain(o.number);
    await sql`insert into order_line_promises (tenant_id, company_id, order_line_id, promised_on, source, qty)
      select ${tenantA}::uuid, so.company_id, ${o.lineId}::uuid, ${"2020-01-01"}::date, 'manual', 2 from sales_orders so join sales_order_lines l on l.order_id = so.id where l.id = ${o.lineId}::uuid`;
    const passed = await one(owner, "staleAvailability");
    expect(passed.ok).toBe(false);
    expect(passed.items.find((i) => i.ref === o.number)!.detail).toContain("promised 2020-01-01");

    const po = await post(owner, "/purchase-orders", { supplierId: id.sup, date: today, lines: [{ itemId: id.shirt, qty: "50", rate: "300" }] });
    expect(po.status, JSON.stringify(po.body)).toBe(201);
    const poLine = (await get(owner, `/purchase-orders/${po.body.id}`)).body.lines[0].id as string;
    const o2 = await salesOrder(owner, id.shop, id.shirt, "3");
    await sql`insert into order_line_promises (tenant_id, company_id, order_line_id, promised_on, source, po_line_id, qty)
      select ${tenantA}::uuid, so.company_id, ${o2.lineId}::uuid, ${today}::date + 20, 'po', ${poLine}::uuid, 3 from sales_orders so join sales_order_lines l on l.order_id = so.id where l.id = ${o2.lineId}::uuid`;
    expect((await one(owner, "staleAvailability")).items.map((i) => i.ref)).not.toContain(o2.number);
    expect((await post(owner, `/purchase-orders/${po.body.id}/cancel`, { reason: "Supplier closed" })).status).toBe(200);
    const stale = await one(owner, "staleAvailability");
    expect(stale.items.find((i) => i.ref === o2.number)!.detail).toContain(`${po.body.number}: order cancelled`);
    expect((await one(other, "staleAvailability")).ok).toBe(true);
  });
});

describe("pickPackVariance", () => {
  it("catches a finished pick list that came up short, and one whose picked pieces were not all packed", async () => {
    id.hat = await item(owner, "Check Hat", "8902000000028", "20", id.main);
    const o = await salesOrder(owner, id.shop, id.hat, "5");
    await post(owner, `/sales-orders/${o.id}/reserve`);
    const list = await post(owner, "/pick-lists", { orderId: o.id, warehouseId: id.main });
    expect(list.status, JSON.stringify(list.body)).toBe(201);
    await post(owner, `/pick-lists/${list.body.id}/scan`, { code: "8902000000028", qty: 3 });
    const done = await post(owner, `/pick-lists/${list.body.id}/complete`, { acceptShort: true });
    expect(done.status, JSON.stringify(done.body)).toBe(200);
    const short = await one(owner, "pickPackVariance");
    expect(short.ok).toBe(false);
    expect(short.items.find((i) => i.detail.includes("Check Hat"))).toMatchObject({ detail: "Check Hat: picked 3 of 5 (accepted short)", amount: "2" });

    // Pack two of the three that were picked and close the carton: one piece is unaccounted for.
    const box = (await post(owner, "/packing-boxes", {})).body.id as string;
    expect((await post(owner, `/pick-lists/${list.body.id}/pack-scan`, { boxId: box, code: "8902000000028", qty: 2 })).status).toBe(200);
    await post(owner, `/pick-lists/${list.body.id}/pack/${box}/close`);
    expect((await one(owner, "pickPackVariance")).items.find((i) => i.detail.includes("Check Hat"))!.detail).toContain("picked 3 of 5");
    expect((await one(other, "pickPackVariance")).ok).toBe(true);
  });
});

describe("freightMismatch", () => {
  it("catches freight paid but not charged on, and clears when the charge matches", async () => {
    const lr = await post(owner, "/lr-entries", { date: today, transporter: "VRL", lrNumber: "CHK-1", packages: 1, freight: "120", freightBy: "paid", freightBilled: "0" });
    expect(lr.status, JSON.stringify(lr.body)).toBe(201);
    const bad = await one(owner, "freightMismatch");
    expect(bad.items.find((i) => i.ref === "VRL CHK-1")).toMatchObject({ detail: "unrecovered", amount: "-120.00" });
    expect((await one(other, "freightMismatch")).ok).toBe(true);
    expect((await call(owner, "PATCH", `/lr-entries/${lr.body.id}`, { freightBilled: "120" })).status).toBe(200);
    expect((await one(owner, "freightMismatch")).items.map((i) => i.ref)).not.toContain("VRL CHK-1");
  });
});

describe("unbilledDispatchQty and billedNotDispatched", () => {
  it("counts goods sent and not billed in pieces, line by line, and drops them once billed", async () => {
    id.cap = await item(owner, "Check Cap", "8902000000035", "30", id.main);
    const note = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, lines: [{ itemId: id.cap, qty: "6" }] });
    expect(note.status, JSON.stringify(note.body)).toBe(201);
    const number = (await get(owner, `/delivery-notes/${note.body.id}`)).body.number as string;
    const open = await one(owner, "unbilledDispatchQty");
    expect(open.ok).toBe(false);
    expect(open.items.find((i) => i.ref === number)).toMatchObject({ amount: "6" });
    expect((await one(other, "unbilledDispatchQty")).items.map((i) => i.ref)).not.toContain(number);
    await sql`update delivery_note_lines set invoiced_qty = 4 where note_id = ${note.body.id}::uuid`;
    expect((await one(owner, "unbilledDispatchQty")).items.find((i) => i.ref === number)).toMatchObject({ amount: "2" });
    await sql`update delivery_note_lines set invoiced_qty = 6 where note_id = ${note.body.id}::uuid`;
    expect((await one(owner, "unbilledDispatchQty")).items.map((i) => i.ref)).not.toContain(number);
  });

  it("catches more pieces billed on an order line than were ever sent", async () => {
    const o = await salesOrder(owner, id.shop, id.cap, "4");
    expect((await one(owner, "billedNotDispatched")).ok).toBe(true);
    await sql`update sales_order_lines set invoiced_qty = 4 where id = ${o.lineId}::uuid`;
    const bad = await one(owner, "billedNotDispatched");
    expect(bad.ok).toBe(false);
    expect(bad.items.find((i) => i.ref === o.number)).toMatchObject({ detail: "Check Cap: billed 4, sent 0", amount: "4" });
    expect((await one(other, "billedNotDispatched")).ok).toBe(true);
    await sql`update sales_order_lines set invoiced_qty = 0 where id = ${o.lineId}::uuid`;
    expect((await one(owner, "billedNotDispatched")).ok).toBe(true);
  });
});

describe("threeWayBreaks", () => {
  it("lists a supplier bill that does not match its order and is held, and not once it is released", async () => {
    const po = await post(owner, "/purchase-orders", { supplierId: id.sup, date: today, lines: [{ itemId: id.cap, qty: "10", rate: "300" }] });
    const poLine = (await get(owner, `/purchase-orders/${po.body.id}`)).body.lines[0].id as string;
    const grn = await post(owner, "/goods-receipts", { supplierId: id.sup, orderId: po.body.id, date: today, lines: [{ itemId: id.cap, qty: "10", orderLineId: poLine }] });
    expect(grn.status, JSON.stringify(grn.body)).toBe(201);
    const receiptLine = (await get(owner, `/goods-receipts/${grn.body.id}`)).body.lines[0].id as string;
    const bill = await post(owner, "/purchase-bills", { supplierId: id.sup, date: today, supplierInvoiceNo: "CHK/1", supplierInvoiceDate: today, lines: [{ itemId: id.cap, qty: "10", rate: "330", orderLineId: poLine, receiptLineId: receiptLine }] });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    expect(bill.body).toMatchObject({ matchStatus: "exception", paymentHold: true });
    const bad = await one(owner, "threeWayBreaks");
    expect(bad.ok).toBe(false);
    expect(bad.items.find((i) => i.ref === bill.body.number)!.detail).toContain("Check Supplier");
    expect((await one(other, "threeWayBreaks")).ok).toBe(true);
    await sql`update purchase_bills set payment_hold = false where id = ${bill.body.id}::uuid`;
    expect((await one(owner, "threeWayBreaks")).items.map((i) => i.ref)).not.toContain(bill.body.number);
  });
});

describe("stockPosting and stockVsLedger", () => {
  it("catches an invoice whose stock movement is not what its lines say", async () => {
    const inv = await post(owner, "/sales-invoices", { customerId: id.shop, date: today, lines: [{ itemId: id.cap, qty: "2", rate: "500" }] });
    expect(inv.status, JSON.stringify(inv.body)).toBe(201);
    expect((await one(owner, "stockPosting")).items.map((i) => i.ref)).not.toContain(inv.body.number);
    await sql`insert into stock_ledger (tenant_id, company_id, item_id, warehouse_id, date, qty_in, qty_out, rate, source_type, source_id)
      select tenant_id, company_id, item_id, warehouse_id, date, 0, 1, 0, 'sales_invoice', source_id from stock_ledger where source_type = 'sales_invoice' and source_id = ${inv.body.id}::uuid limit 1`;
    const bad = await one(owner, "stockPosting");
    expect(bad.ok).toBe(false);
    expect(bad.items.find((i) => i.ref === inv.body.number)).toMatchObject({ detail: "sales_invoice: lines 2, moved 3", amount: "-1" });
    expect((await one(other, "stockPosting")).ok).toBe(true);
  });

  it("agrees with the reconciliation overview about whether the register matches the stock accounts", async () => {
    const overview = (await get(owner, "/accounts/reconciliation-overview")).body as { rows: { area: string; state: string }[] };
    const stock = overview.rows.find((r) => r.area === "stock")!;
    expect((await one(owner, "stockVsLedger")).ok).toBe(stock.state === "ok");
  });
});

describe("keeping runs", () => {
  it("saves a run, lists it with how many failed, opens it, and keeps it private to the business", async () => {
    const saved = await post(owner, "/reports/checks/run");
    expect(saved.status, JSON.stringify(saved.body)).toBe(200);
    expect(saved.body).toMatchObject({ source: "manual", checks: ALL_CHECKS.length });
    expect(saved.body.failing).toBeGreaterThan(0);
    const list = (await get(owner, "/reports/checks/runs")).body as { id: string; failing: number; errors: number }[];
    expect(list[0]).toMatchObject({ id: saved.body.id, failing: saved.body.failing });
    const detail = (await get(owner, `/reports/checks/runs/${saved.body.id}`)).body;
    expect(detail.results).toHaveLength(ALL_CHECKS.length);
    expect(detail.results.find((r: R) => r.key === "doublePromises")).toMatchObject({ ok: false });
    expect((await get(other, "/reports/checks/runs")).body).toEqual([]);
    expect((await get(other, `/reports/checks/runs/${saved.body.id}`)).status).toBe(404);
  });

  it("lets someone who can only view read the history but not need more rights to see it", async () => {
    expect((await get(viewer, "/reports/checks/runs")).status).toBe(200);
  });

  it("runs the nightly pass for a business with no recent run, once, and leaves other businesses alone", async () => {
    await sql`delete from check_runs where tenant_id = ${tenantB}::uuid`;
    const first = await runDueChecks(t.appDb.db, new Date(), tenantB);
    expect(first).toBe(1);
    const runs = (await get(other, "/reports/checks/runs")).body as { source: string }[];
    expect(runs).toHaveLength(1);
    expect(runs[0]!.source).toBe("nightly");
    expect(await runDueChecks(t.appDb.db, new Date(), tenantB)).toBe(0);
    const [{ n }] = await sql<{ n: number }[]>`select count(*)::int as n from check_runs where tenant_id = ${tenantA}::uuid and source = 'nightly'`;
    expect(n).toBe(0);
  });
});

describe("the migrated checks keep their output", () => {
  it("returns the integrity page in its old shape, with no group", async () => {
    const r = (await get(owner, "/reports/integrity")).body as { checks: Record<string, unknown>[] };
    expect(Object.keys(r.checks[0]!).sort()).toEqual(["count", "difference", "items", "key", "ok", "severity"]);
  });
});
