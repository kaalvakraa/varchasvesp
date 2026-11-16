import { and, asc, eq, inArray } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { notFound } from "../lib/errors.js";

export interface TimelineEntry {
  at: string;
  kind: string;
  /** A short code the screen translates ("order_created", "reserved", "challan_posted" ...). */
  code: string;
  qty?: string | null;
  reason?: string | null;
  ref?: string | null;
  amount?: string | null;
  by: string | null;
  lineId?: string | null;
  previousPromisedOn?: string | null;
  promisedOn?: string | null;
  invoiceRef?: string | null;
  source?: string;
  lineRef?: string;
}

/**
 * Everything that happened to one sales order, oldest first: the order itself, credit decisions, stock set aside and released, pick lists,
 * and the challans and invoices made against it. Built from the order's own records, the reservation events and the audit log, so it
 * only ever shows what was actually done and by whom.
 */
export async function orderTimeline(tx: Tx, orderId: string) {
  const [o] = await tx.select().from(tables.salesOrders).where(eq(tables.salesOrders.id, orderId));
  if (!o) throw notFound();

  const users = new Map((await tx.select({ id: tables.users.id, name: tables.users.name }).from(tables.users)).map((u) => [u.id, u.name]));
  const who = (id: string | null | undefined) => (id ? users.get(id) ?? null : null);
  const entries: TimelineEntry[] = [];

  entries.push({ at: o.createdAt.toISOString(), kind: "order", code: "order_created", ref: o.number, amount: o.total, by: who(o.createdBy) });
  if (o.creditOverrideReason) entries.push({ at: o.createdAt.toISOString(), kind: "credit", code: "credit_override", reason: o.creditOverrideReason, by: who(o.creditOverrideBy) });

  const events = await tx.select().from(tables.reservationEvents).where(eq(tables.reservationEvents.orderId, orderId)).orderBy(asc(tables.reservationEvents.at));
  for (const e of events) entries.push({ at: e.at.toISOString(), kind: e.kind.startsWith("credit") ? "credit" : e.kind.startsWith("line_") ? "order" : "stock", code: e.kind, qty: e.qty, reason: e.reason, by: who(e.actorId) });

  const lists = await tx.select().from(tables.pickLists).where(eq(tables.pickLists.orderId, orderId));
  for (const l of lists) {
    entries.push({ at: l.createdAt.toISOString(), kind: "pick", code: "pick_list_created", ref: l.number, by: who(l.createdBy) });
    if (l.completedAt) entries.push({ at: l.completedAt.toISOString(), kind: "pick", code: l.acceptedShort ? "pick_list_done_short" : "pick_list_done", ref: l.number, by: null });
    if (l.status === "cancelled") entries.push({ at: l.createdAt.toISOString(), kind: "pick", code: "pick_list_cancelled", ref: l.number, by: null });
  }
  if (lists.length) {
    const audits = await tx.select().from(tables.auditLog).where(and(eq(tables.auditLog.entity, "pick_list"), inArray(tables.auditLog.entityId, lists.map((l) => l.id))));
    for (const a of audits) {
      if (a.action !== "cancel") continue;
      const list = lists.find((l) => l.id === a.entityId);
      entries.push({ at: a.at.toISOString(), kind: "pick", code: "pick_list_cancelled", ref: list?.number ?? null, by: who(a.userId) });
    }
  }

  const notes = await tx.select().from(tables.deliveryNotes).where(eq(tables.deliveryNotes.orderId, orderId));
  for (const n of notes) {
    entries.push({ at: n.createdAt.toISOString(), kind: "dispatch", code: "challan_posted", ref: n.number, by: null });
    if (n.status === "cancelled") entries.push({ at: n.createdAt.toISOString(), kind: "dispatch", code: "challan_cancelled", ref: n.number, by: null });
  }
  const invoices = await tx.select().from(tables.salesInvoices).where(eq(tables.salesInvoices.orderId, orderId));
  for (const i of invoices) entries.push({ at: i.createdAt.toISOString(), kind: "invoice", code: i.status === "cancelled" ? "invoice_cancelled" : "invoice_posted", ref: i.number, amount: i.total, by: who(i.createdBy) });
  const invoiceVoucherIds = invoices.flatMap((i) => i.voucherId ? [i.voucherId] : []);
  if (invoiceVoucherIds.length) {
    const receipts = await tx.select({ allocation: tables.billAllocations, voucher: tables.vouchers })
      .from(tables.billAllocations).innerJoin(tables.vouchers, eq(tables.vouchers.id, tables.billAllocations.voucherId))
      .where(and(inArray(tables.billAllocations.billVoucherId, invoiceVoucherIds), eq(tables.vouchers.type, "receipt")));
    for (const { allocation, voucher } of receipts) {
      const invoiceRef = invoices.find((i) => i.voucherId === allocation.billVoucherId)?.number ?? null;
      entries.push({ at: voucher.createdAt.toISOString(), kind: "receipt", code: "receipt_allocated", ref: voucher.number, invoiceRef, amount: allocation.amount, by: who(voucher.createdBy) });
      if (voucher.status === "cancelled" && voucher.cancelledAt) entries.push({ at: voucher.cancelledAt.toISOString(), kind: "receipt", code: "receipt_cancelled", ref: voucher.number, invoiceRef, amount: allocation.amount, reason: voucher.cancelReason, by: who(voucher.cancelledBy) });
    }
  }

  const own = await tx.select().from(tables.auditLog).where(and(eq(tables.auditLog.entity, "sales_order"), eq(tables.auditLog.entityId, orderId)));
  for (const a of own) {
    type Schedule = { lineId: string; lineRef?: string; promisedOn: string; source: string; poLineId: string | null; qty: string };
    const after = (a.after ?? {}) as { status?: string; promise?: { lineId: string; lineRef?: string; promisedOn: string; note?: string | null } };
    const before = (a.before ?? {}) as { promise?: { promisedOn?: string | null } };
    if (after.promise) entries.push({ at: a.at.toISOString(), kind: "promise", code: "promise_changed", lineId: after.promise.lineId, lineRef: after.promise.lineRef ?? after.promise.lineId,
      previousPromisedOn: before.promise?.promisedOn ?? null, promisedOn: after.promise.promisedOn, reason: after.promise.note ?? null, by: who(a.userId) });
    const oldSchedule = ((a.before ?? {}) as { promiseSchedule?: Schedule[] }).promiseSchedule ?? [];
    const newSchedule = ((a.after ?? {}) as { promiseSchedule?: Schedule[] }).promiseSchedule;
    if (newSchedule) {
      const key = (s: Schedule) => `${s.lineId}:${s.source}:${s.poLineId ?? ""}`;
      const old = new Map(oldSchedule.map((s) => [key(s), s])), next = new Map(newSchedule.map((s) => [key(s), s]));
      for (const k of new Set([...old.keys(), ...next.keys()])) {
        const prev = old.get(k), current = next.get(k);
        if (JSON.stringify(prev) === JSON.stringify(current)) continue;
        entries.push({ at: a.at.toISOString(), kind: "promise", code: "promise_changed", lineId: (current ?? prev)!.lineId,
          lineRef: (current ?? prev)!.lineRef ?? (current ?? prev)!.lineId,
          previousPromisedOn: prev?.promisedOn ?? null, promisedOn: current?.promisedOn ?? null, qty: current?.qty ?? "0.0000", source: (current ?? prev)!.source, by: who(a.userId) });
      }
    }
    if ((a.action === "update" || a.action === "cancel") && (after.status === "closed" || after.status === "cancelled")) entries.push({ at: a.at.toISOString(), kind: "order", code: `order_${after.status}`, by: who(a.userId) });
  }

  // Equal times keep the order they were made in; the sort is stable.
  entries.sort((x, y) => x.at.localeCompare(y.at));
  return { orderId, number: o.number, status: o.status, creditHold: o.creditHold, deliverBy: o.deliverBy, entries };
}
