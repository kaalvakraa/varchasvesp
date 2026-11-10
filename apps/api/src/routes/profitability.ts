import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import { DIMENSIONS, profitability } from "../services/profitability.js";

const Day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "invalid_date");

/** The profitability waterfall: gross sales down to operating profit, by style, brand, item, size, customer, store or channel. */
export async function profitabilityRoutes(app: FastifyInstance, { db }: { db: Db }) {
  app.get("/reports/profitability", { preHandler: can("reports.view") }, async (req) => {
    const auth = requireTenant(req);
    const q = z.object({ from: Day, to: Day, by: z.enum(DIMENSIONS).default("style"), costing: z.enum(["standard", "actual"]).default("standard") }).parse(req.query);
    // costing=actual reads what the goods really cost from the stock ledger; the default keeps each item's standard cost.
    return withTenant(db, auth.tenantId, (tx) => profitability(tx, q.from, q.to, q.by, q.costing));
  });
}
