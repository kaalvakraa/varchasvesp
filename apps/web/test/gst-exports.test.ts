import { describe, expect, it } from "vitest";
import { gstExportIssues, gstr1Section, gstr1OfflineSheets } from "@varchasv/domain";
import { documentTotals } from "../lib/gst-summary";

describe("GST export checks", () => {
  it("deducts credit notes and counter returns once and counts their documents", () => {
    const entry = (taxable: string, tax: string) => ({ count: 1, taxable, tax });
    expect(documentTotals({ cancelledInvoices: 1, B2B: entry("100", "5"), creditNotes: entry("10", ".50"),
      POS: entry("30", "1.50"), posReturns: entry("5", ".25"), assetDisposals: entry("10", "1.80") }))
      .toMatchObject({ count: 5, taxable: "125.00", tax: "7.55" });
  });
  it("applies the threshold to the original document using the exact invoice value", () => {
    const i = { customerGstin: null, supplyKind: "inter" as const, invoiceValue: "100000.01" };
    expect(gstr1Section({ ...i, invoiceDate: "2024-07-31" })).toBe("B2CS");
    expect(gstr1Section({ ...i, invoiceDate: "2024-08-01" })).toBe("B2CL");
    expect(gstr1Section({ ...i, invoiceValue: "100000" })).toBe("B2CS");
  });
  it("checks the registration, period, HSN summary and documents", () => {
    expect(gstExportIssues({ fp: "092026", gstin: null, b2cs: [{ sply_ty: "INTRA", pos: "27", txval: 100, rt: 5, csamt: 0 }] }, "102026")).toHaveLength(4);
  });
  it("uses the GSTN export, note and HSN dropdown formats", () => {
    const sheets = gstr1OfflineSheets({
      exp: [{ exp_typ: "WPAY", inv: [{ val: 105, sbpcode: "INNSA1", sbnum: "1234567", sbdt: "05-10-2026", itms: [{ rt: 5, txval: 100 }] }] }],
      cdnur: [{ val: 105, ntty: "C", itms: [{ rt: 5, txval: 100 }] }],
      hsn: { hsn_b2c: [{ hsn_sc: "6105", uqc: "PCS", qty: 1, rt: 5, txval: 100, iamt: 5, camt: 0, samt: 0, csamt: 0 }] },
    }, "");
    const first = (title: string) => sheets.find(t => t.title === title)!.rows[0]!;
    expect(first("exp").slice(4)).toEqual(["INNSA1","1234567","2026-10-05",5,100,0]);
    expect(first("cdnur")[3]).toBe("C");
    expect(first("hsn(b2c)")[2]).toBe("PCS-PIECES");
  });
});
