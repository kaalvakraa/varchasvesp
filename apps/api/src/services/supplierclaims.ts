import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { SUPPLIER_CLAIM_DAYS, addDaysToDate, businessDate, claimValue, dec, lineGstRate, money, supplierClaimState } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { createPurchaseReturn } from "./purchasing.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

type ReceiptLineFacts = { id: string; itemId: string; rate: string; shortQty: string; damagedQty: string };

async function gstRates(tx: Tx, itemIds: string[], rates: Map<string, string>, date: string) {
  const items = itemIds.length ? await tx.select().from(tables.items).where(inArray(tables.items.id, [...new Set(itemIds)])) : [];
  return new Map(items.map((it) => [it.id, lineGstRate(it, { qty: "1", rate: rates.get(it.id) ?? "0" }, date)]));
}

/**
 * Goods that came short or damaged are chased from the supplier: one claim per receipt line and kind, with the quantity, what it is worth with GST, an owner
 * (whoever received the goods) and a deadline. The same facts go into the gate's exception list. Called when a receipt is posted.
 */
export async function recordReceiptClaims(tx: Tx, actor: Actor, receipt: { id: string; companyId: string; supplierId: string; date: string }, lines: ReceiptLineFacts[]) {
  const withTrouble = lines.filter((l) => dec(l.shortQty).gt(0) || dec(l.damagedQty).gt(0));
  if (!withTrouble.length) return;
  const rateByItem = new Map(withTrouble.map((l) => [l.itemId, l.rate]));
  const gst = await gstRates(tx, withTrouble.map((l) => l.itemId), rateByItem, receipt.date);
  const deadline = addDaysToDate(receipt.date, SUPPLIER_CLAIM_DAYS);
  for (const l of withTrouble) {
    for (const [kind, qty] of [["short", l.shortQty], ["damaged", l.damagedQty]] as const) {
      if (!dec(qty).gt(0)) continue;
      await tx.insert(tables.supplierClaims).values({
        tenantId: actor.tenantId, companyId: receipt.companyId, receiptId: receipt.id, receiptLineId: l.id, supplierId: receipt.supplierId, kind,
        qty: dec(qty).toFixed(4), value: claimValue(qty, l.rate, gst.get(l.itemId) ?? "0"), ownerId: actor.userId, deadline,
      });
      await tx.insert(tables.goodsReceiptExceptions).values({ tenantId: actor.tenantId, receiptId: receipt.id, lineId: l.id, kind, itemId: l.itemId, qty: dec(qty).toFixed(4), by: actor.userId });
    }
  }
}

/** Goods accepted and then sent back before billing: the quantity is added to the line's "returned" claim. */
export async function recordReturnClaim(tx: Tx, actor: Actor, receipt: { id: string; companyId: string; supplierId: string; date: string }, line: { id: string; itemId: string; rate: string }, qty: string) {
  const gst = (await gstRates(tx, [line.itemId], new Map([[line.itemId, line.rate]]), receipt.date)).get(line.itemId) ?? "0";
  const add = claimValue(qty, line.rate, gst);
  const [existing] = await tx.select().from(tables.supplierClaims).where(and(eq(tables.supplierClaims.receiptLineId, line.id), eq(tables.supplierClaims.kind, "returned"))).for("update");
  if (existing) {
    await tx.update(tables.supplierClaims).set({ qty: dec(existing.qty).plus(qty).toFixed(4), value: money(dec(existing.value).plus(add)), updatedAt: new Date(), ...(existing.status === "open" ? {} : { status: "open", settledOn: null }) }).where(eq(tables.supplierClaims.id, existing.id));
    return;
  }
  await tx.insert(tables.supplierClaims).values({
    tenantId: actor.tenantId, companyId: receipt.companyId, receiptId: receipt.id, receiptLineId: line.id, supplierId: receipt.supplierId, kind: "returned",
    qty: dec(qty).toFixed(4), value: add, ownerId: actor.userId, deadline: addDaysToDate(businessDate(), SUPPLIER_CLAIM_DAYS),
  });
}

/** A cancelled receipt owes nothing: its open claims go. A claim that already has a debit note cannot be here, because a billed receipt cannot be cancelled. */
export async function dropReceiptClaims(tx: Tx, receiptId: string) {
  await tx.delete(tables.supplierClaims).where(eq(tables.supplierClaims.receiptId, receiptId));
}

export async function listClaims(tx: Tx, q: { status?: "open" | "settled" | "waived" | undefined; supplierId?: string | undefined; companyId?: string | undefined }, today = businessDate()) {
  const company = await resolveCompany(tx, q.companyId);
  const rows = await tx.select({
    claim: tables.supplierClaims, supplier: tables.accounts.name, receipt: tables.goodsReceipts.number, receiptDate: tables.goodsReceipts.date,
    item: tables.items.name, owner: tables.users.name, debitNote: tables.purchaseReturns.number,
  }).from(tables.supplierClaims)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.supplierClaims.supplierId))
    .innerJoin(tables.goodsReceipts, eq(tables.goodsReceipts.id, tables.supplierClaims.receiptId))
    .innerJoin(tables.goodsReceiptLines, eq(tables.goodsReceiptLines.id, tables.supplierClaims.receiptLineId))
    .innerJoin(tables.items, eq(tables.items.id, tables.goodsReceiptLines.itemId))
    .leftJoin(tables.users, eq(tables.users.id, tables.supplierClaims.ownerId))
    .leftJoin(tables.purchaseReturns, eq(tables.purchaseReturns.id, tables.supplierClaims.debitNoteId))
    .where(and(eq(tables.supplierClaims.companyId, company.id), q.status ? eq(tables.supplierClaims.status, q.status) : undefined, q.supplierId ? eq(tables.supplierClaims.supplierId, q.supplierId) : undefined))
    .orderBy(tables.supplierClaims.deadline, desc(tables.supplierClaims.createdAt)).limit(500);
  const claims = rows.map((r) => ({
    id: r.claim.id, supplierId: r.claim.supplierId, supplier: r.supplier, receipt: r.receipt, receiptDate: r.receiptDate, item: r.item, kind: r.claim.kind, qty: dec(r.claim.qty).toFixed(0),
    value: r.claim.value, status: r.claim.status, state: supplierClaimState(r.claim.status, r.claim.deadline, today), deadline: r.claim.deadline, owner: r.owner, ownerId: r.claim.ownerId,
    debitNote: r.debitNote, settledOn: r.claim.settledOn, note: r.claim.note,
  }));
  const open = claims.filter((c) => c.status === "open");
  return {
    claims,
    open: { count: open.length, value: money(open.reduce((t, c) => t.plus(c.value), dec(0))), overdue: open.filter((c) => c.state === "overdue").length },
  };
}

async function loadClaim(tx: Tx, id: string) {
  const [c] = await tx.select().from(tables.supplierClaims).where(eq(tables.supplierClaims.id, id)).for("update");
  if (!c) throw notFound();
  if (c.status !== "open") throw conflict("claim_closed");
  return c;
}

/** Hand the claim to someone to chase. */
export async function setClaimOwner(tx: Tx, actor: Actor, id: string, ownerId: string | null) {
  const c = await loadClaim(tx, id);
  if (ownerId) {
    const [m] = await tx.select({ id: tables.memberships.userId }).from(tables.memberships).where(and(eq(tables.memberships.userId, ownerId), eq(tables.memberships.tenantId, actor.tenantId)));
    if (!m) throw badRequest("unknown_owner");
  }
  await tx.update(tables.supplierClaims).set({ ownerId, updatedAt: new Date() }).where(eq(tables.supplierClaims.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "supplier_claim", entityId: id, before: { ownerId: c.ownerId }, after: { ownerId }, ip: actor.ip });
}

/** The supplier has made good: by a credit note we hold (linked if given) or by replacing the goods. */
export async function settleClaim(tx: Tx, actor: Actor, id: string, b: { note?: string | undefined; debitNoteId?: string | undefined; settledOn?: string | undefined }) {
  const c = await loadClaim(tx, id);
  if (b.debitNoteId) {
    const [r] = await tx.select({ supplierId: tables.purchaseReturns.supplierId, status: tables.purchaseReturns.status }).from(tables.purchaseReturns).where(eq(tables.purchaseReturns.id, b.debitNoteId));
    if (!r || r.supplierId !== c.supplierId || r.status !== "posted") throw badRequest("unknown_debit_note");
  }
  const settledOn = b.settledOn ?? businessDate();
  await tx.update(tables.supplierClaims).set({ status: "settled", settledOn, debitNoteId: b.debitNoteId ?? c.debitNoteId, note: b.note?.trim() || c.note, updatedAt: new Date() }).where(eq(tables.supplierClaims.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "supplier_claim", entityId: id, after: { status: "settled", settledOn, debitNoteId: b.debitNoteId }, ip: actor.ip });
}

/** Giving up on a claim is a write-off of what the supplier owed us, so it needs a reason (and the approve right, checked by the route). */
export async function waiveClaim(tx: Tx, actor: Actor, id: string, reason: string) {
  const c = await loadClaim(tx, id);
  if (reason.trim().length < 3) throw badRequest("reason_required");
  await tx.update(tables.supplierClaims).set({ status: "waived", settledOn: businessDate(), note: reason.trim(), updatedAt: new Date() }).where(eq(tables.supplierClaims.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "supplier_claim", entityId: id, before: { status: c.status, value: c.value }, after: { status: "waived", reason: reason.trim() }, ip: actor.ip });
}

/**
 * Raises the debit note for a short or damaged claim against the bill that billed those goods, for the claimed quantity, and settles the claim with it.
 * Needs a posted bill carrying the receipt line; a claim for goods not yet billed has nothing to debit yet.
 */
export async function debitNoteForClaim(tx: Tx, actor: Actor, id: string, b: { date: string; billId?: string | undefined }) {
  const c = await loadClaim(tx, id);
  if (c.kind === "returned") throw badRequest("claim_needs_goods_debit_note");
  const bills = await tx.select({ line: tables.purchaseBillLines, bill: tables.purchaseBills }).from(tables.purchaseBillLines)
    .innerJoin(tables.purchaseBills, eq(tables.purchaseBills.id, tables.purchaseBillLines.billId))
    .where(and(eq(tables.purchaseBillLines.receiptLineId, c.receiptLineId), eq(tables.purchaseBills.status, "posted"), b.billId ? eq(tables.purchaseBills.id, b.billId) : undefined))
    .orderBy(tables.purchaseBills.date);
  const hit = bills[0];
  if (!hit) throw conflict("claim_not_billed");
  const r = await createPurchaseReturn(tx, actor, {
    billId: hit.bill.id, date: b.date, reason: `Claim on receipt: ${c.kind} goods`, kind: c.kind === "short" ? "shortage" : "damaged", lines: [{ billLineId: hit.line.id, qty: dec(c.qty).toFixed(4) }],
  });
  await tx.update(tables.supplierClaims).set({ status: "settled", settledOn: b.date, debitNoteId: r.purchaseReturn.id, updatedAt: new Date() }).where(eq(tables.supplierClaims.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "supplier_claim", entityId: id, after: { status: "settled", debitNote: r.purchaseReturn.number }, ip: actor.ip });
  return { debitNoteId: r.purchaseReturn.id, number: r.purchaseReturn.number };
}

/**
 * A debit note that takes back (or writes off) the goods a claim is about, in full, settles that claim. The note's kind says which claim it answers: a shortage note the
 * "short" claim, a damaged note the "damaged" claim, a goods return the "returned" claim. A note for less than the claim leaves it open, since the supplier still owes the rest.
 */
export async function settleClaimsFromDebitNote(tx: Tx, actor: Actor, note: { id: string; date: string }, kind: "goods" | "shortage" | "damaged", lines: { receiptLineId: string | null; qty: string }[]) {
  const want = kind === "shortage" ? "short" : kind === "damaged" ? "damaged" : "returned";
  const byLine = new Map<string, ReturnType<typeof dec>>();
  for (const l of lines) if (l.receiptLineId) byLine.set(l.receiptLineId, (byLine.get(l.receiptLineId) ?? dec(0)).plus(l.qty));
  for (const [receiptLineId, qty] of byLine) {
    const [c] = await tx.select().from(tables.supplierClaims)
      .where(and(eq(tables.supplierClaims.receiptLineId, receiptLineId), eq(tables.supplierClaims.kind, want), eq(tables.supplierClaims.status, "open"))).for("update");
    if (!c || qty.lt(c.qty)) continue;
    await tx.update(tables.supplierClaims).set({ status: "settled", settledOn: note.date, debitNoteId: note.id, updatedAt: new Date() }).where(eq(tables.supplierClaims.id, c.id));
    await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "supplier_claim", entityId: c.id, after: { status: "settled", by: "debit_note", debitNoteId: note.id }, ip: actor.ip });
  }
}

/** A cancelled debit note no longer answers the claim it settled: that claim is open again. */
export async function reopenClaimsOfDebitNote(tx: Tx, actor: Actor, debitNoteId: string) {
  const rows = await tx.update(tables.supplierClaims).set({ status: "open", settledOn: null, debitNoteId: null, updatedAt: new Date() })
    .where(and(eq(tables.supplierClaims.debitNoteId, debitNoteId), eq(tables.supplierClaims.status, "settled"))).returning({ id: tables.supplierClaims.id });
  for (const r of rows) await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "supplier_claim", entityId: r.id, after: { status: "open", reason: "debit_note_cancelled" }, ip: actor.ip });
}

/** Open claims past their deadline, for the dashboard and the period close. */
export async function overdueClaimCount(tx: Tx, companyId: string, today: string) {
  const [r] = await tx.execute<{ n: number }>(sql`select count(*)::int as n from supplier_claims where company_id = ${companyId} and status = 'open' and deadline < ${today}::date`);
  return r!.n;
}
