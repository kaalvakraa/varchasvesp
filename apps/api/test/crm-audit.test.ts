import { afterAll, beforeAll, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Module 12 audit: lead input checks, and the two CRM routes with no test until now (QA-12: CRM-001 /comms/meta, CRM-019 /crm/messaging).
let t: Awaited<ReturnType<typeof testApp>>;
beforeAll(async () => { t = await testApp(); });
afterAll(async () => { await t?.close(); });

it("refuses a second open lead with the same phone or GSTIN unless asked to keep both", async () => {
  const s = await t.signup("crm-dup-" + Math.random().toString(36).slice(2, 8));
  const post = (body: object) => t.call(s.cookie, "POST", "/crm/leads", body);
  const first = await post({ name: "Ritu Jain", phone: "98765 43210", gstin: "18AAGCB7383J1Z7" });
  expect(first.status).toBe(201);
  expect(first.body.stateCode).toBe("18");
  // The same mobile written another way, and the same GSTIN in lower case, are the same buyer.
  expect((await post({ name: "R. Jain", phone: "+91-9876543210" })).body.error).toBe("duplicate_lead");
  expect((await post({ name: "Jain Traders", gstin: "18aagcb7383j1z7" })).body.error).toBe("duplicate_lead");
  const kept = await post({ name: "R. Jain", phone: "+91-9876543210", allowDuplicate: true });
  expect(kept.status).toBe(201);
  expect(kept.body.code).not.toBe(first.body.code);
  // Editing a lead to take another open lead's phone is caught too; editing other fields of a lead that shares one is not.
  const other = (await post({ name: "Amit Shah", phone: "9123456780" })).body;
  expect((await t.call(s.cookie, "PUT", `/crm/leads/${other.id}`, { name: "Amit Shah", phone: "9876543210" })).body.error).toBe("duplicate_lead");
  expect((await t.call(s.cookie, "PUT", `/crm/leads/${kept.body.id}`, { name: "Ritu J.", phone: "+91-9876543210" })).status).toBe(200);
  // Once a lead is lost, the same phone can start a new one.
  expect((await t.call(s.cookie, "POST", `/crm/leads/${first.body.id}/stage`, { stage: "lost", lostReason: "bought elsewhere" })).status).toBe(200);
  expect((await t.call(s.cookie, "POST", `/crm/leads/${kept.body.id}/stage`, { stage: "lost", lostReason: "same buyer" })).status).toBe(200);
  expect((await post({ name: "Ritu Jain", phone: "9876543210" })).status).toBe(201);
});

it("refuses a state that does not match the GSTIN", async () => {
  const s = await t.signup("crm-state-" + Math.random().toString(36).slice(2, 8));
  const r = await t.call(s.cookie, "POST", "/crm/leads", { name: "Bora Stores", gstin: "18AAGCB7383J1Z7", stateCode: "24" });
  expect(r.status).toBe(400);
  expect(r.body.error).toBe("gstin_state_mismatch");
  expect((await t.call(s.cookie, "POST", "/crm/leads", { name: "Bora Stores", gstin: "18AAGCB7383J1Z7", stateCode: "18" })).status).toBe(201);
});

it("answers the communications meta and messaging routes (CRM-001, CRM-019)", async () => {
  const s = await t.signup("crm-meta-" + Math.random().toString(36).slice(2, 8));
  const meta = await t.call(s.cookie, "GET", "/comms/meta");
  expect(meta.status).toBe(200);
  expect(meta.body.channels).toEqual(expect.arrayContaining(["whatsapp", "sms", "email"]));
  expect(meta.body.events).toEqual(expect.arrayContaining(["payment_reminder", "token"]));
  expect(meta.body.consentCategories.length).toBeGreaterThan(0);
  const messaging = await t.call(s.cookie, "GET", "/crm/messaging");
  expect(messaging.status).toBe(200);
  expect(typeof messaging.body.provider).toBe("string");
  expect((await t.call("", "GET", "/comms/meta")).status).toBe(401);
  expect((await t.call("", "GET", "/crm/messaging")).status).toBe(401);
});
