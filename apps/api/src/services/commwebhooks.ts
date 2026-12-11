import { createHmac, timingSafeEqual } from "node:crypto";
import { sql } from "drizzle-orm";
import { withTenant, type Db } from "@varchasv/db";
import { z } from "zod";
import { contactKey, recordOptOut, type Channel } from "./comms.js";
import { retainWhatsAppReceipt, WHATSAPP_RECEIPT_STATUSES } from "./delivery-receipts.js";
import { ingestForPhoneId } from "./inbound.js";
import { applyPurchaseApproval, purchaseApprovalCode } from "./comm-approvals.js";
import { whatsappErrorCode } from "../integrations/messaging.js";

/** A signature the provider put on the exact bytes it sent: HMAC-SHA256 with the shared secret, as hex (with or without a "sha256=" prefix). */
export function signatureOk(secret: string | undefined, raw: string, header: string | undefined): boolean {
  if (!secret || !header) return false;
  const given = header.replace(/^sha256=/i, "").trim().toLowerCase();
  const want = createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(given, "utf8"), b = Buffer.from(want, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

const STOP_WORDS = /^\s*(stop|unsubscribe|cancel|end|quit)\s*$/i;

interface Outcome { sent: number; delivered: number; read: number; failed: number; optedOut: number; ignored: number; received: number }
const fresh = (): Outcome => ({ sent: 0, delivered: 0, read: 0, failed: 0, optedOut: 0, ignored: 0, received: 0 });

async function applyReceipt(db: Db, out: Outcome, providerId: string, status: "delivered" | "failed", error?: string) {
  // Commit signed provider evidence before looking up an outbox row: the send
  // response (and therefore its provider id) may still be in flight.
  await db.execute(sql`select retain_comm_receipt(${providerId}, ${status}, ${error ?? null})`);
  const [row] = [...await db.execute<{ t: string | null }>(sql`select comm_tenant_by_provider_id(${providerId}) as t`)];
  if (!row?.t) { out.ignored += 1; return; }
  try {
    const [receipt] = [...await withTenant(db, row.t, (tx) => tx.execute<{ status: "delivered" | "failed" | null }>(sql`select reconcile_comm_receipt(${providerId}) as status`))];
    if (receipt?.status) out[receipt.status] += 1;
    else out.ignored += 1;
  } catch { out.ignored += 1; }
}

/** A person replied STOP: opt the number out in every business that has messaged it. */
async function applyStop(db: Db, out: Outcome, from: string, channel: Channel) {
  const key = contactKey(channel, from);
  if (!key) { out.ignored += 1; return; }
  const tenants = [...await db.execute<{ t: string }>(sql`select comm_tenants_by_contact(${key}) as t`)];
  if (!tenants.length) { out.ignored += 1; return; }
  for (const { t } of tenants) {
    await withTenant(db, t, (tx) => recordOptOut(tx, { tenantId: t, userId: null, ip: undefined }, key));
    out.optedOut += 1;
  }
}

const WhatsAppEnvelope = z.object({ entry: z.array(z.object({ changes: z.array(z.object({
  field: z.string().optional(),
  value: z.object({
    metadata: z.object({ phone_number_id: z.string().regex(/^\d{5,40}$/) }).optional(),
    statuses: z.array(z.unknown()).optional(), messages: z.array(z.unknown()).optional(),
  }).optional(),
})).optional() })).optional() });
const ProviderId = z.string().min(1).max(120);
const UnixSeconds = z.string().regex(/^\d{1,13}$/).optional();
const MAX_MESSAGE_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_CLOCK_SKEW_MS = 5 * 60 * 1000;
const Media = z.object({ id: z.string().max(120).optional(), caption: z.string().max(4096).optional(), mime_type: z.string().max(100).optional() });
const WhatsAppMessage = z.object({ id: ProviderId, from: z.string().min(3).max(25), type: z.string().max(40), timestamp: UnixSeconds,
  text: z.object({ body: z.string().max(4096) }).optional(), audio: Media.optional(), image: Media.optional(), document: Media.optional() });
const WhatsAppStatus = z.object({ id: ProviderId, status: z.enum(WHATSAPP_RECEIPT_STATUSES), timestamp: UnixSeconds,
  errors: z.array(z.object({ code: z.number().int().positive().optional(), error_subcode: z.number().int().positive().optional() })).optional() });

function providerTimestamp(raw: string | undefined) {
  const ms = Number(raw) * 1_000;
  return ms > 0 && ms <= Date.now() ? new Date(ms) : null;
}

/** Persist provider evidence under the sender's tenant, including callbacks ahead of the send response. */
export async function handleWhatsApp(db: Db, payload: unknown): Promise<Outcome> {
  const out = fresh();
  const receivedAt = Date.now();
  const envelope = WhatsAppEnvelope.safeParse(payload);
  if (!envelope.success) return { ...out, ignored: 1 };
  for (const e of envelope.data.entry ?? []) for (const c of e.changes ?? []) {
    if (c.field && c.field !== "messages") continue;
    const phoneId = c.value?.metadata?.phone_number_id;
    const statuses = c.value?.statuses ?? [];
    if (phoneId && statuses.length) {
      const tenants = await db.execute<{ id: string | null }>(sql`select comm_tenant_by_phone_id(${phoneId}) as id`);
      const tenantId = tenants[0]?.id;
      if (!tenantId) out.ignored += statuses.length;
      else for (const raw of statuses) {
        const parsed = WhatsAppStatus.safeParse(raw);
        if (!parsed.success) { out.ignored++; continue; }
        const { id, status, timestamp, errors } = parsed.data;
        const failure = errors?.[0];
        const error = status === "failed" ? whatsappErrorCode(failure?.code, failure?.error_subcode, "whatsapp_failed") : null;
        const applied = await withTenant(db, tenantId, (tx) => retainWhatsAppReceipt(tx, { tenantId, phoneId }, { id, status, occurredAt: providerTimestamp(timestamp) ?? new Date(), error }));
        if (applied) out[applied]++;
        else out.ignored++;
      }
    } else {
      out.ignored += statuses.length;
    }
    for (const raw of c.value?.messages ?? []) {
      const parsed = WhatsAppMessage.safeParse(raw);
      if (!parsed.success || !phoneId) { out.ignored++; continue; }
      const m = parsed.data;
      const sentAt = Number(m.timestamp) * 1000;
      if (!Number.isFinite(sentAt) || sentAt < receivedAt - MAX_MESSAGE_AGE_MS || sentAt > receivedAt + MAX_CLOCK_SKEW_MS) {
        out.ignored++;
        continue;
      }
      if (m.type === "text" && /^\s*approve\b/i.test(m.text?.body ?? "")) {
        const code = purchaseApprovalCode(m.text?.body ?? "");
        if (code && await applyPurchaseApproval(db, { phoneId, from: m.from, code })) out.received++;
        else out.ignored++;
        continue;
      }
      // Anything else a customer sends is kept for the business: text is read by rules, a voice note or photo is kept as received.
      const kind = m.type === "text" ? "text" : m.type === "audio" || m.type === "voice" ? "audio" : m.type === "image" ? "image" : m.type === "document" ? "document" : "other";
      const media = m.audio?.id ?? m.image?.id ?? m.document?.id ?? null;
      const body = m.text?.body ?? m.image?.caption ?? m.document?.caption ?? null;
      const providerSentAt = new Date(sentAt);
      const optOut = m.type === "text" && STOP_WORDS.test(m.text?.body ?? "");
      const r = await ingestForPhoneId(db, phoneId, {
        providerId: m.id, from: m.from, kind, body, mediaId: media, providerSentAt, optOut,
        supplierPdf: m.type === "document" && m.document?.mime_type === "application/pdf" && /^\d{5,40}$/.test(m.document.id ?? ""),
      });
      if (r === "stored") { if (optOut) out.optedOut++; else out.received++; } else out.ignored++;
    }
  }
  return out;
}

/**
 * A text-message gateway's callback in a plain shape: `{ id, status: "delivered" | "failed", error? }` for a receipt and `{ from, text }` for a reply
 * (one object or a list). Gateways differ in wording, so a small adapter in front of this maps theirs to it.
 */
export async function handleSms(db: Db, payload: unknown): Promise<Outcome> {
  const out = fresh();
  const items = Array.isArray(payload) ? payload : [payload];
  for (const it of items as { id?: string; status?: string; error?: string; from?: string; text?: string }[]) {
    if (it?.id && (it.status === "delivered" || it.status === "failed")) await applyReceipt(db, out, it.id, it.status, it.error);
    else if (it?.from && STOP_WORDS.test(it.text ?? "")) await applyStop(db, out, it.from, "sms");
    else out.ignored += 1;
  }
  return out;
}
