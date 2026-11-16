/**
 * Walks the slice 7 features once against a seeded demo business, with the demo's own customers, items, suppliers and stock, and prints what
 * came out. Run it against a COPY of the seeded database, never the demo itself:
 *   DATABASE_URL=<app url of the copy> DATABASE_OWNER_URL=<owner url of the copy> npx tsx scripts/slice7-walk.ts demo@varchasv.test <password>
 */
import { sql } from "drizzle-orm";
import { createDb } from "@varchasv/db";
import { businessDate } from "@varchasv/domain";
import { buildApp } from "../src/app.js";
import { LogMailer } from "../src/lib/mailer.js";

const [email, password] = process.argv.slice(2);
const appUrl = process.env.DATABASE_URL!;
const ownerUrl = process.env.DATABASE_OWNER_URL!;
const conn = createDb(appUrl, { max: 4 });
const owner = createDb(ownerUrl, { max: 1 });
const app = await buildApp({ db: conn.db, logger: false, rateLimits: false, mailer: new LogMailer(() => {}) });
const today = businessDate();
let cookie = "";
const call = async (m: string, u: string, b?: unknown) => {
  const r = await app.inject({ method: m as "GET", url: u, headers: cookie ? { cookie } : {}, payload: b as object });
  const c = r.cookies.find((x) => x.name === "vsid");
  if (c) cookie = `vsid=${c.value}`;
  return { status: r.statusCode, body: r.body ? (r.headers["content-type"]?.toString().includes("json") ? r.json() : r.body) : undefined };
};
const ok = async (m: string, u: string, b?: unknown) => {
  const r = await call(m, u, b);
  if (r.status >= 400) throw new Error(`${m} ${u} -> ${r.status} ${JSON.stringify(r.body)}`);
  return r.body as any;
};
const show = (label: string, v: unknown) => console.log(`\n== ${label}\n${typeof v === "string" ? v : JSON.stringify(v, null, 1)}`);
const q = async (query: ReturnType<typeof sql>) => [...(await owner.db.execute(query))] as any[];

await ok("POST", "/auth/login", { email, password });
const groups = await ok("GET", "/accounts/groups");
const accounts = await ok("GET", "/accounts");
const debtorGroup = groups.find((g: any) => g.key === "sundry_debtors").id;
const customers = accounts.filter((a: any) => a.groupId === debtorGroup && !a.archived && a.stateCode);
const items = (await ok("GET", "/items")).filter((i: any) => i.kind === "goods" && !i.archived && Number(i.stockQty) > 50);
const wh = (await ok("GET", "/inventory/setup")).warehouses.find((w: any) => w.isDefault).id;
show("demo", { customers: customers.length, itemsWithStock: items.length, godown: wh });

// 1. Order lines, with the demo's own stock and a customer who has a credit limit
const cust = customers.find((c: any) => c.creditLimit) ?? customers[0];
const [a, b] = items;
const order = await ok("POST", "/sales-orders", { customerId: cust.id, date: today, lines: [{ itemId: a.id, qty: "20", rate: a.saleRate ?? "500" }] });
await ok("POST", `/sales-orders/${order.id}/reserve`);
const doc0 = await ok("GET", `/sales-orders/${order.id}`);
show("order before edit", { number: doc0.number, total: doc0.total, customer: cust.name, creditLimit: cust.creditLimit });
const e1 = await ok("PUT", `/sales-orders/${order.id}/lines`, { lines: [{ id: doc0.lines[0].id, itemId: a.id, qty: "12", rate: a.saleRate ?? "500" }, { itemId: b.id, qty: "8", rate: b.saleRate ?? "500" }], reason: "Customer changed the mix" });
const res = await ok("GET", `/sales-orders/${order.id}/reservations`);
show("after edit", { total: e1.total, held: res.lines.map((l: any) => [l.item, l.ordered, l.held]) });
show("history", (await ok("GET", `/sales-orders/${order.id}/timeline`)).entries.map((e: any) => `${e.code} ${e.qty ?? ""} ${e.reason ?? ""}`));

// 2. Bins follow receipts and challans
const binA = await ok("POST", "/bins", { warehouseId: wh, code: "WALK-1" });
const placed = await ok("POST", `/warehouses/${wh}/place-unplaced`);
show("placed legacy stock", placed);
const unmatched0 = (await ok("GET", "/reports/checks")).checks.find((c: any) => c.key === "binsMatchStock");
show("binsMatchStock after placing", { ok: unmatched0.ok, count: unmatched0.count });
const suppliers = accounts.filter((x: any) => groups.find((g: any) => g.id === x.groupId)?.key === "sundry_creditors" && !x.archived);
const sup = suppliers[0];
const po = await ok("POST", "/purchase-orders", { supplierId: sup.id, date: today, lines: [{ itemId: a.id, qty: "100", rate: a.purchaseRate ?? "300" }] });
const poLine = (await ok("GET", `/purchase-orders/${po.id}`)).lines[0].id;
const stockBefore = Number((await q(sql`select coalesce(sum(qty_in - qty_out),0)::text q from stock_ledger where item_id = ${a.id}`))[0].q);
const binsBefore = Number((await q(sql`select coalesce(sum(qty),0)::text q from bin_stock where item_id = ${a.id}`))[0].q);
const grn = await ok("POST", "/goods-receipts", { supplierId: sup.id, orderId: po.id, date: today, warehouseId: wh, lines: [{ itemId: a.id, qty: "100", rate: a.purchaseRate ?? "300", orderLineId: poLine }] });
const ch = await ok("POST", "/delivery-notes", { customerId: cust.id, date: today, warehouseId: wh, lines: [{ itemId: a.id, qty: "30" }] });
const stockAfter = Number((await q(sql`select coalesce(sum(qty_in - qty_out),0)::text q from stock_ledger where item_id = ${a.id}`))[0].q);
const binsAfter = Number((await q(sql`select coalesce(sum(qty),0)::text q from bin_stock where item_id = ${a.id}`))[0].q);
show("receipt 100 in, challan 30 out", { stockBefore, stockAfter, binsBefore, binsAfter, binsLevelWithStock: stockAfter === binsAfter });
void grn;

// 3. Freight on that challan, then an invoice from it, and the margin
const noteLines = (await ok("GET", `/delivery-notes/${ch.id}`)).lines;
const inv = await ok("POST", "/sales-invoices", { customerId: cust.id, date: today, lines: [{ itemId: a.id, qty: "30", rate: a.saleRate ?? "500", deliveryLineId: noteLines[0].id }] });
const lr = await ok("POST", "/lr-entries", { date: today, transporter: "Walk Carrier", lrNumber: `WALK-${Date.now() % 100000}`, deliveryNoteId: ch.id, invoiceId: inv.id, packages: 3, freight: "1800", freightBy: "paid", customerId: cust.id });
const before = await ok("GET", `/reports/profitability?from=${today}&to=${today}&by=item`);
const posted = await ok("POST", `/lr-entries/${lr.id}/post-freight`);
const row = before.rows.find((r: any) => r.name === a.name);
show("freight", { posted: posted.number, rowFreight: row?.freight, rowContribution: row?.contribution, totalFreight: before.total.freight, bridgeKeys: before.bridge.map((s: any) => s.key) });
const lines = await q(sql`select a.name, e.debit::text d, e.credit::text c from gl_entries e join accounts a on a.id = e.account_id where e.voucher_id = ${posted.voucherId}`);
show("freight voucher", lines);

// 4. A request for quotation across two suppliers and two items
const [s1, s2] = suppliers;
const rfq = await ok("POST", "/purchase/rfqs", { date: today, supplierIds: [s1.id, s2.id], lines: [{ itemId: a.id, qty: "200" }, { itemId: b.id, qty: "100" }] });
const rdoc = await ok("GET", `/purchase/rfqs/${rfq.id}`);
for (const [s, ra, rb] of [[s1, "280", "190"], [s2, "270", "205"]] as const) {
  await ok("POST", `/purchase/rfqs/${rfq.id}/responses`, { supplierId: s.id, lineId: rdoc.lines[0].lineId, rate: ra, leadDays: 7 });
  await ok("POST", `/purchase/rfqs/${rfq.id}/responses`, { supplierId: s.id, lineId: rdoc.lines[1].lineId, rate: rb, leadDays: 10 });
}
const g = (await ok("GET", `/purchase/rfqs/${rfq.id}`)).grid;
show("rfq baskets", g.baskets.map((x: any) => `${x.supplier} ${x.total} complete=${x.complete}`));
const pick = g.rows.map((r: any) => ({ lineId: r.lineId, responseId: r.cheapestId }));
await ok("POST", `/purchase/rfqs/${rfq.id}/award`, { awards: pick });
const made = await ok("POST", `/purchase/rfqs/${rfq.id}/convert`, { date: today });
show("rfq orders (cheapest per line)", made.orders.map((o: any) => `${o.number} ${o.total}`));

// 5. Payment hold stops a payment: pick a supplier bill that is still open
let target: { supplierId: string; billId: string } | null = null;
for (const sp of suppliers) {
  const open = await ok("GET", `/bill-receipts/open?kind=payable&partyId=${sp.id}`);
  const [bill] = open.bills;
  if (bill) {
    const [row] = await q(sql`select id from purchase_bills where voucher_id = ${bill.voucherId}`);
    if (row) { target = { supplierId: sp.id, billId: row.id }; break; }
  }
}
if (target) {
  await owner.db.execute(sql`update purchase_bills set payment_hold = true, hold_reason = 'walk' where id = ${target.billId}`);
  const cash = accounts.find((x: any) => x.key === "cash").id;
  const body = { type: "payment", date: today, lines: [{ accountId: target.supplierId, debit: "100" }, { accountId: cash, credit: "100" }] };
  const refused = await call("POST", "/vouchers", body);
  const allowed = await call("POST", "/vouchers", { ...body, overrideHold: { reason: "Walk-through approval" } });
  show("payment hold", { refused: [refused.status, refused.body.error], withApproverReason: allowed.status });
} else show("payment hold", "no open supplier bill in the seeded data");

await app.close();
await conn.close();
await owner.close();
