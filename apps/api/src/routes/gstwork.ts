import { slabExceptions } from "../services/slabcheck.js";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import { decide2B, einvoiceAlerts, filingCalendar, gstWorkSettings, import2B, list2BImports, reconcile2B, rule37, setQrmp } from "../services/gstwork.js";

/** The GST workspace: filing calendar, GSTR-2B reconciliation, e-invoice reporting window and Rule 37. */
export async function gstWorkRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const run = <T>(req: Parameters<typeof requireTenant>[0], fn: (tx: Parameters<Parameters<typeof withTenant<T>>[2]>[0], a: { tenantId: string; userId: string; ip: string }) => Promise<T>) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => fn(tx, { tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip }));
  };
  const Period = z.string().regex(/^\d{6}$/, "invalid_period");

  app.get("/gst/work/settings", { preHandler: can("gst.view") }, async (req) => run(req, (tx) => gstWorkSettings(tx)));
  app.put("/gst/work/settings", { preHandler: can("gst.submit") }, async (req) => {
    const body = z.object({ qrmp: z.boolean() }).parse(req.body);
    await run(req, (tx, a) => setQrmp(tx, a, body.qrmp));
    return { ok: true };
  });
  app.get("/gst/work/calendar", { preHandler: can("gst.view") }, async (req) => run(req, (tx) => filingCalendar(tx)));
  app.get("/gst/work/einvoice-alerts", { preHandler: can("gst.view") }, async (req) => run(req, (tx) => einvoiceAlerts(tx)));
  app.get("/gst/work/slab-exceptions", { preHandler: can("gst.view") }, async (req) => {
    const q = z.object({ from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }).parse(req.query);
    return run(req, (tx) => slabExceptions(tx, q.from, q.to));
  });
  app.get("/gst/work/rule37", { preHandler: can("gst.view") }, async (req) => run(req, (tx) => rule37(tx)));

  app.get("/gst/work/2b", { preHandler: can("gst.view") }, async (req) => run(req, (tx) => list2BImports(tx)));
  app.post("/gst/work/2b", { preHandler: can("gst.submit"), bodyLimit: 20 * 1024 * 1024 }, async (req, reply) => {
    const body = z.object({ json: z.unknown(), period: Period.optional() }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => import2B(tx, a, body.json, body.period)));
  });
  app.get("/gst/work/2b/:period", { preHandler: can("gst.view") }, async (req) => {
    const { period } = z.object({ period: Period }).parse(req.params);
    return run(req, (tx) => reconcile2B(tx, period));
  });
  app.post("/gst/work/2b/rows/:id/decide", { preHandler: can("gst.submit") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const body = z.object({ decision: z.enum(["accepted", "queried"]), note: z.string().trim().min(3).max(200) }).parse(req.body);
    await run(req, (tx, a) => decide2B(tx, a, id, body.decision, body.note));
    return { ok: true };
  });
}
