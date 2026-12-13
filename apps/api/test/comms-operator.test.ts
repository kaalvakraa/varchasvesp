import { afterAll, beforeAll, expect, it } from "vitest";
import { withTenant, tables } from "@varchasv/db";
import { and, eq } from "drizzle-orm";
import { DemoSender } from "../src/integrations/channels.js";
import { DemoMessenger, MessageRejected } from "../src/integrations/messaging.js";
import { LogMailer } from "../src/lib/mailer.js";
import { autoEmit, processOutbox, type Senders } from "../src/services/comms.js";
import { testApp } from "./helpers.js";

// Module 12 audit: PE-07 (settle an "uncertain" send, send a failed one again) and SDE-4 (automatic messages that could not be queued).
let t: Awaited<ReturnType<typeof testApp>>;
beforeAll(async () => { t = await testApp(); });
afterAll(async () => { await t?.close(); });

async function setup(name: string) {
  const s = await t.signup(`${name}-${Math.random().toString(36).slice(2, 8)}`);
  const cookie = s.cookie, tenantId = s.body.tenantId as string;
  const sms = new DemoSender("sandbox");
  const senders: Senders = { sms, whatsapp: new DemoMessenger(), push: new DemoSender("p"), email: new LogMailer(() => {}) };
  const queue = async (token: string) => {
    const q = await t.call(cookie, "POST", "/comms/queue", { event: "token", channel: "sms", to: "9876543210", params: { token }, dedupeKey: `k-${token}` });
    expect(q.status).toBe(201);
    return q.body.id as string;
  };
  const row = (id: string) => withTenant(t.appDb.db, tenantId, async (tx) => (await tx.select().from(tables.commOutbox).where(eq(tables.commOutbox.id, id)))[0]!);
  return { cookie, tenantId, sms, senders, queue, row };
}

it("settles an uncertain send: 'not sent' queues it again once, 'sent' records it without a second send", async () => {
  const f = await setup("pe07-uncertain");
  const a = await f.queue("a1"), b = await f.queue("b1");
  const send = f.sms.send.bind(f.sms);
  f.sms.send = async () => { throw new Error("socket hang up"); };
  await processOutbox(t.appDb.db, f.tenantId, f.senders);
  expect(await f.row(a)).toMatchObject({ status: "uncertain", providerId: null });
  expect(await f.row(b)).toMatchObject({ status: "uncertain" });

  // Only an uncertain row can be settled, and only someone with settings rights may do it.
  expect((await t.call(f.cookie, "POST", `/comms/outbox/${a}/resolve`, { outcome: "maybe" })).status).toBe(400);
  const r1 = await t.call(f.cookie, "POST", `/comms/outbox/${a}/resolve`, { outcome: "not_sent", note: "gateway log shows nothing" });
  expect(r1.status).toBe(200);
  expect(r1.body).toMatchObject({ status: "queued", error: null });
  expect((await t.call(f.cookie, "POST", `/comms/outbox/${a}/resolve`, { outcome: "sent" })).body.error).toBe("message_not_uncertain");
  const r2 = await t.call(f.cookie, "POST", `/comms/outbox/${b}/resolve`, { outcome: "sent" });
  expect(r2.body).toMatchObject({ status: "sent" });

  f.sms.send = send;
  await processOutbox(t.appDb.db, f.tenantId, f.senders);
  expect(f.sms.sent).toHaveLength(1);
  expect(f.sms.sent[0]!.body).toContain("a1");
  expect(await f.row(a)).toMatchObject({ status: "sent" });
  expect(await f.row(b)).toMatchObject({ status: "sent" });

  const trail = await withTenant(t.appDb.db, f.tenantId, (tx) => tx.select().from(tables.auditLog).where(and(eq(tables.auditLog.entity, "comm_outbox"), eq(tables.auditLog.entityId, a))));
  expect(trail.map((x) => x.after)).toEqual(expect.arrayContaining([expect.objectContaining({ outcome: "not_sent", note: "gateway log shows nothing" })]));
});

it("refuses to call a provider-accepted message unsent", async () => {
  const f = await setup("pe07-accepted");
  const a = await f.queue("c1");
  await withTenant(t.appDb.db, f.tenantId, (tx) => tx.update(tables.commOutbox).set({ status: "uncertain", providerId: "prov-1", error: "result_persistence_failed_review_required" }).where(eq(tables.commOutbox.id, a)));
  expect((await t.call(f.cookie, "POST", `/comms/outbox/${a}/resolve`, { outcome: "not_sent" })).body.error).toBe("provider_accepted_message");
});

it("sends a failed message again as a new row, once, and keeps the failed attempt in the log", async () => {
  const f = await setup("pe07-resend");
  const a = await f.queue("d1"), ok = await f.queue("e1"); // both fail; only the one sent again goes
  const send = f.sms.send.bind(f.sms);
  f.sms.send = async () => { throw new MessageRejected("number_not_reachable"); };
  await processOutbox(t.appDb.db, f.tenantId, f.senders);
  expect(await f.row(a)).toMatchObject({ status: "failed", error: "number_not_reachable" });
  f.sms.send = send;

  const again = await t.call(f.cookie, "POST", `/comms/outbox/${a}/resend`, {});
  expect(again.status).toBe(201);
  expect(again.body).toMatchObject({ status: "queued", attempts: 0, to: "919876543210" });
  expect(again.body.id).not.toBe(a);
  expect(await f.row(a)).toMatchObject({ status: "failed", error: "number_not_reachable", dedupeKey: null });
  // A second press does not queue a third copy.
  expect((await t.call(f.cookie, "POST", `/comms/outbox/${a}/resend`, {})).body.error).toBe("message_already_resent");
  // Only a failed message can be sent again.
  expect((await t.call(f.cookie, "POST", `/comms/outbox/${again.body.id}/resend`, {})).body.error).toBe("message_not_resendable");
  await processOutbox(t.appDb.db, f.tenantId, f.senders);
  expect(f.sms.sent.map((m) => m.body).filter((b) => b.includes("d1"))).toHaveLength(1);
  expect(await f.row(again.body.id)).toMatchObject({ status: "sent" });
  expect(await f.row(ok)).toMatchObject({ status: "failed" });
});

it("lists automatic messages that could not be queued, and sends or sets them aside from there", async () => {
  const f = await setup("sde4");
  expect((await t.call(f.cookie, "PUT", "/comms/settings", { autoEvents: ["payment_received"] })).status).toBe(200);
  const actor = { tenantId: f.tenantId, userId: null };
  // The token wording needs {token}; this automatic message has none, so queueing fails but the business write would still commit.
  const out = await withTenant(t.appDb.db, f.tenantId, (tx) => autoEmit(tx, actor, "payment_received", { event: "token", phone: "9876543210", params: {}, dedupeKey: "auto-1", channels: ["sms"] }));
  expect(out).toEqual([]);
  await withTenant(t.appDb.db, f.tenantId, (tx) => autoEmit(tx, actor, "payment_received", async () => { throw new Error("lookup failed"); }));

  const list = await t.call(f.cookie, "GET", "/comms/auto-failures");
  expect(list.status).toBe(200);
  expect(list.body).toHaveLength(2);
  const [unbuilt, missing] = list.body as { id: string; event: string; reason: string; retryable: boolean; to: string | null }[];
  expect(missing).toMatchObject({ event: "payment_received", reason: "missing_param", retryable: true, to: "9876543210" });
  expect(unbuilt).toMatchObject({ reason: "notification_enqueue_failed", retryable: false, to: null });

  // Still broken: the retry says why and the item stays on the list.
  expect((await t.call(f.cookie, "POST", `/comms/auto-failures/${missing!.id}`, { action: "retry" })).body.error).toBe("missing_param");
  expect((await t.call(f.cookie, "POST", `/comms/auto-failures/${unbuilt!.id}`, { action: "retry" })).body.error).toBe("auto_failure_not_retryable");
  // Fix the wording, then send it from the list.
  expect((await t.call(f.cookie, "PUT", "/comms/templates", { event: "token", channel: "sms", language: "en", body: "Your code is ready" })).status).toBe(200);
  const sent = await t.call(f.cookie, "POST", `/comms/auto-failures/${missing!.id}`, { action: "retry" });
  expect(sent.body).toEqual({ queued: 1 });
  expect((await t.call(f.cookie, "POST", `/comms/auto-failures/${missing!.id}`, { action: "retry" })).body.error).toBe("auto_failure_already_handled");
  expect((await t.call(f.cookie, "POST", `/comms/auto-failures/${unbuilt!.id}`, { action: "dismiss", note: "customer paid in shop" })).body).toEqual({ queued: 0 });
  expect((await t.call(f.cookie, "GET", "/comms/auto-failures")).body).toEqual([]);
  const queued = await withTenant(t.appDb.db, f.tenantId, (tx) => tx.select().from(tables.commOutbox).where(eq(tables.commOutbox.dedupeKey, "auto-1:sms")));
  expect(queued).toHaveLength(1);
  expect(queued[0]).toMatchObject({ status: "queued", body: "Your code is ready" });

  // Another business's failure id is not this one's to act on.
  const other = await setup("sde4-other");
  expect((await t.call(other.cookie, "POST", `/comms/auto-failures/${missing!.id}`, { action: "dismiss" })).status).toBe(404);
});
