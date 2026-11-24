import {it, expect} from "vitest";
import {testApp} from "./helpers.js";

it("replays an offline invoice atomically and rejects changed content for the same key", async () => {
  const t = await testApp();
  try {
    const cookie = (await t.signup("sales-replay")).cookie;
    const call = (method: string, url: string, payload?: unknown) => t.call(cookie, method, url, payload);
    const groups = (await call("GET", "/accounts/groups")).body;
    const customer = (await call("POST", "/accounts", {name: "Replay customer", groupId: groups.find((g: {key: string}) => g.key === "sundry_debtors").id, stateCode: "27"})).body.id;
    const setup = (await call("GET", "/inventory/setup")).body;
    const item = (await call("POST", "/items", {name: "Replay service", kind: "service", uomId: setup.uoms[0].id, gstRate: "5", hsn: "998313", saleRate: "100"})).body.id;
    const body = {requestKey: "device-A-saved-1", customerId: customer, date: "2026-11-20", lines: [{itemId: item, qty: "1", rate: "100"}]};
    const [a, b] = await Promise.all([call("POST", "/sales-invoices", body), call("POST", "/sales-invoices", body)]);
    expect([a.status, b.status], JSON.stringify([a.body,b.body])).toEqual([201, 201]);
    expect(a.body.id).toBe(b.body.id);
    const changed = await call("POST", "/sales-invoices", {...body, lines: [{itemId: item, qty: "2", rate: "100"}]});
    expect(changed).toMatchObject({status: 409, body: {error: "idempotency_conflict"}});
    const invoices = (await call("GET", "/sales-invoices")).body;
    expect(invoices).toHaveLength(1);
  } finally {await t.close();}
});
