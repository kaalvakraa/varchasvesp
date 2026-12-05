import { afterAll, beforeAll, expect, it } from "vitest";
import { withTenant, tables, type Db } from "@varchasv/db";
import { eq, sql } from "drizzle-orm";
import { DeliveryNotAcceptedError, DemoSender } from "../src/integrations/channels.js";
import { DemoMessenger } from "../src/integrations/messaging.js";
import { LogMailer } from "../src/lib/mailer.js";
import { processOutbox, runDueComms, type Senders } from "../src/services/comms.js";
import { testApp } from "./helpers.js";
import { handleSms } from "../src/services/commwebhooks.js";

let t: Awaited<ReturnType<typeof testApp>>;
beforeAll(async () => { t = await testApp(); });
afterAll(async () => { await t?.close(); });
async function setup() {
  const s = await t.signup("comm-durable-" + Math.random().toString(36).slice(2, 8));
  const cookie = s.cookie, tenantId = s.body.tenantId as string;
  const q = await t.call(cookie, "POST", "/comms/queue", { event: "token", channel: "sms", to: "9876543210", params: { token: "safe" } });
  expect(q.status).toBe(201);
  const sms = new DemoSender("sandbox");
  const senders: Senders = { sms, whatsapp: new DemoMessenger(), push: new DemoSender("p"), email: new LogMailer(() => {}) };
  const row = async () => withTenant(t.appDb.db, tenantId, async tx => (await tx.select().from(tables.commOutbox).where(eq(tables.commOutbox.id, q.body.id)))[0]!);
  return { cookie, tenantId, id: q.body.id as string, sms, senders, row };
}

it("retains a delivery callback received before provider acceptance is persisted", async () => {
  const f = await setup();
  f.sms.send = async m => {
    const sent = await DemoSender.prototype.send.call(f.sms, m);
    await handleSms(t.appDb.db, { id: sent.id, status: "delivered" });
    return sent;
  };
  await processOutbox(t.appDb.db, f.tenantId, f.senders);
  expect(await f.row()).toMatchObject({ status: "delivered", attempts: 1 });
  await handleSms(t.appDb.db, { id: f.sms.sent[0]!.id, status: "failed" });
  expect(await f.row()).toMatchObject({ status: "delivered" });
});

it("reconciles a retained receipt after outcome rollback and preserves tenant isolation", async () => {
  const f = await setup();
  const other = await setup();
  f.sms.send = async m => {
    const sent = await DemoSender.prototype.send.call(f.sms, m);
    await handleSms(t.appDb.db, { id: sent.id, status: "failed", error: "gateway_failure" });
    await handleSms(t.appDb.db, { id: sent.id, status: "delivered" });
    await handleSms(t.appDb.db, { id: sent.id, status: "failed", error: "late_failure" });
    return sent;
  };
  let n = 0;
  const failingDb = new Proxy(t.appDb.db, { get(target, key) {
    if (key === "transaction") return ((fn: Parameters<Db["transaction"]>[0]) => target.transaction(async tx => {
      const attempt = ++n, result = await fn(tx);
      if (attempt === 3) throw new Error("result_commit_failed");
      return result;
    }));
    return Reflect.get(target, key);
  } });
  await expect(processOutbox(failingDb, f.tenantId, f.senders)).rejects.toThrow("result_commit_failed");
  expect(await f.row()).toMatchObject({ status: "delivered", error: null, providerId: f.sms.sent[0]!.id });
  const isolated = await withTenant(t.appDb.db, other.tenantId, tx => tx.execute<{ status: string | null }>(sql`select reconcile_comm_receipt(${f.sms.sent[0]!.id}) as status`));
  expect([...isolated][0]!.status).toBeNull();
  expect(await other.row()).toMatchObject({ status: "queued", providerId: null, attempts: 0 });
  await processOutbox(t.appDb.db, f.tenantId, f.senders, new Date(Date.now() + 3_600_000));
  expect(f.sms.sent).toHaveLength(1);
});

it("does not resend after acceptance and result rollback, including persistent result storage outage", async () => {
  const f = await setup();
  let transactions = 0;
  const failingDb = new Proxy(t.appDb.db, { get(target, key) {
    if (key === "transaction") return ((fn: Parameters<Db["transaction"]>[0]) => target.transaction(async tx => {
      const n = ++transactions;
      const answer = await fn(tx);
      if (n >= 3) throw new Error("result_commit_failed");
      return answer;
    }));
    return Reflect.get(target, key);
  } });
  await expect(processOutbox(failingDb, f.tenantId, f.senders)).rejects.toThrow("result_commit_failed");
  expect(await f.row()).toMatchObject({ status: "attempting", attempts: 1, provider: "sandbox" });
  const later = new Date(Date.now() + 3_600_000);
  // Scheduler discovers abandoned claims even when there are no queued messages.
  await runDueComms(t.appDb.db, f.senders, later, [f.tenantId]);
  await processOutbox(t.appDb.db, f.tenantId, f.senders, later);
  expect(f.sms.sent).toHaveLength(1);
  expect(await f.row()).toMatchObject({ status: "uncertain", attempts: 1 });
  expect((await t.call(f.cookie, "GET", "/comms/outbox?status=uncertain")).body).toHaveLength(1);
});

it("retains provider acceptance evidence when only the first result commit fails", async () => {
  const f = await setup();
  let n = 0;
  const failingDb = new Proxy(t.appDb.db, { get(target, key) {
    if (key === "transaction") return ((fn: Parameters<Db["transaction"]>[0]) => target.transaction(async tx => {
      const attempt = ++n, result = await fn(tx);
      if (attempt === 3) throw new Error("result_commit_failed");
      return result;
    }));
    return Reflect.get(target, key);
  } });
  await expect(processOutbox(failingDb, f.tenantId, f.senders)).rejects.toThrow("result_commit_failed");
  expect(await f.row()).toMatchObject({ status: "uncertain", providerId: f.sms.sent[0]!.id, attempts: 1 });
  await processOutbox(t.appDb.db, f.tenantId, f.senders, new Date(Date.now() + 3_600_000));
  expect(f.sms.sent).toHaveLength(1);
});

it("commits intent before sending and concurrent workers cannot dispatch the same message", async () => {
  const f = await setup();
  let entered!: () => void, release!: () => void;
  const started = new Promise<void>(resolve => { entered = resolve; });
  const gate = new Promise<void>(resolve => { release = resolve; });
  f.sms.send = async m => { entered(); await gate; return DemoSender.prototype.send.call(f.sms, m); };
  const first = processOutbox(t.appDb.db, f.tenantId, f.senders);
  await started;
  expect(await f.row()).toMatchObject({ status: "attempting", attempts: 1 });
  expect(await processOutbox(t.appDb.db, f.tenantId, f.senders)).toMatchObject({ sent: 0 });
  release(); await first;
  expect(f.sms.sent).toHaveLength(1);
  expect(await f.row()).toMatchObject({ status: "sent", attempts: 1 });
});

it("treats timeout after acceptance as uncertain and never blindly resends", async () => {
  const f = await setup();
  f.sms.send = async m => { await DemoSender.prototype.send.call(f.sms, m); throw new Error("timeout"); };
  expect(await processOutbox(t.appDb.db, f.tenantId, f.senders)).toMatchObject({ uncertain: 1, retried: 0 });
  await processOutbox(t.appDb.db, f.tenantId, f.senders, new Date(Date.now() + 3_600_000));
  expect(f.sms.sent).toHaveLength(1);
  expect(await f.row()).toMatchObject({ status: "uncertain", attempts: 1, error: "timeout" });
});

it("retries only a definitive rejection before provider acceptance", async () => {
  const f = await setup();
  let calls = 0;
  f.sms.send = async m => { if (++calls === 1) throw new DeliveryNotAcceptedError("not_accepted"); return DemoSender.prototype.send.call(f.sms, m); };
  const now = new Date();
  expect(await processOutbox(t.appDb.db, f.tenantId, f.senders, now)).toMatchObject({ retried: 1 });
  expect(await f.row()).toMatchObject({ status: "queued", attempts: 1 });
  expect(await processOutbox(t.appDb.db, f.tenantId, f.senders, new Date(now.getTime() + 6 * 60_000))).toMatchObject({ sent: 1 });
  expect(f.sms.sent).toHaveLength(1);
  expect(await f.row()).toMatchObject({ status: "sent", attempts: 2 });
});

it("leaves later work queued until immediately before its own dispatch", async () => {
  const f = await setup();
  let entered!: () => void, release!: () => void;
  const started = new Promise<void>(resolve => { entered = resolve; });
  const gate = new Promise<void>(resolve => { release = resolve; });
  const q = await t.call(f.cookie, "POST", "/comms/queue", { event: "token", channel: "sms", to: "9123456780", params: { token: "later" } });
  expect(q.status).toBe(201);
  f.sms.send = async m => {
    if (m.to === "919876543210") { entered(); await gate; }
    return DemoSender.prototype.send.call(f.sms, m);
  };
  const running = processOutbox(t.appDb.db, f.tenantId, f.senders);
  await Promise.race([started, running]);
  try {
    const [row] = await withTenant(t.appDb.db, f.tenantId, tx => tx.select().from(tables.commOutbox).where(eq(tables.commOutbox.id, q.body.id)));
    expect(row).toMatchObject({ status: "queued", attempts: 0 });
  } finally { release(); await running; }
  expect(f.sms.sent).toHaveLength(2);
});

it("respects withdrawal after batch claim before that message dispatches", async () => {
  const f = await setup();
  const second = await t.call(f.cookie, "POST", "/comms/queue", { event: "token", channel: "sms", to: "9123456780", params: { token: "withdrawn" } });
  f.sms.send = async m => {
    expect((await t.call(f.cookie, "PUT", "/comms/consents", { contact: "9123456780", channel: "sms", optedOut: true })).status).toBe(200);
    return DemoSender.prototype.send.call(f.sms, m);
  };
  expect(await processOutbox(t.appDb.db, f.tenantId, f.senders)).toMatchObject({ sent: 1, skipped: 1 });
  const skipped = await withTenant(t.appDb.db, f.tenantId, async tx => (await tx.select().from(tables.commOutbox).where(eq(tables.commOutbox.id, second.body.id)))[0]);
  expect(skipped).toMatchObject({ status: "skipped", error: "opted_out" });
  expect(f.sms.sent).toHaveLength(1);
});
