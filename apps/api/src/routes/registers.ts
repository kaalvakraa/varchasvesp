import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { businessDate } from "@varchasv/domain";
import { can, requireTenant } from "../plugins/auth.js";
import { calendarDate, numberMatching } from "../lib/validation.js";
import { BREACH_DATA_CATEGORIES, listBreaches, recordBreach, updateBreach } from "../services/privacy.js";
import { statutoryCalendar } from "../services/deadlines.js";
import { archiveContract, createContract, getContract, listContracts, updateContract } from "../services/relatedpartyregister.js";

const Day = calendarDate();
const Instant = z.iso.datetime({ offset: true }).transform((v) => new Date(v));
const IdParam = z.object({ id: z.uuid() });
const AMOUNT = /^\d{1,14}(\.\d{1,2})?$/;
const Amount = z.union([z.string().regex(AMOUNT, "invalid_amount"), z.number().nonnegative().refine(numberMatching(AMOUNT), "invalid_amount")]).transform(String);

const Breach = z.object({
  detectedAt: Instant,
  description: z.string().trim().min(3).max(4000),
  affectedCategories: z.array(z.enum(BREACH_DATA_CATEGORIES)).max(BREACH_DATA_CATEGORIES.length),
  affectedCount: z.number().int().nonnegative().max(1_000_000_000).nullish(),
  reportedToBoardAt: Instant.nullish(),
  principalsNotifiedAt: Instant.nullish(),
});

const Contract = z.object({
  partyName: z.string().trim().min(2).max(200),
  relationship: z.string().trim().min(2).max(200),
  contractDetails: z.string().trim().min(3).max(4000),
  contractDate: Day,
  approvalDate: Day.nullish(),
  boardMeetingRef: z.string().trim().max(100).nullish(),
  amount: Amount.nullish(),
});

/**
 * Statutory registers and the compliance calendar (owner decisions of 8 Dec 2026):
 * - the personal-data breach register (DPDP Act 2023, CS-008): owner and admin, through the settings rights;
 * - upcoming statutory deadlines from the configurable due-date table (CS-011): anyone who may see the settings;
 * - the register of related-party contracts, Form MBP-4 (Companies Act s.189, CS-018): companies only, through the company rights.
 */
export async function registerRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const run = <T>(req: Parameters<typeof requireTenant>[0], fn: (tx: Parameters<Parameters<typeof withTenant<T>>[2]>[0], a: { tenantId: string; userId: string; ip: string }) => Promise<T>) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => fn(tx, { tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip }));
  };

  app.get("/privacy/breaches", { preHandler: can("settings.view") }, async (req) => run(req, (tx) => listBreaches(tx)));
  app.post("/privacy/breaches", { preHandler: can("settings.edit") }, async (req, reply) => {
    const body = Breach.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => recordBreach(tx, a, body)));
  });
  app.patch("/privacy/breaches/:id", { preHandler: can("settings.edit") }, async (req) => {
    const { id } = IdParam.parse(req.params);
    const body = Breach.partial().parse(req.body);
    return run(req, (tx, a) => updateBreach(tx, a, id, body));
  });

  app.get("/compliance/deadlines", { preHandler: can("settings.view") }, async (req) => {
    const q = z.object({ date: Day.optional(), days: z.coerce.number().int().min(0).max(120).optional() }).parse(req.query);
    return run(req, (tx) => statutoryCalendar(tx, q.date ?? businessDate(), q.days));
  });

  app.get("/related-party-contracts", { preHandler: can("company.view") }, async (req) => {
    const q = z.object({ archived: z.enum(["true", "false"]).optional() }).parse(req.query);
    return run(req, (tx) => listContracts(tx, q.archived === "true"));
  });
  app.get("/related-party-contracts/:id", { preHandler: can("company.view") }, async (req) => run(req, (tx) => getContract(tx, IdParam.parse(req.params).id)));
  app.post("/related-party-contracts", { preHandler: can("company.edit") }, async (req, reply) => {
    const body = Contract.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => createContract(tx, a, body)));
  });
  app.patch("/related-party-contracts/:id", { preHandler: can("company.edit") }, async (req) => {
    const { id } = IdParam.parse(req.params);
    const body = Contract.partial().extend({ archived: z.boolean().optional() }).parse(req.body);
    return run(req, (tx, a) => updateContract(tx, a, id, body));
  });
  app.delete("/related-party-contracts/:id", { preHandler: can("company.edit") }, async (req) => {
    const { id } = IdParam.parse(req.params);
    return run(req, (tx, a) => archiveContract(tx, a, id));
  });
}
