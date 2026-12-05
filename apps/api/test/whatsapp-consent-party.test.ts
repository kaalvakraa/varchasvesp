import { expect, it } from "vitest";
import { testApp } from "./helpers.js";

it("does not transfer a WhatsApp marketing grant when a number is reassigned", async () => {
  const t = await testApp();
  try {
    const { cookie } = await t.signup("consent-reassignment");
    const groups = (await t.call(cookie, "GET", "/accounts/groups")).body;
    const groupId = groups.find((group: { key: string }) => group.key === "sundry_debtors").id;
    const phone = "9812345676";
    const first = await t.call(cookie, "POST", "/accounts", { name: "Previous holder", groupId, phone });
    const second = await t.call(cookie, "POST", "/accounts", { name: "New holder", groupId, phone: "9812345675" });
    expect([first.status, second.status]).toEqual([201, 201]);
    const grant = await t.call(cookie, "PUT", "/comms/consents", { channel: "whatsapp", contact: phone, optInCategories: ["promotion"] });
    expect(grant.status).toBe(200);
    const broadcast = (campaign: string, accountId: string) => t.call(cookie, "POST", "/comms/broadcast", {
      channel: "whatsapp", campaign, accountIds: [accountId], params: { offer: "Test offer" },
    });
    expect((await broadcast("prior-holder", first.body.id)).body).toMatchObject({ queued: 1 });
    expect((await t.call(cookie, "PATCH", `/accounts/${first.body.id}`, { phone: "9812345674" })).status).toBe(200);
    expect((await t.call(cookie, "PATCH", `/accounts/${second.body.id}`, { phone })).status).toBe(200);
    expect((await broadcast("new-holder", second.body.id)).body).toMatchObject({ queued: 0, skippedNoConsent: 1 });
    expect((await t.call(cookie, "PUT", "/comms/consents", { channel: "whatsapp", contact: phone, accountId: second.body.id, optInCategories: ["promotion"] })).status).toBe(200);
    expect((await broadcast("new-consent", second.body.id)).body).toMatchObject({ queued: 1 });
    expect((await t.call(cookie, "PUT", "/comms/consents", { channel: "whatsapp", contact: phone, optedOut: true })).status).toBe(200);
    expect((await broadcast("after-stop", second.body.id)).body).toMatchObject({ queued: 0, skippedNoConsent: 1 });
  } finally {
    await t.close();
  }
});


it("shows a suppressed reply in the new inbox and allows a manual retry", async () => {
  const t = await testApp();
  try {
    const { cookie } = await t.signup("reply-retry");
    const phone = "9812345673";
    const message = await t.call(cookie, "POST", "/comms/inbound/simulate", { from: phone, text: "Hello" });
    expect(message.status).toBe(201);
    const replyPath = `/comms/inbound/${message.body.id}/reply`;
    const first = await t.call(cookie, "POST", replyPath, { text: "First reply" });
    expect(first.status).toBe(200);
    const suppress = (optedOut: boolean) => t.call(cookie, "PUT", "/comms/consents", { channel: "whatsapp", contact: phone, optedOut });
    expect((await suppress(true)).status).toBe(200);
    const processed = await t.call(cookie, "POST", "/comms/process", {});
    expect(processed.body).toMatchObject({ skipped: 1 });
    const inbox = await t.call(cookie, "GET", "/comms/inbound?status=new");
    expect(inbox.body).toContainEqual(expect.objectContaining({ id: message.body.id, status: "new", replied: false }));
    expect((await suppress(false)).status).toBe(200);
    const retry = await t.call(cookie, "POST", replyPath, { text: "Second reply" });
    expect(retry.status).toBe(200);
    expect(retry.body.outboxId).not.toBe(first.body.outboxId);
    expect((await t.call(cookie, "POST", replyPath, { text: "Duplicate" })).status).toBe(409);
  } finally {
    await t.close();
  }
});
