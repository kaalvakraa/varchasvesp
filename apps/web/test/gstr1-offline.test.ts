import { describe, expect, it } from "vitest";
import { amendmentSections, type AmendmentRow } from "@varchasv/domain";
import { gstr1OfflineSheets } from "../lib/gstr1-offline";

const base: AmendmentRow = { kind: "b2b", period: "102026", originalPeriod: "082026", ctin: "27AAPFU0939F1ZV", originalNumber: "OLD/1", originalDate: "2026-08-10", number: "NEW/1", docDate: "2026-08-11", pos: "29", intra: false, value: "126012", lines: [{ rate: "5", taxable: "120000", igst: "6000", cgst: "0", sgst: "0", cess: "12" }] };
describe("GSTR1 amendment workbook", () => {
  it("exports all six amendment sections with their originals, corrected references, rate values and cess", () => {
    const rows: AmendmentRow[] = [base, { ...base, kind: "b2cl", ctin: null }, { ...base, kind: "cdn", noteType: "D" }, { ...base, kind: "cdnu", ctin: null, noteType: "C", invoiceType: "B2CL" }, { ...base, kind: "exp", ctin: null, pos: "96", invoiceType: "WPAY" }, { ...base, kind: "b2cs", ctin: null }];
    const sheets = gstr1OfflineSheets(amendmentSections(rows), "October 2026");
    for (const title of ["b2ba", "b2cla", "cdnra", "cdnura", "expa", "b2csa"]) {
      const sheet = sheets.find((s) => s.title === title)!;
      expect(sheet, title).toBeDefined();
      expect(sheet.rows).toHaveLength(1);
      expect(sheet.rows[0]).toContain(120000);
      expect(sheet.rows[0]).toContain(12);
      expect(sheet.rows[0]).toHaveLength(sheet.columns.length);
      if (title === "b2csa") expect(sheet.rows[0]).toContain("082026");
      else { expect(sheet.rows[0]).toContain("OLD/1"); expect(sheet.rows[0]).toContain("NEW/1"); expect(sheet.rows[0]).toContain("2026-08-10"); expect(sheet.rows[0]).toContain("2026-08-11"); }
    }
  });
  it("reads flat export rate details without dropping amounts or failing on nested-item assumptions", () => {
    const sheet = gstr1OfflineSheets({ exp: [{ exp_typ: "WPAY", inv: [{ inum: "EXP/1", idt: "12-10-2026", val: 10512, itms: [{ rt: 5, txval: 10000, iamt: 500, csamt: 12 }] }] }] }, "October 2026").find((s) => s.title === "exp")!;
    expect(sheet.rows[0]).toContain(10000);
    expect(sheet.rows[0]).toContain(12);
  });
});
