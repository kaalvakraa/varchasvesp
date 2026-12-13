import { and, asc, desc, eq, gt, gte, inArray, lte, sql } from "drizzle-orm";
import { withTenant, tables, type Db, type Tx } from "@varchasv/db";
import { dec, money, normalizeIndianMobile } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { HttpError, badRequest, conflict, notFound } from "../lib/errors.js";
import { DeliveryNotAcceptedError, type ChannelSender } from "../integrations/channels.js";
import { MessageDeferred, MessageRejected, messenger, resolveMessenger, type Messenger } from "../integrations/messaging.js";
import { renderInvoicePdf, type InvoicePdfRenderer } from "../integrations/invoice-pdf.js";
import { env } from "../env.js";
import type { Mailer } from "../lib/mailer.js";
import { resolveCompany } from "./accounting.js";
import { customerByPhone } from "./comm-contact.js";
import { lockDeliveryReceipt, reconcileDeliveryReceipt } from "./delivery-receipts.js";
import { createDocumentLink, hideDocumentTokens } from "./document-links.js";

interface Actor { tenantId: string; userId: string | null; ip?: string | undefined }

export const CHANNELS = ["whatsapp", "sms", "email", "push"] as const;
export type Channel = (typeof CHANNELS)[number];
export const CATEGORIES = ["utility", "marketing", "security"] as const;
export type Category = (typeof CATEGORIES)[number];

/** The events the business can send for, and who they usually go to. */
export const EVENTS = [
  "bill_sent", "payment_reminder", "appointment", "token", "trial_ready", "delivery", "repair_status", "order_update",
  "daily_sales_owner", "scheduled_summary", "backup_status", "credit_exception", "absent_employee", "payroll_paid", "otp_login", "promo",
  "payment_received", "approval_due", "inbound_reply", "other_updates", "supplier_order", "supplier_confirmation", "supplier_shortage", "owner_digest",
] as const;
export type CommEvent = (typeof EVENTS)[number];
/** Messages the system renders itself and only queues (no template, not raised by hand): payslip mail (QA-D-022). */
export type SystemCommEvent = "payslip";
export const OPT_IN_CATEGORIES = ["order_update", "payment_reminder", "promotion", "support", "owner_updates", "supplier_updates", "other_updates"] as const;
function consentCategory(event: string) {
  if (event === "promo") return "promotion";
  if (event === "inbound_reply") return "support";
  if (event === "payment_reminder" || event === "payment_received" || event === "approval_due") return "payment_reminder";
  if (event === "bill_sent" || event === "order_update" || event === "delivery") return "order_update";
  if (event.startsWith("supplier_")) return "supplier_updates";
  return OWNER_EVENTS.has(event) ? "owner_updates" : "other_updates";
}
const OWNER_EVENTS = new Set<string>(["daily_sales_owner", "scheduled_summary", "backup_status", "credit_exception", "absent_employee", "owner_digest"]);

interface DefaultTemplate { event: CommEvent; channel: Channel; category?: Category; subject?: string; body: string }
const DEFAULTS: DefaultTemplate[] = [
  { event: "bill_sent", channel: "whatsapp", body: "Hi {name}, thank you for shopping at {shop}. Your bill {number} for Rs {amount} is here: {link}" },
  { event: "bill_sent", channel: "sms", body: "{shop}: bill {number} Rs {amount}. {link}" },
  { event: "payment_reminder", channel: "whatsapp", body: "Dear {name}, Rs {amount} is pending with {shop}. Please pay when you can. Thank you." },
  { event: "payment_reminder", channel: "sms", body: "{shop}: Rs {amount} is pending from you. Please pay soon." },
  { event: "payment_reminder", channel: "email", subject: "Payment reminder from {shop}", body: "Dear {name},\n\nRs {amount} is pending with {shop}. Please pay when you can.\n\nThank you." },
  { event: "appointment", channel: "whatsapp", body: "Hi {name}, your appointment at {shop} is on {when}." },
  { event: "appointment", channel: "sms", body: "{shop}: your appointment is on {when}." },
  { event: "token", channel: "sms", body: "{shop}: your token number is {token}." },
  { event: "trial_ready", channel: "whatsapp", body: "Hi {name}, your trial for {item} is ready at {shop}." },
  { event: "delivery", channel: "whatsapp", body: "Hi {name}, your order {number} from {shop} has been dispatched. {tracking}" },
  { event: "delivery", channel: "sms", body: "{shop}: order {number} dispatched. {tracking}" },
  { event: "repair_status", channel: "whatsapp", body: "Hi {name}, your repair {number} at {shop} is now: {status}." },
  { event: "repair_status", channel: "sms", body: "{shop}: repair {number} is {status}." },
  { event: "order_update", channel: "whatsapp", body: "Hi {name}, order {number} at {shop}: {status}." },
  { event: "daily_sales_owner", channel: "whatsapp", body: "{shop} on {date}: sales Rs {sales} across {bills} bills." },
  { event: "daily_sales_owner", channel: "email", subject: "Sales on {date}: {shop}", body: "{shop} on {date}: sales Rs {sales} across {bills} bills." },
  { event: "scheduled_summary", channel: "email", subject: "{title}", body: "{summary}" },
  { event: "backup_status", channel: "email", subject: "Backup {status}: {shop}", body: "The backup of {shop} on {date} {status}." },
  { event: "credit_exception", channel: "whatsapp", body: "{shop}: {name} is over the credit limit by Rs {amount} ({number})." },
  { event: "absent_employee", channel: "whatsapp", body: "{shop}: {name} is absent today ({date})." },
  { event: "payroll_paid", channel: "sms", body: "{shop}: your salary for {period}, Rs {amount}, has been paid." },
  { event: "otp_login", channel: "sms", category: "security", body: "{code} is your sign-in code for {shop}. Do not share it." },
  { event: "payment_received", channel: "whatsapp", body: "Hi {name}, we received Rs {amount} on {date}. Thank you. {shop}" },
  { event: "payment_received", channel: "sms", body: "{shop}: received Rs {amount} on {date}. Thank you." },
  { event: "inbound_reply", channel: "whatsapp", body: "{text}\n{shop}" },
  { event: "other_updates", channel: "whatsapp", body: "{text}" },
  { event: "supplier_order", channel: "whatsapp", body: "{shop} issued purchase order {number}. Expected on {date}. Please confirm quantities and delivery." },
  { event: "supplier_confirmation", channel: "whatsapp", body: "{shop} recorded your confirmation for purchase order {number}. Delivery date: {date}." },
  { event: "supplier_shortage", channel: "whatsapp", body: "{shop} recorded shortage or damage on {lines} line(s) of goods receipt {number}. Please contact our purchasing team." },
  { event: "owner_digest", channel: "whatsapp", body: "{shop} · {date}\n{summary}" },
  { event: "owner_digest", channel: "email", subject: "{shop} daily digest for {date}", body: "{summary}" },
  { event: "approval_due", channel: "whatsapp", body: "Hi {name}, the goods you took on approval from {shop} (memo {number}) were due back on {date}. Please return them or tell us what you are keeping." },
  { event: "approval_due", channel: "sms", body: "{shop}: goods on approval (memo {number}) were due back on {date}. Please return or confirm." },
  { event: "promo", channel: "whatsapp", category: "marketing", body: "Hi {name}, {offer} at {shop}. Reply STOP to opt out." },
  { event: "promo", channel: "sms", category: "marketing", body: "{shop}: {offer}. Reply STOP to opt out." },
];

/** Fills {placeholders}; a placeholder with no value is an error, so a message never goes out with a hole in it. */
export function renderComm(text: string, params: Record<string, string>): string {
  return text.replace(/\{([a-zA-Z_]+)\}/g, (_m, k: string) => {
    if (!Object.hasOwn(params, k) || params[k] === undefined) throw badRequest("missing_param");
    return params[k]!;
  });
}

/** A phone as 10 digits with country code, or a lower-case email, so consent and dedupe match however it was typed. */
export function contactKey(channel: Channel, raw: string): string | null {
  if (channel === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim()) ? raw.trim().toLowerCase() : null;
  if (channel === "push") return raw.trim() ? raw.trim() : null;
  return normalizeIndianMobile(raw);
}

async function ensureTemplates(tx: Tx, tenantId: string, companyId: string) {
  const have = await tx.select({ e: tables.commTemplates.event, c: tables.commTemplates.channel }).from(tables.commTemplates).where(and(eq(tables.commTemplates.companyId, companyId), eq(tables.commTemplates.language, "en")));
  const seen = new Set(have.map((h) => `${h.e}/${h.c}`));
  const add = DEFAULTS.filter((d) => !seen.has(`${d.event}/${d.channel}`));
  if (add.length) await tx.insert(tables.commTemplates).values(add.map((d) => ({ tenantId, companyId, event: d.event, channel: d.channel, language: "en", category: d.category ?? "utility", subject: d.subject ?? null, body: d.body }))).onConflictDoNothing();
}

export async function listTemplates(tx: Tx) {
  const company = await resolveCompany(tx);
  await ensureTemplates(tx, company.tenantId, company.id);
  return tx.select().from(tables.commTemplates).where(eq(tables.commTemplates.companyId, company.id)).orderBy(asc(tables.commTemplates.event), asc(tables.commTemplates.channel), asc(tables.commTemplates.language));
}

export async function saveTemplate(tx: Tx, actor: Actor, input: { event: string; channel: Channel; language: string; subject?: string | null | undefined; body: string; archived?: boolean | undefined; providerTemplate?: typeof tables.commTemplates.$inferInsert.providerTemplate }) {
  if (!(EVENTS as readonly string[]).includes(input.event)) throw badRequest("unknown_event");
  if (input.event === "otp_login" && input.channel !== "sms") throw badRequest("invalid_security_channel");
  if (input.providerTemplate && input.channel !== "whatsapp") throw badRequest("invalid_provider_template_channel");
  if (input.providerTemplate?.header === "document" && input.event !== "bill_sent") throw badRequest("invoice_template_required");
  if (input.channel === "sms" && input.body.length > 480) throw badRequest("template_too_long");
  const company = await resolveCompany(tx);
  const category = DEFAULTS.find((d) => d.event === input.event)?.category ?? "utility";
  const values = { category, subject: input.subject ?? null, body: input.body, archived: input.archived ?? false, ...(input.providerTemplate !== undefined ? { providerTemplate: input.providerTemplate } : {}) };
  const [before] = await tx.select().from(tables.commTemplates).where(and(eq(tables.commTemplates.companyId, company.id),
    eq(tables.commTemplates.event, input.event), eq(tables.commTemplates.channel, input.channel), eq(tables.commTemplates.language, input.language)));
  const [row] = await tx.insert(tables.commTemplates).values({ tenantId: actor.tenantId, companyId: company.id, event: input.event, channel: input.channel, language: input.language, ...values })
    .onConflictDoUpdate({ target: [tables.commTemplates.companyId, tables.commTemplates.event, tables.commTemplates.channel, tables.commTemplates.language], set: values }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_template", entityId: row!.id,
    ...(before ? { before } : {}), after: row!, ip: actor.ip });
  return row!;
}

// ---- settings ----------------------------------------------------------------------------------------------

export async function commSettings(tx: Tx) {
  const company = await resolveCompany(tx);
  const [row] = await tx.select().from(tables.commSettings).where(eq(tables.commSettings.companyId, company.id));
  return row ?? { companyId: company.id, costWhatsappUtility: "0.00", costWhatsappMarketing: "0.00", costSms: "0.00", costEmail: "0.00", costPush: "0.00", ownerPhone: null, ownerEmail: null, autoEvents: [] as string[], maxAttempts: 3, whatsappPhoneId: null as string | null, autoReplyAvailability: false, autoReplyBalance: false };
}

export type SettingsInput = Partial<Omit<typeof tables.commSettings.$inferInsert, "id" | "tenantId" | "companyId">>;
export async function saveCommSettings(tx: Tx, actor: Actor, input: SettingsInput) {
  const company = await resolveCompany(tx);
  const current = await commSettings(tx);
  const { companyId: _c, ...rest } = current as typeof tables.commSettings.$inferSelect;
  const values = { ...rest, ...input, tenantId: actor.tenantId };
  delete (values as { id?: string }).id;
  const [row] = await tx.insert(tables.commSettings).values({ companyId: company.id, ...values }).onConflictDoUpdate({ target: tables.commSettings.companyId, set: values }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_settings", entityId: company.id, after: input, ip: actor.ip });
  return row!;
}

// ---- consent ---------------------------------------------------------------------------------------------

async function whatsappConsentAccounts(tx: Tx, companyId: string, contact: string, accountId?: string | null) {
  const a = tables.accounts;
  const local = contact.slice(2);
  return tx.select({ id: a.id, name: a.name }).from(a).where(and(eq(a.companyId, companyId), eq(a.archived, false),
    accountId ? eq(a.id, accountId) : undefined,
    sql`regexp_replace(${a.phone}, '\\D', '', 'g') in (${contact}, ${local}, ${'0' + local})`,
  )).orderBy(asc(a.name), asc(a.id)).limit(50);
}

export async function consentAccounts(tx: Tx, raw: string) {
  const company = await resolveCompany(tx);
  const contact = contactKey("whatsapp", raw);
  return contact ? whatsappConsentAccounts(tx, company.id, contact) : [];
}

/**
 * The version of the privacy notice a consent recorded now is taken against (DPDP Act 2023, CS-009). Change it whenever the notice text shown
 * to customers changes, so each stored consent says which wording the person saw. docs/dpdp-breach-process.md.
 */
export const CONSENT_NOTICE_VERSION = "notice-2026-12-08";

export async function setConsent(tx: Tx, actor: Actor, input: { contact: string; channel: Channel; accountId?: string | undefined; marketingOptIn?: boolean | undefined; optedOut?: boolean | undefined; source?: string | undefined; optInCategories?: string[] | undefined; noticeVersion?: string | undefined }) {
  const company = await resolveCompany(tx);
  const contact = contactKey(input.channel, input.contact);
  if (!contact) throw badRequest("invalid_contact");
  const grant = tables.commWhatsAppPartyConsents;
  const editsGrant = input.optInCategories !== undefined || input.marketingOptIn !== undefined;
  const source = input.source ?? "staff";
  const updatedAt = new Date();
  const accounts = input.channel === "whatsapp" && !input.optedOut && (editsGrant || input.accountId)
    ? await whatsappConsentAccounts(tx, company.id, contact, input.accountId) : [];
  if (input.accountId && input.channel === "whatsapp" && !input.optedOut && !accounts.length) throw badRequest("account_contact_mismatch");
  if (accounts.length > 1) throw badRequest("consent_account_required");
  const account = accounts[0];
  const optInCategories = input.optedOut ? [] : input.optInCategories;
  const marketingOptIn = input.optedOut ? false : input.marketingOptIn ?? optInCategories?.includes("promotion");
  // A choice of categories or of marketing is a consent: keep the notice it was given against, when, and who recorded it.
  const evidence = !input.optedOut && editsGrant ? { noticeVersion: input.noticeVersion ?? CONSENT_NOTICE_VERSION, consentedAt: updatedAt, capturedBy: actor.userId } : {};
  // Only an explicit category choice makes a missing category block a message; a STOP wipes the choice.
  const categoriesSet = input.optedOut ? false : input.optInCategories !== undefined && !account ? true : undefined;
  const set = { source, updatedAt, optedOut: input.optedOut,
    ...(!account ? { optInCategories, marketingOptIn, categoriesSet, ...evidence } : {}),
  };
  const [global] = await tx.insert(tables.commConsents).values({ tenantId: actor.tenantId, companyId: company.id,
    contact, channel: input.channel, source, updatedAt, optedOut: input.optedOut ?? false,
    optInCategories: account ? [] : optInCategories ?? [], marketingOptIn: account ? false : marketingOptIn ?? false,
    categoriesSet: categoriesSet ?? false, ...(!account ? evidence : {}),
  }).onConflictDoUpdate({ target: [tables.commConsents.companyId, tables.commConsents.contact, tables.commConsents.channel], set }).returning();
  let row = { ...global!, accountId: null as string | null, accountName: null as string | null };
  const sameContact = and(eq(grant.companyId, company.id), eq(grant.contact, contact));
  if (input.channel === "whatsapp" && input.optedOut) await tx.delete(grant).where(sameContact);
  if (account && editsGrant) {
    const [previous] = await tx.select().from(grant).where(and(sameContact, eq(grant.accountId, account.id)));
    const categories = new Set(optInCategories ?? previous?.optInCategories ?? []);
    if (marketingOptIn === true) categories.add("promotion");
    if (marketingOptIn === false) categories.delete("promotion");
    const values = { source, updatedAt, optInCategories: [...categories], ...evidence };
    const [saved] = await tx.insert(grant).values({ ...values, tenantId: actor.tenantId, companyId: company.id, contact, accountId: account.id })
      .onConflictDoUpdate({ target: [grant.companyId, grant.contact, grant.accountId], set: values }).returning();
    row = { ...row, ...saved!, accountName: account.name, marketingOptIn: categories.has("promotion") };
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_consent", entityId: row.id,
    after: { channel: input.channel, accountId: row.accountId, marketingOptIn: row.marketingOptIn, optedOut: row.optedOut, optInCategories: row.optInCategories,
      source, noticeVersion: row.noticeVersion, consentedAt: row.consentedAt }, ip: actor.ip });
  return row;
}

export async function listConsents(tx: Tx) {
  const company = await resolveCompany(tx);
  const grant = tables.commWhatsAppPartyConsents;
  const a = tables.accounts;
  const rows = await tx.select().from(tables.commConsents).where(eq(tables.commConsents.companyId, company.id)).orderBy(desc(tables.commConsents.updatedAt)).limit(500);
  const grants = await tx.select({ grant, accountName: a.name }).from(grant).innerJoin(a, eq(a.id, grant.accountId))
    .where(and(eq(grant.companyId, company.id), eq(a.archived, false))).orderBy(desc(grant.updatedAt)).limit(500);
  const globalByContact = new Map(rows.filter((row) => row.channel === "whatsapp").map((row) => [row.contact, row]));
  const partyContacts = new Set(grants.map(({ grant }) => grant.contact));
  return [
    ...rows.filter((row) => row.channel !== "whatsapp" || row.optedOut || !partyContacts.has(row.contact)),
    ...grants.map(({ grant, accountName }) => ({ ...grant, accountName, channel: "whatsapp",
      optedOut: globalByContact.get(grant.contact)?.optedOut ?? false, marketingOptIn: grant.optInCategories.includes("promotion") })),
  ].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()).slice(0, 500);
}

/** Why a message may not go to this contact, or null when it may. */
async function blockedBy(tx: Tx, companyId: string, channel: Channel, contact: string, category: Category, event: string, liveWhatsApp: boolean, templated: boolean, accountId?: string | null): Promise<string | null> {
  if (event === "otp_login" && channel !== "sms") return "invalid_security_channel";
  if (category === "security") return null;
  const [c] = await tx.select().from(tables.commConsents).where(and(eq(tables.commConsents.companyId, companyId), eq(tables.commConsents.contact, contact), eq(tables.commConsents.channel, channel)));
  if (c?.optedOut) return "opted_out";
  let consent = c?.optInCategories ?? [];
  let marketingOptIn = c?.marketingOptIn;
  // CS-009: once the person has chosen categories on a channel, a category they left out is an opt-out on every channel.
  let explicit = !!c?.categoriesSet;
  if (channel === "whatsapp") {
    const accounts = await whatsappConsentAccounts(tx, companyId, contact, accountId);
    if (accountId || accounts.length) {
      const g = tables.commWhatsAppPartyConsents;
      const account = accounts.length === 1 ? accounts[0] : undefined;
      const [party] = account ? await tx.select().from(g).where(and(eq(g.companyId, companyId), eq(g.contact, contact), eq(g.accountId, account.id))) : [];
      consent = party?.optInCategories ?? [];
      marketingOptIn = consent.includes("promotion");
      explicit = !!party;
    }
  }
  if (liveWhatsApp && channel === "whatsapp") {
    const [recent] = await tx.select({ id: tables.commInbound.id }).from(tables.commInbound).where(and(
      eq(tables.commInbound.companyId, companyId), eq(tables.commInbound.fromContact, contact),
      eq(tables.commInbound.channel, "whatsapp"),
      sql`${tables.commInbound.providerSentAt} > now() - interval '24 hours' and ${tables.commInbound.providerSentAt} <= now()`,
    )).limit(1);
    const mayReply = event === "inbound_reply" && recent;
    if (!mayReply && !consent.includes(consentCategory(event))) return "no_category_consent";
    if (!templated && !recent) return "outside_24h_window";
    return null;
  }
  if (category === "marketing") return marketingOptIn ? null : "no_marketing_consent";
  if (explicit && event !== "inbound_reply" && !consent.includes(consentCategory(event))) return "no_category_consent";
  return null;
}

/**
 * The consent check for a message that is sent straight away rather than through the outbox (the demo messenger paths in CRM and the
 * catalogue): the same opt-out and category rules, so no send path skips them. Null when the message may go.
 */
export async function directSendBlockedBy(tx: Tx, companyId: string, input: { channel: Channel; to: string; event: CommEvent; category: Category; accountId?: string | null | undefined }) {
  const to = contactKey(input.channel, input.to);
  if (!to) return "invalid_contact";
  return blockedBy(tx, companyId, input.channel, to, input.category, input.event, false, true, input.accountId);
}

// ---- queueing ---------------------------------------------------------------------------------------------

export interface QueueInput {
  event: CommEvent; channel: Channel; to: string; params: Record<string, string>; language?: string | undefined; accountId?: string | null | undefined; dedupeKey?: string | undefined;
  requireMatchedAccount?: boolean | undefined;
  invoiceId?: string | undefined;
  sharedDocumentId?: string | undefined;
}

export const invoiceDeliveryKey = (id: string, to: string, channel: Channel) => `invoice:${id}:${to}:${channel}`;

export function snapshotProviderTemplate(mapping: typeof tables.commTemplates.$inferSelect.providerTemplate, params: Record<string, string>) {
  return mapping ? { name: mapping.name, language: mapping.language, header: mapping.header,
    params: mapping.parameters.map((key) => renderComm(`{${key}}`, params)) } : null;
}

/**
 * Puts one message in the outbox: wording in the requested language (English if there is none), consent checked, and a dedupe key so the same
 * event for the same person never queues twice. A message that may not go is kept as "skipped" with the reason, so the log shows why.
 */
export async function queueMessage(tx: Tx, actor: Actor, input: QueueInput, options?: { retryUnsent?: boolean }) {
  const company = await resolveCompany(tx);
  await ensureTemplates(tx, company.tenantId, company.id);
  const lang = input.language ?? "en";
  const candidates = await tx.select().from(tables.commTemplates).where(and(eq(tables.commTemplates.companyId, company.id), eq(tables.commTemplates.event, input.event), eq(tables.commTemplates.channel, input.channel), eq(tables.commTemplates.archived, false), inArray(tables.commTemplates.language, [lang, "en"])));
  const tpl = candidates.find((t) => t.language === lang) ?? candidates.find((t) => t.language === "en");
  if (!tpl) throw badRequest("no_template");
  const params = { shop: company.legalName ?? company.name, ...input.params };
  const body = renderComm(tpl.body, params);
  const subject = tpl.subject ? renderComm(tpl.subject, params) : null;
  const category = tpl.category as Category;
  const documentTemplate = tpl.providerTemplate?.header === "document";
  if (documentTemplate && !input.invoiceId) throw badRequest("invoice_required_for_document_template");
  const mapping = input.invoiceId && input.channel === "whatsapp" && !documentTemplate ? null : tpl.providerTemplate;
  const providerTemplate = snapshotProviderTemplate(mapping, params);
  return enqueueRendered(tx, actor, company.id, { ...input, category, language: tpl.language, subject, body, providerTemplate }, options);
}

type RenderedMessage = Omit<QueueInput, "params" | "event"> & {
  event: CommEvent | SystemCommEvent;
  category: Category;
  language: string;
  subject: string | null;
  body: string;
  providerTemplate: typeof tables.commOutbox.$inferSelect.providerTemplate;
};

type OutboxRow = typeof tables.commOutbox.$inferSelect;
type OutboxEvidence = Pick<OutboxRow, "status" | "providerId" | "sentAt">;

export function canRetryUnsent(row: OutboxEvidence) {
  return (row.status === "skipped" || row.status === "failed") && row.providerId === null && row.sentAt === null;
}

/** Keep the original delivery evidence when an explicit action replaces its dedupe key. */
export async function releaseOutboxKey(tx: Tx, row: OutboxRow, skipReason?: string) {
  await tx.update(tables.commOutbox).set({
    dedupeKey: null,
    ...(skipReason ? { status: "skipped", error: skipReason } : {}),
  }).where(eq(tables.commOutbox.id, row.id));
}

export async function enqueueRendered(tx: Tx, actor: Actor, companyId: string, input: RenderedMessage, options?: { retryUnsent?: boolean }) {
  const to = contactKey(input.channel, input.to);
  if (!to) throw badRequest("invalid_contact");
  if (input.accountId) {
    const [account] = await tx.select({ phone: tables.accounts.phone, email: tables.accounts.email }).from(tables.accounts)
      .where(and(eq(tables.accounts.id, input.accountId), eq(tables.accounts.companyId, companyId), eq(tables.accounts.archived, false)));
    if (!account) throw badRequest("unknown_account");
    const registered = input.channel === "email" ? account.email : account.phone;
    if (input.channel !== "push" && (!registered || contactKey(input.channel, registered) !== to)) throw badRequest("account_contact_mismatch");
  }
  const { category, language, subject, body, providerTemplate } = input;
  const blocked = await blockedBy(tx, companyId, input.channel, to, category, input.event, messenger.name === "whatsapp", !!providerTemplate, input.accountId);
  const insert = () => tx.insert(tables.commOutbox).values({
    tenantId: actor.tenantId, companyId, event: input.event, channel: input.channel, category, language, to, accountId: input.accountId ?? null, subject, body,
    status: blocked ? "skipped" : "queued", error: blocked, dedupeKey: input.dedupeKey ?? null, createdBy: actor.userId, providerTemplate, requireMatchedAccount: input.requireMatchedAccount ?? false,
    invoiceId: input.invoiceId ?? null, sharedDocumentId: input.sharedDocumentId ?? null,
  }).onConflictDoNothing({ target: [tables.commOutbox.companyId, tables.commOutbox.dedupeKey], where: sql`${tables.commOutbox.dedupeKey} is not null` }).returning();
  const [row] = await insert();
  if (!row && input.dedupeKey) {
    const [duplicate] = await tx.select().from(tables.commOutbox).where(and(eq(tables.commOutbox.companyId, companyId), eq(tables.commOutbox.dedupeKey, input.dedupeKey))).for("update");
    if (duplicate) {
      if (duplicate.to !== to || duplicate.event !== input.event || duplicate.channel !== input.channel ||
        duplicate.invoiceId !== (input.invoiceId ?? null) || duplicate.accountId !== (input.accountId ?? null)) throw conflict("message_key_in_use");
      if (options?.retryUnsent && !blocked && canRetryUnsent(duplicate)) {
        await releaseOutboxKey(tx, duplicate);
        const [retried] = await insert();
        return { ...retried!, duplicate: false };
      }
      return { ...duplicate, duplicate: true };
    }
  }
  return { ...row!, duplicate: false };
}

/**
 * Raises an event: queues the message on each channel that has wording for it, to the customer (their phone and email) or, for owner events,
 * to the owner's contacts in the settings. Channels with nothing to send to are passed over.
 */
export async function emitEvent(tx: Tx, actor: Actor, input: { event: CommEvent; accountId?: string | undefined; phone?: string | undefined; email?: string | undefined; params: Record<string, string>; channels?: Channel[] | undefined; language?: string | undefined; dedupeKey?: string | undefined; invoiceId?: string | undefined; sharedDocumentId?: string | undefined }) {
  const company = await resolveCompany(tx);
  const settings = await commSettings(tx);
  let phone = input.phone ?? null;
  let email = input.email ?? null;
  if (OWNER_EVENTS.has(input.event)) { phone = settings.ownerPhone; email = settings.ownerEmail; }
  else if (input.accountId) {
    const [a] = await tx.select({ phone: tables.accounts.phone, email: tables.accounts.email, companyId: tables.accounts.companyId }).from(tables.accounts).where(eq(tables.accounts.id, input.accountId));
    if (!a || a.companyId !== company.id) throw badRequest("unknown_account");
    phone ??= a.phone; email ??= a.email;
  }
  await ensureTemplates(tx, company.tenantId, company.id);
  const wanted = await tx.select({ channel: tables.commTemplates.channel }).from(tables.commTemplates).where(and(eq(tables.commTemplates.companyId, company.id), eq(tables.commTemplates.event, input.event), eq(tables.commTemplates.archived, false)));
  const channels = [...new Set(wanted.map((w) => w.channel as Channel))].filter((c) => !input.channels || input.channels.includes(c));
  const out = [];
  for (const channel of channels) {
    const to = channel === "email" ? email : phone;
    const contact = to && contactKey(channel, to);
    if (!contact) continue;
    const dedupeKey = input.invoiceId ? invoiceDeliveryKey(input.invoiceId, contact, channel) : input.dedupeKey ? `${input.dedupeKey}:${channel}` : undefined;
    out.push(await queueMessage(tx, actor, { event: input.event, channel, to: contact, params: input.params, language: input.language, accountId: input.accountId, dedupeKey,
      invoiceId: input.invoiceId, sharedDocumentId: input.sharedDocumentId, requireMatchedAccount: !!input.invoiceId }));
  }
  return out;
}

/** A campaign: the promo wording to every customer who said yes to marketing on the channel; the rest are counted and left alone. */
export async function broadcast(tx: Tx, actor: Actor, input: { channel: Channel; params: Record<string, string>; accountIds: string[]; campaign: string; language?: string | undefined }) {
  const company = await resolveCompany(tx);
  const accounts = await tx.select({ id: tables.accounts.id, name: tables.accounts.name, phone: tables.accounts.phone, email: tables.accounts.email }).from(tables.accounts)
    .where(and(eq(tables.accounts.companyId, company.id), eq(tables.accounts.archived, false), inArray(tables.accounts.id, input.accountIds))).orderBy(asc(tables.accounts.id));
  const prefix = `campaign:${input.campaign}:`;
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${company.id}:${prefix}${input.channel}`}, 0))`);
  const previous = await tx.select({ to: tables.commOutbox.to }).from(tables.commOutbox).where(and(eq(tables.commOutbox.companyId, company.id), eq(tables.commOutbox.channel, input.channel),
    eq(tables.commOutbox.event, "promo"), sql`starts_with(${tables.commOutbox.dedupeKey}, ${prefix}) and length(${tables.commOutbox.dedupeKey}) = length(${prefix}::text) + ${37 + input.channel.length}`));
  const seen = new Set(previous.map((m) => m.to));
  let queued = 0, skipped = 0, noContact = 0, duplicates = 0;
  for (const a of accounts) {
    const raw = input.channel === "email" ? a.email : a.phone;
    const to = raw && contactKey(input.channel, raw);
    if (!to) { noContact++; continue; }
    if (seen.has(to)) { duplicates++; continue; }
    seen.add(to);
    const r = await queueMessage(tx, actor, { event: "promo", channel: input.channel, to, params: { name: a.name, ...input.params }, language: input.language, accountId: a.id, dedupeKey: `${prefix}${a.id}:${input.channel}` });
    if (r.duplicate) duplicates++; else if (r.status === "skipped") skipped++; else queued++;
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "comm_campaign", entityId: company.id, after: { campaign: input.campaign, channel: input.channel, queued, skipped, noContact }, ip: actor.ip });
  return { queued, skippedNoConsent: skipped, noContact, duplicates };
}

// ---- sending, retries and delivery -------------------------------------------------------------------------

export interface Senders { whatsapp: Messenger; sms: ChannelSender; push: ChannelSender; email: Mailer; invoicePdf?: InvoicePdfRenderer }
const BACKOFF_MINUTES = [5, 30, 120];

const ATTEMPT_LEASE_MS = 5 * 60_000;
// Keep preparation distinguishable from a provider call that might have accepted the message.
const PREPARING_DISPATCH = "dispatch_preparing";

class DispatchSuppressed extends MessageRejected {}

async function prepareInvoicePdf(db: Db, tenantId: string, message: typeof tables.commOutbox.$inferSelect, render: InvoicePdfRenderer) {
  const invoiceId = message.invoiceId!;
  const ticket = await withTenant(db, tenantId, async (tx) => {
    const [invoice] = await tx.select({ number: tables.salesInvoices.number }).from(tables.salesInvoices)
      .where(and(eq(tables.salesInvoices.id, invoiceId), eq(tables.salesInvoices.companyId, message.companyId), eq(tables.salesInvoices.status, "posted")));
    if (!invoice) throw new MessageRejected("invoice_unavailable");
    const origin = process.env.INVOICE_PDF_ORIGIN ?? env.WEB_ORIGIN;
    const link = await createDocumentLink(tx, { tenantId, userId: null }, message.companyId, { kind: "invoice", docId: invoiceId, recipient: message.to }, origin, 120_000);
    return { ...link, filename: `Invoice-${invoice.number.replace(/[^A-Za-z0-9_-]+/g, "-")}.pdf` };
  });
  try {
    return { bytes: await render(ticket.url, invoiceId), filename: ticket.filename };
  } finally {
    // The ticket also has a two-minute TTL if the worker dies or the database is unavailable.
    await withTenant(db, tenantId, (tx) => tx.delete(tables.sharedDocuments).where(eq(tables.sharedDocuments.id, ticket.id))).catch(() => undefined);
  }
}

async function invoiceDeliveryError(tx: Tx, m: typeof tables.commOutbox.$inferSelect) {
  if (!m.invoiceId) return null;
  const invoice = tables.salesInvoices;
  const links = tables.sharedDocuments;
  const [active] = await tx.select({ id: links.id }).from(invoice).leftJoin(links, and(eq(links.docId, invoice.id), eq(links.companyId, invoice.companyId),
    eq(links.kind, "invoice"), m.sharedDocumentId ? eq(links.id, m.sharedDocumentId) : sql`false`, eq(links.recipient, m.to), gt(links.expiresAt, new Date())))
    .where(and(eq(invoice.id, m.invoiceId), eq(invoice.companyId, m.companyId), eq(invoice.status, "posted"), m.accountId ? eq(invoice.customerId, m.accountId) : sql`false`));
  if (!active) return "invoice_unavailable";
  return active.id ? null : "invoice_link_expired";
}

/** Recover abandoned preparation and commit dispatch intent before contacting the provider. */
export async function processOutbox(db: Db, tenantId: string, senders: Senders, now = new Date(), limit = 50) {
  const result = { sent: 0, retried: 0, failed: 0, skipped: 0, uncertain: 0 };
  for (let processed = 0; processed < limit; processed++) {
    const claim = await withTenant(db, tenantId, async (tx) => {
      const company = await resolveCompany(tx);
      const clock = new Date(Math.max(now.getTime(), Date.now()));
      if (processed === 0) {
        const expired = and(eq(tables.commOutbox.companyId, company.id), eq(tables.commOutbox.status, "attempting"), lte(tables.commOutbox.nextAttemptAt, clock));
        await tx.update(tables.commOutbox).set({ status: "queued", error: null, nextAttemptAt: now })
          .where(and(expired, eq(tables.commOutbox.error, PREPARING_DISPATCH)));
        const uncertain = await tx.update(tables.commOutbox).set({ status: "uncertain", error: "attempt_expired_review_required" })
          .where(expired).returning({ id: tables.commOutbox.id });
        result.uncertain += uncertain.length;
      }
      const [due] = await tx.select().from(tables.commOutbox)
        .where(and(eq(tables.commOutbox.companyId, company.id), eq(tables.commOutbox.status, "queued"), lte(tables.commOutbox.nextAttemptAt, now), sql`
          (${tables.commOutbox.channel} <> 'whatsapp' or not exists (
            select 1 from comm_outbox earlier where earlier.company_id = ${tables.commOutbox.companyId}
              and earlier."to" = ${tables.commOutbox.to}
              and earlier.channel = 'whatsapp' and earlier.status in ('queued', 'attempting')
              and (earlier.created_at, earlier.id) < (${tables.commOutbox.createdAt}, ${tables.commOutbox.id})
          ))
        `))
        .orderBy(asc(tables.commOutbox.createdAt), asc(tables.commOutbox.id)).limit(1).for("update", { skipLocked: true });
      if (!due) return null;
      const settings = await commSettings(tx);
      const channel = due.channel as Channel;
      const provider = channel === "email" ? "email" : senders[channel].name;
      const providerSenderId = channel === "whatsapp" ? settings.whatsappPhoneId : null;
      const [message] = await tx.update(tables.commOutbox).set({
        status: "attempting", attempts: due.attempts + 1, provider, providerSenderId, error: PREPARING_DISPATCH,
        nextAttemptAt: new Date(clock.getTime() + ATTEMPT_LEASE_MS),
      }).where(eq(tables.commOutbox.id, due.id)).returning();
      return { message: message!, settings };
    });
    if (!claim) break;
    const { message: m, settings } = claim;
    const channel = m.channel as Channel;
    const whatsapp = channel === "whatsapp" ? resolveMessenger(senders.whatsapp, settings.whatsappPhoneId, tenantId) : null;
    const usePdf = whatsapp === senders.whatsapp && !!m.invoiceId && (whatsapp.name === "whatsapp" || !!senders.invoicePdf);
    const template = usePdf && m.providerTemplate?.header !== "document" ? null : m.providerTemplate;
    const checkPermission = (beginDispatch: boolean) => withTenant(db, tenantId, async (tx) => {
      const [current] = await tx.select().from(tables.commOutbox).where(and(eq(tables.commOutbox.id, m.id),
        eq(tables.commOutbox.status, "attempting"), eq(tables.commOutbox.attempts, m.attempts),
        eq(tables.commOutbox.error, PREPARING_DISPATCH))).for("update");
      const clock = new Date(Math.max(now.getTime(), Date.now()));
      if (!current || current.nextAttemptAt <= clock) return false;
      const sourceError = await invoiceDeliveryError(tx, m);
      const identityMismatch = m.requireMatchedAccount && (!m.accountId || m.accountId !== (await customerByPhone(tx, m.companyId, m.to))?.id);
      const blocked = sourceError ?? (identityMismatch ? "customer_needs_review"
        : await blockedBy(tx, m.companyId, channel, m.to, m.category as Category, m.event, senders.whatsapp.name === "whatsapp", !!template, m.accountId));
      if (blocked) {
        await tx.update(tables.commOutbox).set({ status: "skipped", error: blocked }).where(eq(tables.commOutbox.id, m.id));
        result.skipped++; return false;
      }
      if (beginDispatch) {
        await tx.update(tables.commOutbox).set({ error: null, nextAttemptAt: new Date(clock.getTime() + ATTEMPT_LEASE_MS) })
          .where(eq(tables.commOutbox.id, m.id));
      }
      return true;
    }).catch(() => { throw new MessageDeferred("dispatch_check_unavailable"); });
    let providerId: string | null = null;
    let sendError: unknown;
    try {
      if (!await checkPermission(!usePdf)) continue;
      if (channel === "email") { await senders.email.send({ to: m.to, subject: m.subject ?? "Message", text: m.body }); providerId = `mail-${m.id}`; }
      else if (channel === "whatsapp") {
        const document = usePdf ? await prepareInvoicePdf(db, tenantId, m, senders.invoicePdf ?? renderInvoicePdf).catch((error: unknown) => {
          if (error instanceof DeliveryNotAcceptedError) throw error;
          throw new MessageDeferred("invoice_pdf_prepare_failed");
        }) : undefined;
        if (document && !await checkPermission(false)) continue;
        providerId = (await whatsapp!.send({ to: m.to, body: m.body, template: template ?? undefined, document,
          ...(document ? { beforeSend: async () => {
            const permitted = await checkPermission(true);
            if (!permitted) throw new DispatchSuppressed("invoice_dispatch_suppressed");
          } } : {}),
        })).id;
      } else providerId = (await senders[channel].send({ to: m.to, body: m.body, ...(channel === "push" ? { subject: m.subject ?? undefined } : {}) })).id;
    } catch (error) {
      if (error instanceof DispatchSuppressed) continue;
      sendError = error;
    }
    const cost = channel === "whatsapp" ? (m.category === "marketing" ? settings.costWhatsappMarketing : settings.costWhatsappUtility) : channel === "sms" ? settings.costSms : channel === "email" ? settings.costEmail : settings.costPush;
    let status: "sent" | "queued" | "failed" | "uncertain" = "sent";
    let error: string | null = null;
    let nextAttemptAt = m.nextAttemptAt;
    if (!providerId) {
      error = sendError instanceof Error ? sendError.message.slice(0, 200) : "send_outcome_unknown";
      status = "uncertain";
      if (sendError instanceof MessageRejected) status = "failed";
      else if (sendError instanceof DeliveryNotAcceptedError) {
        status = m.attempts >= settings.maxAttempts ? "failed" : "queued";
        const backoff = BACKOFF_MINUTES[Math.min(m.attempts - 1, BACKOFF_MINUTES.length - 1)]! * 60_000;
        nextAttemptAt = new Date(Math.max(now.getTime(), Date.now()) + Math.max(backoff, sendError instanceof MessageDeferred ? sendError.retryAfterMs : 0));
      }
    }
    const fence = and(eq(tables.commOutbox.id, m.id), eq(tables.commOutbox.attempts, m.attempts), inArray(tables.commOutbox.status, ["attempting", "uncertain"]));
    const receiptSender = m.providerSenderId ? { tenantId, phoneId: m.providerSenderId } : undefined;
    const bindReceipt = providerId && (channel === "sms" || receiptSender) ? providerId : null;
    try {
      await withTenant(db, tenantId, async (tx) => {
        // Serialize provider-id binding with callbacks. Whichever commits first
        // leaves durable evidence for the other transaction to reconcile.
        if (bindReceipt) await lockDeliveryReceipt(tx, bindReceipt, receiptSender);
        await tx.update(tables.commOutbox).set({ status, error, providerId, nextAttemptAt,
          ...(providerId ? { cost, sentAt: now } : {}) }).where(fence);
        if (bindReceipt) await reconcileDeliveryReceipt(tx, bindReceipt, receiptSender?.phoneId);
      });
    } catch (persistError) {
      // Preserve evidence in a fresh transaction if possible. A prolonged outage
      // still leaves the committed claim to suppress replay after restart.
      await withTenant(db, tenantId, async (tx) => {
        if (bindReceipt) await lockDeliveryReceipt(tx, bindReceipt, receiptSender);
        await tx.update(tables.commOutbox).set({ status: "uncertain", error: "result_persistence_failed_review_required", providerId,
          ...(providerId ? { cost, sentAt: now } : {}) }).where(fence);
        if (bindReceipt) await reconcileDeliveryReceipt(tx, bindReceipt, receiptSender?.phoneId);
      }).catch(() => undefined);
      throw persistError;
    }
    if (status === "queued") result.retried++;
    else result[status]++;
  }
  return result;
}

/** The scheduler: every business with something due gets its outbox worked through. */
export async function runDueComms(db: Db, senders: Senders, now = new Date(), tenantScope?: readonly string[]) {
  const due = await db.execute<{ tenant_id: string }>(sql`select tenant_id from due_comm_tenants(${now.toISOString()}::timestamptz)
    ${tenantScope ? sql`where tenant_id in (${tenantScope.length ? sql.join(tenantScope.map(id => sql`${id}::uuid`), sql`,`) : sql`null::uuid`})` : sql``}`);
  let sent = 0;
  for (const { tenant_id } of due) sent += (await processOutbox(db, tenant_id, senders, now)).sent;
  return sent;
}

/** An operator's SMS correction is recorded separately from provider evidence. */
export async function recordReceipt(tx: Tx, actor: Actor, providerId: string, status: "delivered" | "failed", error?: string) {
  const company = await resolveCompany(tx);
  const [row] = await tx.update(tables.commOutbox).set({ receiptSource: "operator", ...(status === "delivered" ? { status, deliveredAt: new Date(), error: null } : { status, error: error ?? "operator_failed" }) })
    .where(and(eq(tables.commOutbox.companyId, company.id), eq(tables.commOutbox.providerId, providerId), eq(tables.commOutbox.channel, "sms"),
      sql`${tables.commOutbox.receiptSource} is distinct from 'provider'`, inArray(tables.commOutbox.status, status === "delivered" ? ["sent", "delivered", "failed", "uncertain"] : ["sent", "uncertain"]))).returning({ id: tables.commOutbox.id });
  if (!row) throw notFound();
  await audit(tx, { ...actor, action: "update", entity: "comm_receipt", entityId: row.id, after: { status, source: "operator", error } });
  return row;
}

/** A person replied STOP: nothing but security codes goes to them again, on any channel. */
export async function recordOptOut(tx: Tx, actor: Actor, contact: string) {
  const out = [];
  for (const channel of CHANNELS) if (contactKey(channel, contact)) out.push(await setConsent(tx, actor, { contact, channel, optedOut: true, source: "reply_stop" }));
  return out;
}

export async function listOutbox(tx: Tx, q: { status?: string | undefined; channel?: string | undefined; invoiceId?: string | undefined; providerId?: string | undefined; limit?: number | undefined }, permissions: Set<string>) {
  const company = await resolveCompany(tx);
  const rows = await tx.select().from(tables.commOutbox)
    .where(and(eq(tables.commOutbox.companyId, company.id), q.status ? eq(tables.commOutbox.status, q.status) : undefined,
      q.channel ? eq(tables.commOutbox.channel, q.channel) : undefined, q.invoiceId ? eq(tables.commOutbox.invoiceId, q.invoiceId) : undefined,
      q.providerId ? eq(tables.commOutbox.providerId, q.providerId) : undefined))
    .orderBy(desc(tables.commOutbox.createdAt)).limit(Math.min(q.limit ?? 100, 500));
  return rows.map((row) => {
    // A payslip mail carries a salary breakdown: only someone who may read payroll sees its text (V-5, QA-D-022).
    const restricted = ((row.event === "owner_digest" || row.requireMatchedAccount) && !permissions.has("reports.view"))
      || (row.event === "payslip" && !permissions.has("payroll.view"));
    const providerTemplate = row.providerTemplate ? { ...row.providerTemplate, params: row.providerTemplate.params.map(hideDocumentTokens) } : null;
    return restricted ? { ...row, body: "", subject: null, providerTemplate: null, restricted }
      : { ...row, body: hideDocumentTokens(row.body), subject: row.subject ? hideDocumentTokens(row.subject) : null, providerTemplate, restricted };
  });
}

/** What went out in a period by channel: counts by status, how many reached the person, and what it cost. */
export async function commReport(tx: Tx, from: string, to: string) {
  if (to < from) throw badRequest("invalid_dates");
  const company = await resolveCompany(tx);
  const rows = await tx.select({ channel: tables.commOutbox.channel, status: tables.commOutbox.status, n: sql<number>`count(*)::int`, cost: sql<string>`coalesce(sum(${tables.commOutbox.cost}), 0)::text` })
    .from(tables.commOutbox)
    .where(and(eq(tables.commOutbox.companyId, company.id), gte(tables.commOutbox.createdAt, new Date(`${from}T00:00:00+05:30`)), lte(tables.commOutbox.createdAt, new Date(`${to}T23:59:59+05:30`))))
    .groupBy(tables.commOutbox.channel, tables.commOutbox.status);
  const by = new Map<string, { channel: string; queued: number; attempting: number; uncertain: number; sent: number; delivered: number; read: number; failed: number; skipped: number; cost: ReturnType<typeof dec> }>();
  for (const r of rows) {
    const e = by.get(r.channel) ?? { channel: r.channel, queued: 0, attempting: 0, uncertain: 0, sent: 0, delivered: 0, read: 0, failed: 0, skipped: 0, cost: dec(0) };
    (e as unknown as Record<string, number>)[r.status] = r.n;
    e.cost = e.cost.plus(r.cost);
    by.set(r.channel, e);
  }
  const channels = [...by.values()].map((e) => {
    const reached = e.delivered + e.read;
    return { ...e, cost: money(e.cost), deliveredPct: e.sent + reached ? ((reached / (e.sent + reached)) * 100).toFixed(1) : null };
  });
  return { from, to, channels, totalCost: money(channels.reduce((t, c) => t.plus(c.cost), dec(0))) };
}

// ---- operator actions on the outbox (PE-07) ---------------------------------------------------------------

const restrictedFor = (row: Pick<OutboxRow, "event" | "requireMatchedAccount">, permissions: Set<string>) =>
  ((row.event === "owner_digest" || row.requireMatchedAccount) && !permissions.has("reports.view")) || (row.event === "payslip" && !permissions.has("payroll.view"));

async function lockOutboxRow(tx: Tx, id: string) {
  const company = await resolveCompany(tx);
  const [row] = await tx.select().from(tables.commOutbox).where(and(eq(tables.commOutbox.id, id), eq(tables.commOutbox.companyId, company.id))).for("update");
  if (!row) throw notFound("message_not_found");
  return row;
}

/**
 * Someone's word on a message whose send can't be told from the provider's answer ("uncertain"): "sent" records it as gone without
 * sending again; "not_sent" puts it back in the queue. A row the provider gave an id for was accepted, so it can't be called unsent.
 */
export async function resolveUncertain(tx: Tx, actor: Actor, id: string, input: { outcome: "sent" | "not_sent"; note?: string | undefined }) {
  const row = await lockOutboxRow(tx, id);
  if (row.status !== "uncertain") throw conflict("message_not_uncertain");
  if (input.outcome === "not_sent" && row.providerId) throw conflict("provider_accepted_message");
  const now = new Date();
  const [updated] = await tx.update(tables.commOutbox).set(input.outcome === "sent"
    ? { status: "sent", error: null, sentAt: row.sentAt ?? now }
    : { status: "queued", error: null, nextAttemptAt: now }).where(eq(tables.commOutbox.id, id)).returning();
  await audit(tx, { ...actor, action: "update", entity: "comm_outbox", entityId: id, before: { status: row.status, error: row.error },
    after: { status: updated!.status, outcome: input.outcome, note: input.note ?? null } });
  return updated!;
}

/**
 * Sends a failed message again as a new outbox row, so the first attempt and its error stay in the log. Only a message that never
 * reached the provider can be sent again; the new row keeps the old one's dedupe key, so a second press is a duplicate, not a second send.
 */
export async function resendFailed(tx: Tx, actor: Actor, id: string, permissions: Set<string>) {
  const row = await lockOutboxRow(tx, id);
  if (row.status !== "failed" || !canRetryUnsent(row)) throw conflict("message_not_resendable");
  if (restrictedFor(row, permissions)) throw conflict("message_restricted");
  const [already] = await tx.select({ id: tables.auditLog.id }).from(tables.auditLog)
    .where(and(eq(tables.auditLog.entity, "comm_outbox"), eq(tables.auditLog.action, "resend"), sql`${tables.auditLog.before}->>'from' = ${id}`)).limit(1);
  if (already) throw conflict("message_already_resent");
  if (row.dedupeKey) await releaseOutboxKey(tx, row);
  const [copy] = await tx.insert(tables.commOutbox).values({
    tenantId: row.tenantId, companyId: row.companyId, event: row.event, channel: row.channel, category: row.category, language: row.language, to: row.to,
    accountId: row.accountId, subject: row.subject, body: row.body, providerTemplate: row.providerTemplate, requireMatchedAccount: row.requireMatchedAccount,
    invoiceId: row.invoiceId, sharedDocumentId: row.sharedDocumentId, status: "queued", dedupeKey: row.dedupeKey, createdBy: actor.userId,
  }).returning();
  await audit(tx, { ...actor, action: "resend", entity: "comm_outbox", entityId: copy!.id, before: { from: id, error: row.error }, after: { status: "queued" } });
  return copy!;
}

// ---- flows that message by themselves ---------------------------------------------------------------------

export const AUTO_EVENTS = ["invoice_issued", "payment_received", "order_dispatched", "payroll_paid", "credit_exception", "payment_reminders", "approval_due", "supplier_order", "owner_digest"] as const;
export type AutoEvent = (typeof AUTO_EVENTS)[number];

/**
 * Queues a message for an enabled flow and records enqueue failures on the initiating transaction's audit trail.
 */
export async function autoEmit(tx: Tx, actor: Actor, key: AutoEvent, input: Parameters<typeof emitEvent>[2] | ((tx: Tx) => Promise<Parameters<typeof emitEvent>[2] | null>)) {
  if (!(await commSettings(tx)).autoEvents.includes(key)) return [];
  let event = typeof input === "function" ? null : input;
  try {
    return await tx.transaction(async (sp) => {
      if (typeof input === "function") event = await input(sp);
      return event ? emitEvent(sp, actor, event) : [];
    });
  } catch (error) {
    // SDE-4: the business write still commits, but the miss is kept with what it would have sent, so it shows on the failed list and can be sent from there.
    const company = await resolveCompany(tx);
    await audit(tx, { ...actor, action: "failed", entity: "comm_auto_event", after: {
      event: key, companyId: company.id, dedupeKey: event?.dedupeKey ?? null, reason: error instanceof HttpError ? error.code : "notification_enqueue_failed", input: event,
    } });
    return [];
  }
}

type EmitInput = Parameters<typeof emitEvent>[2];
interface AutoFailure { event: string; companyId?: string; dedupeKey?: string | null; reason: string; input?: EmitInput | null }

/** Messages an automatic flow could not queue (SDE-4), newest first, until someone sends them again or sets them aside. */
export async function listAutoFailures(tx: Tx) {
  const company = await resolveCompany(tx);
  const rows = await tx.execute<{ id: string; at: string; after: AutoFailure }>(sql`
    select f.id::text as id, f.at::text as at, f.after from audit_log f
    where f.entity = 'comm_auto_event' and f.action = 'failed' and coalesce(f.after->>'companyId', ${company.id}) = ${company.id}
      and not exists (select 1 from audit_log r where r.entity = 'comm_auto_event' and r.action in ('retried', 'dismissed') and r.entity_id = f.id::text)
    order by f.id desc limit 200`);
  return [...rows].map((r) => ({ id: r.id, at: r.at, event: r.after.event, reason: r.after.reason, retryable: !!r.after.input,
    to: r.after.input ? (r.after.input.phone ?? r.after.input.email ?? null) : null }));
}

/** Sends a missed automatic message now, or sets it aside with a note; either way it leaves the failed list and the audit log says who did it. */
export async function actOnAutoFailure(tx: Tx, actor: Actor, id: string, input: { action: "retry" | "dismiss"; note?: string | undefined }) {
  const company = await resolveCompany(tx);
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`comm_auto_event:${id}`}, 0))`);
  const [failure] = await tx.select().from(tables.auditLog).where(and(eq(tables.auditLog.id, Number(id)), eq(tables.auditLog.entity, "comm_auto_event"), eq(tables.auditLog.action, "failed")));
  const after = failure?.after as AutoFailure | undefined;
  if (!failure || !after || (after.companyId && after.companyId !== company.id)) throw notFound("auto_failure_not_found");
  const [done] = await tx.select({ id: tables.auditLog.id }).from(tables.auditLog)
    .where(and(eq(tables.auditLog.entity, "comm_auto_event"), inArray(tables.auditLog.action, ["retried", "dismissed"]), eq(tables.auditLog.entityId, id))).limit(1);
  if (done) throw conflict("auto_failure_already_handled");
  if (input.action === "dismiss") {
    await audit(tx, { ...actor, action: "dismissed", entity: "comm_auto_event", entityId: id, after: { event: after.event, note: input.note ?? null } });
    return { queued: 0 };
  }
  if (!after.input) throw badRequest("auto_failure_not_retryable");
  const rows = await emitEvent(tx, actor, after.input);
  await audit(tx, { ...actor, action: "retried", entity: "comm_auto_event", entityId: id, after: { event: after.event, queued: rows.length } });
  return { queued: rows.length };
}

/** Which flows message by themselves; the rest stay manual. */
export async function setAutoEvents(tx: Tx, actor: Actor, events: string[]) {
  const unknown = events.filter((e) => !(AUTO_EVENTS as readonly string[]).includes(e));
  if (unknown.length) throw badRequest("unknown_event");
  return saveCommSettings(tx, actor, { autoEvents: [...new Set(events)] });
}
