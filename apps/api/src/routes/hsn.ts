import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import { hsnRateCheck, listHsn, saveHsn, seedStandardHsn } from "../services/hsn.js";
import { GST_RATES } from "@varchasv/domain";

const Body = z.object({
  code: z.string().trim().min(2).max(8), description: z.string().trim().min(1).max(200), kind: z.enum(["goods", "service"]).optional(),
  // Only a notified slab (Notifications 1/2017-CT(Rate) and 9/2025-CT(Rate), plus the 0.1/0.25/1.5/3 special rates), as on the item form.
  gstRate: z.union([z.string(), z.number()]).transform(String).refine((v) => v.trim() !== "" && (GST_RATES as readonly string[]).includes(String(Number(v))), "invalid_gst_rate").transform((v) => String(Number(v))).nullish(), archived: z.boolean().optional(),
});

/** The business's HSN and SAC codes: a short list the item and style forms suggest from. */
export async function hsnRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const ctx = (req: Parameters<typeof requireTenant>[0]) => {
    const a = requireTenant(req);
    return { a, actor: { tenantId: a.tenantId, userId: a.user.id, ip: req.ip } };
  };
  app.get("/hsn", { preHandler: can("inventory.view") }, async (req) => {
    const q = z.object({ search: z.string().max(60).optional(), all: z.enum(["1", "0"]).optional() }).parse(req.query);
    const { a } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => listHsn(tx, { search: q.search, all: q.all === "1" }));
  });
  app.post("/hsn", { preHandler: can("inventory.create") }, async (req, reply) => {
    const body = Body.parse(req.body);
    const { a, actor } = ctx(req);
    return reply.code(201).send(await withTenant(db, a.tenantId, (tx) => saveHsn(tx, actor, body)));
  });
  app.patch("/hsn/:id", { preHandler: can("inventory.edit") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const body = Body.parse(req.body);
    const { a, actor } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => saveHsn(tx, actor, body, id));
  });
  // Go-live check: every item's HSN and rate against the HSN master (CA review Q18).
  app.get("/hsn/rate-check", { preHandler: can("inventory.view") }, async (req) => {
    const { a } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => hsnRateCheck(tx));
  });
  app.post("/hsn/seed-standard", { preHandler: can("inventory.create") }, async (req) => {
    const { a, actor } = ctx(req);
    return withTenant(db, a.tenantId, (tx) => seedStandardHsn(tx, actor));
  });
}
