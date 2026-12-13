import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { businessDate } from "@varchasv/domain";
import { demoPush, demoSms } from "../integrations/channels.js";
import { messenger, WhatsAppCloud, whatsappHealth } from "../integrations/messaging.js";
import type { Mailer } from "../lib/mailer.js";
import { can, canAll, requireTenant } from "../plugins/auth.js";
import { sendDueReminders } from "../services/commreminders.js";
import { attachInboundFile, confirmPaymentPromise, inboundFile, inboundOrderDraft, inboundProviderMedia, inboundPurchaseOrder, listInbound, replyToInbound, setInboundStatus, simulateInbound, transcribeInbound } from "../services/inbound.js";
import { collectionPriority } from "../services/collection-priority.js";
import { FILE_TYPES, MAX_FILE_BYTES, VOICE_FILE_TYPES } from "../services/files.js";
import { ocr } from "../integrations/ocr.js";
import { transcriber } from "../integrations/transcription.js";
import { assistantHealth } from "../services/assistant.js";
import { readPurchaseBill } from "../services/billreader.js";
import { conflict, forbidden } from "../lib/errors.js";
import { requireStepUp } from "../lib/stepup.js";
import { hashToken } from "../lib/session.js";
import { issuePurchaseApproval } from "../services/comm-approvals.js";
import {
  AUTO_EVENTS, CHANNELS, EVENTS, OPT_IN_CATEGORIES, actOnAutoFailure, broadcast, commReport, commSettings, consentAccounts, emitEvent, listAutoFailures, listConsents, listOutbox, listTemplates, processOutbox, queueMessage, recordOptOut, recordReceipt, resendFailed, resolveUncertain,
  saveCommSettings, saveTemplate, setConsent, type Senders,
} from "../services/comms.js";
import { calendarDate } from "../lib/validation.js";

const Channel = z.enum(CHANNELS);
const Event = z.enum(EVENTS);
const Iso = calendarDate();
const Params = z.record(z.string().max(40), z.string().max(500));
const Cost = z.string().regex(/^\d{1,5}(\.\d{1,2})?$/);

/** The one place messages go through: templates by language, consent, an outbox with retries, delivery status and cost. */
export async function commsRoutes(app: FastifyInstance, { db, mailer }: { db: Db; mailer: Mailer }) {
  const senders: Senders = { whatsapp: messenger, sms: demoSms, push: demoPush, email: mailer };
  const run = <T>(req: Parameters<typeof requireTenant>[0], fn: (tx: Parameters<Parameters<typeof withTenant<T>>[2]>[0], a: { tenantId: string; userId: string; ip: string }) => Promise<T>) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => fn(tx, { tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip }));
  };
  const view = { preHandler: can("crm.view") };
  const edit = { preHandler: can("crm.edit") };

  app.get("/comms/meta", view, async () => ({ channels: CHANNELS, events: EVENTS, consentCategories: OPT_IN_CATEGORIES }));
  app.get("/health/features", view, async () => ({ whatsapp: whatsappHealth(), assistant: assistantHealth() }));
  app.post("/auth/whatsapp-purchase-approval", {
    preHandler: can("purchase.approve"), config: { rateLimit: { max: 10, timeWindow: "5 minutes" } },
  }, async (req, reply) => {
    const { orderId } = z.object({ orderId: z.uuid() }).parse(req.body);
    const auth = requireTenant(req);
    if (messenger.name !== "whatsapp" || auth.tenantId !== process.env.WHATSAPP_TENANT_ID) throw conflict("whatsapp_approval_not_configured");
    await requireStepUp(db, req);
    reply.header("cache-control", "no-store");
    return run(req, (tx, actor) => issuePurchaseApproval(tx, { ...actor, role: auth.role, sessionHash: auth.sessionHash }, orderId));
  });
  app.get("/comms/templates", view, async (req) => run(req, (tx) => listTemplates(tx)));
  app.put("/comms/templates", edit, async (req) => {
    const providerTemplate = z.object({
      name: z.string().max(120).regex(/^[a-z0-9_]+$/),
      language: z.string().regex(/^[a-z]{2,3}(_[A-Z]{2})?$/),
      parameters: z.array(z.string().max(40).regex(/^[a-zA-Z_]+$/)).max(24),
      header: z.literal("document").optional(),
    });
    const b = z.object({ event: Event, channel: Channel, language: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/), subject: z.string().max(120).nullish(), body: z.string().min(1).max(1024), archived: z.boolean().optional(), providerTemplate: providerTemplate.nullish() }).parse(req.body);
    return run(req, (tx, a) => saveTemplate(tx, a, b));
  });

  app.get("/comms/settings", view, async (req) => run(req, (tx) => commSettings(tx)));
  app.get("/comms/settings/whatsapp-connection", { preHandler: canAll("crm.view", "settings.edit"), config: { rateLimit: { max: 6, timeWindow: "1 minute" } } }, async (req, reply) => {
    reply.header("cache-control", "private, no-store");
    const auth = requireTenant(req);
    const settings = await run(req, (tx) => commSettings(tx));
    if (!(messenger instanceof WhatsAppCloud) || auth.tenantId !== process.env.WHATSAPP_TENANT_ID || settings.whatsappPhoneId !== process.env.WHATSAPP_PHONE_ID) {
      return { ok: false, status: messenger.name === "demo" ? "demo" : "whatsapp_sender_not_configured" };
    }
    return messenger.checkConnection();
  });
  app.put("/comms/settings", edit, async (req) => {
    const b = z.object({
      costWhatsappUtility: Cost.optional(), costWhatsappMarketing: Cost.optional(), costSms: Cost.optional(), costEmail: Cost.optional(), costPush: Cost.optional(),
      ownerPhone: z.string().regex(/^[6-9]\d{9}$/).nullish(), ownerEmail: z.email().nullish(), maxAttempts: z.number().int().min(1).max(10).optional(),
      autoEvents: z.array(z.enum(AUTO_EVENTS)).max(10).optional(),
      whatsappPhoneId: z.string().regex(/^\d{5,40}$/).nullish(), autoReplyAvailability: z.boolean().optional(),
      autoReplyBalance: z.boolean().optional(),
    }).parse(req.body);
    if (b.whatsappPhoneId !== undefined || b.ownerPhone !== undefined || b.ownerEmail !== undefined || b.autoReplyBalance !== undefined) {
      if (!requireTenant(req).permissions.has("settings.edit")) throw forbidden("missing_permission");
    }
    if (b.whatsappPhoneId && messenger.name === "whatsapp" &&
      (b.whatsappPhoneId !== process.env.WHATSAPP_PHONE_ID || requireTenant(req).tenantId !== process.env.WHATSAPP_TENANT_ID)) {
      throw forbidden("whatsapp_sender_not_configured");
    }
    return run(req, async (tx, a) => {
      if (b.autoEvents && !requireTenant(req).permissions.has("settings.edit")) {
        if (Boolean((await commSettings(tx)).autoEvents?.includes("owner_digest")) !== b.autoEvents.includes("owner_digest")) throw forbidden("missing_permission");
      }
      return saveCommSettings(tx, a, b);
    });
  });

  // ---- messages customers send ---------------------------------------------------------------------------
  app.get("/comms/inbound", view, async (req) => {
    const q = z.object({ status: z.enum(["new", "replied", "ordered", "ignored"]).optional(), limit: z.coerce.number().int().min(1).max(300).optional() }).parse(req.query);
    return run(req, (tx) => listInbound(tx, q, requireTenant(req).permissions));
  });
  app.post("/comms/inbound/simulate", edit, async (req, reply) => {
    const b = z.object({ from: z.string().min(10).max(20), text: z.string().trim().min(1).max(2000), kind: z.enum(["text", "audio", "image", "document"]).optional() }).parse(req.body);
    const message = await run(req, (tx, a) => simulateInbound(tx, a, b));
    return reply.code(201).send({ id: message.id, status: message.status });
  });
  app.post("/comms/inbound/:id/reply", edit, async (req) => {
    const id = z.object({ id: z.uuid() }).parse(req.params).id;
    const b = z.object({ text: z.string().trim().min(1).max(900) }).parse(req.body);
    return run(req, (tx, a) => replyToInbound(tx, a, id, b.text, requireTenant(req).permissions));
  });
  app.put("/comms/inbound/:id/transcript", edit, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const { text } = z.object({ text: z.string().trim().min(1).max(2000) }).parse(req.body);
    await run(req, (tx, a) => transcribeInbound(tx, a, id, text));
    return { ok: true };
  });
  app.get("/comms/inbound/:id/order-draft", { preHandler: canAll("crm.view", "sales.create") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    return run(req, (tx) => inboundOrderDraft(tx, id));
  });
  app.post("/comms/inbound/:id/payment-promise", { preHandler: canAll("crm.edit", "reports.view") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const { promisedOn } = z.object({ promisedOn: Iso }).parse(req.body);
    return run(req, (tx, a) => confirmPaymentPromise(tx, a, id, promisedOn));
  });
  app.post("/comms/inbound/:id/file", { ...edit, bodyLimit: 8 * 1024 * 1024 }, async (req, reply) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const b = z.object({ name: z.string().trim().min(1).max(200), contentType: z.enum([...FILE_TYPES, ...VOICE_FILE_TYPES]), base64: z.string().min(4) }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => attachInboundFile(tx, a, id, { name: b.name, contentType: b.contentType, data: Buffer.from(b.base64, "base64") })));
  });
  app.post("/comms/inbound/:id/load-attachment", edit, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    if (!(messenger instanceof WhatsAppCloud) || requireTenant(req).tenantId !== process.env.WHATSAPP_TENANT_ID) throw conflict("whatsapp_attachment_unavailable");
    const source = await run(req, (tx) => inboundProviderMedia(tx, id));
    if (!source || source.phoneId !== process.env.WHATSAPP_PHONE_ID) throw conflict("whatsapp_attachment_unavailable");
    const file = await messenger.downloadMedia(source.mediaId, MAX_FILE_BYTES);
    if (!file) throw conflict("whatsapp_attachment_unavailable");
    const extension: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf", "audio/ogg": "ogg", "audio/mpeg": "mp3", "audio/mp4": "m4a" };
    if (!Object.hasOwn(extension, file.contentType)) throw conflict("whatsapp_attachment_unavailable");
    return run(req, (tx, a) => attachInboundFile(tx, a, id, { ...file, name: `whatsapp-${id}.${extension[file.contentType]}` }, source.mediaId));
  });
  app.get("/comms/inbound/:id/file", view, async (req, reply) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const file = await run(req, (tx) => inboundFile(tx, id));
    return reply.type(file.contentType).header("content-disposition", `attachment; filename="${encodeURIComponent(file.name)}"`).header("cache-control", "private, no-store").send(file.data);
  });
  app.post("/comms/inbound/:id/ocr", edit, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const file = await run(req, (tx) => inboundFile(tx, id));
    return { text: await ocr.read(file) };
  });
  app.post("/comms/inbound/:id/transcribe", edit, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const file = await run(req, (tx) => inboundFile(tx, id));
    return { text: await transcriber.read(file) };
  });
  app.get("/comms/inbound/:id/purchase-order", { preHandler: canAll("crm.view", "purchase.create") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    return run(req, (tx) => inboundPurchaseOrder(tx, id));
  });
  app.post("/comms/inbound/:id/read-supplier-bill", { preHandler: canAll("crm.view", "purchase.create") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const file = await run(req, (tx) => inboundFile(tx, id));
    return readPurchaseBill(file, (fn) => run(req, fn));
  });
  app.post("/comms/inbound/:id/status", edit, async (req) => {
    const id = z.object({ id: z.uuid() }).parse(req.params).id;
    const b = z.object({ status: z.enum(["new", "ordered", "ignored"]), note: z.string().max(300).optional() }).parse(req.body);
    await run(req, (tx, a) => setInboundStatus(tx, { ...a, userId: a.userId }, id, b.status, b.note));
    return { ok: true };
  });

  app.post("/comms/reminders", edit, async (req) => run(req, (tx, a) => sendDueReminders(tx, a)));
  app.get("/comms/collections", { preHandler: canAll("crm.view", "reports.view") }, async (req) => run(req, (tx) => collectionPriority(tx)));
  app.get("/comms/consents", view, async (req) => run(req, (tx) => listConsents(tx)));
  app.get("/comms/consent-accounts", edit, async (req) => {
    const { contact } = z.object({ contact: z.string().max(120) }).parse(req.query);
    return run(req, (tx) => consentAccounts(tx, contact));
  });
  app.put("/comms/consents", edit, async (req) => {
    const b = z.object({ contact: z.string().min(5).max(120), channel: Channel, accountId: z.uuid().optional(), marketingOptIn: z.boolean().optional(), optedOut: z.boolean().optional(), source: z.string().max(30).optional(), optInCategories: z.array(z.enum(OPT_IN_CATEGORIES)).max(OPT_IN_CATEGORIES.length).optional(),
      // DPDP (CS-009): the version of the notice shown when the consent was taken; the current one when left out.
      noticeVersion: z.string().trim().min(1).max(40).optional() }).parse(req.body);
    return run(req, (tx, a) => setConsent(tx, a, b));
  });
  app.post("/comms/opt-out", edit, async (req) => {
    const b = z.object({ contact: z.string().min(5).max(120) }).parse(req.body);
    return run(req, (tx, a) => recordOptOut(tx, a, b.contact));
  });

  app.post("/comms/send", edit, async (req, reply) => {
    const b = z.object({
      event: Event, params: Params, accountId: z.uuid().optional(), phone: z.string().optional(), email: z.string().optional(), channels: z.array(Channel).optional(),
      language: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/).optional(), dedupeKey: z.string().max(100).optional(),
    }).parse(req.body);
    if (b.event === "owner_digest") throw forbidden("digest_is_scheduled");
    if (b.event === "otp_login") throw forbidden("authentication_event_only");
    return reply.code(201).send(await run(req, (tx, a) => emitEvent(tx, a, { ...b, dedupeKey: b.dedupeKey ? `manual:${a.userId}:${hashToken(b.dedupeKey)}` : undefined })));
  });
  app.post("/comms/queue", edit, async (req, reply) => {
    const b = z.object({ event: Event, channel: Channel, to: z.string().min(3).max(120), params: Params, language: z.string().optional(), accountId: z.uuid().optional(), dedupeKey: z.string().max(100).optional() }).parse(req.body);
    if (b.event === "owner_digest") throw forbidden("digest_is_scheduled");
    if (b.event === "otp_login") throw forbidden("authentication_event_only");
    return reply.code(201).send(await run(req, (tx, a) => queueMessage(tx, a, { ...b, dedupeKey: b.dedupeKey ? `manual:${a.userId}:${hashToken(b.dedupeKey)}` : undefined })));
  });
  app.post("/comms/broadcast", edit, async (req) => {
    const b = z.object({ channel: Channel, campaign: z.string().trim().min(2).max(60), params: Params, accountIds: z.array(z.uuid()).min(1).max(2000), language: z.string().optional() }).parse(req.body);
    return run(req, (tx, a) => broadcast(tx, a, b));
  });
  app.post("/comms/process", edit, async (req) => processOutbox(db, requireTenant(req).tenantId, senders));
  app.post("/comms/receipts", { preHandler: canAll("crm.edit", "settings.edit") }, async (req) => {
    const b = z.object({ providerId: z.string().min(3).max(120), status: z.enum(["delivered", "failed"]), error: z.string().max(200).optional() }).parse(req.body);
    return run(req, (tx, a) => recordReceipt(tx, a, b.providerId, b.status, b.error));
  });

  // PE-07: someone settles a message whose send can't be told ("uncertain"), or sends a failed one again; both are audited.
  app.post("/comms/outbox/:id/resolve", { preHandler: canAll("crm.edit", "settings.edit") }, async (req) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const b = z.object({ outcome: z.enum(["sent", "not_sent"]), note: z.string().trim().max(200).optional() }).parse(req.body);
    return run(req, (tx, a) => resolveUncertain(tx, a, id, b));
  });
  app.post("/comms/outbox/:id/resend", edit, async (req, reply) => {
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    return reply.code(201).send(await run(req, (tx, a) => resendFailed(tx, a, id, requireTenant(req).permissions)));
  });
  // SDE-4: automatic messages that could not be queued, until someone sends them again or sets them aside.
  app.get("/comms/auto-failures", view, async (req) => run(req, (tx) => listAutoFailures(tx)));
  app.post("/comms/auto-failures/:id", edit, async (req) => {
    const { id } = z.object({ id: z.string().regex(/^\d{1,18}$/) }).parse(req.params);
    const b = z.object({ action: z.enum(["retry", "dismiss"]), note: z.string().trim().max(200).optional() }).parse(req.body);
    return run(req, (tx, a) => actOnAutoFailure(tx, a, id, b));
  });

  app.get("/comms/outbox", view, async (req) => {
    const q = z.object({ status: z.enum(["queued", "attempting", "uncertain", "sent", "delivered", "read", "failed", "skipped"]).optional(),
      channel: Channel.optional(), invoiceId: z.uuid().optional(), providerId: z.string().min(1).max(120).optional(),
      limit: z.coerce.number().int().min(1).max(500).optional() }).parse(req.query);
    return run(req, (tx) => listOutbox(tx, q, requireTenant(req).permissions));
  });
  app.get("/comms/report", view, async (req) => {
    const q = z.object({ from: Iso.default(() => `${businessDate().slice(0, 7)}-01`), to: Iso.default(businessDate) }).parse(req.query);
    return run(req, (tx) => commReport(tx, q.from, q.to));
  });
}
