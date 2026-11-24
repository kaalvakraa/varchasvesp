import {afterAll, beforeAll, expect, it} from "vitest";
import {businessDate} from "@varchasv/domain";
import {withTenant} from "@varchasv/db";
import {assertActorStockWarehouses} from "../src/lib/warehouse-policy.js";
import {testApp} from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>, owner: string, clerk: string;
const ids: Record<string, string> = {};
const date = businessDate();
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("virtualscope")).cookie;
  const setup = await get(owner, "/inventory/setup");
  for (const key of ["a", "b"]) ids[key] = (await post(owner, "/warehouses", {name: `Store ${key}`})).body.id;
  ids.item = (await post(owner, "/items", {name: "Scoped garment", uomId: setup.uoms[0].id, gstRate: "5", saleRate: "100"})).body.id;
  expect((await post(owner, "/stock-journals", {kind: "opening", lines: [ids.a, ids.b].map(warehouseId => ({itemId: ids.item, warehouseId, qty: "50", rate: "50"}))})).status).toBe(201);
  const groups = await get(owner, "/accounts/groups");
  ids.worker = (await post(owner, "/accounts", {name: "Shared job worker", groupId: groups.find((g: {key: string}) => g.key === "sundry_creditors").id})).body.id;
  const role = await post(owner, "/roles", {name: "Store supervisor", permissions: ["sales.view", "sales.create", "sales.edit", "inventory.view", "inventory.create", "inventory.cancel"]});
  const invite = await post(owner, "/invitations", {email: `virtual-${t.run}@test.varchasv.in`, roleId: role.body.id});
  clerk = (await post("", "/invitations/accept", {token: invite.body.inviteUrl.split("/invite/")[1], name: "Scoped supervisor", password: "ledger-balanced-1"})).cookie!;
  const member = (await get(owner, "/members")).find((m: {name: string}) => m.name === "Scoped supervisor");
  expect((await t.call(owner, "PATCH", `/members/${member.id}`, {warehouseScope: [ids.a]})).status).toBe(200);
});
afterAll(async () => {if (t) await t.close();});

it("allows approval issue and return for the source store, while rejecting another store's memo", async () => {
  const issue = (cookie: string, warehouseId: string) => post(cookie, "/approval-memos", {warehouseId, date, customerName: "Trial customer", lines: [{itemId: ids.item, qty: "2"}]});
  const ours = await issue(clerk, ids.a);
  expect(ours.status, JSON.stringify(ours.body)).toBe(201);
  const ourMemo = await get(clerk, `/approval-memos/${ours.body.memo.id}`);
  expect((await post(clerk, `/approval-memos/${ourMemo.id}/return`, {date, lines: [{lineId: ourMemo.lines[0].id, qty: "1"}]})).status).toBe(200);
  const theirs = await issue(owner, ids.b);
  const theirMemo = await get(owner, `/approval-memos/${theirs.body.memo.id}`);
  expect((await post(clerk, `/approval-memos/${theirMemo.id}/return`, {date, lines: [{lineId: theirMemo.lines[0].id, qty: "1"}]})).body.error).toBe("outside_store_scope");
  expect((await t.call(clerk, "GET", `/approval-memos/${theirMemo.id}`)).body.error).toBe("outside_store_scope");
  expect((await get(clerk, "/approval-memos")).some((m: {id: string}) => m.id === theirMemo.id)).toBe(false);
});

it("allows job-work receipt and cancellation only for scoped originating stores", async () => {
  const send = (cookie: string, fromWarehouseId: string) => post(cookie, "/job-work/send", {date, jobWorkerId: ids.worker, fromWarehouseId, lines: [{itemId: ids.item, qty: "4"}]});
  const ours = await send(clerk, ids.a);
  expect(ours.status, JSON.stringify(ours.body)).toBe(201);
  const receipt = (sentChallanId: string) => post(clerk, "/job-work/receive", {date, sentChallanId, toWarehouseId: ids.a, consumed: [{itemId: ids.item, qty: "1"}], received: [{itemId: ids.item, qty: "1"}]});
  const back = await receipt(ours.body.challan.id);
  expect(back.status, JSON.stringify(back.body)).toBe(201);
  expect((await post(clerk, `/job-work/${back.body.challan.id}/cancel`, {reason: "Correct receipt"})).status).toBe(200);
  expect((await post(clerk, `/job-work/${ours.body.challan.id}/cancel`, {reason: "Correct dispatch"})).status).toBe(200);
  const theirs = await send(owner, ids.b);
  expect(theirs.status).toBe(201);
  expect((await receipt(theirs.body.challan.id)).body.error).toBe("outside_store_scope");
  expect((await post(clerk, `/job-work/${theirs.body.challan.id}/cancel`, {reason: "Not authorized"})).body.error).toBe("outside_store_scope");
  expect((await get(clerk, "/job-work")).some((c: {id: string}) => c.id === theirs.body.challan.id)).toBe(false);
  const crossStore = await send(owner, ids.a);
  expect(crossStore.status).toBe(201);
  const receivedElsewhere = await post(owner, "/job-work/receive", {date, sentChallanId: crossStore.body.challan.id, toWarehouseId: ids.b, received: [{itemId: ids.item, qty: "1"}], consumed: [{itemId: ids.item, qty: "1"}]});
  expect(receivedElsewhere.status).toBe(201);
  expect((await get(clerk, "/job-work")).some((c: {id: string}) => c.id === receivedElsewhere.body.challan.id)).toBe(false);
});

it("does not grant general stock-journal access to internal holding warehouses", async () => {
  const virtual = (await get(owner, "/inventory/setup")).warehouses.filter((w: {inTransit: boolean; jobWorkerId: string | null}) => w.inTransit || w.jobWorkerId);
  expect(virtual.length).toBeGreaterThan(0);
  const identity = await get(clerk, "/auth/me");
  const companyId = (await get(owner, "/companies"))[0].id;
  for (const warehouse of virtual) {
    expect((await post(clerk, "/stock-journals", {kind: "opening", lines: [{itemId: ids.item, warehouseId: warehouse.id, qty: "1", rate: "50"}]})).body.error).toBe("outside_store_scope");
    // The transaction boundary must also reject a caller bypassing the HTTP guard.
    await expect(withTenant(t.appDb.db, identity.tenantId, tx => assertActorStockWarehouses(tx, {userId: identity.user.id}, companyId, "stock_journal", "00000000-0000-4000-8000-000000000000", [ids.a!, warehouse.id]))).rejects.toMatchObject({code: "outside_store_scope"});
  }
});
