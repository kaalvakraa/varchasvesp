import { afterAll, beforeAll, expect, it } from "vitest";
import { eq, sql } from "drizzle-orm";
import { tables, withTenant } from "@varchasv/db";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
beforeAll(async () => { t = await testApp(); });
afterAll(async () => { await t?.close(); });
async function fixture() {
  const signup = await t.signup(`bill-replay-${Math.random().toString(36).slice(2, 8)}`);
  const tenantId = signup.body.tenantId as string;
  const cookie = signup.cookie;
  const call = (method: string, path: string, payload?: unknown) => t.call(cookie, method, path, payload);
  const groups = (await call("GET", "/accounts/groups")).body;
  const partyId = (await call("POST", "/accounts", { name: "Replay customer", groupId: groups.find((g: {key: string}) => g.key === "sundry_debtors").id })).body.id;
  const accounts = (await call("GET", "/accounts")).body;
  const cash = accounts.find((a: {key: string}) => a.key === "cash").id;
  const sales = accounts.find((a: {key: string}) => a.key === "sales").id;
  const bill = await call("POST", "/vouchers", {type: "journal", date: "2026-09-10", lines: [{accountId: partyId, debit: "100"}, {accountId: sales, credit: "100"}]});
  expect(bill.status).toBe(201);
  const payload = {kind: "receivable", partyId, accountId: cash, date: "2026-09-11", amount: "100", clientId: crypto.randomUUID(), allocations: [{billVoucherId: bill.body.id, amount: "100"}]};
  const evidence = (voucherId: string) => withTenant(t.appDb.db, tenantId, async tx => ({
    allocations: await tx.select().from(tables.billAllocations).where(eq(tables.billAllocations.voucherId, voucherId)),
    entries: await tx.select().from(tables.glEntries).where(eq(tables.glEntries.voucherId, voucherId)),
    vouchers: await tx.select().from(tables.vouchers).where(eq(tables.vouchers.clientId, payload.clientId)),
  }));
  return {call, payload, evidence, tenantId};
}

it("replays the full receipt after its bill has been completely settled", async () => {
  const f = await fixture();
  const first = await f.call("POST", "/bill-receipts", f.payload);
  expect(first.status).toBe(201);
  const replay = await f.call("POST", "/bill-receipts", f.payload);
  expect(replay.status).toBe(201);
  expect(replay.body).toEqual(first.body);
  const evidence = await f.evidence(first.body.voucher.id);
  expect(evidence.allocations).toHaveLength(1);
  expect(evidence.entries).toHaveLength(2);
  expect(evidence.vouchers).toHaveLength(1);
});

it("rejects changed allocation meaning even when generated GL lines are identical", async () => {
  const f = await fixture();
  const first = await f.call("POST", "/bill-receipts", f.payload);
  expect(first.status).toBe(201);
  const changed = await f.call("POST", "/bill-receipts", {...f.payload, allocations: []});
  expect(changed.status).toBe(409);
  expect(changed.body.error).toBe("idempotency_conflict");
  expect((await f.evidence(first.body.voucher.id)).allocations).toHaveLength(1);
});

it("commits one voucher and allocation for simultaneous duplicate receipt requests", async () => {
  const f = await fixture();
  const results = await Promise.all([f.call("POST", "/bill-receipts", f.payload), f.call("POST", "/bill-receipts", f.payload)]);
  expect(results.map(r => r.status)).toEqual([201, 201]);
  expect(results[0]!.body).toEqual(results[1]!.body);
  const evidence = await f.evidence(results[0]!.body.voucher.id);
  expect(evidence.allocations).toHaveLength(1);
  expect(evidence.entries).toHaveLength(2);
  expect(evidence.vouchers).toHaveLength(1);
});

it("recovers an older receipt only when its persisted allocations agree", async () => {
  const f = await fixture();
  const first = await f.call("POST", "/bill-receipts", f.payload);
  expect(first.status).toBe(201);
  // Simulate the installed database's receipts predating durable mutation receipts.
  await t.ownerDb.db.execute(sql`delete from mutation_receipts where tenant_id=${f.tenantId}::uuid and scope='bill-receipt' and request_key=${f.payload.clientId}`);
  const changed = await f.call("POST", "/bill-receipts", {...f.payload, allocations: []});
  expect(changed.status).toBe(409);
  expect(changed.body.error).toBe("idempotency_conflict");
  const replay = await f.call("POST", "/bill-receipts", f.payload);
  expect(replay.status).toBe(201);
  expect(replay.body).toEqual(first.body);
  expect((await f.evidence(first.body.voucher.id)).allocations).toHaveLength(1);
});

it("does not allow another actor to claim the original receipt key", async () => {
  const f = await fixture();
  const first = await f.call("POST", "/bill-receipts", f.payload);
  expect(first.status).toBe(201);
  const role = await f.call("POST", "/roles", {name: "Receipt clerk", permissions: ["accounts.view", "accounts.create"]});
  const invite = await f.call("POST", "/invitations", {email: `receipt-clerk-${crypto.randomUUID()}@test.varchasv.in`, roleId: role.body.id});
  const clerk = await t.call("", "POST", "/invitations/accept", {token: invite.body.inviteUrl.split("/invite/")[1], name: "Receipt clerk", password: "ledger-balanced-1"});
  const other = await t.call(clerk.cookie, "POST", "/bill-receipts", f.payload);
  expect(other.status).toBe(409);
  expect(other.body.error).toBe("replay_payload_mismatch");
  expect((await f.evidence(first.body.voucher.id)).vouchers).toHaveLength(1);
});

it("does not allocate the same remaining bill twice across different simultaneous receipt keys", async () => {
  const f = await fixture();
  const results = await Promise.all([
    f.call("POST", "/bill-receipts", f.payload),
    f.call("POST", "/bill-receipts", {...f.payload, clientId: crypto.randomUUID()}),
  ]);
  expect(results.map(r => r.status).sort()).toEqual([201, 400]);
  expect(results.find(r => r.status === 400)!.body.error).toBe("bill_not_open");
});
