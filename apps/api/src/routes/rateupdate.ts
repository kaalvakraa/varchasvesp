import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import { RATE_FIELDS, RATE_MODES, RATE_ROUNDS, updateRates } from "../services/rateupdate.js";

const Signed = z.union([z.string().regex(/^-?\d+(\.\d{1,2})?$/, "invalid_value"), z.number()]).transform(String);

const Body = z.object({
  scope: z.object({
    brand: z.string().trim().min(1).max(80).optional(), category: z.string().trim().min(1).max(80).optional(), season: z.string().trim().min(1).max(80).optional(),
    styleId: z.uuid().optional(), all: z.boolean().optional(),
  }),
  field: z.enum(RATE_FIELDS), mode: z.enum(RATE_MODES), value: Signed, round: z.enum(RATE_ROUNDS).default("none"), preview: z.boolean().default(true),
});

/** Rate updation: change sale rate, MRP or purchase rate for a group of items in one go. */
export async function rateUpdateRoutes(app: FastifyInstance, { db }: { db: Db }) {
  app.post("/inventory/rate-update", { preHandler: can("inventory.edit") }, async (req) => {
    const body = Body.parse(req.body);
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => updateRates(tx, { tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip }, body));
  });
}
