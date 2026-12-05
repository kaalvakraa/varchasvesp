import { describe, expect, it } from "vitest";
import { normalizeIndianMobile, parseInbound } from "@varchasv/domain";
import { DemoMessenger, MessageDeferred, MessageRejected, WhatsAppCloud } from "../src/integrations/messaging.js";
import { CircuitBreaker, withTimeout } from "../src/lib/resilience.js";
import { collectionScore } from "../src/services/collection-priority.js";
import { promisedPaymentDate } from "../src/services/inbound.js";
import { purchaseApprovalCode } from "../src/services/comm-approvals.js";
import { renderComm } from "../src/services/comms.js";

const message = { to: "919812345678", body: "Order received", template: { name: "order_received", language: "en_IN", params: ["123"] } };

describe("Phase E offline and provider behaviour", () => {
  it("opens after repeated failures, limits an open provider to one recovery probe and closes on success", () => {
    let now = 0;
    const breaker = new CircuitBreaker(2, 100, 4, () => now);
    expect(breaker.enter()).toBe(true);
    breaker.finish(false);
    expect(breaker.enter()).toBe(true);
    breaker.finish(false);
    expect(breaker.state).toBe("open");
    expect(breaker.enter()).toBe(false);
    now = 100;
    expect(breaker.state).toBe("half_open");
    expect(breaker.enter()).toBe(true);
    expect(breaker.enter()).toBe(false);
    breaker.finish(true);
    expect(breaker.state).toBe("closed");
  });

  it("returns control when a provider never settles and aborts the request", async () => {
    let aborted = false;
    const start = performance.now();
    await expect(withTimeout((signal) => {
      signal.addEventListener("abort", () => { aborted = true; });
      return new Promise(() => undefined);
    }, 25)).rejects.toThrow("provider_timeout");
    expect(aborted).toBe(true);
    expect(performance.now() - start).toBeLessThan(1000);
  });

  it("sends the approved template mapping and exercises the same shape in demo mode", async () => {
    const fetchFn: typeof fetch = async (_url, init) => {
      expect(JSON.parse(String(init?.body))).toMatchObject({
        messaging_product: "whatsapp", to: message.to, type: "template",
        template: { name: "order_received", language: { code: "en_IN" }, components: [{ type: "body", parameters: [{ type: "text", text: "123" }] }] },
      });
      return Response.json({ messages: [{ id: "wamid.sent" }] });
    };
    await expect(new WhatsAppCloud("test", "100001", fetchFn).send(message)).resolves.toEqual({ id: "wamid.sent" });
    const demo = new DemoMessenger();
    await demo.send(message);
    expect(demo.sent[0]).toMatchObject(message);
  });

  it("distinguishes a closed reply window, rate limiting and a send that may already have been accepted", async () => {
    const rejected = new WhatsAppCloud("test", "100001", async () => Response.json({ error: { code: 131047 } }, { status: 400 }));
    await expect(rejected.send(message)).rejects.toBeInstanceOf(MessageRejected);
    await expect(rejected.send(message)).rejects.toThrow("outside_24h_window");
    const throttled = new WhatsAppCloud("test", "100001", async () => Response.json({}, { status: 429 }));
    await expect(throttled.send(message)).rejects.toBeInstanceOf(MessageDeferred);
    const ambiguous = new WhatsAppCloud("test", "100001", async () => Response.json({}, { status: 503 }));
    for (let attempt = 0; attempt < 3; attempt++) await expect(ambiguous.send(message)).rejects.toThrow("send_outcome_unknown");
    expect(ambiguous.state).toBe("open");
    await expect(ambiguous.send(message)).rejects.toBeInstanceOf(MessageDeferred);
  });

  it("retrieves attachments scoped to the business phone and rejects foreign hosts and oversized bodies", async () => {
    const calls: string[] = [];
    const adapter = new WhatsAppCloud("test", "100001", async (url, init) => {
      calls.push(String(url));
      expect(init?.redirect).toBe("error");
      expect(new Headers(init?.headers).get("authorization")).toBe("Bearer test");
      return calls.length === 1
        ? Response.json({ url: "https://lookaside.fbsbx.com/attachment", file_size: 4 })
        : new Response("OggS", { headers: { "content-type": "audio/ogg; codecs=opus" } });
    });
    await expect(adapter.downloadMedia("200001", 4)).resolves.toEqual({ contentType: "audio/ogg", data: Buffer.from("OggS") });
    expect(new URL(calls[0]!).searchParams.get("phone_number_id")).toBe("100001");
    let requests = 0;
    const foreign = new WhatsAppCloud("test", "100001", async () => {
      requests++;
      return Response.json({ url: "https://example.com/attachment" });
    });
    await expect(foreign.downloadMedia("200001", 4)).resolves.toBeNull();
    expect(requests).toBe(1);
    const oversized = new WhatsAppCloud("test", "100001", async (url) => String(url).includes("graph.facebook.com")
      ? Response.json({ url: "https://lookaside.fbsbx.com/attachment" })
      : new Response("longer", { headers: { "content-type": "audio/ogg" } }));
    await expect(oversized.downloadMedia("200001", 4)).resolves.toBeNull();
  });

  it("preserves provider codes and holds sends until the provider's retry interval", async () => {
    let calls = 0;
    const throttled = new WhatsAppCloud("test", "100001", async () => {
      calls++;
      return Response.json({ error: { code: 130429, error_subcode: 9 } }, { status: 429, headers: { "retry-after": "300" } });
    });
    await expect(throttled.send(message)).rejects.toMatchObject({ message: "whatsapp_130429_9", retryAfterMs: 300_000 });
    await expect(throttled.send(message)).rejects.toBeInstanceOf(MessageDeferred);
    expect(calls).toBe(1);
    const revoked = new WhatsAppCloud("test", "100001", async () => Response.json({ error: { code: 190, error_subcode: 463 } }, { status: 400 }));
    await expect(revoked.send(message)).rejects.toMatchObject({ message: "whatsapp_190_463", retryAfterMs: 900_000 });
  });

  it("checks saved credentials without sending a message or exposing provider response details", async () => {
    const client = new WhatsAppCloud("secret", "100001", async (url, init) => {
      expect(String(url)).toMatch(/\/100001\/whatsapp_business_profile$/);
      expect(init?.method ?? "GET").toBe("GET");
      expect(init?.redirect).toBe("error");
      return Response.json({ error: { code: 190, error_subcode: 463, message: "may contain sensitive details" } }, { status: 400 });
    });
    await expect(client.checkConnection()).resolves.toEqual({ ok: false, status: "whatsapp_190_463" });
  });

  it("preserves apparel size M and normalises Indian mobile numbers", () => {
    expect(parseInbound("Send 2 pcs polo blue M").lines).toEqual([
      { text: "polo blue m", qty: "2", unit: "pcs", fromDozen: false },
    ]);
    expect(normalizeIndianMobile("+91 98123 45678")).toBe(message.to);
    expect(normalizeIndianMobile("+1 98123 45678")).toBeNull();
    expect(parseInbound("Price for polo blue M?")).toMatchObject({ intent: "price", lines: [{ text: "polo blue m" }] });
    expect(parseInbound("Is my credit limit available?")).toEqual({ intent: "credit", lines: [] });
  });

  it("derives payment promise dates and prioritises overdue balance with ageing and the promise history", () => {
    expect(promisedPaymentDate("I will pay Friday", "2026-12-03")).toBe("2026-12-04");
    expect(promisedPaymentDate("I will pay by 2026-02-30", "2026-02-01")).toBeNull();
    expect(promisedPaymentDate("Can I see my balance?", "2026-12-03")).toBeNull();
    expect(collectionScore("100.00", 180, 3).toFixed(2)).toBe("350.00");
    expect(collectionScore("200.00", 1, 0).lt(collectionScore("100.00", 180, 3))).toBe(true);
  });

  it("requires an explicit valid-format approval code and checks template parameters", () => {
    const token = "ABCDEFghijk_123457890-";
    expect(purchaseApprovalCode(`APPROVE ${token}`)).toBe(token);
    expect(purchaseApprovalCode("APPROVE")).toBeNull();
    expect(purchaseApprovalCode(`APPROVE ${token} this one`)).toBeNull();
    expect(renderComm("PO {number} for {date}", { number: "101", date: "2026-12-07" })).toBe("PO 101 for 2026-12-07");
    expect(() => renderComm("{constructor}", {})).toThrow("missing_param");
  });
});
