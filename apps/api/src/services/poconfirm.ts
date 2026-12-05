import { asc, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { currentEta, daysLate, dec, money } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { autoEmit } from "./comms.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

async function openOrder(tx: Tx, orderId: string) {
  const [po] = await tx.select().from(tables.purchaseOrders).where(eq(tables.purchaseOrders.id, orderId)).for("update");
  if (!po) throw notFound();
  if (po.status !== "open" && po.status !== "partial") throw conflict("order_not_open");
  return po;
}

async function logChange(tx: Tx, actor: Actor, orderId: string, kind: "expected" | "confirmed" | "promised", oldOn: string | null, newOn: string | null, reason?: string | undefined) {
  if (oldOn === newOn) return;
  await tx.insert(tables.purchaseOrderEtaChanges).values({ tenantId: actor.tenantId, orderId, kind, oldOn, newOn, reason: reason?.trim().slice(0, 200) || null, by: actor.userId, at: new Date() });
}

/**
 * Records the date a supplier has confirmed for an open purchase order, or clears it. Availability counts incoming goods on this date
 * in place of the expected date, and an order past its expected date still counts while a confirmed date stands.
 */
export async function setConfirmedDate(tx: Tx, actor: Actor, orderId: string, confirmedOn: string | null) {
  const po = await openOrder(tx, orderId);
  await tx.update(tables.purchaseOrders).set({ confirmedOn }).where(eq(tables.purchaseOrders.id, orderId));
  await logChange(tx, actor, orderId, "confirmed", po.confirmedOn, confirmedOn);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "purchase_order", entityId: orderId, before: { confirmedOn: po.confirmedOn }, after: { confirmedOn }, ip: actor.ip });
  return { id: orderId, confirmedOn };
}

/**
 * The supplier has acknowledged the order: their reference, the date they confirmed and, if they gave one, the date they promised delivery by.
 * An order that is waiting for approval cannot be confirmed.
 */
export async function confirmPurchaseOrder(tx: Tx, actor: Actor, orderId: string, b: { supplierRef?: string | undefined; confirmedOn?: string | undefined; promisedOn?: string | undefined }) {
  const po = await openOrder(tx, orderId);
  if (po.approvalStatus !== "approved") throw conflict("order_not_approved");
  const ref = b.supplierRef?.trim();
  if (!ref && !b.confirmedOn) throw badRequest("confirmation_needs_reference_or_date");
  if (b.confirmedOn && b.confirmedOn < po.date) throw badRequest("confirmed_before_order");
  if (b.promisedOn && b.promisedOn < po.date) throw badRequest("promised_before_order");
  await tx.update(tables.purchaseOrders).set({
    supplierRef: ref || po.supplierRef, confirmedOn: b.confirmedOn ?? po.confirmedOn, promisedOn: b.promisedOn ?? po.promisedOn, confirmedBy: actor.userId, confirmedAt: new Date(),
  }).where(eq(tables.purchaseOrders.id, orderId));
  await logChange(tx, actor, orderId, "confirmed", po.confirmedOn, b.confirmedOn ?? po.confirmedOn, "Supplier confirmed");
  await logChange(tx, actor, orderId, "promised", po.promisedOn, b.promisedOn ?? po.promisedOn, "Supplier confirmed");
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "purchase_order", entityId: orderId, after: { confirmed: true, supplierRef: ref, confirmedOn: b.confirmedOn, promisedOn: b.promisedOn }, ip: actor.ip });
  const date = b.promisedOn ?? po.promisedOn ?? b.confirmedOn ?? po.confirmedOn ?? po.expectedOn;
  await autoEmit(tx, actor, "supplier_order", {
    event: "supplier_confirmation", accountId: po.supplierId, params: { date: date ?? "to be confirmed", number: po.number },
    channels: ["whatsapp"], dedupeKey: `supplier-confirmed:${po.id}:${date ?? "none"}`,
  });
  return { id: orderId, supplierRef: ref || po.supplierRef, confirmedOn: b.confirmedOn ?? po.confirmedOn, promisedOn: b.promisedOn ?? po.promisedOn };
}

/** The date an open order is expected has moved: the supplier's revised date (default), or our own expected date. A reason is required and each change is kept. */
export async function reviseEta(tx: Tx, actor: Actor, orderId: string, b: { newDate: string; reason: string; kind?: "expected" | "confirmed" | undefined }) {
  const po = await openOrder(tx, orderId);
  if (b.reason.trim().length < 3) throw badRequest("reason_required");
  if (b.newDate < po.date) throw badRequest("eta_before_order");
  const kind = b.kind ?? "confirmed";
  if (kind === "expected") {
    await tx.update(tables.purchaseOrders).set({ expectedOn: b.newDate }).where(eq(tables.purchaseOrders.id, orderId));
    await logChange(tx, actor, orderId, "expected", po.expectedOn, b.newDate, b.reason);
  } else {
    await tx.update(tables.purchaseOrders).set({ confirmedOn: b.newDate }).where(eq(tables.purchaseOrders.id, orderId));
    await logChange(tx, actor, orderId, "confirmed", po.confirmedOn ?? po.expectedOn, b.newDate, b.reason);
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "purchase_order", entityId: orderId, after: { eta: b.newDate, kind, reason: b.reason }, ip: actor.ip });
  return { id: orderId, eta: b.newDate };
}

export async function etaHistory(tx: Tx, orderId: string) {
  const [po] = await tx.select({ id: tables.purchaseOrders.id }).from(tables.purchaseOrders).where(eq(tables.purchaseOrders.id, orderId));
  if (!po) throw notFound();
  const rows = await tx.select({ c: tables.purchaseOrderEtaChanges, by: tables.users.name }).from(tables.purchaseOrderEtaChanges)
    .leftJoin(tables.users, eq(tables.users.id, tables.purchaseOrderEtaChanges.by)).where(eq(tables.purchaseOrderEtaChanges.orderId, orderId)).orderBy(asc(tables.purchaseOrderEtaChanges.at), asc(tables.purchaseOrderEtaChanges.kind));
  return rows.map((r) => ({ kind: r.c.kind, from: r.c.oldOn, to: r.c.newOn, reason: r.c.reason, by: r.by, at: r.c.at.toISOString() }));
}

/**
 * Open, approved orders whose date has passed with goods still to come, worst first. The date is the supplier's confirmed one when there is one, otherwise the
 * one we asked for. An order with no date at all is not counted: nobody has said when it is due.
 */
export async function lateOrders(tx: Tx, asOf: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = [...await tx.execute<{ id: string; number: string; supplier_id: string; supplier: string; expected_on: string | null; confirmed_on: string | null; open_qty: string; open_value: string; revisions: number }>(sql`
    select o.id, o.number, o.supplier_id, a.name as supplier, o.expected_on::text, o.confirmed_on::text,
      coalesce(sum(greatest(l.qty - l.received_qty, 0)), 0)::text as open_qty, coalesce(sum(greatest(l.qty - l.received_qty, 0) * l.rate), 0)::text as open_value,
      (select count(*)::int from purchase_order_eta_changes c where c.order_id = o.id) as revisions
    from purchase_orders o join accounts a on a.id = o.supplier_id join purchase_order_lines l on l.order_id = o.id
    where o.company_id = ${company.id} and o.status in ('open', 'partial') and o.approval_status = 'approved' and coalesce(o.confirmed_on, o.expected_on) < ${asOf}::date
    group by o.id, a.name having coalesce(sum(greatest(l.qty - l.received_qty, 0)), 0) > 0`)];
  return rows.map((r) => {
    const eta = currentEta(r.expected_on, r.confirmed_on)!;
    return { orderId: r.id, number: r.number, supplierId: r.supplier_id, supplier: r.supplier, expectedOn: r.expected_on, confirmedOn: r.confirmed_on, eta, daysLate: daysLate(eta, asOf)!, openQty: dec(r.open_qty).toFixed(4), openValue: money(r.open_value), revisions: r.revisions };
  }).sort((a, b) => b.daysLate - a.daysLate || a.number.localeCompare(b.number));
}

/** Count of late orders, for the dashboard alert and the period close. */
export async function lateOrderCount(tx: Tx, companyId: string, asOf: string) {
  const [r] = await tx.execute<{ n: number }>(sql`
    select count(distinct o.id)::int as n from purchase_orders o join purchase_order_lines l on l.order_id = o.id
    where o.company_id = ${companyId} and o.status in ('open', 'partial') and o.approval_status = 'approved' and coalesce(o.confirmed_on, o.expected_on) < ${asOf}::date and l.qty > l.received_qty`);
  return r!.n;
}

