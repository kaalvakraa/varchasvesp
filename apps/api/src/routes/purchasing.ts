import { assertDateRight } from "../lib/rights.js";
import { and, asc, desc, eq, gte, inArray, lte } from "drizzle-orm";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { DEFECT_CODES, businessDate } from "@varchasv/domain";
import { tables, withTenant, type Db } from "@varchasv/db";
import { can, canAll, requireTenant } from "../plugins/auth.js";
import { badRequest, forbidden, notFound } from "../lib/errors.js";
import { requireStepUp } from "../lib/stepup.js";
import { getPurchaseBillDraft, listPurchaseBillDrafts, postPurchaseBillDraft, saveAndroidBillDraft } from "../services/purchase-bill-drafts.js";
import { cleanBill } from "../integrations/receipts.js";
import { sql } from "drizzle-orm";
import { env } from "../env.js";
import { hashToken } from "../lib/session.js";
import { awardRfq, cancelRfq, convertRfq, createRfq, createRfqInvites, getRfq, listRfqs, publicRfqView, recordRfqResponse, rfqInviteStatus, submitPublicRfq } from "../services/rfq.js";
import { addQuote, archiveQuote, billShortages, createOrderFromQuote, purchaseMatch, quoteComparison, receivingAgainstOrder, supplierScorecard } from "../services/purchasereports.js";
import { checkBill, matchExceptions, releaseBillHold } from "../services/billmatch.js";
import { debitNoteForClaim, listClaims, setClaimOwner, settleClaim, waiveClaim } from "../services/supplierclaims.js";
import { getSupplierProfile, upsertSupplierProfile } from "../services/supplierprofile.js";
import { resolveCompany } from "../services/accounting.js";
import { purchaseFlow } from "../services/purchaseflow.js";
import { confirmPurchaseOrder, etaHistory, lateOrders, reviseEta, setConfirmedDate } from "../services/poconfirm.js";
import {
  addLandedCharges, cancelGoodsReceipt, holdList, releaseHold, returnToSupplier, supplierClaims, cancelPurchaseBill, cancelPurchaseReturn, createGoodsReceipt, createPurchaseBill, createPurchaseOrder, purchaseHistory,
  createPurchaseReturn, decidePurchaseOrder, purchaseApprovalLimit, roleApprovalLimits, selfInvoiceDoc, setOrderStatus, setPurchaseApprovalLimit, setRoleApprovalLimit, setUserApprovalLimit, userApprovalLimits,
} from "../services/purchasing.js";
import { calendarDate, withinPlaces, numberMatching } from "../lib/validation.js";

const IsoDate = calendarDate();
// Each of these takes text or a plain JSON number, and `withinPlaces` holds both forms to the same number of
// decimal places. Only the text pattern used to carry that rule, so a discount sent as the number 0.005 was
// stored as 0.01 while the tax on the same line was worked out from 0.005, leaving the two 1 paisa apart.
const Qty = z.union([z.string().regex(/^\d+(\.\d{1,4})?$/, "invalid_qty"), z.number().positive().refine(numberMatching(/^\d+(\.\d{1,4})?$/), "invalid_qty")]).transform(String).refine(withinPlaces(4), "invalid_qty");
const Rate = z.union([z.string().regex(/^\d+(\.\d{1,4})?$/, "invalid_rate"), z.number().nonnegative().refine(numberMatching(/^\d+(\.\d{1,4})?$/), "invalid_rate")]).transform(String).refine(withinPlaces(4), "invalid_rate");
const Money = z.union([z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_amount"), z.number().nonnegative().refine(numberMatching(/^\d+(\.\d{1,2})?$/), "invalid_amount")]).transform(String).refine(withinPlaces(2), "invalid_amount");
/** A GST rate is a percentage, which the line may override for the item. Cess has its own, wider bound: a specific cess on some goods runs to several hundred percent. */
const Pct = z.union([z.string().regex(/^\d{1,3}(\.\d{1,3})?$/, "invalid_percent").refine((v) => Number(v) <= 100, "invalid_percent"), z.number().min(0).max(100).refine(numberMatching(/^\d{1,3}(\.\d{1,3})?$/), "invalid_percent")]).transform(String).refine(withinPlaces(3), "invalid_percent");
const CessPct = z.union([z.string().regex(/^\d{1,4}(\.\d{1,3})?$/, "invalid_percent"), z.number().min(0).max(1000).refine(numberMatching(/^\d{1,4}(\.\d{1,3})?$/), "invalid_percent")]).transform(String).refine(withinPlaces(3), "invalid_percent");
const Reason = z.object({ reason: z.string().trim().min(3).max(300) });
const IdParam = z.object({ id: z.uuid() });

/** One inward charge. The split over the lines is worked out from the basis; a typed split is checked against it. Direct needs the one line named. */
const LandedCharge = z.object({
  description: z.string().trim().min(3).max(120), sourceDocument: z.string().trim().min(1).max(120),
  grossAmount: Money, recoverableGst: Money.optional(), allocationBasis: z.enum(["direct", "weight", "volume", "net_value", "units"]),
  allocations: z.array(z.object({ lineIndex: z.number().int().min(0).max(299), amount: Money })).max(300).optional(),
});

const PriceLine = z.object({
  itemId: z.uuid(), qty: Qty, rate: Rate, discount: Money.optional(), gstRate: Pct.optional(), cessRate: CessPct.optional(), description: z.string().max(200).optional(),
});

const PurchaseBill = z.object({
  companyId: z.uuid().optional(), branchId: z.uuid().optional(), supplierId: z.uuid(), orderId: z.uuid().optional(), date: IsoDate,
  supplierInvoiceNo: z.string().trim().min(1).max(16), supplierInvoiceDate: IsoDate, dueOn: IsoDate.optional(),
  reverseCharge: z.boolean().optional(), narration: z.string().max(300).optional(), projectId: z.uuid().optional(),
  lines: z.array(PriceLine.extend({
    receiptLineId: z.uuid().optional(), orderLineId: z.uuid().optional(), warehouseId: z.uuid().optional(),
    batchNo: z.string().max(40).optional(), expiry: IsoDate.optional(),
  })).min(1).max(300),
});

const AndroidReading = z.object({
  clientId: z.uuid(),
  fields: z.object({
    vendorName: z.string().trim().max(100).nullish(), vendorGstin: z.string().trim().length(15).nullish(),
    invoiceNo: z.string().trim().max(30).nullish(), date: IsoDate.nullish(), total: Money.nullish(),
    lines: z.array(z.object({
      description: z.string().trim().min(1).max(200), hsn: z.string().regex(/^\d{4,8}$/).nullish(),
      qty: Qty.nullish(), rate: Rate.nullish(), gstRate: Pct.nullish(),
    })).max(100),
  }),
});

export async function purchasingRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const actor = (auth: { tenantId: string; user: { id: string } }, ip: string) => ({ tenantId: auth.tenantId, userId: auth.user.id, ip });

  /** Header rows with the supplier's name, for list screens. */
  const list = <T extends typeof tables.purchaseOrders | typeof tables.goodsReceipts | typeof tables.purchaseBills | typeof tables.purchaseReturns>(path: string, table: T) =>
    app.get(path, { preHandler: can("purchase.view") }, async (req) => {
      const auth = requireTenant(req);
      const q = z.object({ companyId: z.uuid().optional(), status: z.string().max(12).optional(), supplierId: z.uuid().optional(), from: IsoDate.optional(), to: IsoDate.optional() }).parse(req.query);
      return withTenant(db, auth.tenantId, async (tx) => {
        const company = await resolveCompany(tx, q.companyId);
        const t = table as typeof tables.purchaseBills;
        const rows = await tx.select({ doc: t, supplierName: tables.accounts.name }).from(t)
          .innerJoin(tables.accounts, eq(tables.accounts.id, t.supplierId))
          .where(and(
            eq(t.companyId, company.id), q.status ? eq(t.status, q.status) : undefined, q.supplierId ? eq(t.supplierId, q.supplierId) : undefined,
            q.from ? gte(t.date, q.from) : undefined, q.to ? lte(t.date, q.to) : undefined,
          ))
          .orderBy(desc(t.date), desc(t.createdAt)).limit(500);
        return rows.map((r) => ({ ...r.doc, supplierName: r.supplierName }));
      });
    });
  list("/purchase-orders", tables.purchaseOrders);
  list("/goods-receipts", tables.goodsReceipts);
  list("/purchase-bills", tables.purchaseBills);
  list("/purchase-returns", tables.purchaseReturns);

  const withLines = async (tenantId: string, header: typeof tables.purchaseBills, id: string, lineTable: typeof tables.purchaseBillLines, fk: "billId" | "orderId" | "receiptId" | "returnId") =>
    withTenant(db, tenantId, async (tx) => {
      const [doc] = await tx.select({ doc: header, supplierName: tables.accounts.name, supplierGstin: tables.accounts.gstin })
        .from(header).innerJoin(tables.accounts, eq(tables.accounts.id, header.supplierId)).where(eq(header.id, id));
      if (!doc) throw notFound();
      const lt = lineTable as unknown as typeof tables.purchaseBillLines & Record<string, typeof tables.purchaseBillLines.billId>;
      const lines = await tx.select({ line: lt, itemName: tables.items.name, itemNameHi: tables.items.nameHi, hsn: tables.items.hsn })
        .from(lt).innerJoin(tables.items, eq(tables.items.id, lt.itemId))
        .where(eq(lt[fk]!, id)).orderBy(asc(lt.lineNo));
      return { ...doc.doc, supplierName: doc.supplierName, supplierGstin: doc.supplierGstin, lines: lines.map((l) => ({ ...l.line, itemName: l.itemName, itemNameHi: l.itemNameHi, hsn: l.hsn })) };
    });

  app.get("/purchase-orders/:id", { preHandler: can("purchase.view") }, async (req) =>
    withLines(requireTenant(req).tenantId, tables.purchaseOrders as never, IdParam.parse(req.params).id, tables.purchaseOrderLines as never, "orderId"));
  app.get("/goods-receipts/:id", { preHandler: can("purchase.view") }, async (req) => {
    const tenantId = requireTenant(req).tenantId;
    const id = IdParam.parse(req.params).id;
    const receipt = await withLines(tenantId, tables.goodsReceipts as never, id, tables.goodsReceiptLines as never, "receiptId");
    const landedCharges = await withTenant(db, tenantId, async (tx) => {
      const charges = await tx.select().from(tables.goodsReceiptLandedCharges).where(eq(tables.goodsReceiptLandedCharges.receiptId, id)).orderBy(asc(tables.goodsReceiptLandedCharges.createdAt));
      if (!charges.length) return [];
      const allocations = await tx.select({ allocation: tables.goodsReceiptLandedAllocations, lineNo: tables.goodsReceiptLines.lineNo, itemId: tables.goodsReceiptLines.itemId })
        .from(tables.goodsReceiptLandedAllocations).innerJoin(tables.goodsReceiptLines, eq(tables.goodsReceiptLines.id, tables.goodsReceiptLandedAllocations.receiptLineId))
        .where(inArray(tables.goodsReceiptLandedAllocations.chargeId, charges.map((charge) => charge.id))).orderBy(asc(tables.goodsReceiptLines.lineNo));
      return charges.map((charge) => ({ ...charge, allocations: allocations.filter((row) => row.allocation.chargeId === charge.id).map((row) => ({ ...row.allocation, lineNo: row.lineNo, itemId: row.itemId })) }));
    });
    const exceptions = await withTenant(db, tenantId, (tx) => tx.select().from(tables.goodsReceiptExceptions).where(eq(tables.goodsReceiptExceptions.receiptId, id)).orderBy(asc(tables.goodsReceiptExceptions.at)));
    return { ...receipt, landedCharges, exceptions };
  });
  app.get("/items/:id/purchase-history", { preHandler: can("purchase.view") }, async (req) => {
    const { limit } = z.object({ limit: z.coerce.number().int().min(1).max(20).default(5) }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => purchaseHistory(tx, IdParam.parse(req.params).id, limit));
  });
  app.get("/purchase-bills/:id", { preHandler: can("purchase.view") }, async (req) =>
    withLines(requireTenant(req).tenantId, tables.purchaseBills, IdParam.parse(req.params).id, tables.purchaseBillLines, "billId"));
  /** The reverse-charge self-invoice (s.31(3)(f) r/w Rule 47A) for a bill booked against an unregistered supplier. */
  app.get("/purchase-bills/:id/self-invoice", { preHandler: can("purchase.view") }, async (req) =>
    withTenant(db, requireTenant(req).tenantId, (tx) => selfInvoiceDoc(tx, IdParam.parse(req.params).id)));
  /** The trail one document belongs to: purchase order, goods receipt, bill, payments and returns to the supplier. */
  app.get("/purchase/flow", { preHandler: can("purchase.view") }, async (req) => {
    const q = z.object({ kind: z.enum(["order", "receipt", "bill", "return"]), id: z.uuid() }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => purchaseFlow(tx, q.kind, q.id));
  });
  /** Ordered, received and billed for one order, line by line, with what to look at. */
  app.get("/purchase/match", { preHandler: can("purchase.view") }, async (req) => {
    const q = z.object({ orderId: z.uuid() }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => purchaseMatch(tx, q.orderId));
  });
  /** Goods counted at the gate against an order: what is short, over, not on the order, or a code nobody knows. Saves nothing. */
  app.post("/purchase-orders/:id/receiving-check", { preHandler: can("purchase.view") }, async (req) => {
    const id = IdParam.parse(req.params).id;
    const body = z.object({ scans: z.array(z.object({ code: z.string().trim().min(1).max(60), qty: Qty })).max(2000) }).parse(req.body);
    return withTenant(db, requireTenant(req).tenantId, (tx) => receivingAgainstOrder(tx, id, body.scans));
  });
  /** Supplier measures over a date range: on time, in full, short and damaged, lead time, billed rate against ordered rate. */
  app.get("/purchase/supplier-scorecard", { preHandler: can("purchase.view") }, async (req) => {
    const q = z.object({ from: IsoDate, to: IsoDate, companyId: z.uuid().optional() }).parse(req.query);
    if (q.to < q.from) throw badRequest("invalid_dates");
    return withTenant(db, requireTenant(req).tenantId, (tx) => supplierScorecard(tx, q.from, q.to, q.companyId));
  });
  /** Quotes for one item side by side, cheapest landed cost first. */
  app.get("/purchase/quotes", { preHandler: can("purchase.view") }, async (req) => {
    const q = z.object({ itemId: z.uuid(), companyId: z.uuid().optional(), qty: Qty.optional() }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => quoteComparison(tx, q.itemId, q.companyId, q.qty));
  });
  app.post("/purchase/quotes", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const b = z.object({
      supplierId: z.uuid(), itemId: z.uuid(), rate: Rate, extraCost: Rate.optional(), minQty: Qty.optional(), leadDays: z.number().int().min(0).max(365).optional(),
      quotedOn: IsoDate, validUntil: IsoDate.optional(), note: z.string().max(200).optional(), companyId: z.uuid().optional(),
    }).parse(req.body);
    return reply.code(201).send(await withTenant(db, auth.tenantId, (tx) => addQuote(tx, actor(auth, req.ip), b)));
  });
  app.post("/purchase/quotes/:id/archive", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    await withTenant(db, auth.tenantId, (tx) => archiveQuote(tx, actor(auth, req.ip), IdParam.parse(req.params).id));
    return { ok: true };
  });
  /** A purchase order from a quote: the quoted item at the quoted rate, the quote's lead time as the expected date. */
  app.post("/purchase/quotes/:id/order", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const b = z.object({ qty: Qty, date: IsoDate, branchId: z.uuid().optional(), companyId: z.uuid().optional() }).parse(req.body);
    assertDateRight(auth, b.date);
    return reply.code(201).send(await withTenant(db, auth.tenantId, (tx) => createOrderFromQuote(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b, auth.permissions.has("purchase.approve"), auth.role)));
  });
  // ---- requests for quotation ----------------------------------------------------------------

  app.get("/purchase/rfqs", { preHandler: can("purchase.view") }, async (req) => {
    const q = z.object({ companyId: z.uuid().optional() }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => listRfqs(tx, q.companyId));
  });
  app.post("/purchase/rfqs", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const b = z.object({
      companyId: z.uuid().optional(), date: IsoDate, respondBy: IsoDate.optional(), narration: z.string().max(300).optional(),
      supplierIds: z.array(z.uuid()).min(1).max(30), lines: z.array(z.object({ itemId: z.uuid(), qty: Qty, note: z.string().max(200).optional() })).min(1).max(200),
    }).parse(req.body);
    return reply.code(201).send(await withTenant(db, auth.tenantId, (tx) => createRfq(tx, actor(auth, req.ip), b)));
  });
  app.get("/purchase/rfqs/:id", { preHandler: can("purchase.view") }, async (req) =>
    withTenant(db, requireTenant(req).tenantId, (tx) => getRfq(tx, IdParam.parse(req.params).id)));
  app.post("/purchase/rfqs/:id/responses", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const b = z.object({
      supplierId: z.uuid(), lineId: z.uuid(), rate: Rate, extraCost: Rate.optional(), minQty: Qty.optional(), leadDays: z.number().int().min(0).max(365).optional(),
      validUntil: IsoDate.optional(), note: z.string().max(160).optional(),
    }).parse(req.body);
    return reply.code(201).send(await withTenant(db, auth.tenantId, (tx) => recordRfqResponse(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b)));
  });
  /** Links for the suppliers to answer on their own, without signing in. The links are shown once; making new ones cancels the old. */
  app.post("/purchase/rfqs/:id/invites", { preHandler: can("purchase.edit") }, async (req, reply) => {
    const auth = requireTenant(req);
    const b = z.object({ supplierIds: z.array(z.uuid()).max(100).optional() }).parse(req.body ?? {});
    return reply.code(201).send(await withTenant(db, auth.tenantId, (tx) => createRfqInvites(tx, actor(auth, req.ip), IdParam.parse(req.params).id, { origin: env.WEB_ORIGIN, supplierIds: b.supplierIds })));
  });
  app.get("/purchase/rfqs/:id/invites", { preHandler: can("purchase.view") }, async (req) =>
    withTenant(db, requireTenant(req).tenantId, (tx) => rfqInviteStatus(tx, IdParam.parse(req.params).id)));

  // ---- public: a supplier's own link to answer one request (see public-routes.ts) ------------------------------------
  const Token = z.object({ token: z.string().min(20).max(64).regex(/^[A-Za-z0-9_-]+$/) });
  const lookup = async (token: string) => {
    const rows = await db.execute<{ tenant_id: string; invite_id: string; rfq_id: string; supplier_id: string; used_at: string | null }>(sql`select * from rfq_invite_by_token(${hashToken(token)})`);
    const r = rows[0];
    if (!r) throw notFound("link_expired");
    return { tenantId: r.tenant_id, inviteId: r.invite_id, rfqId: r.rfq_id, supplierId: r.supplier_id, usedAt: r.used_at ? new Date(r.used_at) : null };
  };
  app.get("/public/rfq/:token", { config: { rateLimit: { max: 60, timeWindow: "1 minute" } } }, async (req) => {
    const inv = await lookup(Token.parse(req.params).token);
    return withTenant(db, inv.tenantId, (tx) => publicRfqView(tx, inv));
  });
  app.post("/public/rfq/:token", { config: { rateLimit: { max: 20, timeWindow: "1 minute" } } }, async (req, reply) => {
    const inv = await lookup(Token.parse(req.params).token);
    const b = z.object({ answers: z.array(z.object({
      lineId: z.uuid(), rate: Rate, extraCost: Rate.optional(), minQty: Qty.optional(), leadDays: z.number().int().min(0).max(365).optional(),
      validUntil: IsoDate.optional(), note: z.string().trim().max(200).optional(),
    })).min(1).max(300) }).parse(req.body);
    return reply.code(201).send(await withTenant(db, inv.tenantId, (tx) => submitPublicRfq(tx, inv, b.answers, req.ip)));
  });

  app.post("/purchase/rfqs/:id/award", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ awards: z.array(z.object({ lineId: z.uuid(), responseId: z.uuid(), qty: Qty.optional() })).max(400).optional(), wholeSupplierId: z.uuid().optional() }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => awardRfq(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b));
  });
  app.post("/purchase/rfqs/:id/convert", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const b = z.object({ date: IsoDate, branchId: z.uuid().optional() }).parse(req.body);
    assertDateRight(auth, b.date);
    return reply.code(201).send(await withTenant(db, auth.tenantId, (tx) => convertRfq(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b, auth.permissions.has("purchase.approve"), auth.role)));
  });
  app.post("/purchase/rfqs/:id/cancel", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    const { reason } = z.object({ reason: z.string().trim().min(3).max(300) }).parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => cancelRfq(tx, actor(auth, req.ip), IdParam.parse(req.params).id, reason));
    return { ok: true };
  });
  app.get("/purchase-bills/:id/shortages", { preHandler: can("purchase.view") }, async (req) =>
    withTenant(db, requireTenant(req).tenantId, (tx) => billShortages(tx, IdParam.parse(req.params).id)));
  app.get("/purchase-returns/:id", { preHandler: can("purchase.view") }, async (req) =>
    withLines(requireTenant(req).tenantId, tables.purchaseReturns as never, IdParam.parse(req.params).id, tables.purchaseReturnLines as never, "returnId"));

  // ---- create -------------------------------------------------------------------------------

  app.post("/purchase-orders", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const body = z.object({
      companyId: z.uuid().optional(), branchId: z.uuid().optional(), supplierId: z.uuid(), date: IsoDate, expectedOn: IsoDate.optional(),
      narration: z.string().max(300).optional(), lines: z.array(PriceLine).min(1).max(300),
    }).parse(req.body);
    // Above the company's limit an order waits for someone with the purchase approve right, unless that is who raised it.
    return reply.code(201).send(await withTenant(db, auth.tenantId, (tx) => createPurchaseOrder(tx, actor(auth, req.ip), body, auth.permissions.has("purchase.approve"), auth.role)));
  });
  app.post("/purchase-orders/:id/decide", { preHandler: can("purchase.approve") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ decision: z.enum(["approve", "reject"]), note: z.string().trim().max(200).optional() }).parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => decidePurchaseOrder(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b.decision, b.note, auth.role));
    return { ok: true };
  });
  app.get("/settings/purchase-approval", { preHandler: can("settings.view") }, async (req) => withTenant(db, requireTenant(req).tenantId, (tx) => purchaseApprovalLimit(tx)));
  app.put("/settings/purchase-approval", { preHandler: can("settings.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ limit: Money.nullable() }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => setPurchaseApprovalLimit(tx, actor(auth, req.ip), b.limit));
  });

  /** The most each role may approve on one order, on top of the company limit. */
  app.get("/settings/purchase-approval-limits", { preHandler: can("settings.view") }, async (req) => withTenant(db, requireTenant(req).tenantId, (tx) => roleApprovalLimits(tx)));
  app.put("/settings/purchase-approval-limits", { preHandler: can("settings.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ role: z.string().trim().min(1).max(40), limit: Money.nullable() }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => setRoleApprovalLimit(tx, actor(auth, req.ip), b.role, b.limit));
  });

  /** The most one person may approve on one order; it replaces the limit of their role. */
  app.get("/settings/purchase-approval-limits/people", { preHandler: can("settings.view") }, async (req) => withTenant(db, requireTenant(req).tenantId, (tx) => userApprovalLimits(tx)));
  app.put("/settings/purchase-approval-limits/people", { preHandler: can("settings.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ userId: z.uuid(), limit: Money.nullable() }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => setUserApprovalLimit(tx, actor(auth, req.ip), b.userId, b.limit));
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

  /** The date the supplier has confirmed for an open order; null clears it. */
  app.put("/purchase-orders/:id/confirmed-date", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    const b = z.object({ confirmedOn: IsoDate.nullable() }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => setConfirmedDate(tx, actor(auth, req.ip), IdParam.parse(req.params).id, b.confirmedOn));
  });
  app.post("/purchase-orders/:id/close", { preHandler: can("purchase.edit") }, async (req) => {
    const auth = requireTenant(req);
    await withTenant(db, auth.tenantId, (tx) => setOrderStatus(tx, actor(auth, req.ip), IdParam.parse(req.params).id, "closed"));
    return { ok: true };
  });

  app.post("/purchase-orders/:id/cancel", { preHandler: can("purchase.cancel") }, async (req) => {
    const auth = requireTenant(req);
    await withTenant(db, auth.tenantId, (tx) => setOrderStatus(tx, actor(auth, req.ip), IdParam.parse(req.params).id, "cancelled"));
    return { ok: true };
  });

  app.post("/goods-receipts", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const body = z.object({
      companyId: z.uuid().optional(), supplierId: z.uuid(), orderId: z.uuid().optional(), warehouseId: z.uuid().optional(), date: IsoDate,
      supplierChallan: z.string().max(40).optional(), narration: z.string().max(300).optional(),
      transporter: z.string().max(80).optional(), lrNumber: z.string().max(30).optional(), lrDate: IsoDate.optional(),
      landedCharges: z.array(LandedCharge).max(100).optional(),
      exceptions: z.array(z.object({ kind: z.literal("not_on_order"), itemId: z.uuid(), qty: Qty, note: z.string().trim().max(200).optional() })).max(100).optional(),
      lines: z.array(z.object({
        acceptOver: z.boolean().optional(), substituteNote: z.string().trim().min(3).max(200).optional(),
        itemId: z.uuid(), qty: Qty, rate: Rate.optional(), landedCostPerUnit: Rate.optional(), landedCostNote: z.string().trim().min(3).max(160).optional(), mrp: z.union([z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_amount"), z.number().positive().refine(numberMatching(/^\d+(\.\d{1,2})?$/), "invalid_amount")]).transform(String).optional(),
        orderLineId: z.uuid().optional(), batchNo: z.string().max(40).optional(), expiry: IsoDate.optional(),
        saleRate: z.union([z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_amount"), z.number().positive().refine(numberMatching(/^\d+(\.\d{1,2})?$/), "invalid_amount")]).transform(String).optional(),
        challanQty: Qty.optional(), short: z.union([Qty, z.literal("0")]).optional(), damaged: z.union([Qty, z.literal("0")]).optional(), defectCode: z.enum(DEFECT_CODES).optional(), hold: z.union([Qty, z.literal("0")]).optional(), serials: z.array(z.string().trim().min(1).max(40)).max(5000).optional(),
      })).min(1).max(300),
    }).parse(req.body);
    assertDateRight(auth, body.date);
    const r = await withTenant(db, auth.tenantId, (tx) => createGoodsReceipt(tx, actor(auth, req.ip), body, auth.permissions.has("purchase.approve")));
    return reply.code(201).send({ ...r.receipt, warnings: r.warnings });
  });

  app.post("/goods-receipts/:id/landed-charges", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const body = z.object({ landedCharges: z.array(LandedCharge).min(1).max(20) }).parse(req.body);
    const r = await withTenant(db, auth.tenantId, (tx) => addLandedCharges(tx, actor(auth, req.ip), IdParam.parse(req.params).id, body.landedCharges));
    return reply.code(201).send(r);
  });

  app.get("/goods-receipts/holds", { preHandler: can("purchase.view") }, async (req) => withTenant(db, requireTenant(req).tenantId, (tx) => holdList(tx)));
  app.get("/reports/supplier-claims", { preHandler: can("purchase.view") }, async (req) => {
    const q = z.object({ from: IsoDate, to: IsoDate }).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, (tx) => supplierClaims(tx, q.from, q.to));
  });
  app.post("/goods-receipts/:id/release-hold", { preHandler: can("purchase.approve") }, async (req) => {
    const auth = requireTenant(req);
    const body = z.object({ date: IsoDate, lines: z.array(z.object({ lineId: z.uuid(), accept: z.string().regex(/^\d+(\.\d{1,4})?$/).default("0"), reject: z.string().regex(/^\d+(\.\d{1,4})?$/).default("0") })).min(1).max(300) }).parse(req.body);
    assertDateRight(auth, body.date);
    return withTenant(db, auth.tenantId, (tx) => releaseHold(tx, actor(auth, req.ip), IdParam.parse(req.params).id, body));
  });
  app.post("/goods-receipts/:id/return", { preHandler: can("purchase.create") }, async (req) => {
    const auth = requireTenant(req);
    const body = z.object({ date: IsoDate, reason: z.string().trim().min(3).max(200), lines: z.array(z.object({ lineId: z.uuid(), qty: Qty })).min(1).max(300) }).parse(req.body);
    assertDateRight(auth, body.date);
    return withTenant(db, auth.tenantId, (tx) => returnToSupplier(tx, actor(auth, req.ip), IdParam.parse(req.params).id, body));
  });
  app.post("/goods-receipts/:id/cancel", { preHandler: can("purchase.cancel") }, async (req) => {
    const auth = requireTenant(req);
    const { reason } = Reason.parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => cancelGoodsReceipt(tx, actor(auth, req.ip), IdParam.parse(req.params).id, reason));
    return { ok: true };
  });

  app.get("/purchase-bill-drafts", { preHandler: can("purchase.view") }, async (req) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, listPurchaseBillDrafts);
  });

  app.get("/purchase-bill-drafts/:id", { preHandler: can("purchase.view") }, async (req) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => getPurchaseBillDraft(tx, IdParam.parse(req.params).id));
  });

  app.post("/purchase-bill-drafts", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const { clientId, fields } = AndroidReading.parse(req.body);
    if (!fields.vendorName && !fields.vendorGstin && !fields.invoiceNo && !fields.lines.length) throw badRequest("empty_bill_draft");
    const reading = cleanBill({
      vendor_name: fields.vendorName, vendor_gstin: fields.vendorGstin, invoice_no: fields.invoiceNo,
      date: fields.date, total: fields.total, lines: fields.lines.map((line) => ({ ...line, gst_rate: line.gstRate })),
    });
    const draft = await withTenant(db, auth.tenantId, (tx) => saveAndroidBillDraft(tx, actor(auth, req.ip), clientId, reading));
    return reply.code(201).send(draft);
  });

  app.post("/purchase-bill-drafts/:id/approve", { preHandler: canAll("purchase.create", "purchase.approve") }, async (req, reply) => {
    const auth = requireTenant(req);
    if (auth.role !== "owner") throw forbidden("missing_permission");
    await requireStepUp(db, req);
    const { confirmedTotal, ...body } = PurchaseBill.extend({ confirmedTotal: Money }).parse(req.body);
    assertDateRight(auth, body.date);
    const posted = await withTenant(db, auth.tenantId, (tx) => postPurchaseBillDraft(tx, { ...actor(auth, req.ip), role: auth.role },
      IdParam.parse(req.params).id, body, confirmedTotal));
    return reply.code(201).send(posted);
  });

  app.post("/purchase-bills", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const body = PurchaseBill.parse(req.body);
    assertDateRight(auth, body.date);
    const r = await withTenant(db, auth.tenantId, (tx) => createPurchaseBill(tx, actor(auth, req.ip), body));
    return reply.code(201).send({ ...r.bill, warnings: r.warnings });
  });

  app.post("/purchase-bills/:id/cancel", { preHandler: can("purchase.cancel") }, async (req) => {
    const auth = requireTenant(req);
    const { reason } = Reason.parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => cancelPurchaseBill(tx, actor(auth, req.ip), IdParam.parse(req.params).id, reason));
    return { ok: true };
  });

  app.post("/purchase-returns", { preHandler: can("purchase.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const body = z.object({
      billId: z.uuid(), date: IsoDate, reason: z.string().trim().min(3).max(300), supplierNoteNo: z.string().trim().max(60).optional(), warehouseId: z.uuid().optional(), shortage: z.boolean().optional(), kind: z.enum(["goods", "shortage", "damaged"]).optional(),
      lines: z.array(z.object({ billLineId: z.uuid(), qty: Qty })).min(1).max(300),
    }).parse(req.body);
    assertDateRight(auth, body.date);
    const r = await withTenant(db, auth.tenantId, (tx) => createPurchaseReturn(tx, actor(auth, req.ip), body));
    return reply.code(201).send({ ...r.purchaseReturn, warnings: r.warnings });
  });

  app.post("/purchase-returns/:id/cancel", { preHandler: can("purchase.cancel") }, async (req) => {
    const auth = requireTenant(req);
    const { reason } = Reason.parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => cancelPurchaseReturn(tx, actor(auth, req.ip), IdParam.parse(req.params).id, reason));
    return { ok: true };
  });
}
