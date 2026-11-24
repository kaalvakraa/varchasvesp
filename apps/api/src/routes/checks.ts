import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import { notFound } from "../lib/errors.js";
import { checkRunDetail, recentCheckRuns, runAllChecks, saveCheckRun } from "../services/checkruns.js";
import { calendarDate } from "../lib/validation.js";

const IsoDate = calendarDate();
const Group = z.enum(["books", "documents", "reconcile", "cutoff", "supply"]);

/** Every record check in one place: run now, run and keep, and the history of runs. */
export async function checkRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const run = <T>(req: Parameters<typeof requireTenant>[0], fn: (tx: Parameters<Parameters<typeof withTenant>[2]>[0]) => Promise<T>) => withTenant(db, requireTenant(req).tenantId, fn);

  app.get("/reports/checks", { preHandler: can("reports.view") }, async (req) => {
    const q = z.object({ asOf: IsoDate.optional(), group: Group.optional() }).parse(req.query);
    return run(req, (tx) => runAllChecks(tx, q.asOf, q.group));
  });
  app.post("/reports/checks/run", { preHandler: can("reports.view") }, async (req) => {
    const auth = requireTenant(req);
    return run(req, (tx) => saveCheckRun(tx, auth.tenantId, "manual"));
  });
  app.get("/reports/checks/runs", { preHandler: can("reports.view") }, async (req) => {
    const { limit } = z.object({ limit: z.coerce.number().int().min(1).max(100).optional() }).parse(req.query);
    return run(req, (tx) => recentCheckRuns(tx, limit));
  });
  app.get("/reports/checks/runs/:id", { preHandler: can("reports.view") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const row = await run(req, (tx) => checkRunDetail(tx, id));
    if (!row) throw notFound();
    return row;
  });
}
