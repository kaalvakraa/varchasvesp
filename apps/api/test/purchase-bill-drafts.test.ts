import { createHmac, randomInt } from "node:crypto";
import { businessDate } from "@varchasv/domain";
import { tables, withTenant } from "@varchasv/db";
import { eq } from "drizzle-orm";
import { expect, it, vi } from "vitest";
import { processWhatsAppBillDraft } from "../src/services/purchase-bill-drafts.js";
import { billPdf } from "./pdf-fixture.js";
import { testApp } from "./helpers.js";

it("accepts an Android reading into a tenant-scoped draft without posting", async () => {
  const t = await testApp();
  try {
    const owner = (await t.signup("supplier-draft-owner")).cookie;
    const other = (await t.signup("supplier-draft-other")).cookie;
    const before = await t.call(owner, "GET", "/purchase-bills");
    const payload = {
      clientId: "a91d6fc7-9a00-46a8-bd67-8b50bf66798e",
      fields: { vendorName: "Synthetic Textiles", invoiceNo: "FT/42", date: "2026-12-06", total: "1050.00", lines: [] },
    };
    const draft = await t.call(owner, "POST", "/purchase-bill-drafts", payload);
    expect(draft.status, JSON.stringify(draft.body)).toBe(201);
    const repeat = await t.call(owner, "POST", "/purchase-bill-drafts", payload);
    expect(repeat.body.id).toBe(draft.body.id);
    expect((await t.call(other, "GET", `/purchase-bill-drafts/${draft.body.id}`)).status).toBe(404);
    expect((await t.call(owner, "GET", "/purchase-bills")).body).toEqual(before.body);
  } finally {
    await t.close();
  }
});

it("queues a verified WhatsApp PDF once and posts only after owner review", async () => {
  const t = await testApp();
  try {
    const owner = await t.signup("whatsapp-supplier-draft");
    const c = owner.cookie;
    const phoneId = String(randomInt(100_000_000_000, 999_999_999_999));
    vi.stubEnv("DEMO_OPEN", "false");
    vi.stubEnv("WHATSAPP_APP_SECRET", "test-draft-webhook");
    vi.stubEnv("WHATSAPP_SUPPLIER_PDF_INTAKE", "true");
    vi.stubEnv("WHATSAPP_PHONE_ID", phoneId);
    vi.stubEnv("WHATSAPP_TENANT_ID", owner.body.tenantId);
    expect((await t.call(c, "PUT", "/comms/settings", { whatsappPhoneId: phoneId })).status).toBe(200);
    const groups = (await t.call(c, "GET", "/accounts/groups")).body as { id: string; key: string }[];
    const supplier = await t.call(c, "POST", "/accounts", {
      name: "Filament Textiles", gstin: "29AAGCB7383J1Z4", groupId: groups.find((row) => row.key === "sundry_creditors")!.id,
    });
    const setup = (await t.call(c, "GET", "/inventory/setup")).body;
    const item = await t.call(c, "POST", "/items", { name: "Blue Cotton", hsn: "5208", gstRate: "5", uomId: setup.uoms[0].id });
    const date = businessDate();
    const body = JSON.stringify({ entry: [{ changes: [{ value: {
      metadata: { phone_number_id: phoneId }, messages: [{
        id: "wamid.test-supplier-draft", from: "919123456789", timestamp: String(Math.floor(Date.now() / 1000)),
        type: "document", document: { id: "99887766", mime_type: "application/pdf" },
      }],
    } }] }] });
    const signature = createHmac("sha256", "test-draft-webhook").update(body).digest("hex");
    const callback = () => t.app.inject({ method: "POST", url: "/webhooks/whatsapp", payload: body,
      headers: { "content-type": "application/json", "x-hub-signature-256": `sha256=${signature}` } });
    expect((await callback()).json()).toMatchObject({ received: 1 });
    expect((await callback()).json()).toMatchObject({ ignored: 1 });
    const pending = (await t.call(c, "GET", "/purchase-bill-drafts")).body.drafts;
    expect(pending).toHaveLength(1);
    expect(pending[0].state).toBe("queued");

    const media = { downloadMedia: vi.fn(async () => ({ contentType: "application/pdf", data: billPdf([
      "Supplier: Filament Textiles", "Supplier GSTIN: 29AAGCB7383J1Z4", "Invoice No: FT/42", `Invoice Date: ${date}`,
      "Description HSN Qty Rate GST", "Blue Cotton 5208 2 500.00 5%", "Grand Total: 1050.00",
    ]) })) };
    const scope = { tenantId: owner.body.tenantId, phoneId };
    await Promise.all([processWhatsAppBillDraft(t.appDb.db, scope, media), processWhatsAppBillDraft(t.appDb.db, scope, media)]);
    expect(media.downloadMedia).toHaveBeenCalledTimes(1);
    const draft = (await t.call(c, "GET", `/purchase-bill-drafts/${pending[0].id}`)).body;
    expect(draft).toMatchObject({ state: "review", reading: {
      supplierId: supplier.body.id, fields: { invoiceNo: "FT/42", total: "1050.00" }, lines: [{ itemId: item.body.id }],
    } });
    const before = (await t.call(c, "GET", "/purchase-bills")).body;
    const url = `/purchase-bill-drafts/${draft.id}/approve`;
    const bill = { supplierId: supplier.body.id, date, supplierInvoiceNo: "FT/42", supplierInvoiceDate: date,
      lines: [{ itemId: item.body.id, qty: "2", rate: "500.00", gstRate: "5" }] };
    const roles = (await t.call(c, "GET", "/roles")).body as { id: string; key: string; permissions: string[] }[];
    const staffRole = roles.find((role) => role.key === "accountant")!;
    await withTenant(t.ownerDb.db, owner.body.tenantId, (tx) => tx.update(tables.roles)
      .set({ permissions: [...new Set([...staffRole.permissions, "purchase.create", "purchase.approve"])] })
      .where(eq(tables.roles.id, staffRole.id)));
    const invitation = await t.call(c, "POST", "/invitations", { email: `bill-review-${t.run}@test.varchasv.in`, roleId: staffRole.id });
    const staff = await t.call("", "POST", "/invitations/accept", {
      token: invitation.body.inviteUrl.split("/invite/")[1], name: "Staff Reviewer", password: "synthetic staff password",
    });
    expect((await t.call(staff.cookie, "POST", "/auth/step-up", { password: "synthetic staff password" })).status).toBe(200);
    expect((await t.call(staff.cookie, "POST", url, { ...bill, confirmedTotal: "1050.00" })).body.error).toBe("missing_permission");
    expect((await t.call(c, "POST", url, { ...bill, confirmedTotal: "1050.00" })).body.error).toBe("step_up_required");
    expect((await t.call(c, "POST", "/auth/step-up", { password: "correct horse battery" })).status).toBe(200);
    const mismatch = await t.call(c, "POST", url, { ...bill, confirmedTotal: "1049.00" });
    expect(mismatch.body.error).toBe("bill_draft_total_mismatch");
    expect((await t.call(c, "GET", "/purchase-bills")).body).toEqual(before);
    const results = await Promise.all([
      t.call(c, "POST", url, { ...bill, confirmedTotal: "1050.00" }),
      t.call(c, "POST", url, { ...bill, confirmedTotal: "1050.00" }),
    ]);
    expect(results[0]!.status, JSON.stringify(results[0]!.body)).toBe(201);
    expect(results[1]!.body.id).toBe(results[0]!.body.id);
    expect((await t.call(c, "GET", "/purchase-bills")).body).toHaveLength(before.length + 1);
  } finally {
    vi.unstubAllEnvs();
    await t.close();
  }
}, 25_000);
