p = "apps/api/src/routes/purchasing.ts"
s = open(p, encoding="utf-8").read()


def rep(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old[:80])
    s = s.replace(old, new)


rep('import { addQuote, archiveQuote, billShortages, purchaseMatch, quoteComparison, receivingAgainstOrder, supplierScorecard } from "../services/purchasereports.js";',
    '''import { addQuote, archiveQuote, billShortages, createOrderFromQuote, purchaseMatch, quoteComparison, receivingAgainstOrder, supplierScorecard } from "../services/purchasereports.js";
import { checkBill, matchExceptions, releaseBillHold } from "../services/billmatch.js";
import { debitNoteForClaim, listClaims, setClaimOwner, settleClaim, waiveClaim } from "../services/supplierclaims.js";
import { getSupplierProfile, upsertSupplierProfile } from "../services/supplierprofile.js";''')
rep('import { setConfirmedDate } from "../services/poconfirm.js";',
    'import { confirmPurchaseOrder, etaHistory, lateOrders, reviseEta, setConfirmedDate } from "../services/poconfirm.js";')
rep('  createPurchaseReturn, decidePurchaseOrder, purchaseApprovalLimit, setOrderStatus, setPurchaseApprovalLimit,\n} from "../services/purchasing.js";',
    '  createPurchaseReturn, decidePurchaseOrder, purchaseApprovalLimit, roleApprovalLimits, setOrderStatus, setPurchaseApprovalLimit, setRoleApprovalLimit,\n} from "../services/purchasing.js";')

# quotes: wanted quantity, archive with company
rep('''    const q = z.object({ itemId: z.uuid(), companyId: z.uuid().optional() }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => quoteComparison(tx, q.itemId, q.companyId));''',
    '''    const q = z.object({ itemId: z.uuid(), companyId: z.uuid().optional(), qty: Qty.optional() }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => quoteComparison(tx, q.itemId, q.companyId, q.qty));''')
rep('''    await withTenant(db, auth.tenantId, (tx) => archiveQuote(tx, actor(auth, req.ip), IdParam.parse(req.params).id));
    return { ok: true };
  });''', '''    await withTenant(db, auth.tenantId, (tx) => archiveQuote(tx, actor(auth, req.ip), IdParam.parse(req.params).id));
    return { ok: true };
  });
  /** A purchase order from a quote: the quoted item at the quoted rate, the quote's lead time as the expected date. */
  app.post("/purchase/quotes/:id/order", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const b = z.object({ qty: Qty, date: IsoDate, branchId: z.uuid().optional(), companyId: z.uuid().optional() }).parse(req.body);
    assertDateRight(auth, b.date);
    return reply.code(201).send(await withTenant(db, auth.tenantId, (tx) => createOrderFromQuote(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b, auth.permissions.has("purchase.approve"), auth.role)));
  });''')

# orders: role-aware approval
rep('(tx) => createPurchaseOrder(tx, actor(auth, req.ip), body, auth.permissions.has("purchase.approve"))));',
    '(tx) => createPurchaseOrder(tx, actor(auth, req.ip), body, auth.permissions.has("purchase.approve"), auth.role)));')
rep('(tx) => decidePurchaseOrder(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b.decision, b.note));',
    '(tx) => decidePurchaseOrder(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b.decision, b.note, auth.role));')

rep('''  /** The date the supplier has confirmed for an open order; null clears it. */''', '''  /** The most each role may approve on one order, on top of the company limit. */
  app.get("/settings/purchase-approval-limits", { preHandler: can("settings.view") }, async (req) => withTenant(db, requireTenant(req).tenantId, (tx) => roleApprovalLimits(tx)));
  app.put("/settings/purchase-approval-limits", { preHandler: can("settings.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ role: z.string().trim().min(1).max(40), limit: Money.nullable() }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => setRoleApprovalLimit(tx, actor(auth, req.ip), b.role, b.limit));
  });

  /** What has been agreed with a supplier: lead time, minimum order, payment terms, freight, usual store. */
  app.get("/suppliers/:id/profile", { preHandler: can("purchase.view") }, async (req) =>
    withTenant(db, requireTenant(req).tenantId, (tx) => getSupplierProfile(tx, IdParam.parse(req.params).id)));
  app.put("/suppliers/:id/profile", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({
      leadDays: z.number().int().min(0).max(365).nullable().optional(), minOrderValue: Money.nullable().optional(), moq: Qty.nullable().optional(),
      paymentTermsDays: z.number().int().min(0).max(365).nullable().optional(), freightTerms: z.enum(["paid", "to_pay", "included"]).nullable().optional(),
      freightPerUnit: Rate.nullable().optional(), defaultWarehouseId: z.uuid().nullable().optional(), notes: z.string().max(500).nullable().optional(),
    }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => upsertSupplierProfile(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b));
  });

  /** The supplier has acknowledged the order. */
  app.post("/purchase-orders/:id/confirm", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ supplierRef: z.string().trim().max(40).optional(), confirmedOn: IsoDate.optional(), promisedOn: IsoDate.optional() }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => confirmPurchaseOrder(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b));
  });
  /** The date an open order is expected has moved. */
  app.post("/purchase-orders/:id/eta", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ newDate: IsoDate, reason: z.string().trim().min(3).max(200), kind: z.enum(["expected", "confirmed"]).optional() }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => reviseEta(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b));
  });
  app.get("/purchase-orders/:id/eta-history", { preHandler: can("purchase.view") }, async (req) =>
    withTenant(db, requireTenant(req).tenantId, (tx) => etaHistory(tx, IdParam.parse(req.params).id)));
  /** Open orders whose date has passed with goods still to come. */
  app.get("/purchase/late-orders", { preHandler: can("purchase.view") }, async (req) => {
    const q = z.object({ asOf: IsoDate.optional(), companyId: z.uuid().optional() }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => lateOrders(tx, q.asOf ?? businessDate(), q.companyId));
  });

  /** Supplier bills that do not match the order and receipt, with the lines at fault. */
  app.get("/purchase/match-exceptions", { preHandler: can("purchase.view") }, async (req) => {
    const q = z.object({ from: IsoDate, to: IsoDate, companyId: z.uuid().optional() }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => matchExceptions(tx, q.from, q.to, q.companyId));
  });
  app.post("/purchase-bills/:id/recheck", { preHandler: can("purchase.edit") }, async (req) =>
    withTenant(db, requireTenant(req).tenantId, (tx) => checkBill(tx, IdParam.parse(req.params).id)));
  /** Lets a bill on hold go to payment; needs the approve right and a reason. */
  app.post("/purchase-bills/:id/release-hold", { preHandler: can("purchase.approve") }, async (req) => {
    const auth = requireTenant(req);
    const { reason } = Reason.parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => releaseBillHold(tx, actor(auth, req.ip), IdParam.parse(req.params).id, reason));
    return { ok: true };
  });

  /** What suppliers owe us for short and damaged goods: who is chasing each claim, by when, and how it ended. */
  app.get("/supplier-claims", { preHandler: can("purchase.view") }, async (req) => {
    const q = z.object({ status: z.enum(["open", "settled", "waived"]).optional(), supplierId: z.uuid().optional(), companyId: z.uuid().optional() }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => listClaims(tx, q));
  });
  app.post("/supplier-claims/:id/owner", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ ownerId: z.uuid().nullable() }).parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => setClaimOwner(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b.ownerId));
    return { ok: true };
  });
  app.post("/supplier-claims/:id/settle", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ note: z.string().trim().max(300).optional(), debitNoteId: z.uuid().optional(), settledOn: IsoDate.optional() }).parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => settleClaim(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b));
    return { ok: true };
  });
  app.post("/supplier-claims/:id/waive", { preHandler: can("purchase.approve") }, async (req) => {
    const auth = requireTenant(req);
    const { reason } = Reason.parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => waiveClaim(tx, actor(auth, req.ip), IdParam.parse(req.params).id, reason));
    return { ok: true };
  });
  /** Raises the debit note for a short or damaged claim against the bill that billed those goods, and settles the claim with it. */
  app.post("/supplier-claims/:id/debit-note", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const b = z.object({ date: IsoDate, billId: z.uuid().optional() }).parse(req.body);
    assertDateRight(auth, b.date);
    return reply.code(201).send(await withTenant(db, auth.tenantId, (tx) => debitNoteForClaim(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b)));
  });

  /** The date the supplier has confirmed for an open order; null clears it. */''')

# receipts: over, substitute, strays
rep('''      landedCharges: z.array(LandedCharge).max(100).optional(),
      lines: z.array(z.object({''', '''      landedCharges: z.array(LandedCharge).max(100).optional(),
      exceptions: z.array(z.object({ kind: z.literal("not_on_order"), itemId: z.uuid(), qty: Qty, note: z.string().trim().max(200).optional() })).max(100).optional(),
      lines: z.array(z.object({
        acceptOver: z.boolean().optional(), substituteNote: z.string().trim().min(3).max(200).optional(),''')
rep('const r = await withTenant(db, auth.tenantId, (tx) => createGoodsReceipt(tx, actor(auth, req.ip), body));',
    'const r = await withTenant(db, auth.tenantId, (tx) => createGoodsReceipt(tx, actor(auth, req.ip), body, auth.permissions.has("purchase.approve")));')

# returns: kind
rep('billId: z.uuid(), date: IsoDate, reason: z.string().trim().min(3).max(300), warehouseId: z.uuid().optional(), shortage: z.boolean().optional(),',
    'billId: z.uuid(), date: IsoDate, reason: z.string().trim().min(3).max(300), warehouseId: z.uuid().optional(), shortage: z.boolean().optional(), kind: z.enum(["goods", "shortage", "damaged"]).optional(),')

rep('import { DEFECT_CODES } from "@varchasv/domain";', 'import { DEFECT_CODES, businessDate } from "@varchasv/domain";')
open(p, "w", encoding="utf-8").write(s)
print("patched")
