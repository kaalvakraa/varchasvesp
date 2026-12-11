import type { FastifyInstance, FastifyReply } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { businessDate } from "@varchasv/domain";
import { can, canAll, requireTenant } from "../plugins/auth.js";
import { forbidden } from "../lib/errors.js";
import {
  actOnPaper, addToInbox, listInbox, removeFromInbox,
} from "../services/docinbox.js";
import {
  deleteCashScenario, listCashScenarios, runCash, saveCashScenario,
} from "../services/cashforecast.js";
import {
  batchTarget, commitImport, deleteImportTemplate, listBatches, listImportTemplates, previewImport, rejectedRowsCsv, saveImportTemplate, undoBatch,
} from "../services/importstudio.js";
import {
  decideReconProposal, differences, generateReconProposals, reconHistory, runCsv,
} from "../services/reconext.js";
import {
  closeLoan, commitmentForecast, createCapex, createLoan, listCapex, listLoans, setCapexStatus,
} from "../services/forecast.js";
import {
  cancelSchedule, createSchedule, createTemplate, deleteTemplate, listSchedules, listTemplates, postDue, postFromTemplate, templateFromVoucher,
} from "../services/accruals.js";
import {
  addTask, addWorkpaper, cockpit, deleteTask, deleteWorkpaper, reviewWorkpaper, seedTasks, updateTask, updateWorkpaper,
} from "../services/closecockpit.js";
import {
  assignLines, decideProposal, exceptionQueue, exceptionQueueCsv, generateProposals, listProposals, proposeForLine, reconciliationCsv, reviewLine,
} from "../services/bankqueue.js";
import { calendarDate } from "../lib/validation.js";

const IsoDate = calendarDate();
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

  // ---- month-end close cockpit -----------------------------------------------------------------------------
  const Period = z.string().regex(/^\d{4}-\d{2}$/, "invalid_period");
  app.get("/close/cockpit", { preHandler: can("reports.view") }, async (req) => {
    const q = z.object({ period: Period }).parse(req.query);
    return run(req, (tx) => cockpit(tx, q.period));
  });
  app.post("/close/cockpit/seed", { preHandler: can("accounts.edit") }, async (req) => {
    const b = z.object({ period: Period }).parse(req.body);
    return run(req, (tx, a) => seedTasks(tx, a, b.period));
  });
  const NewTask = z.object({ period: Period, title: z.string().min(1).max(120), required: z.boolean().optional(), ownerId: z.uuid().nullable().optional(), dueOn: IsoDate.nullable().optional() });
  app.post("/close/tasks", { preHandler: can("accounts.edit") }, async (req, reply) => {
    const b = NewTask.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => addTask(tx, a, b.period, b)));
  });
  const TaskPatch = z.object({
    title: z.string().max(120).optional(), required: z.boolean().optional(), ownerId: z.uuid().nullable().optional(), dueOn: IsoDate.nullable().optional(),
    note: z.string().max(300).nullable().optional(), status: z.enum(["open", "done", "skipped"]).optional(),
  });
  app.patch("/close/tasks/:id", { preHandler: can("accounts.edit") }, async (req) => {
    await run(req, (tx, a) => updateTask(tx, a, IdParam.parse(req.params).id, TaskPatch.parse(req.body)));
    return { ok: true };
  });
  app.delete("/close/tasks/:id", { preHandler: can("accounts.edit") }, async (req) => {
    await run(req, (tx, a) => deleteTask(tx, a, IdParam.parse(req.params).id));
    return { ok: true };
  });
  const NewPaper = z.object({ period: Period, title: z.string().min(1).max(120), reference: z.string().max(200).nullable().optional(), fileId: z.uuid().nullable().optional(), taskId: z.uuid().nullable().optional(), required: z.boolean().optional() });
  app.post("/close/workpapers", { preHandler: can("accounts.create") }, async (req, reply) => {
    const b = NewPaper.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => addWorkpaper(tx, a, b.period, b)));
  });
  const PaperPatch = z.object({ title: z.string().max(120).optional(), reference: z.string().max(200).nullable().optional(), fileId: z.uuid().nullable().optional(), required: z.boolean().optional() });
  app.patch("/close/workpapers/:id", { preHandler: can("accounts.create") }, async (req) => {
    await run(req, (tx, a) => updateWorkpaper(tx, a, IdParam.parse(req.params).id, PaperPatch.parse(req.body)));
    return { ok: true };
  });
  app.post("/close/workpapers/:id/review", { preHandler: can("accounts.approve") }, async (req) => {
    const b = z.object({ decision: z.enum(["review", "unreview"]), note: z.string().max(300).nullable().optional() }).parse(req.body);
    await run(req, (tx, a) => reviewWorkpaper(tx, a, IdParam.parse(req.params).id, b.decision, b.note));
    return { ok: true };
  });
  app.delete("/close/workpapers/:id", { preHandler: can("accounts.create") }, async (req) => {
    await run(req, (tx, a) => deleteWorkpaper(tx, a, IdParam.parse(req.params).id));
    return { ok: true };
  });

  // ---- accruals, prepayments and voucher templates ---------------------------------------------------------
  const Amt = z.string().regex(/^\d{1,13}(\.\d{1,2})?$/, "invalid_amount");
  app.get("/accruals", { preHandler: can("accounts.view") }, async (req) => run(req, (tx) => listSchedules(tx)));
  const NewSchedule = z.object({
    kind: z.enum(["accrual", "prepaid"]), name: z.string().trim().min(2).max(80), expenseAccountId: z.uuid(), balanceAccountId: z.uuid(), total: Amt, startDate: IsoDate,
    months: z.number().int().min(1).max(120).optional(), reverses: z.boolean().optional(), narration: z.string().max(200).optional(),
  });
  app.post("/accruals", { preHandler: can("accounts.create") }, async (req, reply) => {
    const b = NewSchedule.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => createSchedule(tx, a, b)));
  });
  app.post("/accruals/:id/cancel", { preHandler: can("accounts.edit") }, async (req) => {
    await run(req, (tx, a) => cancelSchedule(tx, a, IdParam.parse(req.params).id));
    return { ok: true };
  });
  app.post("/accruals/post-due", { preHandler: can("accounts.create") }, async (req) => run(req, (tx, a) => postDue(tx, a)));

  app.get("/voucher-templates", { preHandler: can("accounts.view") }, async (req) => run(req, (tx) => listTemplates(tx)));
  const TplLine = z.object({ accountId: z.uuid(), debit: Amt.optional(), credit: Amt.optional() });
  const NewTemplate = z.object({ name: z.string().trim().min(2).max(80), type: z.enum(["journal", "payment", "receipt", "contra"]), narration: z.string().max(200).optional(), lines: z.array(TplLine).min(2).max(20) });
  app.post("/voucher-templates", { preHandler: can("accounts.create") }, async (req, reply) => {
    const b = NewTemplate.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => createTemplate(tx, a, b)));
  });
  app.post("/voucher-templates/from-voucher", { preHandler: can("accounts.create") }, async (req, reply) => {
    const b = z.object({ voucherId: z.uuid(), name: z.string().trim().min(2).max(80) }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => templateFromVoucher(tx, a, b.voucherId, b.name)));
  });
  app.post("/voucher-templates/:id/post", { preHandler: can("accounts.create") }, async (req, reply) => {
    const b = z.object({ date: IsoDate, amount: Amt.optional(), narration: z.string().max(200).optional() }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => postFromTemplate(tx, a, IdParam.parse(req.params).id, b)));
  });
  app.delete("/voucher-templates/:id", { preHandler: can("accounts.edit") }, async (req) => {
    await run(req, (tx, a) => deleteTemplate(tx, a, IdParam.parse(req.params).id));
    return { ok: true };
  });

  // ---- loans and capital spending forecast -----------------------------------------------------------------
  const Rate = z.string().regex(/^\d{1,3}(\.\d{1,4})?$/, "invalid_rate");
  app.get("/loans", { preHandler: can("accounts.view") }, async (req) => run(req, (tx) => listLoans(tx)));
  const NewLoan = z.object({ name: z.string().trim().min(2).max(80), lenderAccountId: z.uuid().nullable().optional(), principal: Amt, annualRate: Rate, firstEmiOn: IsoDate, months: z.number().int().min(1).max(600), note: z.string().max(200).optional() });
  app.post("/loans", { preHandler: can("accounts.create") }, async (req, reply) => {
    const b = NewLoan.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => createLoan(tx, a, b)));
  });
  app.post("/loans/:id/close", { preHandler: can("accounts.edit") }, async (req) => {
    await run(req, (tx, a) => closeLoan(tx, a, IdParam.parse(req.params).id));
    return { ok: true };
  });
  app.get("/capex-plans", { preHandler: can("accounts.view") }, async (req) => run(req, (tx) => listCapex(tx)));
  const NewCapex = z.object({ name: z.string().trim().min(2).max(80), plannedOn: IsoDate, amount: Amt, usefulLifeMonths: z.number().int().min(1).max(600).nullable().optional(), fundedByLoanId: z.uuid().nullable().optional(), note: z.string().max(200).optional() });
  app.post("/capex-plans", { preHandler: can("accounts.create") }, async (req, reply) => {
    const b = NewCapex.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => createCapex(tx, a, b)));
  });
  app.post("/capex-plans/:id/status", { preHandler: can("accounts.edit") }, async (req) => {
    const b = z.object({ status: z.enum(["planned", "done", "cancelled"]) }).parse(req.body);
    await run(req, (tx, a) => setCapexStatus(tx, a, IdParam.parse(req.params).id, b.status));
    return { ok: true };
  });
  app.get("/forecast/commitments", { preHandler: can("reports.view") }, async (req) => {
    const q = z.object({ months: z.coerce.number().int().min(1).max(60).optional(), from: z.string().regex(/^\d{4}-\d{2}$/, "invalid_period").optional() }).parse(req.query);
    return run(req, (tx) => commitmentForecast(tx, q.months, q.from));
  });

  // ---- document inbox --------------------------------------------------------------------------------------
  app.get("/inbox", { preHandler: can("accounts.view") }, async (req) => {
    const q = z.object({ status: z.string().max(10).optional(), kind: z.string().max(16).optional(), ownerId: z.union([z.uuid(), z.literal("none"), z.literal("me")]).optional() }).parse(req.query);
    const auth = requireTenant(req);
    return run(req, (tx) => listInbox(tx, { status: q.status, kind: q.kind, ownerId: q.ownerId === "me" ? auth.user.id : q.ownerId }));
  });
  const NewInboxPaper = z.object({ fileId: z.uuid(), kind: z.string().max(16), note: z.string().max(300).nullable().optional(), documentDate: IsoDate.nullable().optional(), ownerId: z.uuid().nullable().optional() });
  app.post("/inbox", { preHandler: can("accounts.create") }, async (req, reply) => {
    const b = NewInboxPaper.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => addToInbox(tx, a, b)));
  });
  const PaperAct = z.object({ action: z.enum(["assign", "file", "reject", "reopen"]), ownerId: z.uuid().optional(), filedAs: z.string().max(120).optional(), reason: z.string().max(300).optional(), note: z.string().max(300).optional() });
  app.post("/inbox/:id/act", { preHandler: can("accounts.edit") }, async (req) => {
    const b = PaperAct.parse(req.body);
    await run(req, (tx, a) => actOnPaper(tx, a, IdParam.parse(req.params).id, b.action, b));
    return { ok: true };
  });
  app.delete("/inbox/:id", { preHandler: can("accounts.edit") }, async (req) => {
    await run(req, (tx, a) => removeFromInbox(tx, a, IdParam.parse(req.params).id));
    return { ok: true };
  });

  // ---- supplier statement reconciliation (extends the reconciliation workbench) ------------------------------------
  app.get("/recon/runs/:id/differences", { preHandler: can("accounts.view") }, async (req) => run(req, (tx) => differences(tx, IdParam.parse(req.params).id)));
  app.post("/recon/runs/:id/proposals/generate", { preHandler: can("accounts.create") }, async (req) => run(req, (tx, a) => generateReconProposals(tx, a, IdParam.parse(req.params).id)));
  const ProposalDecision = z.object({ status: z.enum(["draft", "accepted", "dismissed"]), filedAs: z.string().max(60).optional(), reason: z.string().max(300).optional() });
  app.patch("/recon/proposals/:id", { preHandler: can("accounts.create") }, async (req) => {
    const b = ProposalDecision.parse(req.body);
    await run(req, (tx, a) => decideReconProposal(tx, a, IdParam.parse(req.params).id, b));
    return { ok: true };
  });
  app.get("/recon/runs/:id/csv", { preHandler: can("accounts.export") }, async (req, reply) => csv(reply, `supplier-reconciliation-${businessDate()}`, await run(req, (tx) => runCsv(tx, IdParam.parse(req.params).id))));
  app.get("/recon/supplier-history", { preHandler: can("accounts.view") }, async (req) => {
    const q = z.object({ partyId: z.uuid().optional() }).parse(req.query);
    return run(req, (tx) => reconHistory(tx, { partyId: q.partyId }));
  });

  // ---- import studio ---------------------------------------------------------------------------------------
  // The importers' own rights apply per kind of import, on top of the import-data right every route here needs.
  const STUDIO_NEEDS: Record<string, string[]> = { parties: ["accounts.create"], items: ["inventory.create"], opening_balances: ["accounts.edit"], opening_stock: ["inventory.create"] };
  const mayImport = (req: Parameters<typeof requireTenant>[0], target: string) => {
    const auth = requireTenant(req);
    if (!(STUDIO_NEEDS[target] ?? ["settings.edit"]).every((p) => (auth.permissions as Set<string>).has(p))) throw forbidden("missing_permission");
  };
  const StudioRows = z.array(z.object({ line: z.number().int().min(1), row: z.record(z.string(), z.string().max(300)), extraWarnings: z.array(z.string().max(40)).max(5).optional() })).min(1).max(20000);
  const StudioTarget = z.enum(["parties", "items", "opening_balances", "opening_stock"]);
  app.post("/import/studio/preview", { preHandler: can("special.importData"), bodyLimit: 20 * 1024 * 1024 }, async (req) => {
    const b = z.object({ target: StudioTarget, rows: StudioRows }).parse(req.body);
    mayImport(req, b.target);
    return run(req, (tx, a) => previewImport(tx, a, b));
  });
  app.post("/import/studio/commit", { preHandler: can("special.importData"), bodyLimit: 20 * 1024 * 1024 }, async (req, reply) => {
    const b = z.object({ target: StudioTarget, rows: StudioRows, skipErrors: z.boolean().optional(), fileName: z.string().max(200).optional(), templateId: z.uuid().optional(), allowUnbalanced: z.boolean().optional() }).parse(req.body);
    mayImport(req, b.target);
    return reply.code(201).send(await run(req, (tx, a) => commitImport(tx, a, b)));
  });
  app.get("/import/studio/batches", { preHandler: can("special.importData") }, async (req) => run(req, (tx) => listBatches(tx)));
  app.get("/import/studio/batches/:id/rejected", { preHandler: can("special.importData") }, async (req, reply) => {
    const r = await run(req, (tx) => rejectedRowsCsv(tx, IdParam.parse(req.params).id));
    return csv(reply, r.name, r.csv);
  });
  app.post("/import/studio/batches/:id/undo", { preHandler: can("special.importData") }, async (req) => {
    const b = z.object({ reason: z.string().min(3).max(300) }).parse(req.body);
    const id = IdParam.parse(req.params).id;
    mayImport(req, await run(req, (tx) => batchTarget(tx, id)));
    const outcome = await run(req, (tx, a) => undoBatch(tx, a, id, b.reason));
    return { ok: true, ...outcome };
  });
  app.get("/import/studio/templates", { preHandler: can("special.importData") }, async (req) => {
    const q = z.object({ target: StudioTarget.optional() }).parse(req.query);
    return run(req, (tx) => listImportTemplates(tx, q.target));
  });
  app.post("/import/studio/templates", { preHandler: can("special.importData") }, async (req, reply) => {
    const b = z.object({ name: z.string().min(1).max(80), target: StudioTarget, source: z.enum(["generic", "tally", "gretail"]), mapping: z.record(z.string(), z.string().max(120)), defaultType: z.enum(["customer", "supplier"]).nullable().optional() }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => saveImportTemplate(tx, a, b)));
  });
  app.delete("/import/studio/templates/:id", { preHandler: can("special.importData") }, async (req) => {
    await run(req, (tx, a) => deleteImportTemplate(tx, a, IdParam.parse(req.params).id));
    return { ok: true };
  });

  // ---- thirteen week cash view -----------------------------------------------------------------------------
  const Money = z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_amount");
  const CashAssumptions = z.object({
    collectionDelayDays: z.number().int().min(-60).max(180), paymentDelayDays: z.number().int().min(-60).max(180), salesGrowthPct: z.number().min(-100).max(300),
    gstShiftDays: z.number().int().min(-30).max(60), includeCommitments: z.boolean(), overdueReceiptWeek: z.number().int().min(1).max(13), overduePaymentWeek: z.number().int().min(1).max(13), salaryPayDay: z.number().int().min(1).max(28),
    newLoan: z.object({ amount: Money, annualRatePercent: z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_rate"), months: z.number().int().min(1).max(360), startDate: IsoDate }),
    newCapex: z.object({ amount: Money, date: IsoDate }),
  }).partial();
  const CashRun = z.object({ scenarios: z.array(z.object({ name: z.string().min(1).max(80), assumptions: CashAssumptions })).max(6).default([]) });
  app.post("/forecast/cash-weeks", { preHandler: can("reports.view") }, async (req) => {
    const b = CashRun.parse(req.body ?? {});
    return run(req, (tx) => runCash(tx, b.scenarios));
  });
  app.get("/forecast/cash-scenarios", { preHandler: can("reports.view") }, async (req) => run(req, (tx) => listCashScenarios(tx)));
  app.post("/forecast/cash-scenarios", { preHandler: can("accounts.create") }, async (req, reply) => {
    const b = z.object({ name: z.string().min(1).max(80), assumptions: CashAssumptions, note: z.string().max(300).nullable().optional() }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => saveCashScenario(tx, a, b)));
  });
  app.delete("/forecast/cash-scenarios/:id", { preHandler: can("accounts.create") }, async (req) => {
    await run(req, (tx, a) => deleteCashScenario(tx, a, IdParam.parse(req.params).id));
    return { ok: true };
  });
}
