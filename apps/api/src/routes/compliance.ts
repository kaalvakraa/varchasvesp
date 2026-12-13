import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import { getApplicability, getProfile, setProfile } from "../services/applicability.js";

const ProfileSchema = z.object({
  constitution: z.enum(["proprietorship", "partnership", "llp", "private_ltd", "public_ltd", "opc", "section_8", "trust", "society"]),
  sector: z.string().max(80).optional(),
  gstRegime: z.enum(["unregistered", "regular", "composition", "qrmp", "sez", "exporter_lut"]),
  stateCodes: z.array(z.string().length(2)).default([]),
  turnoverLastFy: z.number().nonnegative().default(0),
  turnoverCurrentEst: z.number().nonnegative().default(0),
  employeeCount: z.number().int().nonnegative().default(0),
  networthClass: z.enum(["smc", "non_smc", "listed"]),
  framework: z.enum(["AS", "Ind AS"]).nullish(),
  foreign: z.boolean().default(false),
  effectiveFrom: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});
const AsOfQuery = z.object({ asOf: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional() });

/**
 * The firm's compliance setup. Any business declares its own constitution, GST regime, turnover band, states,
 * net-worth class, headcount and foreign activity; the applicability engine derives which Indian standards,
 * filings and controls apply. Reading needs the right to view settings; changing it needs the right to edit them.
 */
export async function complianceRoutes(app: FastifyInstance, { db }: { db: Db }) {
  app.get("/compliance/profile", { preHandler: can("settings.view") }, async (req) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => getProfile(tx));
  });
  app.put("/compliance/profile", { preHandler: can("settings.edit") }, async (req) => {
    const auth = requireTenant(req);
    const body = ProfileSchema.parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => setProfile(tx, { tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip }, body));
  });
  app.get("/compliance/applicability", { preHandler: can("settings.view") }, async (req) => {
    const auth = requireTenant(req);
    const { asOf } = AsOfQuery.parse(req.query);
    return withTenant(db, auth.tenantId, (tx) => getApplicability(tx, asOf));
  });
}
