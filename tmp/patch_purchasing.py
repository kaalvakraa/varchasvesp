p = "apps/api/src/services/purchasing.ts"
s = open(p, encoding="utf-8").read()


def rep(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old[:80])
    s = s.replace(old, new)


# ---- imports
rep('import { LandedCostError, allocateCharge, businessDate, computeInvoiceTax, dec, lineGstRate, money, type InvoiceTax, type LandedBasis, type TaxContext } from "@varchasv/domain";',
    'import { LandedCostError, allocateCharge, businessDate, computeInvoiceTax, dec, lineGstRate, money, withinApprovalLimit, type InvoiceTax, type LandedBasis, type TaxContext } from "@varchasv/domain";')
rep('import { badRequest, conflict, notFound } from "../lib/errors.js";',
    'import { badRequest, conflict, forbidden, notFound } from "../lib/errors.js";')
rep('import { normalizeSerials, registerSerials, removeReceiptSerials } from "./serials.js";',
    '''import { normalizeSerials, registerSerials, removeReceiptSerials } from "./serials.js";
import { checkBill } from "./billmatch.js";
import { dropReceiptClaims, recordReceiptClaims, recordReturnClaim } from "./supplierclaims.js";
import { dueFromTerms, expectedFromLead, profileDefaults } from "./supplierprofile.js";''')

# ---- orders
rep('export interface OrderInput { companyId?: string | undefined; branchId?: string | undefined; supplierId: string; date: string; expectedOn?: string | undefined; narration?: string | undefined; lines: PriceLine[] }',
    'export interface OrderInput { companyId?: string | undefined; branchId?: string | undefined; supplierId: string; date: string; expectedOn?: string | undefined; narration?: string | undefined; quoteId?: string | undefined; lines: PriceLine[] }\n\n'
    '/** The most a role may approve on one order, or null when the role has no limit of its own. */\n'
    'export async function roleApprovalLimit(tx: Tx, companyId: string, role: string | null) {\n'
    '  if (!role) return null;\n'
    '  const [r] = await tx.select({ limit: tables.purchaseApprovalLimits.limitAmount }).from(tables.purchaseApprovalLimits)\n'
    '    .where(and(eq(tables.purchaseApprovalLimits.companyId, companyId), eq(tables.purchaseApprovalLimits.roleKey, role)));\n'
    '  return r?.limit ?? null;\n'
    '}')
rep('export async function createPurchaseOrder(tx: Tx, actor: Actor, input: OrderInput, canApprove = true) {',
    'export async function createPurchaseOrder(tx: Tx, actor: Actor, input: OrderInput, canApprove = true, role: string | null = null) {')
rep('''  // An order above the company's limit waits for someone with the purchase approve right, unless that is who raised it.
  const pending = !canApprove && company.purchaseApprovalLimit !== null && dec(tax.grandTotal).gt(company.purchaseApprovalLimit);''',
    '''  // An order above the company's limit waits for someone with the purchase approve right, unless that is who raised it. Someone who can approve is held to
  // the limit set for their own role too: above it, the order waits for someone else.
  const roleLimit = canApprove ? await roleApprovalLimit(tx, company.id, role) : null;
  const pending = (!canApprove && company.purchaseApprovalLimit !== null && dec(tax.grandTotal).gt(company.purchaseApprovalLimit)) || (canApprove && !withinApprovalLimit(tax.grandTotal, roleLimit));
  // When the buyer gives no date, the supplier's usual lead time sets one.
  const profile = await profileDefaults(tx, company.id, supplier.id);''')
rep('    expectedOn: input.expectedOn ?? null, supplyKind: tax.supplyKind, narration: input.narration ?? null, ...taxFields(tax), total: tax.grandTotal, createdBy: actor.userId,',
    '    expectedOn: input.expectedOn ?? expectedFromLead(input.date, profile?.leadDays), quoteId: input.quoteId ?? null, supplyKind: tax.supplyKind, narration: input.narration ?? null, ...taxFields(tax), total: tax.grandTotal, createdBy: actor.userId,')

rep('export async function decidePurchaseOrder(tx: Tx, actor: Actor, orderId: string, decision: "approve" | "reject", note?: string) {',
    'export async function decidePurchaseOrder(tx: Tx, actor: Actor, orderId: string, decision: "approve" | "reject", note?: string, role: string | null = null) {')
rep('''  if (decision === "reject" && !note?.trim()) throw badRequest("reason_required");
  await tx.update(tables.purchaseOrders).set({
    approvalStatus: decision === "approve" ? "approved" : "rejected",''',
    '''  if (decision === "reject" && !note?.trim()) throw badRequest("reason_required");
  if (decision === "approve" && !withinApprovalLimit(o.total, await roleApprovalLimit(tx, o.companyId, role))) throw forbidden("above_your_approval_limit");
  await tx.update(tables.purchaseOrders).set({
    approvalStatus: decision === "approve" ? "approved" : "rejected",''')

rep('''export async function setOrderStatus(''',
    '''/** The limits set per role, for the settings screen. */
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

export async function setOrderStatus(''')

# ---- receipts
rep('  /** mrp: the printed price for the piece; the item\'s MRP is set to it (labels print it). qty is what is accepted into stock;',
    '  /** Goods at the gate that are not on the order at all; recorded, not received. */\n  exceptions?: { kind: "not_on_order"; itemId: string; qty: string; note?: string | undefined }[] | undefined;\n'
    '  /** mrp: the printed price for the piece; the item\'s MRP is set to it (labels print it). qty is what is accepted into stock;')
rep('hold?: string | undefined; serials?: string[] | undefined }[];\n}',
    'hold?: string | undefined; serials?: string[] | undefined; acceptOver?: boolean | undefined; substituteNote?: string | undefined }[];\n}')
rep('export async function createGoodsReceipt(tx: Tx, actor: Actor, input: ReceiptInput) {',
    '''/**
 * `canApprove` is whether the person has the purchase approve right: only they may accept more than was ordered, or a different item in place of the one ordered.
 */
export async function createGoodsReceipt(tx: Tx, actor: Actor, input: ReceiptInput, canApprove = true) {''')
rep('  const warehouseId = input.warehouseId ?? (await defaultWarehouse(tx, company));\n  if (!input.lines.length) throw badRequest("no_lines");',
    '  const profile = await profileDefaults(tx, company.id, supplier.id);\n  const warehouseId = input.warehouseId ?? profile?.defaultWarehouseId ?? (await defaultWarehouse(tx, company));\n  if (!input.lines.length) throw badRequest("no_lines");')
rep('''    if (ol && ol.itemId !== l.itemId) throw badRequest("order_line_item_mismatch");
    if (ol && dec(l.qty).plus(hold).gt(dec(ol.qty).minus(ol.receivedQty))) throw badRequest("over_receipt");''',
    '''    // A different item in place of the one ordered is a substitute: it needs a note and someone with the approve right.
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
    }''')
rep('    return { ...l, rate, landedCostPerUnit, ol, holdQty: hold, shortQty: short, damagedQty: damaged, challan };',
    '    return { ...l, rate, landedCostPerUnit, ol, holdQty: hold, shortQty: short, damagedQty: damaged, challan, substitute, over };')
rep('''  const chargeAllocations: { chargeIndex: number; lineIndex: number; amount: string }[] = [];''',
    '''  const strays = input.exceptions ?? [];
  if (strays.length) {
    const known = await tx.select({ id: tables.items.id }).from(tables.items).where(and(inArray(tables.items.id, strays.map((x) => x.itemId)), eq(tables.items.companyId, company.id)));
    if (known.length !== new Set(strays.map((x) => x.itemId)).size) throw badRequest("unknown_item");
    if (strays.some((x) => !dec(x.qty).gt(0))) throw badRequest("qty_must_be_positive");
  }
  const chargeAllocations: { chargeIndex: number; lineIndex: number; amount: string }[] = [];''')
rep('''    challanQty: q4(l.challan), shortQty: q4(l.shortQty), damagedQty: q4(l.damagedQty), defectCode: l.defectCode ?? null, holdQty: q4(l.holdQty),
    landedTotal: money(landedCostByLine[i]!),
  }))).returning();''',
    '''    challanQty: q4(l.challan), shortQty: q4(l.shortQty), damagedQty: q4(l.damagedQty), defectCode: l.defectCode ?? null, holdQty: q4(l.holdQty),
    landedTotal: money(landedCostByLine[i]!),
    orderedItemId: l.substitute ? l.ol!.itemId : null, substituteNote: l.substitute ? l.substituteNote!.trim().slice(0, 200) : null,
  }))).returning();
  // What was wrong at the gate: short and damaged pieces become claims on the supplier; over-delivery, substitutes and strays are listed with the receipt.
  await recordReceiptClaims(tx, actor, { id: receipt!.id, companyId: company.id, supplierId: supplier.id, date: input.date }, savedLines.map((sl) => ({ id: sl.id, itemId: sl.itemId, rate: sl.rate, shortQty: sl.shortQty, damagedQty: sl.damagedQty })));
  const gateRows = [
    ...prepared.flatMap((l, i) => [
      ...(l.over.gt(0) ? [{ kind: "over", lineId: savedLines[i]!.id, itemId: l.itemId, qty: q4(l.over), note: "Accepted over the order" }] : []),
      ...(l.substitute ? [{ kind: "substitute", lineId: savedLines[i]!.id, itemId: l.itemId, qty: q4(dec(l.qty).plus(l.holdQty)), note: l.substituteNote!.trim().slice(0, 200) }] : []),
    ]),
    ...strays.map((x) => ({ kind: x.kind, lineId: null as string | null, itemId: x.itemId, qty: q4(x.qty), note: x.note?.trim() || null })),
  ];
  if (gateRows.length) await tx.insert(tables.goodsReceiptExceptions).values(gateRows.map((g) => ({ tenantId: actor.tenantId, receiptId: receipt!.id, lineId: g.lineId, kind: g.kind, itemId: g.itemId, qty: g.qty, note: g.note, by: actor.userId })));''')
rep('''  await tx.update(tables.goodsReceipts).set({ status: "cancelled" }).where(eq(tables.goodsReceipts.id, id));
  if (r.orderId) await refreshOrderStatus(tx, r.orderId);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "goods_receipt",''',
    '''  await tx.update(tables.goodsReceipts).set({ status: "cancelled" }).where(eq(tables.goodsReceipts.id, id));
  await dropReceiptClaims(tx, id);
  if (r.orderId) await refreshOrderStatus(tx, r.orderId);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "goods_receipt",''')

# ---- bills
rep('''  const lines = await priceLines(tx, company.id, input.lines, input.date);
  const tax = computeInvoiceTax(lines, purchaseContext(supplier, branch, input.reverseCharge));

  // Link checks''', '''  const lines = await priceLines(tx, company.id, input.lines, input.date);
  const tax = computeInvoiceTax(lines, purchaseContext(supplier, branch, input.reverseCharge));
  const terms = await profileDefaults(tx, company.id, supplier.id);

  // Link checks''')
rep('    number, date: input.date, supplierInvoiceNo: input.supplierInvoiceNo, supplierInvoiceDate: input.supplierInvoiceDate, dueOn: input.dueOn ?? null,',
    '    number, date: input.date, supplierInvoiceNo: input.supplierInvoiceNo, supplierInvoiceDate: input.supplierInvoiceDate, dueOn: input.dueOn ?? dueFromTerms(input.supplierInvoiceDate, terms?.paymentTermsDays),')
rep('''  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "purchase_bill", entityId: bill!.id, after: { number, supplier: supplier.name, invoice: input.supplierInvoiceNo, total: tax.grandTotal }, ip: actor.ip });
  return { bill: bill!, warnings: [...warnings, ...stockWarnings.map((w) => ({ code: "negative_stock", ...w }))] };''',
    '''  // Ordered, received and billed: a bill that does not match the order and the receipt is flagged, and held for payment unless the business turned that off.
  const checked = await checkBill(tx, bill!.id);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "purchase_bill", entityId: bill!.id, after: { number, supplier: supplier.name, invoice: input.supplierInvoiceNo, total: tax.grandTotal, match: checked.matchStatus }, ip: actor.ip });
  const [saved] = await tx.select().from(tables.purchaseBills).where(eq(tables.purchaseBills.id, bill!.id));
  return { bill: saved!, warnings: [...warnings, ...stockWarnings.map((w) => ({ code: "negative_stock", ...w }))] };''')

# ---- returns (debit notes)
rep('''  shortage?: boolean | undefined;
  lines: { billLineId: string; qty: string }[];
}''', '''  shortage?: boolean | undefined;
  /** goods: stock goes back. shortage: pieces billed but never sent. damaged: pieces sent broken that never went into stock. The last two move no stock. */
  kind?: "goods" | "shortage" | "damaged" | undefined;
  lines: { billLineId: string; qty: string }[];
}''')
rep('''  // Shortage debit notes: what each bill line can still be debited is the shortage recorded on its receipt line, less earlier shortage notes.
  const shortCap = new Map<string, ReturnType<typeof dec>>();
  if (input.shortage) {
    const rlIds = billLines.flatMap((b) => (b.line.receiptLineId ? [b.line.receiptLineId] : []));
    const rls = rlIds.length ? await tx.select({ id: tables.goodsReceiptLines.id, shortQty: tables.goodsReceiptLines.shortQty }).from(tables.goodsReceiptLines).where(inArray(tables.goodsReceiptLines.id, rlIds)) : [];
    const prior = await tx.execute<{ bill_line_id: string; qty: string }>(sql`
      select l.bill_line_id, sum(l.qty)::text as qty from purchase_return_lines l join purchase_returns r on r.id = l.return_id
      where r.bill_id = ${bill.id} and r.kind = 'shortage' and r.status = 'posted' group by 1`);
    for (const b of billLines) {
      const rl = rls.find((x) => x.id === b.line.receiptLineId);
      if (rl) shortCap.set(b.line.id, dec(rl.shortQty).minus([...prior].find((p) => p.bill_line_id === b.line.id)?.qty ?? 0));
    }
  }''', '''  const kind = input.kind ?? (input.shortage ? "shortage" : "goods");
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
  }''')
rep('    if (input.shortage && dec(l.qty).gt(shortCap.get(bl.line.id) ?? 0)) throw badRequest("over_shortage");',
    '    if (kind !== "goods" && dec(l.qty).gt(shortCap.get(bl.line.id) ?? 0)) throw badRequest("over_shortage");')
rep('number, date: input.date, reason: input.reason, kind: input.shortage ? "shortage" : "goods", supplyKind',
    'number, date: input.date, reason: input.reason, kind, supplyKind')
rep('prepared.filter((p) => p.bl.kind === "goods" && !input.shortage).map(', 'prepared.filter((p) => p.bl.kind === "goods" && kind === "goods").map(')

# ---- goods sent back: a claim on the supplier
rep('''    await tx.update(tables.goodsReceiptLines).set({ qty: q4(dec(l.qty).minus(qty)), returnedQty: q4(dec(l.returnedQty).plus(qty)) }).where(eq(tables.goodsReceiptLines.id, l.id));
    if (l.orderLineId) await tx.update(tables.purchaseOrderLines).set({ receivedQty: sql`${tables.purchaseOrderLines.receivedQty} - ${q4(qty)}` }).where(eq(tables.purchaseOrderLines.id, l.orderLineId));
  }''', '''    await tx.update(tables.goodsReceiptLines).set({ qty: q4(dec(l.qty).minus(qty)), returnedQty: q4(dec(l.returnedQty).plus(qty)) }).where(eq(tables.goodsReceiptLines.id, l.id));
    if (l.orderLineId) await tx.update(tables.purchaseOrderLines).set({ receivedQty: sql`${tables.purchaseOrderLines.receivedQty} - ${q4(qty)}` }).where(eq(tables.purchaseOrderLines.id, l.orderLineId));
    await recordReturnClaim(tx, actor, { id: r.id, companyId: r.companyId, supplierId: r.supplierId, date: input.date }, { id: l.id, itemId: l.itemId, rate: l.rate }, q4(qty));
  }''')

open(p, "w", encoding="utf-8").write(s)
print("patched")
