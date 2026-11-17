import type { FastifyInstance, FastifyReply } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { businessDate } from "@varchasv/domain";
import { can, requireTenant } from "../plugins/auth.js";
import {
  assignLines, decideProposal, exceptionQueue, exceptionQueueCsv, generateProposals, listProposals, proposeForLine, reconciliationCsv, reviewLine,
} from "../services/bankqueue.js";

const IsoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "invalid_date");
const IdParam = z.object({ id: z.uuid() });
const csv = (reply: FastifyReply, name: string, body: string) =>
  reply.header("content-disposition", `attachment; filename="${name}.csv"`).type("text/csv; charset=utf-8").send(`﻿${body}`);

/**
 * Part D accounting extensions. One plugin registers every Part D route, so the application file needs a single
 * line for all of them. Each section below belongs to one service.
 */
export async function accountingExtRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const actor = (auth: { tenantId: string; user: { id: string } }, ip: string) => ({ tenantId: auth.tenantId, userId: auth.user.id, ip });
  const run = <T>(req: Parameters<typeof requireTenant>[0], fn: (tx: Parameters<Parameters<typeof withTenant>[2]>[0], a: ReturnType<typeof actor>) => Promise<T>) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => fn(tx, actor(auth, req.ip)));
  };

  // ---- bank exception queue and proposed vouchers ----------------------------------------------------------
  const QueueQuery = z.object({ accountId: z.uuid().optional(), ownerId: z.union([z.uuid(), z.literal("none"), z.literal("me")]).optional(), bucket: z.string().max(8).optional(), format: z.literal("csv").optional() });
  app.get("/banking/exceptions", { preHandler: can("banking.view") }, async (req, reply) => {
    const q = QueueQuery.parse(req.query);
    const auth = requireTenant(req);
    const filter = { accountId: q.accountId, ownerId: q.ownerId === "me" ? auth.user.id : q.ownerId, bucket: q.bucket };
    if (q.format === "csv") return csv(reply, `bank-exceptions-${businessDate()}`, await run(req, (tx) => exceptionQueueCsv(tx, filter)));
    return run(req, (tx) => exceptionQueue(tx, filter));
  });
  const Review = z.object({ reasonCode: z.string().max(24).nullable().optional(), ownerId: z.uuid().nullable().optional(), note: z.string().max(1000).nullable().optional(), dueOn: IsoDate.nullable().optional() });
  app.patch("/banking/exceptions/:id", { preHandler: can("banking.edit") }, async (req) => {
    await run(req, (tx, a) => reviewLine(tx, a, IdParam.parse(req.params).id, Review.parse(req.body)));
    return { ok: true };
  });
  const Assign = z.object({ lineIds: z.array(z.uuid()).min(1).max(500), reasonCode: z.string().max(24), ownerId: z.uuid() });
  app.post("/banking/exceptions/assign", { preHandler: can("banking.edit") }, async (req) => {
    const b = Assign.parse(req.body);
    return run(req, (tx, a) => assignLines(tx, a, b.lineIds, { reasonCode: b.reasonCode, ownerId: b.ownerId }));
  });
  app.post("/banking/accounts/:id/proposals/generate", { preHandler: can("banking.create") }, async (req) => run(req, (tx, a) => generateProposals(tx, a, IdParam.parse(req.params).id)));
  app.get("/banking/proposals", { preHandler: can("banking.view") }, async (req) => {
    const q = z.object({ status: z.string().max(12).optional() }).parse(req.query);
    return run(req, (tx) => listProposals(tx, q.status));
  });
  const Propose = z.object({ accountId: z.uuid(), narration: z.string().max(200).optional() });
  app.post("/banking/lines/:id/propose", { preHandler: can("banking.create") }, async (req, reply) =>
    reply.code(201).send(await run(req, (tx, a) => proposeForLine(tx, a, IdParam.parse(req.params).id, Propose.parse(req.body)))));
  const Decide = z.object({ decision: z.enum(["approve", "reject"]), note: z.string().max(500).nullable().optional() });
  app.post("/banking/proposals/:id/decide", { preHandler: can("banking.approve") }, async (req) => {
    const b = Decide.parse(req.body);
    return run(req, (tx, a) => decideProposal(tx, a, IdParam.parse(req.params).id, b.decision, b.note));
  });
  app.get("/banking/accounts/:id/reconciliation-export", { preHandler: can("banking.export") }, async (req, reply) => {
    const q = z.object({ asOf: IsoDate.optional() }).parse(req.query);
    const asOf = q.asOf ?? businessDate();
    return csv(reply, `bank-reconciliation-${asOf}`, await run(req, (tx) => reconciliationCsv(tx, IdParam.parse(req.params).id, asOf)));
  });
}
