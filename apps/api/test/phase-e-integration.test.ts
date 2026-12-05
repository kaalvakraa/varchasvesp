import { createHmac, randomInt } from "node:crypto";
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import { businessDate } from "@varchasv/domain";
import { ocr } from "../src/integrations/ocr.js";
import { transcriber } from "../src/integrations/transcription.js";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string, other: string, buyerId: string, itemId: string;
const phone = "9812345692";

beforeAll(async () => {
  t = await testApp();
  const first = await t.signup("phase-e-a");
  const second = await t.signup("phase-e-b");
  expect(first.status).toBe(201);
  expect(second.status).toBe(201);
  owner = first.cookie;
  other = second.cookie;
  const groups = await t.call(owner, "GET", "/accounts/groups");
  const debtor = groups.body.find((group: { key: string }) => group.key === "sundry_debtors");
  const buyer = await t.call(owner, "POST", "/accounts", { name: "Phase E Buyer", stateCode: "27", groupId: debtor.id, phone });
  const setup = await t.call(owner, "GET", "/inventory/setup");
  const uom = setup.body.uoms.find((u: { code: string }) => u.code === "PCS");
  const item = await t.call(owner, "POST", "/items", { name: "Phase E Blue Polo M", sku: "PE-POLO-BLUE-M", saleRate: "100", gstRate: "5", uomId: uom.id });
  expect(buyer.status).toBe(201);
  expect(item.status).toBe(201);
  buyerId = buyer.body.id;
  itemId = item.body.id;
});

afterAll(async () => t?.close());

it("reviews a parsed sales order under the right tenant and links one saved order even when staff submit twice", async () => {
  const sample = await t.call(owner, "POST", "/comms/inbound/simulate", { from: phone, text: "Send 2 pcs PE-POLO-BLUE-M" });
  expect(sample.status).toBe(201);
  const input = { inboundId: sample.body.id, customerId: buyerId, date: businessDate(), lines: [{ itemId, qty: "2", rate: "100" }] };
  const draftPath = `/comms/inbound/${sample.body.id}/order-draft`;
  expect((await t.call(other, "GET", draftPath)).status).toBe(404);
  expect((await t.call(owner, "GET", draftPath)).body).toMatchObject({ customerId: buyerId, lines: [{ itemId, qty: "2" }], unmatched: [] });
  const before = await t.call(owner, "GET", "/comms/inbound");
  expect(before.body.find((message: { id: string }) => message.id === sample.body.id)).toMatchObject({ status: "new", orderId: null });
  const saves = await Promise.all([t.call(owner, "POST", "/sales-orders", input), t.call(owner, "POST", "/sales-orders", input)]);
  expect(saves.map((result) => result.status)).toEqual([201, 201]);
  expect(saves[0]!.body.id).toBeTruthy();
  expect(saves[0]!.body.id).toBe(saves[1]!.body.id);
  expect(saves.every((result) => result.body.status === "draft")).toBe(true);
  const orderId = saves[0]!.body.id;
  const order = await t.call(owner, "GET", `/sales-orders/${orderId}`);
  expect(order.body.status).toBe("draft");
  const lines = [{ itemId, qty: "1", rate: "100", orderLineId: order.body.lines[0].id }];
  const invoice = await t.call(owner, "POST", "/sales-invoices", { customerId: buyerId, orderId, date: businessDate(), lines });
  expect(invoice.status).toBe(409);
  expect((await t.call(other, "POST", `/sales-orders/${orderId}/approve`, {})).status).toBe(404);
  expect((await t.call(owner, "POST", `/sales-orders/${orderId}/approve`, {})).status).toBe(200);
  expect((await t.call(owner, "GET", `/sales-orders/${orderId}`)).body.status).toBe("open");
  const inbox = await t.call(owner, "GET", "/comms/inbound");
  expect(inbox.body.find((message: { id: string }) => message.id === sample.body.id)).toMatchObject({ status: "ordered", orderId: saves[0]!.body.id });
});

it("revokes consent only for the business addressed by the signed WhatsApp STOP and deduplicates callback delivery", async () => {
  const phoneId = String(randomInt(10_000_000_000, 90_000_000_000));
  expect((await t.call(owner, "PUT", "/comms/settings", { whatsappPhoneId: phoneId })).status).toBe(200);
  expect((await t.call(other, "PUT", "/comms/settings", { whatsappPhoneId: String(Number(phoneId) + 1) })).status).toBe(200);
  for (const cookie of [owner, other]) {
    expect((await t.call(cookie, "PUT", "/comms/consents", { channel: "whatsapp", contact: phone, optInCategories: ["payment_reminder", "promotion"] })).status).toBe(200);
  }
  const secret = "phase-e-signature-test-key";
  const saved = process.env.WHATSAPP_APP_SECRET;
  process.env.WHATSAPP_APP_SECRET = secret;
  try {
    const payload = JSON.stringify({ entry: [{ changes: [{ value: {
      metadata: { phone_number_id: phoneId },
      messages: [{ id: "wamid.phase-e-stop", from: `91${phone}`, type: "text", timestamp: String(Math.floor(Date.now() / 1000)), text: { body: "STOP" } }],
    } }] }] });
    const signature = createHmac("sha256", secret).update(payload).digest("hex");
    const webhook = () => t.app.inject({ method: "POST", url: "/webhooks/whatsapp", payload, headers: { "content-type": "application/json", "x-hub-signature-256": `sha256=${signature}` } });
    expect((await webhook()).json()).toMatchObject({ optedOut: 1 });
    expect((await webhook()).json()).toMatchObject({ optedOut: 0 });
    expect((await t.call(owner, "GET", "/comms/consents")).body).toContainEqual(expect.objectContaining({ optedOut: true, optInCategories: [] }));
    expect((await t.call(other, "GET", "/comms/consents")).body).toContainEqual(expect.objectContaining({ optedOut: false, optInCategories: ["payment_reminder", "promotion"] }));
  } finally {
    if (saved === undefined) delete process.env.WHATSAPP_APP_SECRET;
    else process.env.WHATSAPP_APP_SECRET = saved;
  }
});

it.each([
  { kind: "image", action: "ocr", recognizer: ocr, contentType: "image/png", name: "order.png", base64: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9WlER8AAAAAASUVORK5CYII=", qty: "3" },
  { kind: "audio", action: "transcribe", recognizer: transcriber, contentType: "audio/mpeg", name: "order.mp3", base64: "SUQzBAAAAAAAAA==", qty: "5" },
])("stores a $kind attachment and parses the reviewed provider transcript into a draft", async ({ kind, action, recognizer, contentType, name, base64, qty }) => {
  const sample = await t.call(owner, "POST", "/comms/inbound/simulate", { from: phone, kind, text: "Please see attached." });
  expect(sample.status).toBe(201);
  const path = `/comms/inbound/${sample.body.id}`;
  const upload = await t.call(owner, "POST", `${path}/file`, { name, contentType, base64 });
  expect(upload.status).toBe(201);
  const original = await t.app.inject({ method: "GET", url: `${path}/file`, headers: { cookie: owner } });
  expect(original.statusCode).toBe(200);
  expect(original.rawPayload.toString("base64")).toBe(base64);
  expect((await t.call(other, "POST", `${path}/${action}`, {})).status).toBe(404);
  expect((await t.call(owner, "GET", `${path}/order-draft`)).status).toBe(400);

  const transcript = `Send ${qty} pcs PE-POLO-BLUE-M`;
  const read = vi.spyOn(recognizer, "read").mockResolvedValueOnce(null).mockResolvedValueOnce(transcript);
  try {
    expect((await t.call(owner, "POST", `${path}/${action}`, {})).body).toEqual({ text: null });
    expect((await t.call(owner, "POST", `${path}/${action}`, {})).body).toEqual({ text: transcript });
    expect(read).toHaveBeenCalledWith(expect.objectContaining({ contentType, data: Buffer.from(base64, "base64") }));
    expect((await t.call(owner, "GET", `${path}/order-draft`)).status).toBe(400);
    expect((await t.call(owner, "PUT", `${path}/transcript`, { text: transcript })).status).toBe(200);
    expect((await t.call(owner, "GET", `${path}/order-draft`)).body).toMatchObject({
      customerId: buyerId,
      lines: [{ itemId, qty }],
      unmatched: [],
    });
  } finally {
    read.mockRestore();
  }
});

it("quotes the customer's configured list price and eligible scheme before tax", async () => {
  const list = await t.call(owner, "POST", "/price-lists", { name: "Phase E wholesale prices", discountPct: "20" });
  expect(list.status).toBe(201);
  const groups = await t.call(owner, "GET", "/accounts/groups");
  const debtor = groups.body.find((group: { key: string }) => group.key === "sundry_debtors");
  const customer = await t.call(owner, "POST", "/accounts", {
    name: "Phase E Wholesale Buyer", stateCode: "27", groupId: debtor.id, phone: "9812345693", priceListId: list.body.id,
  });
  expect(customer.status).toBe(201);
  const scheme = await t.call(owner, "POST", "/schemes", {
    name: "Phase E wholesale offer", kind: "percent", pct: "10", scope: { itemIds: [itemId] },
  });
  expect(scheme.status).toBe(201);
  const approvalOnly = await t.call(owner, "POST", "/schemes", {
    name: "Phase E confirmation offer", kind: "percent", pct: "50", confirmBeforeApply: true, scope: { itemIds: [itemId] },
  });
  expect(approvalOnly.status).toBe(201);
  const assistant = await t.call(owner, "POST", "/assistant/ask", {
    messages: [{ role: "user", content: "Price PE-POLO-BLUE-M for Phase E Wholesale Buyer" }],
  });
  expect(assistant.status).toBe(200);
  expect(assistant.body.answer).toContain("72.00");
  const enquiry = await t.call(owner, "POST", "/comms/inbound/simulate", { from: "9812345693", text: "price PE-POLO-BLUE-M" });
  expect(enquiry.status).toBe(201);
  const inbox = await t.call(owner, "GET", "/comms/inbound");
  expect(inbox.body.find((message: { id: string }) => message.id === enquiry.body.id).parsed.reply).toContain("72.00");
  const intake = await t.call(owner, "POST", "/comms/inbound/simulate", { from: "9812345693", text: "Send 2 pcs PE-POLO-BLUE-M" });
  expect(intake.status).toBe(201);
  const draft = await t.call(owner, "GET", `/comms/inbound/${intake.body.id}/order-draft`);
  expect(draft.body.lines).toEqual([{ itemId, qty: "2", rate: "80", discount: "16.00" }]);
});
