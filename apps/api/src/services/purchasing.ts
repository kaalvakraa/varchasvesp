import { and, asc, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { LandedCostError, allocateCharge, businessDate, computeInvoiceTax, dec, lineGstRate, money, supplierMinimumVerdict, withinApprovalLimit, type InvoiceTax, type LandedBasis, type TaxContext } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { findOrCreateOnce } from "../lib/singleton.js";
import { badRequest, conflict, forbidden, notFound } from "../lib/errors.js";
import { assertPeriodOpen, cancelVoucher, fiscalYearForDate, postVoucher, resolveCompany } from "./accounting.js";
import { resolvePostingAccountIds } from "./ledgerparameters.js";
import { rebuildLots } from "./lots.js";
import { currentRate, documentNumber, ensureInventory, postMoves, reverseMoves, stockPositions, type Move } from "./inventory.js";
import { normalizeSerials, registerSerials, removeReceiptSerials } from "./serials.js";
import { checkBill } from "./billmatch.js";
import { dropReceiptClaims, recordReceiptClaims, recordReturnClaim, reopenClaimsOfDebitNote, settleClaimsFromDebitNote } from "./supplierclaims.js";
import { dueFromTerms, expectedFromLead, profileDefaults } from "./supplierprofile.js";
import { autoEmit } from "./comms.js";

export const PURCHASE_SERIES = {
  order: { docType: "purchase_order", name: "Purchase orders", pattern: "PO/{FY}/{SEQ:5}" },
  receipt: { docType: "goods_receipt", name: "Goods receipts", pattern: "GRN/{FY}/{SEQ:5}" },
  bill: { docType: "purchase_bill", name: "Purchase bills", pattern: "PB/{FY}/{SEQ:5}" },
  debitNote: { docType: "debit_note", name: "Debit notes", pattern: "DN/{FY}/{SEQ:5}" },
  selfInvoice: { docType: "rcm_self_invoice", name: "Self-invoices (RCM)", pattern: "RCM/{FY}/{SEQ:5}" },
};

/** Rule 47A time limit: a reverse-charge self-invoice must be raised within 30 days of receipt of the supply. */
export const RCM_SELF_INVOICE_DAYS = 30;

interface Actor { tenantId: string; userId: string; ip?: string | undefined }
type Company = Awaited<ReturnType<typeof resolveCompany>>;

export interface PriceLine {
  itemId: string;
  qty: string;
  rate: string;
  discount?: string | undefined;
  gstRate?: string | undefined;
  cessRate?: string | undefined;
  description?: string | undefined;
}

const q4 = (v: string | number | ReturnType<typeof dec>) => dec(v).toDecimalPlaces(4).toFixed(4);

// ---- shared helpers -----------------------------------------------------------------------------

/** The supplier must be a ledger under Sundry Creditors (or a sub-group of it). */
async function loadSupplier(tx: Tx, companyId: string, supplierId: string) {
  const [row] = await tx
    .select({ account: tables.accounts, groupKey: tables.accountGroups.key, parentKey: sql<string | null>`(select g2.key from account_groups g2 where g2.id = ${tables.accountGroups.parentId})` })
    .from(tables.accounts)
    .innerJoin(tables.accountGroups, eq(tables.accountGroups.id, tables.accounts.groupId))
    .where(eq(tables.accounts.id, supplierId));
  if (!row || row.account.companyId !== companyId) throw badRequest("unknown_supplier");
  if (row.groupKey !== "sundry_creditors" && row.parentKey !== "sundry_creditors") throw badRequest("not_a_supplier");
  if (row.account.archived) throw badRequest("account_archived");
  return row.account;
}

async function loadBranch(tx: Tx, companyId: string, branchId?: string) {
  const rows = await tx.select().from(tables.branches)
    .where(and(eq(tables.branches.companyId, companyId), branchId ? eq(tables.branches.id, branchId) : eq(tables.branches.isHeadOffice, true)))
    .limit(1);
  if (!rows[0]) throw badRequest("unknown_branch");
  return rows[0];
}

/** Purchases: the supplier's state against our branch's state decides CGST+SGST or IGST. */
function purchaseContext(supplier: { stateCode: string | null }, branch: { stateCode: string }, reverseCharge = false): TaxContext {
  return { supplierState: supplier.stateCode ?? branch.stateCode, placeOfSupply: branch.stateCode, reverseCharge };
}

/** Lines with their item; the GST rate is the line's own, or the item's (by price per piece for apparel and footwear). */
async function priceLines<L extends PriceLine>(tx: Tx, companyId: string, lines: L[], date: string) {
  if (!lines.length) throw badRequest("no_lines");
  const ids = [...new Set(lines.map((l) => l.itemId))];
  const its = await tx.select().from(tables.items).where(inArray(tables.items.id, ids));
  return lines.map((l) => {
    const it = its.find((i) => i.id === l.itemId);
    if (!it || it.companyId !== companyId) throw badRequest("unknown_item");
    if (it.archived) throw badRequest("item_archived");
    if (!dec(l.qty).gt(0)) throw badRequest("qty_must_be_positive");
    return { ...l, item: it, gstRate: l.gstRate ?? lineGstRate(it, l, date), cessRate: l.cessRate ?? it.cessRate, discount: l.discount ?? "0" };
  });
}

const taxFields = (t: { taxableValue: string; cgst: string; sgst: string; utgst: string; igst: string; cess: string; total?: string }) => ({
  taxable: t.taxableValue, cgst: t.cgst, sgst: t.sgst, utgst: t.utgst, igst: t.igst, cess: t.cess,
});

const TAX_KEYS = ["cgst", "sgst", "utgst", "igst", "cess"] as const;

/**
 * GL lines for a purchase (direction "in") or a purchase return (direction "out").
 * Purchase: Dr Purchases + Dr input GST, Cr supplier. Under reverse charge the tax is also
 * credited to output GST (we owe it to the government, not the supplier).
 */
async function purchaseGlLines(tx: Tx, companyId: string, supplierId: string, tax: InvoiceTax, reverseCharge: boolean, direction: "in" | "out", priceVariance = "0") {
  const dr = direction === "in" ? "debit" : "credit";
  const cr = direction === "in" ? "credit" : "debit";
  const purchaseKey = direction === "in" ? "purchases" : "purchase_returns";
  const postingKeys = [purchaseKey];
  // A return: what the supplier is debited above the lot cost of the goods (below it when negative) goes to Purchase Price Variance,
  // so the purchases side is credited at the lot cost (QA-B-010).
  const variance = dec(priceVariance);
  if (!variance.isZero()) postingKeys.push("purchase_price_variance");
  for (const key of TAX_KEYS) {
    if (dec(tax[key]).isZero()) continue;
    postingKeys.push(`input_${key}`);
    if (reverseCharge) postingKeys.push(`output_${key}`);
  }
  const ro = dec(tax.roundOff);
  if (!ro.isZero()) postingKeys.push("round_off");
  const accounts = await resolvePostingAccountIds(tx, companyId, postingKeys);
  const lines: { accountId: string; debit?: string; credit?: string }[] = [];
  const atCost = dec(tax.taxableValue).minus(variance);
  if (!atCost.isZero() || variance.isZero()) lines.push({ accountId: accounts[purchaseKey]!, [dr]: money(atCost) });
  if (!variance.isZero()) {
    const ppv = accounts.purchase_price_variance!;
    lines.push(variance.gt(0) === (direction === "out") ? { accountId: ppv, credit: money(variance.abs()) } : { accountId: ppv, debit: money(variance.abs()) });
  }
  for (const k of TAX_KEYS) {
    if (dec(tax[k]).isZero()) continue;
    lines.push({ accountId: accounts[`input_${k}`]!, [dr]: tax[k] });
    if (reverseCharge) lines.push({ accountId: accounts[`output_${k}`]!, [cr]: tax[k] });
  }
  if (!ro.isZero()) {
    const roundOff = accounts.round_off!;
    lines.push(ro.gt(0) === (direction === "in") ? { accountId: roundOff, debit: money(ro.abs()) } : { accountId: roundOff, credit: money(ro.abs()) });
  }
  lines.push({ accountId: supplierId, [cr]: tax.grandTotal });
  return lines;
}

async function defaultWarehouse(tx: Tx, company: Company) {
  await ensureInventory(tx, company.tenantId, company.id);
  const [w] = await tx.select().from(tables.warehouses)
    .where(and(eq(tables.warehouses.companyId, company.id), eq(tables.warehouses.archived, false), eq(tables.warehouses.qualityHold, false)))
    .orderBy(sql`${tables.warehouses.isDefault} desc`, asc(tables.warehouses.createdAt))
    .limit(1);
  return w!.id;
}

async function refreshOrderStatus(tx: Tx, orderId: string) {
  const [o] = await tx.select().from(tables.purchaseOrders).where(eq(tables.purchaseOrders.id, orderId));
  if (!o || o.status === "cancelled" || o.status === "closed") return;
  const lines = await tx.select().from(tables.purchaseOrderLines).where(eq(tables.purchaseOrderLines.orderId, orderId));
  const all = lines.every((l) => dec(l.receivedQty).gte(l.qty));
  const some = lines.some((l) => dec(l.receivedQty).gt(0));
  await tx.update(tables.purchaseOrders).set({ status: all ? "received" : some ? "partial" : "open" }).where(eq(tables.purchaseOrders.id, orderId));
}

// ---- purchase orders ----------------------------------------------------------------------------

export interface OrderInput { companyId?: string | undefined; branchId?: string | undefined; supplierId: string; date: string; expectedOn?: string | undefined; narration?: string | undefined; quoteId?: string | undefined; lines: PriceLine[] }

/** The most a role may approve on one order, or null when the role has no limit of its own. */
export async function roleApprovalLimit(tx: Tx, companyId: string, role: string | null) {
  if (!role) return null;
  const [r] = await tx.select({ limit: tables.purchaseApprovalLimits.limitAmount }).from(tables.purchaseApprovalLimits)
    .where(and(eq(tables.purchaseApprovalLimits.companyId, companyId), eq(tables.purchaseApprovalLimits.roleKey, role)));
  return r?.limit ?? null;
}

/**
 * The most this person may approve on one order: the limit set for them personally when there is one (it replaces the limit of their role, whether higher or
 * lower), otherwise the limit of their role, otherwise none.
 */
export async function approvalLimitFor(tx: Tx, companyId: string, userId: string, role: string | null) {
  const [mine] = await tx.select({ limit: tables.purchaseUserApprovalLimits.limitAmount }).from(tables.purchaseUserApprovalLimits)
    .where(and(eq(tables.purchaseUserApprovalLimits.companyId, companyId), eq(tables.purchaseUserApprovalLimits.userId, userId)));
  return mine ? mine.limit : roleApprovalLimit(tx, companyId, role);
}

/** The limits set for single people, for the settings screen. */
export async function userApprovalLimits(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = await tx.select({ userId: tables.purchaseUserApprovalLimits.userId, limit: tables.purchaseUserApprovalLimits.limitAmount, name: tables.users.name })
    .from(tables.purchaseUserApprovalLimits).innerJoin(tables.users, eq(tables.users.id, tables.purchaseUserApprovalLimits.userId))
    .where(eq(tables.purchaseUserApprovalLimits.companyId, company.id)).orderBy(asc(tables.users.name));
  return rows.map((r) => ({ userId: r.userId, name: r.name, limit: r.limit }));
}

/** Sets the most one person may approve on one order, overriding their role's limit; null removes it, and they fall back to their role's. The person must belong to this business. */
export async function setUserApprovalLimit(tx: Tx, actor: Actor, userId: string, limit: string | null) {
  const company = await resolveCompany(tx);
  const [m] = await tx.select({ userId: tables.memberships.userId }).from(tables.memberships).where(and(eq(tables.memberships.userId, userId), eq(tables.memberships.tenantId, actor.tenantId)));
  if (!m) throw badRequest("unknown_user");
  const [before] = await tx.select({ limit: tables.purchaseUserApprovalLimits.limitAmount }).from(tables.purchaseUserApprovalLimits)
    .where(and(eq(tables.purchaseUserApprovalLimits.companyId, company.id), eq(tables.purchaseUserApprovalLimits.userId, userId)));
  if (limit === null) {
    await tx.delete(tables.purchaseUserApprovalLimits).where(and(eq(tables.purchaseUserApprovalLimits.companyId, company.id), eq(tables.purchaseUserApprovalLimits.userId, userId)));
  } else {
    await tx.insert(tables.purchaseUserApprovalLimits).values({ tenantId: actor.tenantId, companyId: company.id, userId, limitAmount: money(limit), updatedBy: actor.userId })
      .onConflictDoUpdate({ target: [tables.purchaseUserApprovalLimits.companyId, tables.purchaseUserApprovalLimits.userId], set: { limitAmount: money(limit), updatedBy: actor.userId, updatedAt: new Date() } });
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "purchase_user_approval_limit", entityId: userId, before: { limit: before?.limit ?? null }, after: { limit: limit === null ? null : money(limit) }, ip: actor.ip });
  return { userId, limit: limit === null ? null : money(limit) };
}

export async function createPurchaseOrder(tx: Tx, actor: Actor, input: OrderInput, canApprove = true, role: string | null = null) {
  const company = await resolveCompany(tx, input.companyId);
  const supplier = await loadSupplier(tx, company.id, input.supplierId);
  const branch = await loadBranch(tx, company.id, input.branchId);
  // A delivery date before the order date would show the order as late from the day it was raised.
  if (input.expectedOn && input.expectedOn < input.date) throw badRequest("expected_before_order_date");
  const lines = await priceLines(tx, company.id, input.lines, input.date);
  const tax = computeInvoiceTax(lines, purchaseContext(supplier, branch));
  const profile = await profileDefaults(tx, company.id, supplier.id);
  if (profile?.moq && dec(profile.moq).gt(0) && new Set(lines.map((l) => l.item.uomId)).size > 1) throw badRequest("supplier_minimum_mixed_units");
  const minimum = supplierMinimumVerdict({ netValue: tax.taxableValue, quantity: lines.reduce((sum, l) => sum.plus(l.qty), dec(0)), minValue: profile?.minOrderValue ?? null, minQuantity: profile?.moq ?? null });
  if (!minimum.allowed) throw badRequest("supplier_minimum_not_met", `Supplier minimum not met: net value short ${minimum.valueShort}, quantity short ${minimum.quantityShort}`);
  const number = await documentNumber(tx, actor, company, input.date, PURCHASE_SERIES.order);
  // An order above the company's limit waits for someone with the purchase approve right, unless that is who raised it. Someone who can approve is held to
  // the limit set for their own role too: above it, the order waits for someone else.
  const roleLimit = canApprove ? await approvalLimitFor(tx, company.id, actor.userId, role) : null;
  const pending = (!canApprove && company.purchaseApprovalLimit !== null && dec(tax.grandTotal).gt(company.purchaseApprovalLimit)) || (canApprove && !withinApprovalLimit(tax.grandTotal, roleLimit));
  // When the buyer gives no date, the supplier's usual lead time sets one.
  const [order] = await tx.insert(tables.purchaseOrders).values({
    approvalStatus: pending ? "pending" : "approved", approvedBy: pending ? null : actor.userId, approvedAt: pending ? null : new Date(),
    tenantId: actor.tenantId, companyId: company.id, branchId: branch.id, supplierId: supplier.id, number, date: input.date,
    expectedOn: input.expectedOn ?? expectedFromLead(input.date, profile?.leadDays), quoteId: input.quoteId ?? null, supplyKind: tax.supplyKind, narration: input.narration ?? null, ...taxFields(tax), total: tax.grandTotal, createdBy: actor.userId,
  }).returning();
  await tx.insert(tables.purchaseOrderLines).values(lines.map((l, i) => ({
    tenantId: actor.tenantId, orderId: order!.id, lineNo: i + 1, itemId: l.itemId, description: l.description ?? null,
    qty: q4(l.qty), rate: l.rate, discount: money(l.discount), gstRate: l.gstRate, cessRate: l.cessRate, ...taxFields(tax.lines[i]!), total: tax.lines[i]!.total,
  })));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "purchase_order", entityId: order!.id, after: { number, supplier: supplier.name, total: tax.grandTotal, approval: pending ? "pending" : "approved" }, ip: actor.ip });
  if (!pending) await notifySupplierOrder(tx, actor, order!);
  return order!;
}

/** Approves or rejects an order that is waiting. A rejected order is cancelled; nothing could have been received on it. */
export async function decidePurchaseOrder(tx: Tx, actor: Actor, orderId: string, decision: "approve" | "reject", note?: string, role: string | null = null) {
  const [o] = await tx.select().from(tables.purchaseOrders).where(eq(tables.purchaseOrders.id, orderId)).for("update");
  if (!o) throw notFound();
  if (o.approvalStatus !== "pending") throw conflict("order_not_waiting");
  if (decision === "reject" && !note?.trim()) throw badRequest("reason_required");
  if (decision === "approve" && !withinApprovalLimit(o.total, await approvalLimitFor(tx, o.companyId, actor.userId, role))) throw forbidden("above_your_approval_limit");
  await tx.update(tables.purchaseOrders).set({
    approvalStatus: decision === "approve" ? "approved" : "rejected", approvedBy: actor.userId, approvedAt: new Date(), approvalNote: note?.trim().slice(0, 200) || null,
    ...(decision === "reject" ? { status: "cancelled" } : {}),
  }).where(eq(tables.purchaseOrders.id, orderId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: decision === "approve" ? "update" : "cancel", entity: "purchase_order", entityId: orderId, after: { approval: decision, note: note?.trim() }, ip: actor.ip });
  if (decision === "approve") await notifySupplierOrder(tx, actor, o);
}

async function notifySupplierOrder(tx: Tx, actor: Actor, order: typeof tables.purchaseOrders.$inferSelect) {
  await autoEmit(tx, actor, "supplier_order", {
    event: "supplier_order", accountId: order.supplierId, channels: ["whatsapp"], dedupeKey: `supplier-order:${order.id}`,
    params: { number: order.number, date: order.expectedOn ?? "a date to be confirmed" },
  });
}

/** Goods cannot be received or billed on an order that is waiting for approval or was rejected. */
export function assertOrderApproved(o: { approvalStatus: string }) {
  if (o.approvalStatus !== "approved") throw conflict("order_not_approved");
}

export async function purchaseApprovalLimit(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  return { limit: company.purchaseApprovalLimit };
}

/** Sets the value above which a purchase order needs approval; null removes the limit. */
export async function setPurchaseApprovalLimit(tx: Tx, actor: Actor, limit: string | null) {
  const company = await resolveCompany(tx);
  await tx.update(tables.companies).set({ purchaseApprovalLimit: limit === null ? null : money(limit) }).where(eq(tables.companies.id, company.id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "purchase_approval_limit", entityId: company.id, before: { limit: company.purchaseApprovalLimit }, after: { limit }, ip: actor.ip });
  return { limit: limit === null ? null : money(limit) };
}

/** The limits set per role, for the settings screen. */
export async function roleApprovalLimits(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = await tx.select().from(tables.purchaseApprovalLimits).where(eq(tables.purchaseApprovalLimits.companyId, company.id)).orderBy(asc(tables.purchaseApprovalLimits.roleKey));
  return rows.map((r) => ({ role: r.roleKey, limit: r.limitAmount }));
}

/** Sets the most a role may approve on one order; null removes it. The role must exist in this business. */
export async function setRoleApprovalLimit(tx: Tx, actor: Actor, roleKey: string, limit: string | null) {
  const company = await resolveCompany(tx);
  const [role] = await tx.select({ id: tables.roles.id }).from(tables.roles).where(and(eq(tables.roles.tenantId, actor.tenantId), eq(tables.roles.key, roleKey)));
  if (!role) throw badRequest("unknown_role");
  if (limit === null) {
    await tx.delete(tables.purchaseApprovalLimits).where(and(eq(tables.purchaseApprovalLimits.companyId, company.id), eq(tables.purchaseApprovalLimits.roleKey, roleKey)));
  } else {
    await tx.insert(tables.purchaseApprovalLimits).values({ tenantId: actor.tenantId, companyId: company.id, roleKey, limitAmount: money(limit), updatedBy: actor.userId })
      .onConflictDoUpdate({ target: [tables.purchaseApprovalLimits.companyId, tables.purchaseApprovalLimits.roleKey], set: { limitAmount: money(limit), updatedBy: actor.userId, updatedAt: new Date() } });
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "purchase_approval_limit", entityId: company.id, after: { role: roleKey, limit }, ip: actor.ip });
  return { role: roleKey, limit: limit === null ? null : money(limit) };
}

export async function setOrderStatus(tx: Tx, actor: Actor, orderId: string, status: "closed" | "cancelled") {
  const [o] = await tx.select().from(tables.purchaseOrders).where(eq(tables.purchaseOrders.id, orderId)).for("update");
  if (!o) throw notFound();
  if (o.status === "cancelled" || o.status === "closed") throw conflict("order_not_open");
  if (status === "cancelled") {
    const [received] = await tx.select({ id: tables.purchaseOrderLines.id }).from(tables.purchaseOrderLines)
      .where(and(eq(tables.purchaseOrderLines.orderId, orderId), sql`${tables.purchaseOrderLines.receivedQty} > 0 or ${tables.purchaseOrderLines.billedQty} > 0`)).limit(1);
    if (received) throw conflict("order_has_receipts");
  }
  await tx.update(tables.purchaseOrders).set({ status }).where(eq(tables.purchaseOrders.id, orderId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: status === "cancelled" ? "cancel" : "update", entity: "purchase_order", entityId: orderId, after: { status }, ip: actor.ip });
}

// ---- goods receipts -----------------------------------------------------------------------------

export interface ReceiptInput {
  companyId?: string | undefined; supplierId: string; orderId?: string | undefined; warehouseId?: string | undefined;
  date: string; supplierChallan?: string | undefined; narration?: string | undefined;
  transporter?: string | undefined; lrNumber?: string | undefined; lrDate?: string | undefined;
  landedCharges?: { description: string; sourceDocument: string; grossAmount: string; recoverableGst?: string | undefined; allocationBasis: LandedBasis; allocations?: { lineIndex: number; amount: string }[] | undefined }[] | undefined;
  /** Goods at the gate that are not on the order at all; recorded, not received. */
  exceptions?: { kind: "not_on_order"; itemId: string; qty: string; note?: string | undefined }[] | undefined;
  /** mrp: the printed price for the piece; the item's MRP is set to it (labels print it). qty is what is accepted into stock; challanQty what the challan said; short, damaged and hold what did not go into stock (hold waits in the Quality hold warehouse for inspection). */
  lines: { itemId: string; qty: string; rate?: string | undefined; landedCostPerUnit?: string | undefined; landedCostNote?: string | undefined; mrp?: string | undefined; orderLineId?: string | undefined; batchNo?: string | undefined; expiry?: string | undefined; saleRate?: string | undefined; challanQty?: string | undefined; short?: string | undefined; damaged?: string | undefined; defectCode?: string | undefined; hold?: string | undefined; serials?: string[] | undefined; acceptOver?: boolean | undefined; substituteNote?: string | undefined }[];
}

/**
 * `canApprove` is whether the person has the purchase approve right: only they may accept more than was ordered, or a different item in place of the one ordered.
 */
export async function createGoodsReceipt(tx: Tx, actor: Actor, input: ReceiptInput, canApprove = true) {
  const company = await resolveCompany(tx, input.companyId);
  const supplier = await loadSupplier(tx, company.id, input.supplierId);
  const profile = await profileDefaults(tx, company.id, supplier.id);
  const warehouseId = input.warehouseId ?? profile?.defaultWarehouseId ?? (await defaultWarehouse(tx, company));
  if (!input.lines.length) throw badRequest("no_lines");
  // A batch that has expired before the day it is received is almost always a mistyped date.
  if (input.lines.some((l) => l.expiry && l.expiry < input.date)) throw badRequest("expiry_before_date");

  let orderLines: (typeof tables.purchaseOrderLines.$inferSelect)[] = [];
  const sourceIds = input.lines.flatMap((l) => l.orderLineId ? [l.orderLineId] : []);
  if (new Set(sourceIds).size !== sourceIds.length) throw badRequest("duplicate_source_line");
  if (input.orderId) {
    const [o] = await tx.select().from(tables.purchaseOrders).where(eq(tables.purchaseOrders.id, input.orderId)).for("update");
    if (!o || o.companyId !== company.id) throw badRequest("unknown_order");
    if (o.supplierId !== supplier.id) throw badRequest("order_supplier_mismatch");
    if (o.status === "cancelled" || o.status === "closed") throw conflict("order_not_open");
    assertOrderApproved(o);
    orderLines = await tx.select().from(tables.purchaseOrderLines).where(eq(tables.purchaseOrderLines.orderId, o.id)).for("update");
  }

  const prepared = input.lines.map((l) => {
    const hold = dec(l.hold ?? 0), short = dec(l.short ?? 0), damaged = dec(l.damaged ?? 0);
    if (l.defectCode && !damaged.gt(0)) throw badRequest("defect_code_without_damage");
    if (dec(l.qty).lt(0) || hold.lt(0) || short.lt(0) || damaged.lt(0)) throw badRequest("qty_must_be_positive");
    if (!dec(l.qty).plus(hold).gt(0)) throw badRequest("qty_must_be_positive");
    const challan = l.challanQty ? dec(l.challanQty) : dec(l.qty).plus(hold).plus(short).plus(damaged);
    if (!challan.eq(dec(l.qty).plus(hold).plus(short).plus(damaged))) throw badRequest("challan_mismatch");
    // A receipt that names an order is received against it, so every line has to say which order line it
    // answers. Without the link `ol` is undefined and each check below quietly steps aside: more than was
    // ordered is taken in, a substitute passes without a note or an approver, and the order line's
    // received_qty never moves, so the order still reads as nothing received and stays open. Goods that are
    // genuinely not on the order belong in `exceptions`, which records them without receiving them.
    if (input.orderId && !l.orderLineId) throw badRequest("order_line_required");
    const ol = l.orderLineId ? orderLines.find((x) => x.id === l.orderLineId) : undefined;
    if (l.orderLineId && !ol) throw badRequest("unknown_order_line");
    // A different item in place of the one ordered is a substitute: it needs a note and someone with the approve right.
    const substitute = !!(ol && ol.itemId !== l.itemId);
    if (substitute) {
      if (!l.substituteNote?.trim()) throw badRequest("order_line_item_mismatch");
      if (!canApprove) throw forbidden("substitute_needs_approval");
    }
    // More than was ordered is refused unless the line says it is accepted, by someone with the approve right.
    const open = ol ? dec(ol.qty).minus(ol.receivedQty) : dec(0);
    const incoming = dec(l.qty).plus(hold);
    let over = dec(0);
    if (ol && incoming.gt(open)) {
      if (!l.acceptOver) throw badRequest("over_receipt");
      if (!canApprove) throw forbidden("over_receipt_needs_approval");
      over = incoming.minus(open.gt(0) ? open : 0);
    }
    // Cost per unit net of discount (GST is claimed as input credit, so it isn't part of cost).
    const rate = l.rate ?? (ol ? dec(ol.taxable).div(ol.qty).toDecimalPlaces(4).toFixed(4) : undefined);
    if (rate === undefined) throw badRequest("rate_required");
    const landedCostPerUnit = l.landedCostPerUnit ?? "0";
    if (dec(landedCostPerUnit).gt(0) && !l.landedCostNote?.trim()) throw badRequest("landed_cost_source_required");
    return { ...l, rate, landedCostPerUnit, ol, holdQty: hold, shortQty: short, damagedQty: damaged, challan, substitute, over };
  });
  const strays = input.exceptions ?? [];
  if (strays.length) {
    const known = await tx.select({ id: tables.items.id }).from(tables.items).where(and(inArray(tables.items.id, strays.map((x) => x.itemId)), eq(tables.items.companyId, company.id)));
    if (known.length !== new Set(strays.map((x) => x.itemId)).size) throw badRequest("unknown_item");
    if (strays.some((x) => !dec(x.qty).gt(0))) throw badRequest("qty_must_be_positive");
  }
  const chargeAllocations: { chargeIndex: number; lineIndex: number; amount: string }[] = [];
  const landedCostByLine = prepared.map(() => dec(0));
  const itemMeta = new Map((await tx.select({ id: tables.items.id, weightG: tables.items.weightG, volumeCc: tables.items.volumeCc }).from(tables.items).where(inArray(tables.items.id, prepared.map((l) => l.itemId)))).map((m) => [m.id, m]));
  for (const [chargeIndex, charge] of (input.landedCharges ?? []).entries()) {
    const gross = dec(charge.grossAmount);
    const recoverableGst = dec(charge.recoverableGst ?? "0");
    const net = gross.minus(recoverableGst);
    if (!gross.gt(0) || recoverableGst.lt(0) || recoverableGst.gt(gross) || !net.gt(0)) throw badRequest("landed_cost_amount_invalid");
    const split = splitCharge(charge, net, prepared.map((l, i) => ({ index: i, qty: dec(l.qty).plus(l.holdQty), rate: l.rate, itemId: l.itemId })), itemMeta);
    for (const x of split) {
      landedCostByLine[x.key] = landedCostByLine[x.key]!.plus(x.amount);
      chargeAllocations.push({ chargeIndex, lineIndex: x.key, amount: x.amount });
    }
  }
  if (input.landedCharges?.length && prepared.some((line) => dec(line.landedCostPerUnit).gt(0))) throw badRequest("landed_cost_method_conflict");
  if (input.landedCharges?.length) {
    for (const [lineIndex, line] of prepared.entries()) {
      const qty = dec(line.qty).plus(line.holdQty);
      if (qty.gt(0)) line.landedCostPerUnit = landedCostByLine[lineIndex]!.div(qty).toDecimalPlaces(4).toFixed(4);
      if (dec(line.landedCostPerUnit).gt(0)) line.landedCostNote = "Landed cost allocation worksheet";
    }
  } else {
    for (const [lineIndex, line] of prepared.entries()) landedCostByLine[lineIndex] = dec(line.landedCostPerUnit).times(dec(line.qty).plus(line.holdQty));
  }
  const holdWarehouse = prepared.some((l) => l.holdQty.gt(0)) ? await qualityHoldWarehouse(tx, company) : null;
  // Items tracked by serial: the accepted pieces come in by name, one serial for each.
  const trackedIds = new Set((await tx.select({ id: tables.items.id }).from(tables.items).where(and(inArray(tables.items.id, prepared.map((l) => l.itemId)), eq(tables.items.trackSerials, true)))).map((x) => x.id));
  const serialLines = prepared.filter((l) => trackedIds.has(l.itemId) && dec(l.qty).gt(0)).map((l) => {
    const serials = normalizeSerials(l.serials);
    if (!serials.length) throw badRequest("serials_required");
    if (!dec(l.qty).isInteger() || serials.length !== dec(l.qty).toNumber()) throw badRequest("serials_count_mismatch");
    return { itemId: l.itemId, serials };
  });

  const number = await documentNumber(tx, actor, company, input.date, PURCHASE_SERIES.receipt);
  const [receipt] = await tx.insert(tables.goodsReceipts).values({
    tenantId: actor.tenantId, companyId: company.id, supplierId: supplier.id, orderId: input.orderId ?? null, warehouseId, number, date: input.date,
    supplierChallan: input.supplierChallan ?? null, narration: input.narration ?? null,
    transporter: input.transporter?.trim() || null, lrNumber: input.lrNumber?.trim() || null, lrDate: input.lrDate ?? null, createdBy: actor.userId,
  }).returning();
  const savedLines = await tx.insert(tables.goodsReceiptLines).values(prepared.map((l, i) => ({
    tenantId: actor.tenantId, receiptId: receipt!.id, lineNo: i + 1, itemId: l.itemId, orderLineId: l.orderLineId ?? null,
    qty: q4(l.qty), rate: l.rate, landedCostPerUnit: l.landedCostPerUnit, landedCostNote: l.landedCostNote?.trim() || null,
    mrp: l.mrp ? money(l.mrp) : null, batchNo: l.batchNo ?? null, expiry: l.expiry ?? null,
    challanQty: q4(l.challan), shortQty: q4(l.shortQty), damagedQty: q4(l.damagedQty), defectCode: l.defectCode ?? null, holdQty: q4(l.holdQty),
    landedTotal: money(landedCostByLine[i]!),
    orderedItemId: l.substitute ? l.ol!.itemId : null, substituteNote: l.substitute ? l.substituteNote!.trim().slice(0, 200) : null,
  }))).returning();
  // What was wrong at the gate: short and damaged pieces become claims on the supplier; over-delivery, substitutes and strays are listed with the receipt.
  await recordReceiptClaims(tx, actor, { id: receipt!.id, companyId: company.id, supplierId: supplier.id, date: input.date }, savedLines.map((sl) => ({ id: sl.id, itemId: sl.itemId, rate: sl.rate, shortQty: sl.shortQty, damagedQty: sl.damagedQty })));
  const affectedLines = savedLines.filter((line) => dec(line.shortQty).gt(0) || dec(line.damagedQty).gt(0)).length;
  if (affectedLines) await autoEmit(tx, actor, "supplier_order", {
    event: "supplier_shortage", accountId: supplier.id, params: { lines: String(affectedLines), number },
    channels: ["whatsapp"], dedupeKey: `supplier-shortage:${receipt!.id}`,
  });
  const gateRows = [
    ...prepared.flatMap((l, i) => [
      ...(l.over.gt(0) ? [{ kind: "over", lineId: savedLines[i]!.id, itemId: l.itemId, qty: q4(l.over), note: "Accepted over the order" }] : []),
      ...(l.substitute ? [{ kind: "substitute", lineId: savedLines[i]!.id, itemId: l.itemId, qty: q4(dec(l.qty).plus(l.holdQty)), note: l.substituteNote!.trim().slice(0, 200) }] : []),
    ]),
    ...strays.map((x) => ({ kind: x.kind, lineId: null as string | null, itemId: x.itemId, qty: q4(x.qty), note: x.note?.trim() || null })),
  ];
  if (gateRows.length) await tx.insert(tables.goodsReceiptExceptions).values(gateRows.map((g) => ({ tenantId: actor.tenantId, receiptId: receipt!.id, lineId: g.lineId, kind: g.kind, itemId: g.itemId, qty: g.qty, note: g.note, by: actor.userId })));
  if (input.landedCharges?.length) {
    const savedCharges = await tx.insert(tables.goodsReceiptLandedCharges).values(input.landedCharges.map((charge) => {
      const recoverableGst = dec(charge.recoverableGst ?? "0");
      return {
        tenantId: actor.tenantId, companyId: company.id, receiptId: receipt!.id,
        description: charge.description.trim(), sourceDocument: charge.sourceDocument.trim(),
        grossAmount: money(charge.grossAmount), recoverableGst: money(recoverableGst.toFixed(2)),
        netAmount: money(dec(charge.grossAmount).minus(recoverableGst).toFixed(2)), allocationBasis: charge.allocationBasis,
      };
    })).returning();
    const allocations = chargeAllocations.map((allocation) => ({
      tenantId: actor.tenantId, chargeId: savedCharges[allocation.chargeIndex]!.id,
      receiptLineId: savedLines[allocation.lineIndex]!.id, allocatedAmount: money(allocation.amount),
    }));
    await tx.insert(tables.goodsReceiptLandedAllocations).values(allocations);
  }
  // New MRPs go onto the items (old documents keep what they printed); each change is in the audit log.
  const mrps = new Map(prepared.filter((l) => l.mrp).map((l) => [l.itemId, money(l.mrp!)]));
  if (mrps.size) {
    const current = await tx.select({ id: tables.items.id, mrp: tables.items.mrp, companyId: tables.items.companyId }).from(tables.items).where(inArray(tables.items.id, [...mrps.keys()]));
    for (const it of current) {
      const mrp = mrps.get(it.id)!;
      if (it.companyId !== company.id || (it.mrp !== null && dec(it.mrp).eq(mrp))) continue;
      await tx.update(tables.items).set({ mrp }).where(eq(tables.items.id, it.id));
      await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "item", entityId: it.id, before: { mrp: it.mrp }, after: { mrp, receipt: number }, ip: actor.ip });
    }
  }
  // A sale rate on the line (from the margin bands, or typed) goes onto the item the same way; each change is in the audit log.
  const rates = new Map(prepared.filter((l) => l.saleRate).map((l) => [l.itemId, money(l.saleRate!)]));
  if (rates.size) {
    const current = await tx.select({ id: tables.items.id, saleRate: tables.items.saleRate, companyId: tables.items.companyId }).from(tables.items).where(inArray(tables.items.id, [...rates.keys()]));
    for (const it of current) {
      const saleRate = rates.get(it.id)!;
      if (it.companyId !== company.id || dec(it.saleRate).eq(saleRate)) continue;
      await tx.update(tables.items).set({ saleRate }).where(eq(tables.items.id, it.id));
      await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "item", entityId: it.id, before: { saleRate: it.saleRate }, after: { saleRate, receipt: number }, ip: actor.ip });
    }
  }
  const { warnings } = await postMoves(tx, actor, company, "grn", receipt!.id, prepared.map((l, i) => ({ l, i })).filter(({ l }) => dec(l.qty).gt(0)).map(({ l, i }) => ({
    itemId: l.itemId, warehouseId, date: input.date, qtyIn: q4(l.qty), rate: dec(l.rate).plus(l.landedCostPerUnit).toFixed(4), batchNo: l.batchNo, expiry: l.expiry, sourceLineId: savedLines[i]!.id,
  })));
  for (const sl of serialLines) await registerSerials(tx, actor, { itemId: sl.itemId, warehouseId, serials: sl.serials, date: input.date, source: { kind: "receipt", id: receipt!.id } });
  if (holdWarehouse) {
    await postMoves(tx, actor, company, "grn_hold", receipt!.id, prepared.map((l, i) => ({ l, i })).filter(({ l }) => l.holdQty.gt(0)).map(({ l, i }) => ({
      itemId: l.itemId, warehouseId: holdWarehouse, date: input.date, qtyIn: q4(l.holdQty), rate: dec(l.rate).plus(l.landedCostPerUnit).toFixed(4), batchNo: l.batchNo, expiry: l.expiry, sourceLineId: savedLines[i]!.id,
    })));
    // The stock lots were first built before the hold rows existed; rebuild them so each line's charge is shared between the two.
    await rebuildLots(tx, company, prepared.filter((l) => dec(l.qty).gt(0)).map((l) => ({ itemId: l.itemId, warehouseId })));
  }
  // Goods on hold are in the building, so they count against the order; short and damaged goods do not.
  for (const l of prepared) {
    if (l.ol) await tx.update(tables.purchaseOrderLines).set({ receivedQty: sql`${tables.purchaseOrderLines.receivedQty} + ${q4(dec(l.qty).plus(l.holdQty))}` }).where(eq(tables.purchaseOrderLines.id, l.ol.id));
  }
  if (input.orderId) await refreshOrderStatus(tx, input.orderId);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "goods_receipt", entityId: receipt!.id, after: {
    number, supplier: supplier.name, lines: prepared.length,
    landedCharges: (input.landedCharges ?? []).map((charge, chargeIndex) => ({
      description: charge.description.trim(), sourceDocument: charge.sourceDocument.trim(), grossAmount: money(charge.grossAmount),
      recoverableGst: money(charge.recoverableGst ?? "0"), netAmount: money(dec(charge.grossAmount).minus(charge.recoverableGst ?? "0").toFixed(2)),
      allocationBasis: charge.allocationBasis,
      allocations: chargeAllocations.filter((allocation) => allocation.chargeIndex === chargeIndex).map((allocation) => ({ lineNo: allocation.lineIndex + 1, amount: money(allocation.amount) })),
    })),
  }, ip: actor.ip });
  return { receipt: receipt!, warnings };
}

type ChargeInput = NonNullable<ReceiptInput["landedCharges"]>[number];
type ItemMeta = Map<string, { weightG: string | null; volumeCc: string | null }>;

/**
 * The split of one landed charge over the lines that carry it, worked out from the basis (weight and volume from the item master, net value
 * from the rate, units from the pieces). A split typed in by the caller is checked against it and refused if it differs. Lines with
 * nothing to carry (no pieces) take no share.
 */
function splitCharge(charge: ChargeInput, net: ReturnType<typeof dec>, lines: { index: number; qty: ReturnType<typeof dec>; rate: string; itemId: string }[], meta: ItemMeta) {
  const typed = charge.allocations ?? [];
  if (charge.allocationBasis === "direct" && typed.length === 0) throw badRequest("landed_cost_allocation_required");
  if (charge.allocationBasis === "direct" && typed.length !== 1) throw badRequest("landed_cost_direct_single_line");
  const seen = new Set<number>();
  let typedTotal = dec(0);
  for (const allocation of typed) {
    const line = lines.find((l) => l.index === allocation.lineIndex);
    if (!line || seen.has(allocation.lineIndex) || !dec(allocation.amount).gt(0) || !line.qty.gt(0)) throw badRequest("landed_cost_allocation_invalid");
    seen.add(allocation.lineIndex);
    typedTotal = typedTotal.plus(allocation.amount);
  }
  if (typed.length && !typedTotal.eq(net)) throw badRequest("landed_cost_allocation_mismatch");
  const targets = charge.allocationBasis === "direct" ? lines.filter((l) => l.index === typed[0]!.lineIndex) : lines.filter((l) => l.qty.gt(0));
  let computed: { key: number; amount: string }[];
  try {
    computed = allocateCharge(charge.allocationBasis, targets.map((l) => ({ key: l.index, qty: l.qty, rate: l.rate, weightG: meta.get(l.itemId)?.weightG ?? null, volumeCc: meta.get(l.itemId)?.volumeCc ?? null })), net);
  } catch (e) {
    if (e instanceof LandedCostError) throw badRequest(e.code);
    throw e;
  }
  const split = computed.filter((x) => dec(x.amount).gt(0));
  if (typed.length) {
    const typedByLine = new Map(typed.map((x) => [x.lineIndex, dec(x.amount)]));
    if (typedByLine.size !== split.length || split.some((x) => !typedByLine.get(x.key)?.eq(x.amount))) throw badRequest("landed_cost_allocation_differs");
  }
  return split;
}

/**
 * A freight or loading bill that arrives after the goods were received. It is split over the lines the same way, added to each line's landed
 * cost, and the stock ledger rows of the receipt are re-costed, so the stock value, the lots and the margin reports all pick it up. Needs a
 * posted receipt (not cancelled) in an open period; a receipt whose cost was typed per piece cannot also take charges.
 */
export async function addLandedCharges(tx: Tx, actor: Actor, receiptId: string, charges: ChargeInput[]) {
  if (!charges.length) throw badRequest("landed_cost_allocation_required");
  const [r] = await tx.select().from(tables.goodsReceipts).where(eq(tables.goodsReceipts.id, receiptId)).for("update");
  if (!r) throw notFound();
  if (r.status === "cancelled") throw conflict("already_cancelled");
  const company = await resolveCompany(tx, r.companyId);
  assertPeriodOpen(await fiscalYearForDate(tx, actor.tenantId, company, r.date), r.date);
  const lines = await tx.select().from(tables.goodsReceiptLines).where(eq(tables.goodsReceiptLines.receiptId, receiptId)).orderBy(asc(tables.goodsReceiptLines.lineNo)).for("update");
  const existing = await tx.select({ id: tables.goodsReceiptLandedCharges.id }).from(tables.goodsReceiptLandedCharges).where(eq(tables.goodsReceiptLandedCharges.receiptId, receiptId)).limit(1);
  if (!existing.length && lines.some((l) => dec(l.landedCostPerUnit).gt(0))) throw badRequest("landed_cost_method_conflict");
  const meta: ItemMeta = new Map((await tx.select({ id: tables.items.id, weightG: tables.items.weightG, volumeCc: tables.items.volumeCc }).from(tables.items).where(inArray(tables.items.id, lines.map((l) => l.itemId)))).map((m) => [m.id, m]));
  const carrying = lines.map((l, i) => ({ index: i, qty: dec(l.qty).plus(l.holdQty), rate: l.rate, itemId: l.itemId }));
  const added = lines.map(() => dec(0));
  const saved: { chargeId: string; allocations: { lineNo: number; amount: string }[] }[] = [];
  for (const charge of charges) {
    const gross = dec(charge.grossAmount), recoverableGst = dec(charge.recoverableGst ?? "0"), net = gross.minus(recoverableGst);
    if (!gross.gt(0) || recoverableGst.lt(0) || recoverableGst.gt(gross) || !net.gt(0)) throw badRequest("landed_cost_amount_invalid");
    const split = splitCharge(charge, net, carrying, meta);
    if (!split.length) throw badRequest("landed_cost_allocation_required");
    const [row] = await tx.insert(tables.goodsReceiptLandedCharges).values({
      tenantId: actor.tenantId, companyId: company.id, receiptId, description: charge.description.trim(), sourceDocument: charge.sourceDocument.trim(),
      grossAmount: money(gross), recoverableGst: money(recoverableGst), netAmount: money(net), allocationBasis: charge.allocationBasis, addedLate: true,
    }).returning();
    await tx.insert(tables.goodsReceiptLandedAllocations).values(split.map((x) => ({ tenantId: actor.tenantId, chargeId: row!.id, receiptLineId: lines[x.key]!.id, allocatedAmount: money(x.amount) })));
    for (const x of split) added[x.key] = added[x.key]!.plus(x.amount);
    saved.push({ chargeId: row!.id, allocations: split.map((x) => ({ lineNo: lines[x.key]!.lineNo, amount: money(x.amount) })) });
  }
  // The stock ledger is append-only, so the late cost goes in as a revaluation dated today: the pieces still on hand come out at their cost and go
  // back in at that cost plus their share of the charge. Pieces already sold or sent back keep the cost they left at; their share is reported, not hidden.
  const today = businessDate();
  assertPeriodOpen(await fiscalYearForDate(tx, actor.tenantId, company, today), today);
  const holdWh = lines.some((l) => dec(l.holdQty).gt(0)) ? await qualityHoldWarehouse(tx, company) : null;
  const moves: Move[] = [];
  let revalued = dec(0);
  for (const [i, l] of lines.entries()) {
    if (!added[i]!.gt(0)) continue;
    const landedTotal = dec(l.landedTotal).plus(added[i]!);
    const base = carrying[i]!.qty;
    const perUnit = landedTotal.div(base).toDecimalPlaces(4).toFixed(4);
    await tx.update(tables.goodsReceiptLines).set({ landedTotal: money(landedTotal), landedCostPerUnit: perUnit, landedCostNote: "Landed cost allocation worksheet" }).where(eq(tables.goodsReceiptLines.id, l.id));
    const stockShare = money(added[i]!.times(l.qty).div(base)), holdShare = money(added[i]!.minus(stockShare));
    for (const part of [{ wh: r.warehouseId, qty: dec(l.qty), share: stockShare }, ...(holdWh ? [{ wh: holdWh, qty: dec(l.holdQty), share: holdShare }] : [])]) {
      if (!part.qty.gt(0) || !dec(part.share).gt(0)) continue;
      const [pos] = await stockPositions(tx, company, "9999-12-31", { itemIds: [l.itemId], warehouseId: part.wh });
      const onHand = pos && dec(pos.qty).gt(0) ? dec(pos.qty) : dec(0);
      const q = onHand.lt(part.qty) ? onHand : part.qty;
      if (!q.gt(0)) continue;
      const cost = await currentRate(tx, company, l.itemId, part.wh, "9999-12-31");
      const share = dec(part.share).times(q).div(part.qty);
      revalued = revalued.plus(share);
      moves.push({ itemId: l.itemId, warehouseId: part.wh, date: today, qtyOut: q4(q), rate: cost, batchNo: l.batchNo, expiry: l.expiry, sourceLineId: l.id });
      moves.push({ itemId: l.itemId, warehouseId: part.wh, date: today, qtyIn: q4(q), rate: dec(cost).plus(share.div(q)).toFixed(4), batchNo: l.batchNo, expiry: l.expiry, sourceLineId: l.id });
    }
  }
  if (moves.length) await postMoves(tx, actor, company, "grn_cost", receiptId, moves);
  const total = added.reduce((t, x) => t.plus(x), dec(0));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "goods_receipt", entityId: receiptId, after: {
    landedChargesAdded: charges.map((c, i) => ({ description: c.description.trim(), sourceDocument: c.sourceDocument.trim(), grossAmount: money(c.grossAmount), recoverableGst: money(c.recoverableGst ?? "0"), allocationBasis: c.allocationBasis, allocations: saved[i]!.allocations })),
  }, ip: actor.ip });
  return { added: saved.length, charged: money(total), revalued: money(revalued), notInStock: money(total.minus(revalued)) };
}

/** Landed charges that count: those of receipts that have not been cancelled. Cancelling a receipt takes its charges out of every report built on this. */
export async function activeLandedCharges(tx: Tx, companyId: string) {
  return tx.select({ charge: tables.goodsReceiptLandedCharges, number: tables.goodsReceipts.number, date: tables.goodsReceipts.date })
    .from(tables.goodsReceiptLandedCharges).innerJoin(tables.goodsReceipts, eq(tables.goodsReceipts.id, tables.goodsReceiptLandedCharges.receiptId))
    .where(and(eq(tables.goodsReceiptLandedCharges.companyId, companyId), sql`${tables.goodsReceipts.status} <> 'cancelled'`));
}

/**
 * The last few times an item was bought: date, supplier, document, net cost per piece and the MRP set
 * then. Inward challans show it beside the line being entered.
 */
export async function purchaseHistory(tx: Tx, itemId: string, limit = 5) {
  const rows = await tx.execute<{ date: string; supplier: string; number: string; qty: string; rate: string; mrp: string | null }>(sql`
    select * from (
      select r.date::text as date, a.name as supplier, r.number, l.qty::text as qty, (l.rate + l.landed_cost_per_unit)::text as rate, l.mrp::text as mrp, r.created_at
      from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id join accounts a on a.id = r.supplier_id
      where l.item_id = ${itemId} and r.status <> 'cancelled'
      union all
      select b.date::text, a.name, b.number, l.qty::text, round(l.taxable / nullif(l.qty, 0), 4)::text, null, b.created_at
      from purchase_bill_lines l join purchase_bills b on b.id = l.bill_id join accounts a on a.id = b.supplier_id
      where l.item_id = ${itemId} and l.receipt_line_id is null and b.status <> 'cancelled'
    ) x order by date desc, created_at desc limit ${limit}`);
  return [...rows].map(({ date, supplier, number, qty, rate, mrp }) => ({ date, supplier, number, qty, rate: dec(rate).toFixed(2), mrp }));
}

export async function cancelGoodsReceipt(tx: Tx, actor: Actor, id: string, reason: string) {
  const [r] = await tx.select().from(tables.goodsReceipts).where(eq(tables.goodsReceipts.id, id)).for("update");
  if (!r) throw notFound();
  if (r.status === "cancelled") throw conflict("already_cancelled");
  const lines = await tx.select().from(tables.goodsReceiptLines).where(eq(tables.goodsReceiptLines.receiptId, id));
  if (lines.some((l) => dec(l.billedQty).gt(0))) throw conflict("receipt_is_billed");
  if (lines.some((l) => dec(l.returnedQty).gt(0))) throw conflict("receipt_has_returns");
  const company = await resolveCompany(tx, r.companyId);
  assertPeriodOpen(await fiscalYearForDate(tx, actor.tenantId, company, r.date), r.date);
  await reverseMoves(tx, actor, "grn", id);
  await reverseMoves(tx, actor, "grn_hold", id);
  await removeReceiptSerials(tx, id);
  for (const l of lines) {
    if (l.orderLineId) await tx.update(tables.purchaseOrderLines).set({ receivedQty: sql`${tables.purchaseOrderLines.receivedQty} - ${l.qty} - ${l.holdQty}` }).where(eq(tables.purchaseOrderLines.id, l.orderLineId));
  }
  await tx.update(tables.goodsReceipts).set({ status: "cancelled" }).where(eq(tables.goodsReceipts.id, id));
  await dropReceiptClaims(tx, id);
  if (r.orderId) await refreshOrderStatus(tx, r.orderId);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "goods_receipt", entityId: id, after: { reason }, ip: actor.ip });
}


// ---- purchase bills -----------------------------------------------------------------------------

export interface BillInput {
  companyId?: string | undefined; branchId?: string | undefined; supplierId: string; orderId?: string | undefined;
  date: string; supplierInvoiceNo: string; supplierInvoiceDate: string; dueOn?: string | undefined;
  reverseCharge?: boolean | undefined; narration?: string | undefined; projectId?: string | undefined;
  lines: (PriceLine & { receiptLineId?: string | undefined; orderLineId?: string | undefined; warehouseId?: string | undefined; batchNo?: string | undefined; expiry?: string | undefined })[];
}

export async function createPurchaseBill(tx: Tx, actor: Actor, input: BillInput) {
  const company = await resolveCompany(tx, input.companyId);
  if (input.projectId) {
    const [p] = await tx.select({ companyId: tables.projects.companyId }).from(tables.projects).where(eq(tables.projects.id, input.projectId));
    if (!p || p.companyId !== company.id) throw badRequest("unknown_project");
  }
  const supplier = await loadSupplier(tx, company.id, input.supplierId);
  const branch = await loadBranch(tx, company.id, input.branchId);
  if (input.supplierInvoiceDate > input.date) throw badRequest("invoice_after_posting_date");
  // Credit runs from the supplier's invoice date, so a due date before it is a typing mistake.
  if (input.dueOn && input.dueOn < input.supplierInvoiceDate) throw badRequest("due_before_invoice_date");
  // Lines billed without a goods receipt bring the stock in on the bill date, so their batch can't be expired already.
  if (input.lines.some((l) => !l.receiptLineId && l.expiry && l.expiry < input.date)) throw badRequest("expiry_before_date");
  const [sourceOrder] = input.orderId ? await tx.select().from(tables.purchaseOrders).where(eq(tables.purchaseOrders.id, input.orderId)).for("update") : [];
  if (input.orderId && (!sourceOrder || sourceOrder.companyId !== company.id)) throw badRequest("unknown_order");
  if (sourceOrder) {
    if (sourceOrder.supplierId !== supplier.id) throw badRequest("order_supplier_mismatch");
    if (sourceOrder.status === "cancelled" || (sourceOrder.status === "closed" && input.lines.some(l => !l.receiptLineId))) throw conflict("order_not_open");
    assertOrderApproved(sourceOrder);
  }
  const sourceOrderLines = sourceOrder ? await tx.select().from(tables.purchaseOrderLines).where(eq(tables.purchaseOrderLines.orderId, sourceOrder.id)).for("update") : [];
  const lines = await priceLines(tx, company.id, input.lines, input.date);
  const orderRefs = lines.flatMap(l => l.orderLineId ? [l.orderLineId] : []);
  if (lines.some(l => l.orderLineId && !l.receiptLineId) && !sourceOrder) throw badRequest("order_required");
  if (new Set(orderRefs).size !== orderRefs.length) throw badRequest("duplicate_source_line");
  for (const line of lines) if (line.orderLineId) {
    if (line.receiptLineId) continue; // resolved and checked against its locked GRN below
    const original = sourceOrderLines.find(l => l.id === line.orderLineId);
    if (!original) throw badRequest("unknown_order_line");
    if (original.itemId !== line.itemId) throw badRequest("order_line_item_mismatch");
    if (!line.receiptLineId && dec(line.qty).gt(dec(original.qty).minus(original.receivedQty))) throw badRequest("over_billing");
  }
  const tax = computeInvoiceTax(lines, purchaseContext(supplier, branch, input.reverseCharge));
  const terms = await profileDefaults(tx, company.id, supplier.id);

  // Link checks: a received line can be billed once, up to the quantity received.
  const receiptLineIds = lines.flatMap((l) => (l.receiptLineId ? [l.receiptLineId] : []));
  if (new Set(receiptLineIds).size !== receiptLineIds.length) throw badRequest("duplicate_source_line");
  const receiptLines = receiptLineIds.length
    ? await tx.select({ line: tables.goodsReceiptLines, receipt: tables.goodsReceipts }).from(tables.goodsReceiptLines)
      .innerJoin(tables.goodsReceipts, eq(tables.goodsReceipts.id, tables.goodsReceiptLines.receiptId))
      .where(inArray(tables.goodsReceiptLines.id, receiptLineIds)).for("update")
    : [];
  const warnings: { code: string; lineNo: number }[] = [];
  const whDefault = await defaultWarehouse(tx, company);
  const stockMoves: Move[] = [];
  lines.forEach((l, i) => {
    const t = tax.lines[i]!;
    const cost = dec(t.taxableValue).div(l.qty).toDecimalPlaces(4);
    if (l.receiptLineId) {
      const rl = receiptLines.find((r) => r.line.id === l.receiptLineId);
      if (!rl || rl.receipt.companyId !== company.id) throw badRequest("unknown_receipt_line");
      if (rl.receipt.status === "cancelled") throw conflict("receipt_cancelled");
      if (rl.receipt.supplierId !== supplier.id) throw badRequest("receipt_supplier_mismatch");
      if (input.orderId && rl.receipt.orderId !== input.orderId) throw badRequest("receipt_order_mismatch");
      if (rl.line.itemId !== l.itemId) throw badRequest("receipt_line_item_mismatch");
      if (l.orderLineId && rl.line.orderLineId !== l.orderLineId) throw badRequest("receipt_order_line_mismatch");
      // A supplier bills what its challan said, so goods that were short or broken on arrival can still be billed (and then debited as a shortage or damage).
      if (dec(l.qty).gt(dec(rl.line.qty).plus(rl.line.shortQty).plus(rl.line.damagedQty).minus(rl.line.billedQty))) throw badRequest("over_billing");
      // Stock was valued at the receipt rate; a different bill rate is flagged for the accountant.
      if (!cost.equals(dec(rl.line.rate))) warnings.push({ code: "rate_differs_from_receipt", lineNo: i + 1 });
    } else if (l.item.kind === "goods") {
      stockMoves.push({ itemId: l.itemId, warehouseId: l.warehouseId ?? whDefault, date: input.date, qtyIn: q4(l.qty), rate: cost.toFixed(4), batchNo: l.batchNo, expiry: l.expiry });
    }
  });

  const number = await documentNumber(tx, actor, company, input.date, PURCHASE_SERIES.bill);
  // s.31(3)(f) r/w Rule 47A: a reverse-charge purchase from an UNREGISTERED supplier obliges us to raise our
  // own tax invoice (a self-invoice) from a dedicated series. A registered RCM supplier issues the invoice, so
  // no self-invoice is raised there. CA review Q21 (Group B #4).
  const needsSelfInvoice = !!input.reverseCharge && !supplier.gstin;
  const selfInvoiceNo = needsSelfInvoice ? await documentNumber(tx, actor, company, input.date, PURCHASE_SERIES.selfInvoice) : null;
  const { voucher } = await postVoucher(tx, actor, {
    companyId: company.id, type: "purchase", documentNumber: number, date: input.date,
    narration: input.narration ?? `${supplier.name} — invoice ${input.supplierInvoiceNo}`, reference: input.supplierInvoiceNo,
    lines: await purchaseGlLines(tx, company.id, supplier.id, tax, !!input.reverseCharge, "in"),
  });
  const [bill] = await tx.insert(tables.purchaseBills).values({
    tenantId: actor.tenantId, companyId: company.id, branchId: branch.id, supplierId: supplier.id, orderId: input.orderId ?? null, projectId: input.projectId ?? null, voucherId: voucher.id,
    number, date: input.date, supplierInvoiceNo: input.supplierInvoiceNo, supplierInvoiceDate: input.supplierInvoiceDate, dueOn: input.dueOn ?? dueFromTerms(input.supplierInvoiceDate, terms?.paymentTermsDays),
    selfInvoiceNo, selfInvoiceDate: selfInvoiceNo ? input.date : null,
    supplyKind: tax.supplyKind, reverseCharge: !!input.reverseCharge, ...taxFields(tax), roundOff: tax.roundOff, total: tax.grandTotal,
    narration: input.narration ?? null, createdBy: actor.userId,
  }).returning().catch((e) => {
    if (e?.cause?.code === "23505" && String(e?.cause?.constraint_name ?? e?.cause?.message).includes("supplier_invoice")) throw conflict("duplicate_supplier_invoice");
    throw e;
  });
  const lineRows = await tx.insert(tables.purchaseBillLines).values(lines.map((l, i) => ({
    tenantId: actor.tenantId, billId: bill!.id, lineNo: i + 1, itemId: l.itemId, description: l.description ?? null,
    qty: q4(l.qty), rate: l.rate, discount: money(l.discount), gstRate: l.gstRate, cessRate: l.cessRate, ...taxFields(tax.lines[i]!), total: tax.lines[i]!.total,
    orderLineId: l.orderLineId ?? receiptLines.find((r) => r.line.id === l.receiptLineId)?.line.orderLineId ?? null,
    receiptLineId: l.receiptLineId ?? null,
    warehouseId: l.receiptLineId ? receiptLines.find((r) => r.line.id === l.receiptLineId)!.receipt.warehouseId : l.item.kind === "goods" ? (l.warehouseId ?? whDefault) : null,
    batchNo: l.batchNo ?? null, expiry: l.expiry ?? null,
  }))).returning();
  const { warnings: stockWarnings } = await postMoves(tx, actor, company, "purchase_bill", bill!.id, stockMoves);

  // Keep receipt and order quantities in step.
  for (const row of lineRows) {
    if (row.receiptLineId) await tx.update(tables.goodsReceiptLines).set({ billedQty: sql`${tables.goodsReceiptLines.billedQty} + ${row.qty}` }).where(eq(tables.goodsReceiptLines.id, row.receiptLineId));
    if (row.orderLineId) {
      await tx.update(tables.purchaseOrderLines).set({
        billedQty: sql`${tables.purchaseOrderLines.billedQty} + ${row.qty}`,
        // A bill for ordered goods that skipped a GRN also counts as received.
        ...(row.receiptLineId ? {} : { receivedQty: sql`${tables.purchaseOrderLines.receivedQty} + ${row.qty}` }),
      }).where(eq(tables.purchaseOrderLines.id, row.orderLineId));
    }
  }
  const receiptIds = [...new Set(receiptLines.map((r) => r.receipt.id))];
  for (const rid of receiptIds) {
    const ls = await tx.select().from(tables.goodsReceiptLines).where(eq(tables.goodsReceiptLines.receiptId, rid));
    if (ls.every((l) => dec(l.billedQty).gte(l.qty))) await tx.update(tables.goodsReceipts).set({ status: "billed" }).where(eq(tables.goodsReceipts.id, rid));
  }
  const orderIds = new Set([input.orderId, ...receiptLines.map((r) => r.receipt.orderId)].filter((x): x is string => !!x));
  for (const oid of orderIds) await refreshOrderStatus(tx, oid);

  // Ordered, received and billed: a bill that does not match the order and the receipt is flagged, and held for payment unless the business turned that off.
  const checked = await checkBill(tx, bill!.id);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "purchase_bill", entityId: bill!.id, after: { number, supplier: supplier.name, invoice: input.supplierInvoiceNo, total: tax.grandTotal, match: checked.matchStatus }, ip: actor.ip });
  const [saved] = await tx.select().from(tables.purchaseBills).where(eq(tables.purchaseBills.id, bill!.id));
  return { bill: saved!, warnings: [...warnings, ...stockWarnings.map((w) => ({ code: "negative_stock", ...w }))] };
}

/**
 * The reverse-charge self-invoice (s.31(3)(f) r/w Rule 47A) for a purchase from an unregistered supplier: the
 * recipient is both issuer and the person liable for the tax. Returns the document fields a print view needs.
 */
export async function selfInvoiceDoc(tx: Tx, billId: string) {
  const [bill] = await tx.select().from(tables.purchaseBills).where(eq(tables.purchaseBills.id, billId));
  if (!bill) throw notFound();
  if (!bill.selfInvoiceNo) throw badRequest("not_a_self_invoice");
  const [company] = await tx.select({ name: tables.companies.name }).from(tables.companies).where(eq(tables.companies.id, bill.companyId));
  const [branch] = await tx.select().from(tables.branches).where(eq(tables.branches.id, bill.branchId));
  const [supplier] = await tx.select({ name: tables.accounts.name, stateCode: tables.accounts.stateCode }).from(tables.accounts).where(eq(tables.accounts.id, bill.supplierId));
  const lines = await tx.select({
    lineNo: tables.purchaseBillLines.lineNo, description: tables.purchaseBillLines.description, name: tables.items.name, hsn: tables.items.hsn,
    qty: tables.purchaseBillLines.qty, rate: tables.purchaseBillLines.rate, gstRate: tables.purchaseBillLines.gstRate,
    taxable: tables.purchaseBillLines.taxable, cgst: tables.purchaseBillLines.cgst, sgst: tables.purchaseBillLines.sgst, igst: tables.purchaseBillLines.igst, cess: tables.purchaseBillLines.cess, total: tables.purchaseBillLines.total,
  }).from(tables.purchaseBillLines).innerJoin(tables.items, eq(tables.items.id, tables.purchaseBillLines.itemId))
    .where(eq(tables.purchaseBillLines.billId, billId)).orderBy(asc(tables.purchaseBillLines.lineNo));
  return {
    kind: "rcm_self_invoice" as const,
    statute: "Self-invoice under section 31(3)(f) read with Rule 47A of the CGST Rules",
    number: bill.selfInvoiceNo, date: bill.selfInvoiceDate, reverseCharge: true,
    issuer: { name: company?.name ?? "", gstin: branch?.gstin ?? null, stateCode: branch?.stateCode ?? null, address: branch?.address ?? {} },
    supplier: { name: supplier?.name ?? "", stateCode: supplier?.stateCode ?? null, gstin: null, registration: "unregistered" as const },
    againstBill: bill.number, supplierReference: bill.supplierInvoiceNo, supplierReferenceDate: bill.supplierInvoiceDate,
    lines,
    totals: { taxable: bill.taxable, cgst: bill.cgst, sgst: bill.sgst, igst: bill.igst, cess: bill.cess, roundOff: bill.roundOff, total: bill.total },
  };
}

export async function cancelPurchaseBill(tx: Tx, actor: Actor, id: string, reason: string) {
  const [b] = await tx.select().from(tables.purchaseBills).where(eq(tables.purchaseBills.id, id)).for("update");
  if (!b) throw notFound();
  if (b.status === "cancelled") throw conflict("already_cancelled");
  const [ret] = await tx.select({ id: tables.purchaseReturns.id }).from(tables.purchaseReturns)
    .where(and(eq(tables.purchaseReturns.billId, id), eq(tables.purchaseReturns.status, "posted"))).limit(1);
  if (ret) throw conflict("bill_has_returns");
  await cancelVoucher(tx, actor, b.voucherId!, reason);
  await reverseMoves(tx, actor, "purchase_bill", id);
  const lines = await tx.select().from(tables.purchaseBillLines).where(eq(tables.purchaseBillLines.billId, id));
  for (const l of lines) {
    if (l.receiptLineId) {
      await tx.update(tables.goodsReceiptLines).set({ billedQty: sql`${tables.goodsReceiptLines.billedQty} - ${l.qty}` }).where(eq(tables.goodsReceiptLines.id, l.receiptLineId));
      await tx.update(tables.goodsReceipts).set({ status: "posted" })
        .where(and(eq(tables.goodsReceipts.status, "billed"), sql`${tables.goodsReceipts.id} = (select receipt_id from goods_receipt_lines where id = ${l.receiptLineId})`));
    }
    if (l.orderLineId) {
      await tx.update(tables.purchaseOrderLines).set({
        billedQty: sql`${tables.purchaseOrderLines.billedQty} - ${l.qty}`,
        ...(l.receiptLineId ? {} : { receivedQty: sql`${tables.purchaseOrderLines.receivedQty} - ${l.qty}` }),
      }).where(eq(tables.purchaseOrderLines.id, l.orderLineId));
    }
  }
  await tx.update(tables.purchaseBills).set({ status: "cancelled" }).where(eq(tables.purchaseBills.id, id));
  const orderIds = new Set(lines.flatMap((l) => (l.orderLineId ? [l.orderLineId] : [])));
  if (orderIds.size) {
    const os = await tx.select({ orderId: tables.purchaseOrderLines.orderId }).from(tables.purchaseOrderLines).where(inArray(tables.purchaseOrderLines.id, [...orderIds]));
    for (const oid of new Set(os.map((o) => o.orderId))) await refreshOrderStatus(tx, oid);
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "purchase_bill", entityId: id, after: { reason }, ip: actor.ip });
}

// ---- purchase returns (debit notes) --------------------------------------------------------------

export interface ReturnInput {
  billId: string; date: string; reason: string; warehouseId?: string | undefined;
  /** The number on the credit note the supplier sent, when there is one; their statement is matched to this return by it. */
  supplierNoteNo?: string | undefined;
  /** A debit note for goods billed but never received: no stock moves, and each line is capped by the shortage recorded on its receipt. */
  shortage?: boolean | undefined;
  /** goods: stock goes back. shortage: pieces billed but never sent. damaged: pieces sent broken that never went into stock. The last two move no stock. */
  kind?: "goods" | "shortage" | "damaged" | undefined;
  lines: { billLineId: string; qty: string }[];
}

/**
 * The cost per piece of the lot a billed line's goods came in on: the rate its inward challan line put into stock (with any landed cost
 * per piece), or, for a bill that brought the goods in itself, the bill line's own cost after discount, which is the rate that bill put into stock.
 */
async function lotUnitCost(tx: Tx, line: typeof tables.purchaseBillLines.$inferSelect) {
  if (line.receiptLineId) {
    const [inRow] = await tx.select({ rate: tables.stockLedger.rate }).from(tables.stockLedger)
      .where(and(eq(tables.stockLedger.sourceLineId, line.receiptLineId), inArray(tables.stockLedger.sourceType, ["grn", "grn_hold"]), eq(tables.stockLedger.isReversal, false), sql`${tables.stockLedger.qtyIn} > 0`))
      .limit(1);
    if (inRow && dec(inRow.rate).gt(0)) return dec(inRow.rate);
  }
  return dec(line.taxable).div(line.qty).toDecimalPlaces(4);
}

export async function createPurchaseReturn(tx: Tx, actor: Actor, input: ReturnInput) {
  const [bill] = await tx.select().from(tables.purchaseBills).where(eq(tables.purchaseBills.id, input.billId)).for("update");
  if (!bill) throw notFound("unknown_bill");
  if (bill.status !== "posted") throw conflict("bill_not_posted");
  if (input.date < bill.date) throw badRequest("return_before_bill");
  const company = await resolveCompany(tx, bill.companyId);
  const supplier = await loadSupplier(tx, company.id, bill.supplierId);
  const branch = await loadBranch(tx, company.id, bill.branchId);
  const billLines = await tx.select({ line: tables.purchaseBillLines, kind: tables.items.kind }).from(tables.purchaseBillLines)
    .innerJoin(tables.items, eq(tables.items.id, tables.purchaseBillLines.itemId))
    .where(eq(tables.purchaseBillLines.billId, bill.id)).for("update", { of: tables.purchaseBillLines });
  if (!input.lines.length) throw badRequest("no_lines");
  if (new Set(input.lines.map((l) => l.billLineId)).size !== input.lines.length) throw badRequest("duplicate_source_line");

  const kind = input.kind ?? (input.shortage ? "shortage" : "goods");
  // Shortage and damage debit notes: what each bill line can still be debited is the shortage (or damage) recorded on its receipt line, less earlier notes of that kind.
  const shortCap = new Map<string, ReturnType<typeof dec>>();
  if (kind !== "goods") {
    const rlIds = billLines.flatMap((b) => (b.line.receiptLineId ? [b.line.receiptLineId] : []));
    const rls = rlIds.length ? await tx.select({ id: tables.goodsReceiptLines.id, shortQty: tables.goodsReceiptLines.shortQty, damagedQty: tables.goodsReceiptLines.damagedQty }).from(tables.goodsReceiptLines).where(inArray(tables.goodsReceiptLines.id, rlIds)) : [];
    const prior = await tx.execute<{ bill_line_id: string; qty: string }>(sql`
      select l.bill_line_id, sum(l.qty)::text as qty from purchase_return_lines l join purchase_returns r on r.id = l.return_id
      where r.bill_id = ${bill.id} and r.kind = ${kind} and r.status = 'posted' group by 1`);
    for (const b of billLines) {
      const rl = rls.find((x) => x.id === b.line.receiptLineId);
      if (rl) shortCap.set(b.line.id, dec(kind === "damaged" ? rl.damagedQty : rl.shortQty).minus([...prior].find((p) => p.bill_line_id === b.line.id)?.qty ?? 0));
    }
  }

  const prepared = input.lines.map((l) => {
    const bl = billLines.find((b) => b.line.id === l.billLineId);
    if (!bl) throw badRequest("unknown_bill_line");
    if (!dec(l.qty).gt(0)) throw badRequest("qty_must_be_positive");
    if (dec(l.qty).gt(dec(bl.line.qty).minus(bl.line.returnedQty))) throw badRequest("over_return");
    if (kind !== "goods" && dec(l.qty).gt(shortCap.get(bl.line.id) ?? 0)) throw badRequest("over_shortage");
    // Same price and tax rate as billed; the discount is returned in proportion.
    const discount = money(dec(bl.line.discount).times(l.qty).div(bl.line.qty));
    return { ...l, bl, price: { itemId: bl.line.itemId, qty: l.qty, rate: bl.line.rate, discount, gstRate: bl.line.gstRate, cessRate: bl.line.cessRate } };
  });
  const tax = computeInvoiceTax(prepared.map((p) => p.price), purchaseContext(supplier, branch, bill.reverseCharge));
  // Goods going back leave at the cost of the lot they came in on, not the running average (QA-B-010). The supplier is debited what it billed;
  // the purchases side is credited at the lot cost and the difference goes to Purchase Price Variance. Shortage and damage notes move no stock.
  const lotCost = new Map<string, ReturnType<typeof dec>>();
  let priceVariance = dec(0);
  for (const [i, p] of prepared.entries()) {
    if (p.bl.kind !== "goods" || kind !== "goods") continue;
    const unit = await lotUnitCost(tx, p.bl.line);
    lotCost.set(p.billLineId, unit);
    priceVariance = priceVariance.plus(dec(tax.lines[i]!.taxableValue).minus(dec(p.qty).times(unit).toDecimalPlaces(2)));
  }
  const number = await documentNumber(tx, actor, company, input.date, PURCHASE_SERIES.debitNote);
  const { voucher } = await postVoucher(tx, actor, {
    companyId: company.id, type: "debit_note", documentNumber: number, date: input.date, narration: `Return to ${supplier.name}: ${input.reason}`,
    reference: bill.supplierInvoiceNo, lines: await purchaseGlLines(tx, company.id, supplier.id, tax, bill.reverseCharge, "out", money(priceVariance)),
  });
  const whDefault = await defaultWarehouse(tx, company);
  const warehouseId = input.warehouseId ?? whDefault;
  const [ret] = await tx.insert(tables.purchaseReturns).values({
    tenantId: actor.tenantId, companyId: company.id, billId: bill.id, supplierId: supplier.id, voucherId: voucher.id, warehouseId,
    number, date: input.date, reason: input.reason, supplierNoteNo: input.supplierNoteNo?.trim() || null, kind, supplyKind: tax.supplyKind, ...taxFields(tax), roundOff: tax.roundOff, total: tax.grandTotal, createdBy: actor.userId,
  }).returning();
  await tx.insert(tables.purchaseReturnLines).values(prepared.map((p, i) => ({
    tenantId: actor.tenantId, returnId: ret!.id, billLineId: p.billLineId, lineNo: i + 1, itemId: p.bl.line.itemId,
    qty: q4(p.qty), rate: p.bl.line.rate, discount: p.price.discount, gstRate: p.bl.line.gstRate, cessRate: p.bl.line.cessRate,
    ...taxFields(tax.lines[i]!), total: tax.lines[i]!.total,
  })));
  const { warnings } = await postMoves(tx, actor, company, "purchase_return", ret!.id, prepared.filter((p) => p.bl.kind === "goods" && kind === "goods").map((p) => ({
    itemId: p.bl.line.itemId, warehouseId: input.warehouseId ?? p.bl.line.warehouseId ?? whDefault, date: input.date, qtyOut: q4(p.qty), batchNo: p.bl.line.batchNo,
    rate: lotCost.get(p.billLineId)!.toFixed(4), // the valuation takes a purchase return out at this cost (see valuationMove)
  })));
  for (const p of prepared) {
    await tx.update(tables.purchaseBillLines).set({ returnedQty: sql`${tables.purchaseBillLines.returnedQty} + ${q4(p.qty)}` }).where(eq(tables.purchaseBillLines.id, p.billLineId));
  }
  // A debit note changes what is billed net of returns, so the bill is checked again: a short or damaged line that is now debited stops being an exception.
  await checkBill(tx, bill.id);
  // A claim whose goods this debit note covers in full is settled by it, without anyone having to close it by hand.
  await settleClaimsFromDebitNote(tx, actor, { id: ret!.id, date: input.date }, kind, prepared.map((p) => ({ receiptLineId: p.bl.line.receiptLineId, qty: p.qty })));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "purchase_return", entityId: ret!.id, after: { number, bill: bill.number, total: tax.grandTotal }, ip: actor.ip });
  return { purchaseReturn: ret!, warnings };
}

export async function cancelPurchaseReturn(tx: Tx, actor: Actor, id: string, reason: string) {
  const [r] = await tx.select().from(tables.purchaseReturns).where(eq(tables.purchaseReturns.id, id)).for("update");
  if (!r) throw notFound();
  if (r.status === "cancelled") throw conflict("already_cancelled");
  await cancelVoucher(tx, actor, r.voucherId!, reason);
  await reverseMoves(tx, actor, "purchase_return", id);
  const lines = await tx.select().from(tables.purchaseReturnLines).where(eq(tables.purchaseReturnLines.returnId, id));
  for (const l of lines) {
    await tx.update(tables.purchaseBillLines).set({ returnedQty: sql`${tables.purchaseBillLines.returnedQty} - ${l.qty}` }).where(eq(tables.purchaseBillLines.id, l.billLineId));
  }
  await tx.update(tables.purchaseReturns).set({ status: "cancelled" }).where(eq(tables.purchaseReturns.id, id));
  await reopenClaimsOfDebitNote(tx, actor, id);
  await checkBill(tx, r.billId);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "purchase_return", entityId: id, after: { reason }, ip: actor.ip });
}


// ---- receiving exceptions: quality hold, inward return, supplier claims ------------------------------------------

/** The company's one "Quality hold" warehouse: goods received but not yet passed for sale. Made the first time something is held. */
export async function qualityHoldWarehouse(tx: Tx, company: Company) {
  const row = await findOrCreateOnce(tx, `${company.id}:warehouse:quality-hold`,
    async () => (await tx.select({ id: tables.warehouses.id }).from(tables.warehouses).where(and(eq(tables.warehouses.companyId, company.id), eq(tables.warehouses.qualityHold, true))))[0],
    async () => (await tx.insert(tables.warehouses).values({ tenantId: company.tenantId, companyId: company.id, name: "Quality hold", qualityHold: true }).returning({ id: tables.warehouses.id }))[0]!);
  return row.id;
}

/**
 * Inspection of goods on hold: each line is passed (into stock at the receipt's warehouse, where it becomes billable) or rejected (goes back to the
 * supplier, so the order is open for it again). What is neither stays on hold.
 */
export async function releaseHold(tx: Tx, actor: Actor, receiptId: string, input: { date: string; lines: { lineId: string; accept: string; reject: string }[] }) {
  if (new Set(input.lines.map((l) => l.lineId)).size !== input.lines.length) throw badRequest("duplicate_source_line");
  const [r] = await tx.select().from(tables.goodsReceipts).where(eq(tables.goodsReceipts.id, receiptId)).for("update");
  if (!r) throw notFound();
  if (r.status === "cancelled") throw conflict("already_cancelled");
  const company = await resolveCompany(tx, r.companyId);
  assertPeriodOpen(await fiscalYearForDate(tx, actor.tenantId, company, input.date), input.date);
  const lines = await tx.select().from(tables.goodsReceiptLines).where(eq(tables.goodsReceiptLines.receiptId, receiptId)).for("update");
  const holdWh = await qualityHoldWarehouse(tx, company);
  const moves: Move[] = [];
  for (const x of input.lines) {
    const l = lines.find((y) => y.id === x.lineId);
    if (!l) throw badRequest("unknown_receipt_line");
    const accept = dec(x.accept), reject = dec(x.reject);
    if (accept.lt(0) || reject.lt(0) || !accept.plus(reject).gt(0)) throw badRequest("qty_must_be_positive");
    if (accept.plus(reject).gt(l.holdQty)) throw badRequest("more_than_on_hold");
    const landedRate = dec(l.rate).plus(l.landedCostPerUnit).toFixed(4);
    moves.push({ itemId: l.itemId, warehouseId: holdWh, date: input.date, qtyOut: q4(accept.plus(reject)), rate: landedRate, batchNo: l.batchNo, expiry: l.expiry, sourceLineId: l.id });
    if (accept.gt(0)) moves.push({ itemId: l.itemId, warehouseId: r.warehouseId, date: input.date, qtyIn: q4(accept), rate: landedRate, batchNo: l.batchNo, expiry: l.expiry, sourceLineId: l.id });
    await tx.update(tables.goodsReceiptLines).set({ holdQty: q4(dec(l.holdQty).minus(accept).minus(reject)), qty: q4(dec(l.qty).plus(accept)), returnedQty: q4(dec(l.returnedQty).plus(reject)) }).where(eq(tables.goodsReceiptLines.id, l.id));
    if (reject.gt(0) && l.orderLineId) await tx.update(tables.purchaseOrderLines).set({ receivedQty: sql`${tables.purchaseOrderLines.receivedQty} - ${q4(reject)}` }).where(eq(tables.purchaseOrderLines.id, l.orderLineId));
  }
  const { warnings } = await postMoves(tx, actor, company, "grn_hold", receiptId, moves);
  if (r.orderId) await refreshOrderStatus(tx, r.orderId);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "goods_receipt", entityId: receiptId, after: { released: input.lines }, ip: actor.ip });
  return { warnings };
}

/** Accepted goods sent back to the supplier before they are billed (damage found later, wrong goods): stock leaves, the order is open for them again. */
export async function returnToSupplier(tx: Tx, actor: Actor, receiptId: string, input: { date: string; reason: string; lines: { lineId: string; qty: string }[] }) {
  if (new Set(input.lines.map((l) => l.lineId)).size !== input.lines.length) throw badRequest("duplicate_source_line");
  const [r] = await tx.select().from(tables.goodsReceipts).where(eq(tables.goodsReceipts.id, receiptId)).for("update");
  if (!r) throw notFound();
  if (r.status === "cancelled") throw conflict("already_cancelled");
  const company = await resolveCompany(tx, r.companyId);
  assertPeriodOpen(await fiscalYearForDate(tx, actor.tenantId, company, input.date), input.date);
  const lines = await tx.select().from(tables.goodsReceiptLines).where(eq(tables.goodsReceiptLines.receiptId, receiptId)).for("update");
  const moves: Move[] = [];
  for (const x of input.lines) {
    const l = lines.find((y) => y.id === x.lineId);
    if (!l) throw badRequest("unknown_receipt_line");
    const qty = dec(x.qty);
    if (!qty.gt(0)) throw badRequest("qty_must_be_positive");
    if (qty.gt(dec(l.qty).minus(l.billedQty))) throw badRequest("more_than_unbilled");
    moves.push({ itemId: l.itemId, warehouseId: r.warehouseId, date: input.date, qtyOut: q4(qty), rate: dec(l.rate).plus(l.landedCostPerUnit).toFixed(4), batchNo: l.batchNo, expiry: l.expiry, sourceLineId: l.id });
    await tx.update(tables.goodsReceiptLines).set({ qty: q4(dec(l.qty).minus(qty)), returnedQty: q4(dec(l.returnedQty).plus(qty)) }).where(eq(tables.goodsReceiptLines.id, l.id));
    if (l.orderLineId) await tx.update(tables.purchaseOrderLines).set({ receivedQty: sql`${tables.purchaseOrderLines.receivedQty} - ${q4(qty)}` }).where(eq(tables.purchaseOrderLines.id, l.orderLineId));
    await recordReturnClaim(tx, actor, { id: r.id, companyId: r.companyId, supplierId: r.supplierId, date: input.date }, { id: l.id, itemId: l.itemId, rate: l.rate }, q4(qty));
  }
  const { warnings } = await postMoves(tx, actor, company, "grn_return", receiptId, moves);
  if (r.orderId) await refreshOrderStatus(tx, r.orderId);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "goods_receipt", entityId: receiptId, after: { returned: input.lines, reason: input.reason }, ip: actor.ip });
  return { warnings };
}

/** Goods on hold waiting for inspection, oldest first. */
export async function holdList(tx: Tx) {
  const company = await resolveCompany(tx);
  return [...await tx.execute<{ receipt_id: string; number: string; date: string; supplier: string; line_id: string; item: string; hold: string; rate: string }>(sql`
    select r.id as receipt_id, r.number, r.date::text, a.name as supplier, l.id as line_id, i.name as item, l.hold_qty::text as hold, (l.rate + l.landed_cost_per_unit)::text as rate
    from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id join accounts a on a.id = r.supplier_id join items i on i.id = l.item_id
    where r.company_id = ${company.id} and r.status <> 'cancelled' and l.hold_qty > 0 order by r.date, r.number`)];
}

/** What suppliers owe us a credit or replacement for: goods that came short, came damaged or went back, by supplier, valued at the receipt rate. */
export async function supplierClaims(tx: Tx, from: string, to: string) {
  if (to < from) throw badRequest("invalid_dates");
  const company = await resolveCompany(tx);
  const rows = [...await tx.execute<{ id: string; name: string; number: string; date: string; item: string; short: string; damaged: string; defect_code: string | null; returned: string; value: string }>(sql`
    select a.id, a.name, r.number, r.date::text, i.name as item, l.short_qty::text as short, l.damaged_qty::text as damaged, l.defect_code as defect_code, l.returned_qty::text as returned,
      ((l.short_qty + l.damaged_qty + l.returned_qty) * l.rate)::text as value
    from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id join accounts a on a.id = r.supplier_id join items i on i.id = l.item_id
    where r.company_id = ${company.id} and r.status <> 'cancelled' and r.date between ${from}::date and ${to}::date and (l.short_qty + l.damaged_qty + l.returned_qty) > 0
    order by a.name, r.date, r.number`)];
  const by = new Map<string, { supplierId: string; supplier: string; value: ReturnType<typeof dec>; lines: typeof rows }>();
  for (const r of rows) {
    const e = by.get(r.id) ?? { supplierId: r.id, supplier: r.name, value: dec(0), lines: [] };
    e.value = e.value.plus(r.value);
    e.lines.push(r);
    by.set(r.id, e);
  }
  return {
    from, to, total: money([...by.values()].reduce((t, e) => t.plus(e.value), dec(0))),
    suppliers: [...by.values()].map((e) => ({ supplierId: e.supplierId, supplier: e.supplier, value: money(e.value), lines: e.lines.map((l) => ({ receipt: l.number, date: l.date, item: l.item, short: dec(l.short).toFixed(0), damaged: dec(l.damaged).toFixed(0), defectCode: l.defect_code, returned: dec(l.returned).toFixed(0), value: money(l.value) })) })),
  };
}
