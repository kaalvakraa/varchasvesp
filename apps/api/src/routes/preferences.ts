import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import { getPreferences, savePreferences } from "../services/preferences.js";

/** The preferences on the Settings screen: print options and the like. Reading needs the right to view settings, changing them the right to edit them. */
export async function preferenceRoutes(app: FastifyInstance, { db }: { db: Db }) {
  app.get("/settings/preferences", { preHandler: can("settings.view") }, async (req) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => getPreferences(tx));
  });
  app.put("/settings/preferences", { preHandler: can("settings.edit") }, async (req) => {
    const auth = requireTenant(req);
    const body = z.record(z.string(), z.union([z.boolean(), z.string()])).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => savePreferences(tx, { tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip }, body));
  });
}
