import { randomUUID } from "node:crypto";
import { and, desc, eq, sql } from "drizzle-orm";
import { tables, withTenant, type Db, type Tx } from "@varchasv/db";
import {
  availabilityReply, businessDate, confidentMatch, dec, money, parseInbound, rankItems,
  type AnsweredLine, type ItemCandidate, type InboundIntent, type StockFigure,
} from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, forbidden, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { availability, availabilitySubstitutes } from "./availability.js";
import { messenger } from "../integrations/messaging.js";
import { canRetryUnsent, commSettings, contactKey, queueMessage, setConsent } from "./comms.js";
import { outstanding } from "./returns.js";
import { quoteSalesLines } from "./sales-price-list.js";
import { createSalesOrder, type OrderInput } from "./sales.js";
import { createPromise } from "./promises.js";
import { getFile, storeFile } from "./files.js";
import { getProof, recordProof, type ProofBody } from "./deliveryproof.js";
import { customerByPhone } from "./comm-contact.js";
import { customerExposure } from "./workingcap.js";
import { queueWhatsAppBillDraft } from "./purchase-bill-drafts.js";

/**
 * Messages customers send on WhatsApp. Each is stored once (the provider's message id is the key), read by rules for what it asks and which items it
 * names, matched to a customer by phone, and given a suggested reply from the books. Staff review order drafts and attachments.
 * Automatic stock and balance replies require an enabled setting and a uniquely matched customer.
 */
interface Actor { tenantId: string; userId: string | null; ip?: string | undefined }

export interface InboundIn { providerId: string; from: string; kind?: "text" | "audio" | "image" | "document" | "other" | undefined; body?: string | null | undefined; mediaId?: string | null | undefined; providerSentAt?: Date | null | undefined; optOut?: boolean | undefined; supplierPdf?: boolean }
export interface ParsedLine { text: string; qty: string | null; unit: string | null; fromDozen: boolean; candidates: ItemCandidate[]; chosenId: string | null; stock: StockFigure | null; substitutes?: string[] }
export interface ParsedView {
  intent: InboundIntent; lines: ParsedLine[]; reply: string | null; customer: { balance: string } | null;
  credit?: { exposure: string; limit: string | null; headroom: string | null };
}

const KINDS = ["text", "audio", "image", "document", "other"] as const;

async function readText(tx: Tx, company: { id: string }, accountId: string | null, text: string): Promise<ParsedView> {
  const parsed = parseInbound(text);
  const empty: ParsedView = { intent: parsed.intent, lines: [], reply: null, customer: null };
  if (parsed.intent === "balance") {
    if (!accountId) return { ...empty, reply: null };
    const due = await outstanding(tx, company.id, "receivable", businessDate(), accountId);
    const bills = due.rows[0]?.openItems.slice().sort((a, b) => b.dueOn.localeCompare(a.dueOn)).slice(0, 3) ?? [];
    const balance = dec(due.total).gt(0) ? `Your outstanding is Rs ${money(due.total)}.` : "You have nothing outstanding with us.";
    const recent = bills.map((bill) => `${bill.number}: Rs ${bill.amount} due on ${bill.dueOn}`).join("\n");
    return { ...empty, customer: { balance: money(due.total) }, reply: recent ? `${balance}\nOpen bills:\n${recent}` : balance };
  }
  if (parsed.intent === "credit") {
    if (!accountId) return empty;
    const position = await customerExposure(tx, company.id, accountId);
    return {
      ...empty, reply: "Our team will review your credit enquiry.",
      credit: { exposure: money(position.exposure), limit: position.limit === null ? null : money(position.limit), headroom: position.headroom === null ? null : money(position.headroom) },
    };
  }
  if (!parsed.lines.length) return empty;
  const catalogue = await tx.select({ id: tables.items.id, name: tables.items.name, sku: tables.items.sku, barcode: tables.items.barcode, shortCode: tables.items.shortCode, color: tables.items.color, size: tables.items.size, saleRate: tables.items.saleRate })
    .from(tables.items).where(and(eq(tables.items.companyId, company.id), eq(tables.items.kind, "goods"), eq(tables.items.archived, false))).limit(8000);
  const lines: ParsedLine[] = parsed.lines.map((l) => {
    const candidates = rankItems(l.text, catalogue);
    return { ...l, candidates, chosenId: confidentMatch(candidates)?.id ?? null, stock: null };
  });
  const chosen = [...new Set(lines.flatMap((l) => (l.chosenId ? [l.chosenId] : [])))];
  if (parsed.intent === "price") {
    if (!accountId || !chosen.length) return { ...empty, lines };
    const [account] = await tx.select({ priceListId: tables.accounts.priceListId }).from(tables.accounts).where(eq(tables.accounts.id, accountId));
    const pricedLines = lines.flatMap((line, index) => line.chosenId ? [{ index, itemId: line.chosenId,
      qty: line.qty && dec(line.qty).gt(0) && dec(line.qty).lte("9999999999") ? line.qty : "1" }] : []);
    const pricing = await quoteSalesLines(tx, company.id, account?.priceListId ?? null, pricedLines);
    const byIndex = new Map(pricedLines.map(({ index }, i) => [index, pricing[i]!]));
    const quoted = lines.map((line, index) => {
      const item = catalogue.find((candidate) => candidate.id === line.chosenId);
      const rate = byIndex.get(index)?.netUnitRate;
      return item && rate !== undefined
        ? `${line.candidates.find((candidate) => candidate.id === item.id)?.label ?? item.name}: Rs ${money(rate)} per unit before tax.`
        : `${line.text}: please confirm the variant with us.`;
    });
    return { ...empty, lines, reply: quoted.join("\n") };
  }
  const figures = new Map<string, StockFigure>();
  if (chosen.length) {
    for (const r of (await availability(tx, { companyId: company.id, itemIds: chosen })).rows) {
      const dated = r.incomingByDate.reduce((s, d) => s.plus(d.qty), dec(0));
      figures.set(r.itemId, { available: r.free, incoming: dated.plus(r.undatedIncoming).toFixed(4), nextArrival: r.incomingByDate[0]?.date ?? null });
    }
  }
  for (const l of lines) l.stock = l.chosenId ? figures.get(l.chosenId) ?? null : null;
  if (parsed.intent === "availability") {
    const short = lines.flatMap((line) => line.chosenId && line.stock && dec(line.stock.available).lt(line.qty ?? 1) ? [line.chosenId] : []);
    const alternatives = await availabilitySubstitutes(tx, company.id, [...new Set(short)]);
    for (const line of lines) if (line.chosenId) line.substitutes = alternatives.get(line.chosenId) ?? [];
  }
  return { intent: parsed.intent, lines, reply: parsed.intent === "order" || parsed.intent === "availability" ? replyFor(lines) : null, customer: null };
}

async function deliveryReference(tx: Tx, companyId: string, customerId: string | null, text: string) {
  const numbers = [...new Set([...text.toUpperCase().matchAll(/\bDC\/[A-Z0-9][A-Z0-9/-]{1,34}/g)].map((match) => match[0]))];
  if (!customerId || !numbers.length) return null;
  const rows = await tx.select({ id: tables.deliveryNotes.id }).from(tables.deliveryNotes).where(and(
    eq(tables.deliveryNotes.companyId, companyId), eq(tables.deliveryNotes.customerId, customerId),
    eq(tables.deliveryNotes.reason, "supply"), sql`${tables.deliveryNotes.status} <> 'cancelled'`,
    sql`upper(${tables.deliveryNotes.number}) in (${sql.join(numbers.map((number) => sql`${number}`), sql`, `)})`,
  )).limit(2);
  return rows.length === 1 ? rows[0]!.id : null;
}

export async function inboundPurchaseOrder(tx: Tx, id: string) {
  const message = await load(tx, id);
  const text = `${message.body ?? ""}\n${String(message.parsed.transcript ?? "")}`;
  const numbers = [...new Set([...text.toUpperCase().matchAll(/\bPO\/[A-Z0-9][A-Z0-9/-]{1,34}/g)].map((match) => match[0]))];
  if (!numbers.length) return { orderId: null };
  const phone = message.fromContact;
  const rows = await tx.select({ id: tables.purchaseOrders.id }).from(tables.purchaseOrders)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.purchaseOrders.supplierId))
    .where(and(eq(tables.purchaseOrders.companyId, message.companyId), eq(tables.purchaseOrders.approvalStatus, "approved"),
      eq(tables.accounts.archived, false), sql`${tables.purchaseOrders.status} not in ('cancelled', 'closed')`,
      sql`regexp_replace(${tables.accounts.phone}, '\\D', '', 'g') in (${phone}, ${phone.slice(2)}, ${'0' + phone.slice(2)})`,
      sql`upper(${tables.purchaseOrders.number}) in (${sql.join(numbers.map((number) => sql`${number}`), sql`, `)})`,
    )).limit(2);
  return { orderId: rows.length === 1 ? rows[0]!.id : null };
}

/** The suggested reply for the lines as they stand: found items with their stock, a list to choose from, or a request for the name. */
export function replyFor(lines: ParsedLine[]): string {
  const answered: AnsweredLine[] = lines.map((l) => {
    const chosen = l.candidates.find((c) => c.id === l.chosenId);
    if (chosen && l.stock) return { kind: "found", query: l.text, qty: l.qty, name: chosen.label, stock: l.stock };
    if (l.candidates.length) return { kind: "choose", query: l.text, qty: l.qty, options: l.candidates.map((c) => c.label) };
    return { kind: "none", query: l.text, qty: l.qty };
  });
  const substitutes = [...new Set(lines.flatMap((line) => line.substitutes ?? []))];
  return [availabilityReply(answered), substitutes.length ? `In-stock alternatives: ${substitutes.join(", ")}. Please confirm before we substitute.` : ""].filter(Boolean).join("\n");
}

/** Stores one inbound message (once) with its reading, and answers it by itself only when allowed. Returns the stored row, or the earlier one for a repeat. */
export async function recordInbound(tx: Tx, actor: Actor, input: InboundIn) {
  const company = await resolveCompany(tx);
  const from = contactKey("whatsapp", input.from);
  if (!from) throw badRequest("invalid_contact");
  const providerId = input.providerId.slice(0, 120);
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${'comm-inbound:' + company.id + ':' + providerId}, 0))`);
  const [dup] = await tx.select().from(tables.commInbound).where(and(eq(tables.commInbound.companyId, company.id), eq(tables.commInbound.providerId, providerId)));
  if (dup) return { ...dup, duplicate: true };
  const kind = input.kind && (KINDS as readonly string[]).includes(input.kind) ? input.kind : "other";
  const customer = await customerByPhone(tx, company.id, from);
  const body = input.body?.trim().slice(0, 2000) || null;
  const deliveryNoteId = await deliveryReference(tx, company.id, customer?.id ?? null, body ?? "");
  const view: ParsedView = !deliveryNoteId && (kind === "text" || (kind === "image" && body)) ? await readText(tx, company, customer?.id ?? null, body ?? "") : { intent: "other", lines: [], reply: null, customer: null };
  const [row] = await tx.insert(tables.commInbound).values({
    tenantId: actor.tenantId, companyId: company.id, providerId, fromContact: from, accountId: customer?.id ?? null, kind, body,
    providerSentAt: input.providerSentAt ?? null,
    mediaId: input.mediaId?.slice(0, 200) ?? null, intent: view.intent, parsed: { ...view, deliveryNoteId },
  }).returning();
  if (input.optOut) {
    await setConsent(tx, actor, { contact: from, channel: "whatsapp", optedOut: true, source: "reply_stop" });
    return { ...row!, duplicate: false };
  }
  const settings = await commSettings(tx);
  const sure = view.intent === "availability" && view.lines.length > 0 && view.lines.every((l) => l.chosenId && l.stock);
  const auto = (settings.autoReplyAvailability && sure) || (settings.autoReplyBalance && view.intent === "balance" && !!view.customer);
  if (auto && kind === "text" && input.providerSentAt && customer && view.reply && view.reply.length <= 900) {
    const reply = view.reply;
    const sent = await tx.transaction((savepoint) => queueMessage(savepoint, actor, {
      event: "inbound_reply", channel: "whatsapp", to: from, params: { text: reply }, accountId: customer.id, dedupeKey: `inbound:${row!.id}`, requireMatchedAccount: true,
    })).catch(() => null);
    if (sent?.status === "queued") {
      await tx.update(tables.commInbound).set({ status: "replied", replyOutboxId: sent.id, handledAt: new Date(), note: "Answered automatically" }).where(eq(tables.commInbound.id, row!.id));
      return { ...row!, status: "replied", replyOutboxId: sent.id, note: "Answered automatically", duplicate: false };
    }
    await tx.update(tables.commInbound).set({ note: `Automatic reply held for review: ${sent?.error ?? "queue unavailable"}` }).where(eq(tables.commInbound.id, row!.id));
  }
  return { ...row!, duplicate: false };
}

/** A message from the provider's callback: the business is found from its own number (the id in `phoneId`), nothing else is trusted. Unknown numbers are ignored. */
export async function ingestForPhoneId(db: Db, phoneId: string, input: InboundIn): Promise<"stored" | "duplicate" | "ignored"> {
  const [row] = [...await db.execute<{ t: string | null }>(sql`select comm_tenant_by_phone_id(${phoneId}) as t`)];
  if (!row?.t) return "ignored";
  const tenantId = row.t;
  if (messenger.name === "whatsapp" && (phoneId !== process.env.WHATSAPP_PHONE_ID || tenantId !== process.env.WHATSAPP_TENANT_ID)) return "ignored";
  if (!contactKey("whatsapp", input.from)) return "ignored";
  const r = await withTenant(db, tenantId, async (tx) => {
    if ((await commSettings(tx)).whatsappPhoneId !== phoneId) return null;
    const stored = await recordInbound(tx, { tenantId, userId: null }, input);
    if (input.supplierPdf && process.env.WHATSAPP_SUPPLIER_PDF_INTAKE === "true" &&
      tenantId === process.env.WHATSAPP_TENANT_ID && phoneId === process.env.WHATSAPP_PHONE_ID) {
      await queueWhatsAppBillDraft(tx, tenantId, stored.companyId, stored.id, phoneId);
    }
    return stored;
  });
  if (!r) return "ignored";
  return r.duplicate ? "duplicate" : "stored";
}

/** The inbox, newest first, with the customer's name and the reading of each message. */
export async function listInbound(tx: Tx, q: { status?: string | undefined; limit?: number | undefined }, permissions: Set<string>) {
  const company = await resolveCompany(tx);
  const visibleStatus = sql`case when ${tables.commInbound.status} = 'replied' and ${tables.commOutbox.status} in ('failed', 'skipped')
    and ${tables.commOutbox.providerId} is null and ${tables.commOutbox.sentAt} is null
    then 'new' else ${tables.commInbound.status} end`;
  const rows = await tx.select({
    m: tables.commInbound, customer: tables.accounts.name,
    outboxStatus: tables.commOutbox.status, outboxProviderId: tables.commOutbox.providerId, outboxSentAt: tables.commOutbox.sentAt,
    billDraftId: tables.purchaseBillDrafts.id,
  }).from(tables.commInbound).leftJoin(tables.accounts, eq(tables.accounts.id, tables.commInbound.accountId))
    .leftJoin(tables.commOutbox, eq(tables.commOutbox.id, tables.commInbound.replyOutboxId))
    .leftJoin(tables.purchaseBillDrafts, eq(tables.purchaseBillDrafts.inboundId, tables.commInbound.id))
    .where(and(eq(tables.commInbound.companyId, company.id), q.status ? eq(visibleStatus, q.status) : undefined)).orderBy(desc(tables.commInbound.receivedAt)).limit(q.limit ?? 100);
  return rows.map(({ m, customer, outboxStatus, outboxProviderId, outboxSentAt, billDraftId }) => {
    const replyUnsent = outboxStatus !== null && canRetryUnsent({ status: outboxStatus, providerId: outboxProviderId, sentAt: outboxSentAt });
    const parsed = { intent: m.intent, lines: [], reply: null, customer: null, ...m.parsed } as unknown as ParsedView;
    const permission = m.intent === "balance" ? "reports.view" : m.intent === "price" || m.intent === "credit" ? "sales.view" : null;
    const canReply = !permission || permissions.has(permission);
    return {
      id: m.id, from: m.fromContact, accountId: m.accountId, customer, kind: m.kind, body: m.body, intent: m.intent,
      parsed: canReply ? parsed : { ...parsed, reply: null, customer: null, credit: undefined },
      canReply, status: replyUnsent && m.status === "replied" ? "new" : m.status, receivedAt: m.receivedAt.toISOString(), handledAt: m.handledAt?.toISOString() ?? null,
      note: replyUnsent ? "Reply was not sent. Review and retry." : m.note, replied: Boolean(m.replyOutboxId) && !replyUnsent, hasAttachment: !!m.mediaId, orderId: m.orderId, fileAttached: !!m.fileId,
      billDraftId: permissions.has("purchase.view") ? billDraftId : null,
      paymentPromiseId: m.paymentPromiseId, suggestedPaymentDate: promisedPaymentDate(m.body ?? "", businessDate(m.providerSentAt ?? m.receivedAt)),
    };
  });
}

const weekdays = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
export function promisedPaymentDate(text: string, reference: string): string | null {
  const match = /\b(?:will pay|promise to pay|payment on)\s+(?:(?:on|by)\s+)?(\d{4}-\d{2}-\d{2}|tomorrow|sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/i.exec(text);
  const requested = match?.[1]?.toLowerCase();
  if (!requested) return null;
  const date = new Date(`${reference}T00:00:00Z`);
  if (requested === "tomorrow") date.setUTCDate(date.getUTCDate() + 1);
  else if (weekdays.includes(requested)) date.setUTCDate(date.getUTCDate() + (weekdays.indexOf(requested) + 7 - date.getUTCDay()) % 7);
  else {
    const explicit = new Date(`${requested}T00:00:00Z`);
    return Number.isFinite(explicit.getTime()) && explicit.toISOString().slice(0, 10) === requested && requested >= reference ? requested : null;
  }
  return date.toISOString().slice(0, 10);
}

export async function confirmPaymentPromise(tx: Tx, actor: Actor & { userId: string }, id: string, promisedOn: string) {
  const m = await load(tx, id);
  if (m.paymentPromiseId) return { id: m.paymentPromiseId };
  const customer = await customerByPhone(tx, m.companyId, m.fromContact);
  const suggested = promisedPaymentDate(m.body ?? "", businessDate(m.providerSentAt ?? m.receivedAt));
  if (!customer || customer.id !== m.accountId || !suggested || promisedOn < businessDate(m.providerSentAt ?? m.receivedAt)) throw conflict("payment_promise_needs_review");
  const promise = await createPromise(tx, actor, { customerId: customer.id, promisedOn, channel: "whatsapp", text: m.body!, kind: "payment" });
  await tx.update(tables.commInbound).set({ paymentPromiseId: promise.id }).where(eq(tables.commInbound.id, id));
  return { id: promise.id };
}

export async function attachInboundFile(tx: Tx, actor: Actor & { userId: string }, id: string, input: Parameters<typeof storeFile>[2], providerMediaId?: string) {
  const m = await load(tx, id);
  if (!["image", "document", "audio"].includes(m.kind) || (providerMediaId && m.mediaId !== providerMediaId)) throw conflict("attachment_not_editable");
  if (m.fileId) {
    const { id, name, contentType, size } = await getFile(tx, m.fileId);
    return { id, name, contentType, size };
  }
  const file = await storeFile(tx, actor, input, m.kind === "audio");
  await tx.update(tables.commInbound).set({ fileId: file.id }).where(eq(tables.commInbound.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_inbound", entityId: id, after: { fileId: file.id }, ip: actor.ip });
  return file;
}

export async function inboundProviderMedia(tx: Tx, id: string) {
  const message = await load(tx, id);
  if (!message.mediaId || message.fileId || !["image", "document", "audio"].includes(message.kind)) return null;
  const settings = await commSettings(tx);
  return { mediaId: message.mediaId, phoneId: settings.whatsappPhoneId };
}

export async function inboundFile(tx: Tx, id: string) {
  const m = await load(tx, id);
  if (!m.fileId) throw notFound();
  const file = await getFile(tx, m.fileId);
  if (file.companyId !== m.companyId) throw notFound();
  return file;
}

async function load(tx: Tx, id: string) {
  const company = await resolveCompany(tx);
  const [m] = await tx.select().from(tables.commInbound).where(and(eq(tables.commInbound.id, id), eq(tables.commInbound.companyId, company.id))).for("update");
  if (!m) throw notFound();
  return m;
}

/** Sends the reply a person settled on (the suggestion or their own words) through the ordinary outbox, so consent, retries and the log all apply. */
export async function replyToInbound(tx: Tx, actor: Actor & { userId: string }, id: string, text: string, permissions: Set<string>) {
  const m = await load(tx, id);
  if (m.providerId.startsWith("sim-") && messenger.name === "whatsapp") throw conflict("simulated_message");
  const permission = m.intent === "balance" ? "reports.view" : m.intent === "price" || m.intent === "credit" ? "sales.view" : null;
  if (permission && !permissions.has(permission)) throw forbidden("missing_permission");
  if (permission && (!m.accountId || (await customerByPhone(tx, m.companyId, m.fromContact))?.id !== m.accountId)) throw conflict("customer_needs_review");
  if (m.status === "replied") {
    const [previous] = m.replyOutboxId ? await tx.select().from(tables.commOutbox).where(eq(tables.commOutbox.id, m.replyOutboxId)).for("update") : [];
    if (!previous || !canRetryUnsent(previous)) throw conflict("already_replied");
  }
  const body = text.trim();
  if (!body) throw badRequest("reply_required");
  const sent = await queueMessage(tx, actor, { event: "inbound_reply", channel: "whatsapp", to: m.fromContact,
    params: { text: body.slice(0, 900) }, accountId: m.accountId, dedupeKey: "inbound:" + m.id, requireMatchedAccount: permission !== null }, { retryUnsent: true });
  if (canRetryUnsent(sent)) throw conflict(sent.error === "opted_out" ? "contact_opted_out" : "not_sent");
  await tx.update(tables.commInbound).set({ status: "replied", replyOutboxId: sent.id, handledBy: actor.userId, handledAt: new Date() }).where(eq(tables.commInbound.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_inbound", entityId: id, after: { status: "replied" }, ip: actor.ip });
  return { id, outboxId: sent.id };
}

/** Review and save a reading of a media attachment without changing the source message. */
export async function transcribeInbound(tx: Tx, actor: Actor, id: string, text: string) {
  const m = await load(tx, id);
  if (!["audio", "image", "document"].includes(m.kind) || m.status === "ordered") throw conflict("transcript_not_editable");
  const view = await readText(tx, { id: m.companyId }, m.accountId, text);
  await tx.update(tables.commInbound).set({
    intent: view.intent, parsed: { ...m.parsed, ...view, transcript: text, deliveryNoteId: await deliveryReference(tx, m.companyId, m.accountId, text) ?? m.parsed.deliveryNoteId ?? null },
  }).where(eq(tables.commInbound.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_inbound", entityId: id, after: { intent: view.intent, transcriptReviewed: true }, ip: actor.ip });
}

/** Prepare an editable form without reserving stock, issuing an order number or posting the books. */
async function orderCustomer(tx: Tx, m: typeof tables.commInbound.$inferSelect) {
  if (m.status === "ordered" || m.status === "ignored") throw conflict("inbound_already_handled");
  const customer = await customerByPhone(tx, m.companyId, m.fromContact);
  if (!customer || customer.id !== m.accountId) throw conflict("customer_needs_review");
  return customer;
}

export async function inboundOrderDraft(tx: Tx, id: string) {
  const m = await load(tx, id);
  const customer = await orderCustomer(tx, m);
  const view = await readText(tx, { id: m.companyId }, customer.id, String(m.parsed.transcript ?? m.body ?? ""));
  if (view.intent !== "order") throw badRequest("inbound_not_order");
  const lines = [];
  const unmatched = [];
  for (const line of view.lines) {
    if (line.chosenId && line.qty && dec(line.qty).gt(0) && dec(line.qty).lte("9999999999")) lines.push({ itemId: line.chosenId, qty: line.qty });
    else unmatched.push(line.text);
  }
  const [account] = await tx.select({ priceListId: tables.accounts.priceListId }).from(tables.accounts).where(eq(tables.accounts.id, customer.id));
  const pricing = await quoteSalesLines(tx, m.companyId, account?.priceListId ?? null, lines);
  return { customerId: customer.id, lines: pricing.map(({ itemId, qty, rate, discount }) => ({ itemId, qty, rate,
    ...(dec(discount).gt(0) ? { discount } : {}),
  })), unmatched };
}

export async function saveInboundOrder(tx: Tx, actor: Actor & { userId: string }, id: string, input: OrderInput) {
  const m = await load(tx, id);
  if (input.customerId !== m.accountId || input.quotationId || (input.companyId && input.companyId !== m.companyId)) {
    throw conflict("inbound_order_mismatch");
  }
  if (m.orderId) {
    const [order] = await tx.select().from(tables.salesOrders).where(and(eq(tables.salesOrders.id, m.orderId), eq(tables.salesOrders.companyId, m.companyId)));
    if (order) return order;
  }
  await orderCustomer(tx, m);
  if (m.intent !== "order") throw badRequest("inbound_not_order");
  const order = await createSalesOrder(tx, actor, { ...input, companyId: m.companyId }, "draft");
  await tx.update(tables.commInbound).set({ orderId: order.id, status: "ordered", handledBy: actor.userId, handledAt: new Date() })
    .where(eq(tables.commInbound.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_inbound", entityId: id, after: { status: "ordered", orderId: order.id }, ip: actor.ip });
  return order;
}

export async function recordInboxDeliveryProof(tx: Tx, actor: Actor & { userId: string }, id: string, noteId: string, input: ProofBody) {
  const message = await load(tx, id);
  const customer = await customerByPhone(tx, message.companyId, message.fromContact);
  const linkedNote = await deliveryReference(tx, message.companyId, customer?.id ?? null, `${message.body ?? ""}\n${String(message.parsed.transcript ?? "")}`);
  if (linkedNote !== noteId || !customer || customer.id !== message.accountId) throw conflict("delivery_message_mismatch");
  if (message.parsed.deliveryProofId) return getProof(tx, noteId);
  const proof = await recordProof(tx, actor, noteId, {
    ...input, fileId: input.fileId ?? message.fileId ?? undefined,
    note: input.note ?? message.body?.slice(0, 300) ?? undefined,
  });
  await tx.update(tables.commInbound).set({
    parsed: { ...message.parsed, deliveryProofId: proof!.id },
    status: "ignored", note: "Delivery proof reviewed", handledBy: actor.userId, handledAt: new Date(),
  }).where(eq(tables.commInbound.id, id));
  return proof;
}

/** Marks a message handled some other way (turned into an order, or nothing to do), or puts it back as new. */
export async function setInboundStatus(tx: Tx, actor: Actor & { userId: string }, id: string, status: "new" | "ordered" | "ignored", note?: string | undefined) {
  const m = await load(tx, id);
  if (m.orderId) throw conflict("inbound_already_handled");
  if (m.status === "replied" && status === "new") throw conflict("already_replied");
  await tx.update(tables.commInbound).set({ status, note: note?.trim().slice(0, 300) || m.note, handledBy: status === "new" ? null : actor.userId, handledAt: status === "new" ? null : new Date() }).where(eq(tables.commInbound.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_inbound", entityId: id, before: { status: m.status }, after: { status }, ip: actor.ip });
}

/** A message typed in by staff to see how the inbox reads it, with no provider involved. */
export async function simulateInbound(tx: Tx, actor: Actor, input: { from: string; text: string; kind?: InboundIn["kind"] }) {
  return recordInbound(tx, actor, { providerId: `sim-${randomUUID()}`, from: input.from, kind: input.kind ?? "text", body: input.text });
}
