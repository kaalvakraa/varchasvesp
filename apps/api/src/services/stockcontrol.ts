import { and, desc, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, money, restockRow } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { dayBefore, stockSummary } from "./inventory.js";
import { activeLandedCharges } from "./purchasing.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

// ---- C21: the valuation method ----------------------------------------------------------------

/**
 * Changes how stock is valued. Allowed only while there is no stock history, and the company row is locked first so a receipt posted at the
 * same moment (which takes a shared lock on the same row) either lands before the check, and blocks the change, or waits until it is done.
 * Every change is written to the policy log with the reason given.
 */
export async function changeValuationMethod(tx: Tx, actor: Actor, input: { companyId?: string | undefined; method: "average" | "fifo"; reason?: string | undefined }) {
  const company = await resolveCompany(tx, input.companyId);
  const [locked] = await tx.select().from(tables.companies).where(eq(tables.companies.id, company.id)).for("update");
  if (!locked) throw notFound("company_not_found");
  if (input.method === locked.valuationMethod) return { method: input.method, changed: false };
  const reason = input.reason?.trim() ?? "";
  if (reason.length < 3) throw badRequest("reason_required");
  const [history] = await tx.select({ id: tables.stockLedger.id }).from(tables.stockLedger).where(eq(tables.stockLedger.companyId, company.id)).limit(1);
  if (history) throw conflict("valuation_method_locked");
  await tx.update(tables.companies).set({ valuationMethod: input.method }).where(eq(tables.companies.id, company.id));
  await tx.insert(tables.valuationPolicyLog).values({ tenantId: actor.tenantId, companyId: company.id, fromMethod: locked.valuationMethod, toMethod: input.method, reason, userId: actor.userId });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "company", entityId: company.id, before: { valuationMethod: locked.valuationMethod }, after: { valuationMethod: input.method, reason }, ip: actor.ip });
  return { method: input.method, changed: true };
}

export async function valuationLog(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = await tx.select({ log: tables.valuationPolicyLog, by: tables.users.name }).from(tables.valuationPolicyLog)
    .leftJoin(tables.users, eq(tables.users.id, tables.valuationPolicyLog.userId))
    .where(eq(tables.valuationPolicyLog.companyId, company.id)).orderBy(desc(tables.valuationPolicyLog.at)).limit(50);
  return rows.map((r) => ({ id: r.log.id, from: r.log.fromMethod, to: r.log.toMethod, reason: r.log.reason, by: r.by, at: r.log.at }));
}

// ---- C22: landed charges that no bill carries, and where the register moved ------------------------

/** Landed charges (of receipts not cancelled) with no purchase bill linked to them, up to a date. These are costs in the register that the books may not have yet. */
export async function unlinkedLandedCharges(tx: Tx, companyId: string, asOf: string) {
  const rows = (await activeLandedCharges(tx, companyId)).filter((r) => !r.charge.billId && !r.charge.voucherId && r.date <= asOf);
  const total = rows.reduce((t, r) => t.plus(r.charge.netAmount), dec(0));
  return {
    count: rows.length, total: money(total),
    items: rows.map((r) => ({ chargeId: r.charge.id, receipt: r.number, date: r.date, description: r.charge.description, sourceDocument: r.charge.sourceDocument, netAmount: r.charge.netAmount })),
  };
}

/** Marks a landed charge as carried by a purchase bill (the freight bill, or the supplier's bill that includes it) or by the journal voucher it was booked with, or clears the link. */
export async function linkChargeToBill(tx: Tx, actor: Actor, chargeId: string, link: { billId?: string | null | undefined; voucherId?: string | null | undefined }) {
  const billId = link.billId ?? null, voucherId = link.voucherId ?? null;
  if (billId && voucherId) throw badRequest("link_one_document");
  const [charge] = await tx.select().from(tables.goodsReceiptLandedCharges).where(eq(tables.goodsReceiptLandedCharges.id, chargeId)).for("update");
  if (!charge) throw notFound();
  if (billId) {
    const [bill] = await tx.select({ id: tables.purchaseBills.id, companyId: tables.purchaseBills.companyId, status: tables.purchaseBills.status }).from(tables.purchaseBills).where(eq(tables.purchaseBills.id, billId));
    if (!bill || bill.companyId !== charge.companyId) throw badRequest("unknown_bill");
    if (bill.status === "cancelled") throw conflict("bill_cancelled");
  }
  if (voucherId) {
    const [v] = await tx.select({ companyId: tables.vouchers.companyId, status: tables.vouchers.status }).from(tables.vouchers).where(eq(tables.vouchers.id, voucherId));
    if (!v || v.companyId !== charge.companyId) throw badRequest("unknown_voucher");
    if (v.status === "cancelled") throw conflict("voucher_cancelled");
  }
  await tx.update(tables.goodsReceiptLandedCharges).set({ billId, voucherId }).where(eq(tables.goodsReceiptLandedCharges.id, chargeId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "goods_receipt", entityId: charge.receiptId, before: { chargeBill: charge.billId, chargeVoucher: charge.voucherId }, after: { chargeId, chargeBill: billId, chargeVoucher: voucherId }, ip: actor.ip });
  return { chargeId, billId, voucherId };
}

/**
 * Where the stock register moved since the last closing-stock journal (or since books began), by item and warehouse. The GL stock figure
 * only moves when a journal is posted, so these changes are the difference to explain. Negative stock and stock with no value are flagged
 * even when they did not move.
 */
export async function reconciliationItems(tx: Tx, companyId: string | undefined, asOf: string) {
  const company = await resolveCompany(tx, companyId);
  const [last] = await tx.select({ date: tables.vouchers.date, at: tables.vouchers.createdAt }).from(tables.vouchers)
    .where(and(eq(tables.vouchers.companyId, company.id), eq(tables.vouchers.type, "journal"), sql`${tables.vouchers.status} <> 'cancelled'`, sql`${tables.vouchers.narration} like 'Stock register reconciliation as of %'`, sql`${tables.vouchers.date} <= ${asOf}::date`))
    .orderBy(desc(tables.vouchers.date), desc(tables.vouchers.createdAt)).limit(1);
  const since = last?.date ?? dayBefore(company.booksBeginOn);
  // The register as it stood when the last close was posted: a receipt dated before it but entered after it shows up as a change.
  const [now, then] = await Promise.all([stockSummary(tx, company, asOf), stockSummary(tx, company, since, undefined, false, last ? new Date(last.at.getTime() + 1).toISOString() : undefined)]);
  type Cell = { itemId: string; item: string; sku: string | null; warehouseId: string; warehouse: string; qty: string; value: string };
  const flatten = (s: Awaited<ReturnType<typeof stockSummary>>) => {
    const m = new Map<string, Cell>();
    for (const r of s.rows) for (const w of r.warehouses) m.set(`${r.itemId}|${w.warehouseId}`, { itemId: r.itemId, item: r.name, sku: r.sku, warehouseId: w.warehouseId, warehouse: w.name, qty: w.qty, value: w.value });
    return m;
  };
  const a = flatten(now), b = flatten(then);
  const keys = new Set([...a.keys(), ...b.keys()]);
  const rows = [...keys].map((k) => {
    const cur = a.get(k), old = b.get(k), base = cur ?? old!;
    const valueNow = dec(cur?.value ?? 0), valueThen = dec(old?.value ?? 0);
    const flags: string[] = [];
    if (dec(cur?.qty ?? 0).lt(0)) flags.push("negative_stock");
    if (dec(cur?.qty ?? 0).gt(0) && !valueNow.gt(0)) flags.push("no_value");
    const change = valueNow.minus(valueThen);
    if (!change.isZero()) flags.push("changed");
    return { itemId: base.itemId, item: base.item, sku: base.sku, warehouseId: base.warehouseId, warehouse: base.warehouse, qtyNow: dec(cur?.qty ?? 0).toFixed(4), valueThen: money(valueThen), valueNow: money(valueNow), change: money(change), flags };
  }).filter((r) => r.flags.length).sort((x, y) => dec(y.change).abs().comparedTo(dec(x.change).abs()));
  const explained = rows.reduce((t, r) => t.plus(r.change), dec(0));
  return { asOf, since, explained: money(explained), count: rows.length, rows: rows.slice(0, 300) };
}

// ---- C45: what to order -----------------------------------------------------------------------------

const SOLD = ["sales_invoice", "delivery_note", "pos_bill"];
const RETURNED = ["credit_note", "delivery_return", "pos_return"];

/**
 * What to reorder and why. Uses sales over the trailing window (net of returns), stock free to sell (on hand less quality hold and less what
 * is set aside for orders), goods on approved purchase orders, the item's lead time, and the last cost it was bought at including freight.
 * Items are grouped by the supplier they were last bought from, so one order per supplier can be started from the list.
 */
export async function restockSuggestions(tx: Tx, companyId: string | undefined, opts: { asOf: string; coverDays: number; windowDays: number }) {
  const company = await resolveCompany(tx, companyId);
  const from = new Date(Date.parse(`${opts.asOf}T00:00:00Z`) - (opts.windowDays - 1) * 86_400_000).toISOString().slice(0, 10);
  const stock = await stockSummary(tx, company, opts.asOf, undefined, true);
  const sold = await tx.execute<{ item_id: string; qty: string }>(sql`
    select l.item_id::text as item_id,
      (coalesce(sum(case when l.source_type = any(${`{${SOLD.join(",")}}`}::text[]) then l.qty_out else 0 end), 0)
       - coalesce(sum(case when l.source_type = any(${`{${RETURNED.join(",")}}`}::text[]) then l.qty_in else 0 end), 0))::text as qty
    from stock_ledger l
    where l.company_id = ${company.id} and not l.is_reversal and l.date between ${from}::date and ${opts.asOf}::date
      and not exists (select 1 from stock_ledger r where r.is_reversal and r.source_type = l.source_type and r.source_id = l.source_id)
    group by l.item_id`);
  const soldBy = new Map([...sold].map((r) => [r.item_id, dec(r.qty)]));
  const last = await tx.execute<{ item_id: string; cost: string; supplier_id: string; supplier: string }>(sql`
    select distinct on (l.item_id) l.item_id::text as item_id, (l.rate + l.landed_cost_per_unit)::text as cost, r.supplier_id::text as supplier_id, a.name as supplier
    from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id join accounts a on a.id = r.supplier_id
    where r.company_id = ${company.id} and r.status <> 'cancelled'
    order by l.item_id, r.date desc, r.created_at desc`);
  const lastBy = new Map([...last].map((r) => [r.item_id, r]));
  const items = new Map((await tx.select().from(tables.items).where(eq(tables.items.companyId, company.id))).map((i) => [i.id, i]));
  const rows = [];
  for (const r of stock.rows) {
    const item = items.get(r.itemId);
    if (!item || item.archived) continue;
    const onHand = dec(r.qty).minus(r.heldQty ?? 0);
    const buy = lastBy.get(r.itemId);
    const unitCost = buy?.cost ?? item.purchaseRate;
    const row = restockRow({
      onHand, reserved: r.reservedQty ?? 0, incoming: r.incomingQty ?? 0, soldInWindow: soldBy.get(r.itemId) ?? 0, windowDays: opts.windowDays,
      coverDays: opts.coverDays, leadDays: item.leadTimeDays, reorderLevel: item.reorderLevel, reorderQty: item.reorderQty, unitCost,
    });
    if (row.reason === "none") continue;
    const reason = row.reason === "velocity"
      ? `Sells about ${row.perDay} a day. ${dec(row.free).toFixed(0)} free to sell and ${dec(r.incomingQty ?? 0).toFixed(0)} on order against ${dec(row.target).toFixed(0)} needed for the next ${opts.coverDays + item.leadTimeDays} days.`
      : `Nothing sold in the last ${opts.windowDays} days, and ${dec(row.position).toFixed(0)} free or on order is at or below the reorder level of ${dec(item.reorderLevel ?? 0).toFixed(0)}.`;
    rows.push({
      itemId: r.itemId, name: r.name, sku: r.sku, supplierId: buy?.supplier_id ?? null, supplier: buy?.supplier ?? null,
      onHand: onHand.toFixed(4), reserved: r.reservedQty ?? "0.0000", incoming: r.incomingQty ?? "0.0000", soldInWindow: (soldBy.get(r.itemId) ?? dec(0)).toFixed(4),
      perDay: row.perDay, qty: row.qty, reasonCode: row.reason, reason, unitCost: dec(unitCost).toFixed(4), cashNeeded: row.cashNeeded,
    });
  }
  rows.sort((x, y) => dec(y.cashNeeded).comparedTo(x.cashNeeded));
  const suppliers = new Map<string, { supplierId: string | null; supplier: string | null; lines: number; cash: ReturnType<typeof dec> }>();
  for (const r of rows) {
    const k = r.supplierId ?? "none";
    const cur = suppliers.get(k) ?? { supplierId: r.supplierId, supplier: r.supplier, lines: 0, cash: dec(0) };
    cur.lines += 1; cur.cash = cur.cash.plus(r.cashNeeded);
    suppliers.set(k, cur);
  }
  return {
    asOf: opts.asOf, coverDays: opts.coverDays, windowDays: opts.windowDays, rows,
    totalCash: money(rows.reduce((t, r) => t.plus(r.cashNeeded), dec(0))),
    bySupplier: [...suppliers.values()].map((s) => ({ supplierId: s.supplierId, supplier: s.supplier, lines: s.lines, cash: money(s.cash) })),
  };
}
