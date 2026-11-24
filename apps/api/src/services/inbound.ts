import { randomUUID } from "node:crypto";
import { and, desc, eq, sql } from "drizzle-orm";
import { tables, withTenant, type Db, type Tx } from "@varchasv/db";
import {
  availabilityReply, businessDate, confidentMatch, dec, money, parseInbound, rankItems,
  type AnsweredLine, type ItemCandidate, type InboundIntent, type StockFigure,
} from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { availability } from "./availability.js";
import { commSettings, contactKey, queueMessage } from "./comms.js";
import { outstanding } from "./returns.js";

/**
 * Messages customers send on WhatsApp. Each is stored once (the provider's message id is the key), read by rules for what it asks and which items it
 * names, matched to a customer by phone, and given a suggested reply worked out from live stock. A person reviews and sends the reply, or turns the
 * message into an order through the usual order screen; the only thing that can go out by itself is an availability answer to a known customer, and
 * only when the business has switched that on. Voice notes and photos are kept as received and left for a person: nothing is transcribed or read.
 */
interface Actor { tenantId: string; userId: string | null; ip?: string | undefined }

export interface InboundIn { providerId: string; from: string; kind?: "text" | "audio" | "image" | "document" | "other" | undefined; body?: string | null | undefined; mediaId?: string | null | undefined }
export interface ParsedLine { text: string; qty: string | null; unit: string | null; fromDozen: boolean; candidates: ItemCandidate[]; chosenId: string | null; stock: StockFigure | null }
export interface ParsedView { intent: InboundIntent; lines: ParsedLine[]; reply: string | null; customer: { balance: string } | null }

const KINDS = ["text", "audio", "image", "document", "other"] as const;

/** The customer whose phone ends in the same ten digits as the sender. More than one customer with that number is no match: a person decides. */
async function customerByPhone(tx: Tx, companyId: string, from: string) {
  const ten = from.replace(/\D/g, "").slice(-10);
  if (ten.length < 10) return null;
  const rows = await tx.execute<{ id: string; name: string }>(sql`
    select a.id, a.name from accounts a join account_groups g on g.id = a.group_id left join account_groups p on p.id = g.parent_id
    where a.company_id = ${companyId} and (g.key = 'sundry_debtors' or p.key = 'sundry_debtors') and a.phone is not null and not a.archived
      and right(regexp_replace(a.phone, '\\D', '', 'g'), 10) = ${ten}`);
  return rows.length === 1 ? [...rows][0]! : null;
}

async function readText(tx: Tx, company: { id: string }, accountId: string | null, text: string): Promise<ParsedView> {
  const parsed = parseInbound(text);
  const empty: ParsedView = { intent: parsed.intent, lines: [], reply: null, customer: null };
  if (parsed.intent === "balance") {
    if (!accountId) return { ...empty, reply: null };
    const due = await outstanding(tx, company.id, "receivable", businessDate(), accountId);
    return { ...empty, customer: { balance: money(due.total) }, reply: dec(due.total).gt(0) ? `Your outstanding is Rs ${money(due.total)}.` : "You have nothing outstanding with us." };
  }
  if (!parsed.lines.length) return empty;
  const catalogue = await tx.select({ id: tables.items.id, name: tables.items.name, sku: tables.items.sku, barcode: tables.items.barcode, shortCode: tables.items.shortCode, color: tables.items.color, size: tables.items.size })
    .from(tables.items).where(and(eq(tables.items.companyId, company.id), eq(tables.items.kind, "goods"), eq(tables.items.archived, false))).limit(8000);
  const lines: ParsedLine[] = parsed.lines.map((l) => {
    const candidates = rankItems(l.text, catalogue);
    return { ...l, candidates, chosenId: confidentMatch(candidates)?.id ?? null, stock: null };
  });
  const chosen = [...new Set(lines.flatMap((l) => (l.chosenId ? [l.chosenId] : [])))];
  const figures = new Map<string, StockFigure>();
  if (chosen.length) {
    for (const r of (await availability(tx, { companyId: company.id, itemIds: chosen })).rows) {
      const dated = r.incomingByDate.reduce((s, d) => s.plus(d.qty), dec(0));
      figures.set(r.itemId, { available: r.free, incoming: dated.plus(r.undatedIncoming).toFixed(4), nextArrival: r.incomingByDate[0]?.date ?? null });
    }
  }
  for (const l of lines) l.stock = l.chosenId ? figures.get(l.chosenId) ?? null : null;
  return { intent: parsed.intent, lines, reply: parsed.intent === "order" || parsed.intent === "availability" ? replyFor(lines) : null, customer: null };
}

/** The suggested reply for the lines as they stand: found items with their stock, a list to choose from, or a request for the name. */
export function replyFor(lines: ParsedLine[]): string {
  const answered: AnsweredLine[] = lines.map((l) => {
    const chosen = l.candidates.find((c) => c.id === l.chosenId);
    if (chosen && l.stock) return { kind: "found", query: l.text, qty: l.qty, name: chosen.label, stock: l.stock };
    if (l.candidates.length) return { kind: "choose", query: l.text, qty: l.qty, options: l.candidates.map((c) => c.label) };
    return { kind: "none", query: l.text, qty: l.qty };
  });
  return availabilityReply(answered);
}

/** Stores one inbound message (once) with its reading, and answers it by itself only when allowed. Returns the stored row, or the earlier one for a repeat. */
export async function recordInbound(tx: Tx, actor: Actor, input: InboundIn) {
  const company = await resolveCompany(tx);
  const from = contactKey("whatsapp", input.from);
  if (!from) throw badRequest("invalid_contact");
  const [dup] = await tx.select().from(tables.commInbound).where(and(eq(tables.commInbound.companyId, company.id), eq(tables.commInbound.providerId, input.providerId)));
  if (dup) return { ...dup, duplicate: true };
  const kind = input.kind && (KINDS as readonly string[]).includes(input.kind) ? input.kind : "other";
  const customer = await customerByPhone(tx, company.id, from);
  const body = input.body?.trim().slice(0, 2000) || null;
  const view: ParsedView = kind === "text" || (kind === "image" && body) ? await readText(tx, company, customer?.id ?? null, body ?? "") : { intent: "other", lines: [], reply: null, customer: null };
  const [row] = await tx.insert(tables.commInbound).values({
    tenantId: actor.tenantId, companyId: company.id, providerId: input.providerId.slice(0, 120), fromContact: from, accountId: customer?.id ?? null, kind, body,
    mediaId: input.mediaId?.slice(0, 200) ?? null, intent: view.intent, parsed: view as unknown as Record<string, unknown>,
  }).returning();
  const settings = await commSettings(tx);
  const sure = view.intent === "availability" && view.lines.length > 0 && view.lines.every((l) => l.chosenId && l.stock);
  if (settings.autoReplyAvailability && customer && sure && view.reply) {
    const sent = await queueMessage(tx, actor, {
      event: "inbound_reply", channel: "whatsapp", to: from, params: { text: view.reply }, accountId: customer.id, dedupeKey: `inbound:${row!.id}`,
    });
    if (sent.status === "queued") {
      await tx.update(tables.commInbound).set({ status: "replied", replyOutboxId: sent.id, handledAt: new Date(), note: "Answered automatically" }).where(eq(tables.commInbound.id, row!.id));
      return { ...row!, status: "replied", replyOutboxId: sent.id, note: "Answered automatically", duplicate: false };
    }
    await tx.update(tables.commInbound).set({ note: `Not answered automatically: ${sent.error ?? "not sent"}` }).where(eq(tables.commInbound.id, row!.id));
  }
  return { ...row!, duplicate: false };
}

/** A message from the provider's callback: the business is found from its own number (the id in `phoneId`), nothing else is trusted. Unknown numbers are ignored. */
export async function ingestForPhoneId(db: Db, phoneId: string, input: InboundIn): Promise<"stored" | "duplicate" | "ignored"> {
  const [row] = [...await db.execute<{ t: string | null }>(sql`select comm_tenant_by_phone_id(${phoneId}) as t`)];
  if (!row?.t) return "ignored";
  const tenantId = row.t;
  try {
    const r = await withTenant(db, tenantId, (tx) => recordInbound(tx, { tenantId, userId: null }, input));
    return r.duplicate ? "duplicate" : "stored";
  } catch { return "ignored"; }
}

/** The inbox, newest first, with the customer's name and the reading of each message. */
export async function listInbound(tx: Tx, q: { status?: string | undefined; limit?: number | undefined }) {
  const company = await resolveCompany(tx);
  const rows = await tx.select({ m: tables.commInbound, customer: tables.accounts.name }).from(tables.commInbound).leftJoin(tables.accounts, eq(tables.accounts.id, tables.commInbound.accountId))
    .where(and(eq(tables.commInbound.companyId, company.id), q.status ? eq(tables.commInbound.status, q.status) : undefined)).orderBy(desc(tables.commInbound.receivedAt)).limit(q.limit ?? 100);
  return rows.map(({ m, customer }) => ({
    id: m.id, from: m.fromContact, accountId: m.accountId, customer, kind: m.kind, body: m.body, intent: m.intent, parsed: m.parsed as unknown as ParsedView, status: m.status,
    receivedAt: m.receivedAt.toISOString(), handledAt: m.handledAt?.toISOString() ?? null, note: m.note, replied: Boolean(m.replyOutboxId),
  }));
}

async function load(tx: Tx, id: string) {
  const [m] = await tx.select().from(tables.commInbound).where(eq(tables.commInbound.id, id)).for("update");
  if (!m) throw notFound();
  return m;
}

/** Sends the reply a person settled on (the suggestion or their own words) through the ordinary outbox, so consent, retries and the log all apply. */
export async function replyToInbound(tx: Tx, actor: Actor & { userId: string }, id: string, text: string) {
  const m = await load(tx, id);
  if (m.status === "replied") throw conflict("already_replied");
  const body = text.trim();
  if (!body) throw badRequest("reply_required");
  const sent = await queueMessage(tx, actor, { event: "inbound_reply", channel: "whatsapp", to: m.fromContact, params: { text: body.slice(0, 900) }, accountId: m.accountId, dedupeKey: `inbound:${m.id}` });
  if (sent.status === "skipped") throw conflict(sent.error === "opted_out" ? "contact_opted_out" : "not_sent");
  await tx.update(tables.commInbound).set({ status: "replied", replyOutboxId: sent.id, handledBy: actor.userId, handledAt: new Date() }).where(eq(tables.commInbound.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_inbound", entityId: id, after: { status: "replied" }, ip: actor.ip });
  return { id, outboxId: sent.id };
}

/** Marks a message handled some other way (turned into an order, or nothing to do), or puts it back as new. */
export async function setInboundStatus(tx: Tx, actor: Actor & { userId: string }, id: string, status: "new" | "ordered" | "ignored", note?: string | undefined) {
  const m = await load(tx, id);
  if (m.status === "replied" && status === "new") throw conflict("already_replied");
  await tx.update(tables.commInbound).set({ status, note: note?.trim().slice(0, 300) || m.note, handledBy: status === "new" ? null : actor.userId, handledAt: status === "new" ? null : new Date() }).where(eq(tables.commInbound.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "comm_inbound", entityId: id, before: { status: m.status }, after: { status }, ip: actor.ip });
}

/** A message typed in by staff to see how the inbox reads it, with no provider involved. */
export async function simulateInbound(tx: Tx, actor: Actor, input: { from: string; text: string }) {
  return recordInbound(tx, actor, { providerId: `sim-${randomUUID()}`, from: input.from, kind: "text", body: input.text });
}
