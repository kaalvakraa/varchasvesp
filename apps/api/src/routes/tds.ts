import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { TDS_SECTIONS } from "@varchasv/domain";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import { cancelChallan, cancelDeduction, form26q, form26qCsv, listChallans, listDeductions, previewDeduction, recordChallan, recordDeduction } from "../services/tds.js";

const Money = z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_amount");
const IsoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "invalid_date");
const Fy = z.string().regex(/^\d{4}-\d{2}$/, "invalid_fy");
const Rate = z.string().regex(/^\d{1,2}(\.\d{1,2})?$/, "invalid_rate");
const Reason = z.object({ reason: z.string().trim().min(3).max(200) });

/** Tax deducted at source on payments other than salary: the section master, deductions, challans and the quarterly return (Form 26Q). */
export async function tdsRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const run = <T>(req: Parameters<typeof requireTenant>[0], fn: (tx: Parameters<Parameters<typeof withTenant<T>>[2]>[0], a: { tenantId: string; userId: string; ip: string }) => Promise<T>) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => fn(tx, { tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip }));
  };

  app.get("/tds/sections", { preHandler: can("accounts.view") }, async () => TDS_SECTIONS);

  app.get("/tds/preview", { preHandler: can("accounts.view") }, async (req) => {
    const q = z.object({ deducteeId: z.uuid(), section: z.string().max(10), date: IsoDate, base: Money, rate: Rate.optional() }).parse(req.query);
    return run(req, (tx) => previewDeduction(tx, q));
  });
  app.get("/tds/deductions", { preHandler: can("accounts.view") }, async (req) => {
    const q = z.object({ fy: Fy.optional(), quarter: z.coerce.number().int().min(1).max(4).optional() }).parse(req.query);
    return run(req, (tx) => listDeductions(tx, q));
  });
  app.post("/tds/deductions", { preHandler: can("accounts.create") }, async (req, reply) => {
    const body = z.object({ deducteeId: z.uuid(), section: z.string().max(10), date: IsoDate, base: Money, rate: Rate.nullish(), note: z.string().trim().max(200).nullish() }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => recordDeduction(tx, a, body)));
  });
  app.post("/tds/deductions/:id/cancel", { preHandler: can("accounts.edit") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const { reason } = Reason.parse(req.body);
    await run(req, (tx, a) => cancelDeduction(tx, a, id, reason));
    return { ok: true };
  });

  app.get("/tds/challans", { preHandler: can("accounts.view") }, async (req) => {
    const q = z.object({ fy: Fy.optional() }).parse(req.query);
    return run(req, (tx) => listChallans(tx, q.fy));
  });
  app.post("/tds/challans", { preHandler: can("accounts.create") }, async (req, reply) => {
    const body = z.object({ paidOn: IsoDate, amount: Money, accountId: z.uuid(), bsrCode: z.string().regex(/^\d{7}$/, "challan_details_required"), challanSerial: z.string().regex(/^\d{1,8}$/, "challan_details_required"), deductionIds: z.array(z.uuid()).max(500).optional() }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => recordChallan(tx, a, body)));
  });
  app.post("/tds/challans/:id/cancel", { preHandler: can("accounts.edit") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const { reason } = Reason.parse(req.body);
    await run(req, (tx, a) => cancelChallan(tx, a, id, reason));
    return { ok: true };
  });

  app.get("/tds/26q", { preHandler: can("reports.view") }, async (req) => {
    const q = z.object({ fy: Fy, quarter: z.coerce.number().int().min(1).max(4) }).parse(req.query);
    return run(req, async (tx) => {
      const r = await form26q(tx, q.fy, q.quarter as 1 | 2 | 3 | 4);
      return { ...r, files: form26qCsv(r) };
    });
  });
}
