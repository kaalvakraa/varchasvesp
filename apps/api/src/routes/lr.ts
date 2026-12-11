import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import { createRateCard, listRateCards, suggestLrFreight, updateRateCard } from "../services/ratecards.js";
import { LR_STATUS, listLr, lrReconciliation, postLrFreight, reconcileLr, saveLr, unpostLrFreight } from "../services/lr.js";
import { calendarDate, numberMatching } from "../lib/validation.js";

const IsoDate = calendarDate();
const Money = z.union([z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_amount"), z.number().nonnegative().refine(numberMatching(/^\d+(\.\d{1,2})?$/), "invalid_amount")]).transform(String);
const Body = z.object({
  date: IsoDate, transporter: z.string().trim().min(1).max(80), lrNumber: z.string().trim().min(1).max(30),
  invoiceId: z.uuid().nullish(), customerId: z.uuid().nullish(), destination: z.string().trim().max(120).nullish(),
  packages: z.number().int().min(1).max(100000).optional(), weightKg: z.union([z.string().regex(/^\d+(\.\d{1,3})?$/), z.number().nonnegative().refine(numberMatching(/^\d+(\.\d{1,3})?$/))]).transform(String).nullish(),
  freight: Money.optional(), freightBy: z.enum(["paid", "to_pay"]).optional(),
  deliveryNoteId: z.uuid().nullish(), freightBilled: Money.optional(), freightBilledTo: z.enum(["customer", "transporter"]).optional(), transporterBill: Money.nullish(),
  status: z.enum(LR_STATUS).optional(), deliveredOn: IsoDate.nullish(), note: z.string().trim().max(300).nullish(),
  freightGstRate: z.union([z.string().regex(/^\d+(\.\d{1,2})?$/), z.number().nonnegative().refine(numberMatching(/^\d+(\.\d{1,2})?$/))]).transform(String).optional(), freightStateCode: z.string().regex(/^\d{2}$/).nullish(),
});
const Qty = z.union([z.string().regex(/^\d+(\.\d{1,3})?$/), z.number().nonnegative().refine(numberMatching(/^\d+(\.\d{1,3})?$/))]).transform(String);
const CardBody = z.object({
  transporter: z.string().trim().min(1).max(80), zone: z.string().trim().max(120).nullish(), basis: z.enum(["kg", "carton", "flat"]), minQty: Qty.optional(), maxQty: Qty.nullish(),
  rate: Money, minCharge: Money.optional(), gstRate: Money.optional(), validFrom: IsoDate.nullish(), validTo: IsoDate.nullish(), note: z.string().trim().max(200).nullish(),
});

/** LR and transport entries: what went out through which transporter, and whether it has arrived. */
export async function lrRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const ctx = (req: Parameters<typeof requireTenant>[0]) => {
    const a = requireTenant(req);
    return { a, actor: { tenantId: a.tenantId, userId: a.user.id, ip: req.ip } };
  };

  app.get("/lr-entries", { preHandler: can("sales.view") }, async (req) => {
    const q = z.object({ from: IsoDate.optional(), to: IsoDate.optional(), status: z.enum(LR_STATUS).optional(), search: z.string().max(60).optional() }).parse(req.query);
    const { a } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => listLr(tx, q));
  });
  // ---- transporter rate cards: what each transporter charges, and a freight suggestion for a new LR ------------------
  app.get("/transporter-rates", { preHandler: can("sales.view") }, async (req) => {
    const q = z.object({ includeArchived: z.enum(["true", "false"]).optional() }).parse(req.query);
    const { a } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => listRateCards(tx, { includeArchived: q.includeArchived === "true" }));
  });
  app.post("/transporter-rates", { preHandler: can("sales.edit") }, async (req, reply) => {
    const body = CardBody.parse(req.body);
    const { a, actor } = ctx(req);
    return reply.code(201).send(await withTenant(db, a.tenantId, (tx) => createRateCard(tx, actor, body)));
  });
  app.patch("/transporter-rates/:id", { preHandler: can("sales.edit") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const body = CardBody.partial().extend({ archived: z.boolean().optional() }).parse(req.body);
    const { a, actor } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => updateRateCard(tx, actor, id, body));
  });
  app.get("/lr-entries/suggest-freight", { preHandler: can("sales.view") }, async (req) => {
    const q = z.object({ transporter: z.string().trim().min(1).max(80), destination: z.string().trim().max(120).optional(), weightKg: Qty.optional(), packages: z.coerce.number().int().min(1).max(100000).optional(), date: IsoDate }).parse(req.query);
    const { a } = ctx(req);
    return { suggestion: await withTenant(db, a.tenantId, (tx) => suggestLrFreight(tx, q)) };
  });
  app.get("/lr-entries/reconcile", { preHandler: can("sales.view") }, async (req) => {
    const q = z.object({ from: IsoDate.optional(), to: IsoDate.optional() }).parse(req.query);
    const { a } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => lrReconciliation(tx, q));
  });
  app.get("/lr-entries/:id/reconcile", { preHandler: can("sales.view") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const { a } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => reconcileLr(tx, id));
  });
  app.post("/lr-entries", { preHandler: can("sales.create") }, async (req, reply) => {
    const body = Body.parse(req.body);
    const { a, actor } = ctx(req);
    return reply.code(201).send(await withTenant(db, a.tenantId, (tx) => saveLr(tx, actor, body)));
  });
  app.patch("/lr-entries/:id", { preHandler: can("sales.edit") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const body = Body.partial().parse(req.body);
    const { a, actor } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => saveLr(tx, actor, body, id));
  });
  /** Books the freight we paid on this LR to the ledger (Freight Outward / Freight Payable); `includeRecovery` also books what was charged on to the customer. */
  app.post("/lr-entries/:id/post-freight", { preHandler: can("accounts.create") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const body = z.object({ includeRecovery: z.boolean().optional() }).parse(req.body ?? {});
    const { a, actor } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => postLrFreight(tx, actor, id, body));
  });
  app.post("/lr-entries/:id/unpost-freight", { preHandler: can("accounts.cancel") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const { reason } = z.object({ reason: z.string().trim().min(3).max(300) }).parse(req.body);
    const { a, actor } = ctx(req);
    await withTenant(db, a.tenantId, (tx) => unpostLrFreight(tx, actor, id, reason));
    return { ok: true };
  });
}
