import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { tables, withTenant } from "@varchasv/db";
import { eq } from "drizzle-orm";
import { testApp } from "./helpers.js";
import { DemoSender } from "../src/integrations/channels.js";
import { WhatsAppCloud } from "../src/integrations/messaging.js";
import { LogMailer } from "../src/lib/mailer.js";
import { processOutbox } from "../src/services/comms.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let tenantId: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);
const tokenOf = (body: string) => /\/b\/([A-Za-z0-9_-]+)/.exec(body)?.[1] ?? "";
const open = (token: string) => t.call("", "GET", `/public/documents/${token}`);

beforeAll(async () => {
  t = await testApp();
  const signup = await t.signup("wa", { gstin: "27AAPFU0939F1ZV" });
  c = signup.cookie;
  tenantId = signup.body.tenantId;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
  id.gupta = (await post("/accounts", { name: "Gupta Stores", groupId: debtors, stateCode: "27", phone: "9812345678" })).body.id;
  id.mehta = (await post("/accounts", { name: "Mehta Garments", groupId: debtors, stateCode: "27" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.shirt = (await post("/items", { name: "Cotton shirt", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, gstRate: "5", hsn: "6205", saleRate: "800", purchaseRate: "450" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.shirt, warehouseId: id.main, qty: "50", rate: "450" }] });
  id.t1 = (await post("/pos/terminals", { name: "Front counter" })).body.id;
  await post("/pos/sessions", { terminalId: id.t1, openingCash: "500" });
});
afterAll(() => t.close());

describe("bills on WhatsApp", () => {
  it("sends the counter bill by itself when switched on, with a link that opens without signing in", async () => {
    await put("/pos/settings", { autoSendBill: true });
    const r = await post("/pos/bills", { terminalId: id.t1, customerPhone: "9876543210", customerName: "Asha", lines: [{ itemId: id.shirt, qty: "1" }], payments: [{ mode: "cash", amount: "800" }] });
    expect(r.status).toBe(201);
    expect(r.body.autoSent).toBe("sent");
    const log = await get("/messages");
    expect(log.counts.sent).toBe(1);
    expect(log.messages[0]).toMatchObject({ to: "919876543210", template: "bill_share", status: "sent" });
    expect(log.messages[0].body).toContain(`Your bill ${r.body.number} for ₹800.00 is here:`);
    const doc = await open(tokenOf(log.messages[0].body));
    expect(doc.status).toBe(200);
    expect(doc.body).toMatchObject({ kind: "pos_bill", bill: { number: r.body.number, total: "800.00", customerName: "Asha" } });
    expect(doc.body.bill.overrides).toBeUndefined();
    expect(doc.body.bill.lines[0].salesmanId).toBeUndefined();
  });

  it("leaves a bill without a mobile alone, and sends one when asked", async () => {
    const r = await post("/pos/bills", { terminalId: id.t1, lines: [{ itemId: id.shirt, qty: "1" }], payments: [{ mode: "upi", amount: "800" }] });
    expect(r.body.autoSent).toBeNull();
    expect((await post(`/pos/bills/${r.body.id}/send`, {})).body.error).toBe("invalid_phone");
    const sent = await post(`/pos/bills/${r.body.id}/send`, { phone: "9123456780" });
    expect(sent.status).toBe(201);
    expect(sent.body).toMatchObject({ to: "919123456780", status: "sent" });
    expect(sent.body.body).toContain("Dear Customer, thank you for shopping at");
  });

  it("sends a tax invoice to the customer's mobile", async () => {
    id.inv = (await post("/sales-invoices", { customerId: id.gupta, date: "2026-09-10", lines: [{ itemId: id.shirt, qty: "5", rate: "800" }] })).body.id;
    expect((await post(`/sales-invoices/${id.inv}/send`, { phone: "9123456780" })).body.error).toBe("invoice_recipient_mismatch");
    const [r, repeated] = await Promise.all([post(`/sales-invoices/${id.inv}/send`, {}), post(`/sales-invoices/${id.inv}/send`, {})]);
    expect(r.status).toBe(201);
    expect(r.body.status).toBe("queued");
    expect(repeated.body.id).toBe(r.body.id);
    expect(r.body.body).toMatch(/^Dear Gupta Stores, invoice INV\/\S+ dated 2026-09-10 for ₹4,200\.00 from /);
    const doc = await open(tokenOf(r.body.body));
    expect(doc.body).toMatchObject({ kind: "invoice", invoice: { id: id.inv, customerName: "Gupta Stores", total: "4200.00" } });
    expect(doc.body.invoice.lines).toHaveLength(1);
    await post("/comms/process", {});
    const [history] = (await get(`/crm/customers/${id.gupta}`)).messages;
    expect(history).toMatchObject({ status: "sent", invoiceId: id.inv });
    expect(history.body).not.toContain(tokenOf(r.body.body));
  });
});

describe("payment reminders", () => {
  it("reminds every customer with overdue bills, with a statement link, and lists who has no mobile", async () => {
    await post("/sales-invoices", { customerId: id.mehta, date: "2026-09-12", lines: [{ itemId: id.shirt, qty: "2", rate: "800" }] });
    const r = await post("/reminders/payments", { overdueOnly: true, date: "2026-10-20" });
    expect(r.status).toBe(201);
    expect(r.body.sent).toEqual([expect.objectContaining({ partyId: id.gupta, status: "sent" })]);
    expect(r.body.skipped).toEqual([{ partyId: id.mehta, name: "Mehta Garments", reason: "no_phone" }]);
    const msg = (await get(`/messages?accountId=${id.gupta}`)).messages[0];
    expect(msg.template).toBe("payment_reminder_link");
    expect(msg.body).toContain("₹4,200.00 is outstanding on your account with");
    expect(msg.body).toContain("of which ₹4,200.00 is overdue");
    const doc = await open(tokenOf(msg.body));
    expect(doc.body).toMatchObject({ kind: "statement", statement: { customer: { name: "Gupta Stores" }, balance: "4200.00" } });
    expect(doc.body.statement.openItems).toEqual([expect.objectContaining({ amount: "4200.00", date: "2026-09-10" })]);
  });

  it("skips a customer asked for who owes nothing", async () => {
    await post("/vouchers", { type: "receipt", date: "2026-10-21", lines: [{ accountId: (await get("/accounts")).find((a: { key: string | null }) => a.key === "cash").id, debit: "4200" }, { accountId: id.gupta, credit: "4200" }] });
    const r = await post("/reminders/payments", { accountIds: [id.gupta], date: "2026-10-22" });
    expect(r.body).toEqual({ sent: [], skipped: [{ partyId: id.gupta, name: "", reason: "nothing_outstanding" }] });
  });
});

describe("shared links", () => {
  it("revokes the invoice link and skips a queued notice when the invoice is cancelled", async () => {
    const invoice = await post("/sales-invoices", { customerId: id.gupta, date: "2026-09-13", lines: [{ itemId: id.shirt, qty: "1", rate: "800" }] });
    expect(invoice.status).toBe(201);
    const invoiceId = invoice.body.id;
    const notice = await post(`/sales-invoices/${invoiceId}/send`, {});
    const token = tokenOf(notice.body.body);
    expect((await open(token)).status).toBe(200);
    expect((await post(`/sales-invoices/${invoiceId}/cancel`, { reason: "Cancelled before dispatch" })).status).toBe(200);
    expect((await open(token)).body.error).toBe("link_expired");
    await post("/comms/process", {});
    expect(await get(`/comms/outbox?invoiceId=${invoiceId}`)).toEqual([expect.objectContaining({
      id: notice.body.id, status: "skipped", error: "invoice_cancelled", providerId: null,
    })]);
  });

  it("answers an unknown link as expired, and keeps the log private", async () => {
    expect((await open("A".repeat(32))).body.error).toBe("link_expired");
    expect((await open("short")).status).toBe(400);
    expect((await t.call("", "GET", "/messages")).status).toBe(401);
  });
});

describe("explicit invoice retry", () => {
  it("retries a suppressed send and renews an expired delivered link without resending twice", async () => {
    const invoice = await post("/sales-invoices", { customerId: id.gupta, date: "2026-09-15", lines: [{ itemId: id.shirt, qty: "1", rate: "800" }] });
    expect(invoice.status).toBe(201);
    const url = "/sales-invoices/" + invoice.body.id + "/send";
    expect((await put("/comms/consents", { contact: "9812345678", channel: "whatsapp", optedOut: true })).status).toBe(200);
    const skipped = await post(url, {});
    expect(skipped.body.status).toBe("skipped");
    expect((await put("/comms/consents", { contact: "9812345678", channel: "whatsapp", optedOut: false })).status).toBe(200);
    const retried = await post(url, {});
    expect(retried.body).toMatchObject({ status: "queued", duplicate: false });
    expect(retried.body.id).not.toBe(skipped.body.id);
    await post("/comms/process", {});
    await withTenant(t.appDb.db, tenantId, tx => tx.update(tables.sharedDocuments).set({ expiresAt: new Date(0) })
      .where(eq(tables.sharedDocuments.id, retried.body.sharedDocumentId)));
    const [first, second] = await Promise.all([post(url, {}), post(url, {})]);
    expect(first.body).toMatchObject({ status: "queued" });
    expect(first.body.id).toBe(second.body.id);
    expect(first.body.id).not.toBe(retried.body.id);
    expect(tokenOf(first.body.body)).not.toBe(tokenOf(retried.body.body));
    expect((await open(tokenOf(first.body.body))).status).toBe(200);
    await post("/comms/process", {});
  });
});

describe("WhatsApp invoice attachments", () => {
  it.each([false, true])("uploads through the approved document template and rechecks cancellation after upload (%s)", async (cancelDuringUpload) => {
    expect((await put("/comms/consents", { channel: "whatsapp", contact: "9812345678", optInCategories: ["order_update"] })).status).toBe(200);
    expect((await put("/comms/templates", { event: "bill_sent", channel: "whatsapp", language: "en", body: "Invoice {number}",
      providerTemplate: { name: "invoice_pdf", language: "en_IN", parameters: ["number", "date", "tax"], header: "document" },
    })).status).toBe(200);
    const issued = await post("/sales-invoices", { customerId: id.gupta, date: "2026-09-14", lines: [{ itemId: id.shirt, qty: "1", rate: "800" }] });
    expect(issued.status).toBe(201);
    const invoiceId = issued.body.id as string;
    const queued = await post(`/sales-invoices/${invoiceId}/send`, {});
    expect(queued.body).toMatchObject({ status: "queued", providerTemplate: { header: "document", params: [issued.body.number, "2026-09-14", "40.00"] } });
    const uploaded = "123456789";
    const events: string[] = [];
    let renderToken = "";
    const bytes = Buffer.from("%PDF-1.4\n% synthetic renderer output");
    const whatsapp = new WhatsAppCloud("mock", "12345678", async (url, options) => {
      const pathname = new URL(String(url)).pathname;
      events.push(pathname.split("/").at(-1)!);
      if (pathname.endsWith("/media")) {
        const body = options!.body as FormData;
        const file = body.get("file") as File;
        expect(file.type).toBe("application/pdf");
        expect(file.name).toMatch(/^Invoice-.*\.pdf$/);
        expect(Buffer.from(await file.arrayBuffer())).toEqual(bytes);
        if (cancelDuringUpload) expect((await post(`/sales-invoices/${invoiceId}/cancel`, { reason: "Cancelled during attachment upload" })).status).toBe(200);
        return Response.json({ id: uploaded });
      }
      if (options?.method === "DELETE") return Response.json({ success: true });
      expect(JSON.parse(String(options!.body))).toMatchObject({ to: "919812345678", type: "template", template: {
        name: "invoice_pdf", components: [{ type: "header", parameters: [{ type: "document", document: { id: uploaded, filename: expect.stringMatching(/\.pdf$/) } }] },
          { type: "body", parameters: [{ type: "text", text: issued.body.number }, { type: "text", text: "2026-09-14" }, { type: "text", text: "40.00" }] }],
      } });
      return Response.json({ messages: [{ id: "wamid.invoice-pdf-unit-test" }] });
    });
    const result = await processOutbox(t.appDb.db, tenantId, { whatsapp, sms: new DemoSender("sms"), push: new DemoSender("push"), email: new LogMailer(() => {}),
      invoicePdf: async (url, renderedId) => {
        expect(renderedId).toBe(invoiceId);
        renderToken = tokenOf(url);
        const document = await open(renderToken);
        expect(document.body).toMatchObject({ kind: "invoice", invoice: { id: invoiceId, number: issued.body.number, customerName: "Gupta Stores", total: "840.00" } });
        return bytes;
      },
    });
    expect((await open(renderToken)).status).toBe(404);
    expect(events).toEqual(cancelDuringUpload ? ["media", uploaded] : ["media", "messages"]);
    expect(cancelDuringUpload ? result.skipped : result.sent).toBe(1);
  });
});
