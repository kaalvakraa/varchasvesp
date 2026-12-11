import { expect, it } from "vitest";
import { readPdfBill } from "../src/integrations/pdf-bill-reader.js";
import { testApp } from "./helpers.js";

import { billPdf } from "./pdf-fixture.js";

it("reads a digital supplier invoice locally and returns review fields", async () => {
  const pdf = billPdf([
    "Supplier: Filament Textiles", "Supplier GSTIN: 29AAGCB7383J1Z4",
    "Invoice No: FT/42", "Invoice Date: 06/12/2026",
    "Description  HSN  Qty  Rate  GST",
    "Blue Cotton  5208  2  500.00  5%",
    "Grand Total: 1,050.00",
  ]);
  await expect(readPdfBill(pdf)).resolves.toEqual({
    vendorName: "Filament Textiles", vendorGstin: "29AAGCB7383J1Z4",
    invoiceNo: "FT/42", date: "2026-12-06", total: "1050.00",
    lines: [{ description: "Blue Cotton", hsn: "5208", qty: "2", rate: "500.00", gstRate: "5" }],
  });
});

it("returns no suggestion for a PDF without invoice text", async () => {
  await expect(readPdfBill(billPdf([]))).resolves.toBeNull();
});

it("uses the local reader in the upload route and leaves the purchase unposted", async () => {
  const t = await testApp();
  try {
    const owner = (await t.signup("pdf-supplier-review")).cookie;
    const pdf = billPdf(["Supplier: Filament Textiles", "Invoice No: FT/42", "Grand Total: 1050.00"]);
    const upload = await t.call(owner, "POST", "/files", {
      name: "bill.pdf", contentType: "application/pdf", base64: pdf.toString("base64"),
    });
    expect(upload.status).toBe(201);
    const before = await t.call(owner, "GET", "/purchase-bills");
    expect(before.status).toBe(200);
    const result = await t.call(owner, "POST", "/purchase-bills/read", { fileId: upload.body.id });
    expect(result.status).toBe(200);
    expect(result.body).toMatchObject({ reader: "pdf-text", fields: { invoiceNo: "FT/42", total: "1050.00" } });
    expect((await t.call(owner, "GET", "/purchase-bills")).body).toEqual(before.body);
  } finally {
    await t.close();
  }
});
