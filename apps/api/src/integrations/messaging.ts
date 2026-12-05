import { randomUUID } from "node:crypto";
import { DeliveryNotAcceptedError } from "./channels.js";
import { CircuitBreaker, withTimeout } from "../lib/resilience.js";

/**
 * Sending WhatsApp messages. With WHATSAPP_TOKEN and WHATSAPP_PHONE_ID set, messages go through Meta's
 * WhatsApp Cloud API: as an approved template when the template has a provider name (needed to start a
 * conversation), otherwise as plain text (only allowed within 24 hours of the customer's last message).
 * Demo mode records simulated delivery. A production instance without credentials rejects delivery.
 */
export interface OutgoingMessage {
  to: string; // 919876543210
  body: string;
  template?: { name: string; language: string; params: string[]; header?: "document" | undefined } | undefined;
  document?: { filename: string; bytes: Buffer } | undefined;
  beforeSend?: (() => Promise<void>) | undefined;
}
export const MAX_WHATSAPP_PDF_BYTES = 20 * 1024 * 1024;
export interface Messenger {
  readonly name: string;
  send(m: OutgoingMessage): Promise<{ id: string }>;
}

export class MessagingError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

export class MessageRejected extends DeliveryNotAcceptedError {}
export class MessageDeferred extends DeliveryNotAcceptedError {
  constructor(code: string, public readonly retryAfterMs = 0) { super(code); }
}

function retryAfterMs(value: string | null, now = Date.now()): number {
  if (!value) return 0;
  if (/^\d+$/.test(value)) return Math.min(Number(value) * 1_000, 86_400_000);
  const ms = Date.parse(value) - now;
  return Number.isFinite(ms) ? Math.min(Math.max(ms, 0), 86_400_000) : 0;
}

const throttleCodes = new Set([4, 80007, 130429, 131056]);

export function whatsappErrorCode(code?: number, subcode?: number, fallback = "whatsapp_rejected") {
  return Number.isSafeInteger(code) && code! > 0 ? `whatsapp_${code}${Number.isSafeInteger(subcode) && subcode! > 0 ? `_${subcode}` : ""}` : fallback;
}

export class DemoMessenger implements Messenger {
  readonly name = "demo";
  readonly sent: (OutgoingMessage & { id: string })[] = [];
  async send(m: OutgoingMessage) {
    await m.beforeSend?.();
    const id = `demo-${randomUUID()}`;
    const { document, beforeSend: _guard, ...message } = m;
    // Keep the metadata, not a second in-memory copy of the invoice.
    this.sent.push({ ...message, ...(document ? { document: { filename: document.filename, bytes: Buffer.alloc(0) } } : {}), id });
    if (this.sent.length > 100) this.sent.shift();
    return { id };
  }
}

class UnconfiguredMessenger implements Messenger {
  readonly name = "unconfigured";
  async send(): Promise<never> { throw new MessageRejected("whatsapp_sender_not_configured"); }
}

export class WhatsAppCloud implements Messenger {
  readonly name = "whatsapp";
  private breaker = new CircuitBreaker(3, 60_000, 4);
  private mediaBreaker = new CircuitBreaker(3, 60_000, 2);
  private throttledUntil = 0;
  get state() { return this.breaker.state; }
  constructor(private token: string, private phoneId: string, private fetchFn: typeof fetch = fetch, private version = "v21.0") {}

  async checkConnection() {
    try {
      const response = await this.fetchFn(`https://graph.facebook.com/${this.version}/${this.phoneId}/whatsapp_business_profile`, {
        headers: { authorization: `Bearer ${this.token}` }, redirect: "error", signal: AbortSignal.timeout(8_000),
      });
      const data = await response.json().catch(() => null) as { data?: unknown; error?: { code?: number; error_subcode?: number } } | null;
      if (response.ok && Array.isArray(data?.data)) return { ok: true, status: "connected" } as const;
      return { ok: false, status: whatsappErrorCode(data?.error?.code, data?.error?.error_subcode, "whatsapp_connection_failed") } as const;
    } catch {
      return { ok: false, status: "whatsapp_connection_unavailable" } as const;
    }
  }

  async send(m: OutgoingMessage) {
    const remaining = this.throttledUntil - Date.now();
    if (remaining > 0) throw new MessageDeferred("whatsapp_rate_limited", remaining);
    if (!this.breaker.enter()) throw new MessageDeferred("whatsapp_temporarily_unavailable");
    let available = false;
    try {
      const accepted = await this.deliver(m);
      available = true;
      return accepted;
    } catch (err) {
      available = err instanceof MessageRejected;
      throw err;
    } finally {
      this.breaker.finish(available);
    }
  }

  private async deliver(m: OutgoingMessage) {
    if (m.template && Boolean(m.document) !== (m.template.header === "document")) throw new MessageRejected("whatsapp_document_template_mismatch");
    const document = m.document ? await this.uploadDocument(m.document) : undefined;
    const payload = m.template
      ? {
        messaging_product: "whatsapp", to: m.to, type: "template",
        template: { name: m.template.name, language: { code: m.template.language }, components: [
          ...(document ? [{ type: "header", parameters: [{ type: "document", document }] }] : []),
          ...(m.template.params.length ? [{ type: "body", parameters: m.template.params.map((text) => ({ type: "text", text })) }] : []),
        ] },
      }
      : document ? { messaging_product: "whatsapp", to: m.to, type: "document", document }
        : { messaging_product: "whatsapp", to: m.to, type: "text", text: { body: m.body } };
    try {
      await m.beforeSend?.();
    } catch (error) {
      if (document) await this.fetchFn(`https://graph.facebook.com/${this.version}/${document.id}`, {
        method: "DELETE", headers: { authorization: `Bearer ${this.token}` }, redirect: "error", signal: AbortSignal.timeout(5_000),
      }).catch(() => undefined);
      throw error;
    }
    const res = await this.fetchFn(`https://graph.facebook.com/${this.version}/${this.phoneId}/messages`, {
      method: "POST", headers: { authorization: `Bearer ${this.token}`, "content-type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(20_000), redirect: "error",
    });
    const body = (await res.json().catch(() => null)) as { messages?: { id: string }[]; error?: { code?: number; error_subcode?: number } } | null;
    const code = body?.error?.code;
    const diagnostic = whatsappErrorCode(code, body?.error?.error_subcode);
    if (res.status === 429 || (!res.ok && res.status < 500 && code !== undefined && throttleCodes.has(code))) {
      const delay = Math.max(60_000, retryAfterMs(res.headers.get("retry-after")));
      if (code !== 131056) this.throttledUntil = Date.now() + delay;
      throw new MessageDeferred(code ? diagnostic : "whatsapp_rate_limited", delay);
    }
    if (res.status === 401 || (!res.ok && res.status < 500 && code === 190)) throw new MessageDeferred(code ? diagnostic : "whatsapp_credentials_rejected", 15 * 60_000);
    if (!res.ok && res.status < 500 && code === 131047) throw new MessageRejected("outside_24h_window");
    if (!res.ok && res.status < 500 && code) throw new MessageRejected(diagnostic);
    const id = body?.messages?.[0]?.id;
    if (!res.ok || typeof id !== "string" || id.length < 1 || id.length > 120) throw new MessagingError("send_outcome_unknown");
    return { id };
  }

  private async uploadDocument(document: NonNullable<OutgoingMessage["document"]>) {
    const { bytes, filename } = document;
    if (bytes.length > MAX_WHATSAPP_PDF_BYTES) throw new MessageRejected("invoice_pdf_too_large");
    if (bytes.subarray(0, 5).toString() !== "%PDF-" || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,90}\.pdf$/.test(filename)) throw new MessageRejected("invoice_pdf_invalid");
    const body = new FormData();
    body.set("messaging_product", "whatsapp");
    body.set("type", "application/pdf");
    body.set("file", new Blob([Uint8Array.from(bytes)], { type: "application/pdf" }), filename);
    const response = await this.fetchFn(`https://graph.facebook.com/${this.version}/${this.phoneId}/media`, {
      method: "POST", headers: { authorization: `Bearer ${this.token}` }, redirect: "error", body, signal: AbortSignal.timeout(20_000),
    }).catch(() => { throw new MessageDeferred("whatsapp_media_upload_unavailable"); });
    const data = await response.json().catch(() => null) as { id?: string; error?: { code?: number; error_subcode?: number } } | null;
    const code = whatsappErrorCode(data?.error?.code, data?.error?.error_subcode, "whatsapp_media_upload_rejected");
    if (response.status === 429 || response.status >= 500 || response.status === 401 || data?.error?.code === 190) {
      throw new MessageDeferred(code, retryAfterMs(response.headers.get("retry-after")));
    }
    if (!response.ok) throw new MessageRejected(code);
    if (typeof data?.id !== "string" || !/^\d{5,40}$/.test(data.id)) throw new MessageDeferred("whatsapp_media_upload_unavailable");
    return { id: data.id, filename };
  }

  async downloadMedia(mediaId: string, maxBytes: number) {
    if (!/^\d{5,40}$/.test(mediaId) || !this.mediaBreaker.enter()) return null;
    let available = false;
    try {
      return await withTimeout(async (signal) => {
        const headers = { authorization: `Bearer ${this.token}` };
        const response = await this.fetchFn(`https://graph.facebook.com/${this.version}/${mediaId}?phone_number_id=${this.phoneId}`,
          { headers, signal, redirect: "error" });
        if (!response.ok) {
          available = response.status === 404;
          return null;
        }
        const meta = await response.json() as { url?: string; file_size?: number };
        const url = new URL(meta.url ?? "");
        if (url.protocol !== "https:" || url.username || url.password || url.port ||
          !["lookaside.fbsbx.com", "lookaside.facebook.com", "graph.facebook.com"].includes(url.hostname)) return null;
        if ((meta.file_size ?? 0) > maxBytes) { available = true; return null; }
        const file = await this.fetchFn(url.href, { headers, signal, redirect: "error" });
        if (!file.ok || !file.body) return null;
        const contentType = file.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
        if (!contentType) return null;
        available = true;
        if (Number(file.headers.get("content-length")) > maxBytes) {
          await file.body.cancel();
          return null;
        }
        const reader = file.body.getReader();
        const chunks: Uint8Array[] = [];
        let size = 0;
        for (;;) {
          const chunk = await reader.read();
          if (chunk.done) break;
          size += chunk.value.byteLength;
          if (size > maxBytes) {
            await reader.cancel();
            return null;
          }
          chunks.push(chunk.value);
        }
        return size ? { contentType, data: Buffer.concat(chunks, size) } : null;
      }, 8_000);
    } catch {
      return null;
    } finally {
      this.mediaBreaker.finish(available);
    }
  }
}

export const messenger: Messenger = process.env.DEMO_OPEN === "true" ? new DemoMessenger()
  : process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_ID && process.env.WHATSAPP_TENANT_ID
    ? new WhatsAppCloud(process.env.WHATSAPP_TOKEN, process.env.WHATSAPP_PHONE_ID)
    : process.env.NODE_ENV === "production" ? new UnconfiguredMessenger() : new DemoMessenger();

export function resolveMessenger(sender: Messenger, phoneId: string | null, tenantId: string): Messenger {
  if (sender !== messenger || sender.name !== "whatsapp" ||
    (phoneId === process.env.WHATSAPP_PHONE_ID && tenantId === process.env.WHATSAPP_TENANT_ID)) return sender;
  return { name: "whatsapp", async send() { throw new MessageRejected("whatsapp_sender_not_configured"); } };
}

export const whatsappHealth = () => messenger instanceof WhatsAppCloud ? messenger.state : messenger.name;
