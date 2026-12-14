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
      if (title === "b2csa") expect(sheet.rows[0]!.slice(0, 4)).toEqual(["2026-27", "AUGUST", "29-Karnataka", "OE"]);
      else { expect(sheet.rows[0]).toContain("OLD/1"); expect(sheet.rows[0]).toContain("NEW/1"); expect(sheet.rows[0]).toContain("2026-08-10"); expect(sheet.rows[0]).toContain("2026-08-11"); }
    }
  });
  it("reads flat export rate details without dropping amounts or failing on nested-item assumptions", () => {
    const sheet = gstr1OfflineSheets({ exp: [{ exp_typ: "WPAY", inv: [{ inum: "EXP/1", idt: "12-10-2026", val: 10512, itms: [{ rt: 5, txval: 10000, iamt: 500, csamt: 12 }] }] }] }, "October 2026").find((s) => s.title === "exp")!;
    expect(sheet.rows[0]).toContain(10000);
    expect(sheet.rows[0]).toContain(12);
  });
});

describe("GSTR1 Table 8 workbook", () => {
  it("exports each supply category with numeric nil-rated, exempt and non-GST amounts", () => {
    const source = { nil: { inv: [
      { sply_ty: "INTRB2B" as const, nil_amt: "100.25", expt_amt: "200.50", ngsup_amt: "300.75" },
      { sply_ty: "INTRAB2B" as const, nil_amt: 10, expt_amt: 20, ngsup_amt: 30 },
      { sply_ty: "INTRB2C" as const, nil_amt: "-1.25", expt_amt: "-2.50", ngsup_amt: "-3.75" },
      { sply_ty: "INTRAB2C" as const, nil_amt: "0.00", expt_amt: "40.10", ngsup_amt: "50.20" },
    ] } };
    const sheet = gstr1OfflineSheets(source, "October 2026").find((s) => s.title === "exemp");
    expect(sheet).toBeDefined();
    expect(sheet!.rows).toEqual([
      ["Inter-State supplies to registered persons", 100.25, 200.5, 300.75],
      ["Intra-State supplies to registered persons", 10, 20, 30],
      ["Inter-State supplies to unregistered persons", -1.25, -2.5, -3.75],
      ["Intra-State supplies to unregistered persons", 0, 40.1, 50.2],
    ]);
    expect(sheet!.columns.map((c) => c.label)).toEqual(["Description", "Nil Rated Supplies", "Exempted(other than nil rated/non GST supply)", "Non-GST Supplies"]);
    expect(sheet!.columns.slice(1).map((c) => c.type)).toEqual(["money", "money", "money"]);
    for (const row of sheet!.rows) expect(row).toHaveLength(sheet!.columns.length);
  });

  it("keeps the Table 8 sheet empty when the JSON has no nil supply section", () => {
    const sheet = gstr1OfflineSheets({}, "October 2026").find((s) => s.title === "exemp");
    expect(sheet).toBeDefined();
    expect(sheet!.rows).toEqual([]);
  });
});
