import ExcelJS from "exceljs";
import { autoMap, detectHeader, mapRows, missingRequired, parseSupplierStatement, readSheet, toImporterRows } from "@varchasv/domain";
import { describe, expect, it } from "vitest";
import { sheetToCsv } from "../lib/sheet-to-csv";

const fileOf = async (wb: ExcelJS.Workbook, name: string) => new File([await wb.xlsx.writeBuffer()], name);

describe("a supplier statement saved as an Excel file", () => {
  it("reads real dates, numbers, formulas and text dates, and skips the opening and total rows", async () => {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Ledger");
    ws.addRow(["Arvind Fabrics - Statement of account"]);
    ws.addRow(["Date", "Invoice No", "Particulars", "Debit", "Credit", "Balance"]);
    ws.addRow([null, null, "Opening Balance", null, null, 10000]);
    ws.addRow([new Date(Date.UTC(2026, 9, 5)), "AF/001", "Goods sold", 1234.5, null, 11234.5]);
    ws.addRow(["12/10/2026", "AF/002", "Goods sold", { formula: "1000+500.25", result: 1500.25 }, null, 12734.75]);
    ws.addRow([new Date(Date.UTC(2026, 9, 20)), "UTR778899", "NEFT payment received", null, 5000, 7734.75]);
    ws.addRow([null, null, "Total", 2734.75, 5000, 7734.75]);
    const csv = await sheetToCsv(await fileOf(wb, "statement.xlsx"));
    const p = parseSupplierStatement(csv);
    expect(p.hadHeader).toBe(true);
    expect(p.errors).toEqual([]);
    expect(p.opening).toBe("10000.00");
    expect(p.closing).toBe("7734.75");
    expect(p.rows.map((r) => [r.date, r.ref, r.amount])).toEqual([["2026-10-05", "AF/001", "1234.50"], ["2026-10-12", "AF/002", "1500.25"], ["2026-10-20", "UTR778899", "-5000.00"]]);
    expect(p.warnings.filter((w) => w.code === "balance_chain_break")).toEqual([]);
  });

  it("reads the first visible sheet when a hidden instructions sheet comes first", async () => {
    const wb = new ExcelJS.Workbook();
    const hidden = wb.addWorksheet("Read me", { state: "hidden" });
    hidden.addRow(["This is not the statement"]);
    const ws = wb.addWorksheet("Statement");
    ws.addRow(["Date", "Reference", "Amount"]);
    ws.addRow([new Date(Date.UTC(2026, 10, 1)), "INV-9", 250]);
    const p = parseSupplierStatement(await sheetToCsv(await fileOf(wb, "two-sheets.xlsx")));
    expect(p.rows.map((r) => r.ref)).toEqual(["INV-9"]);
  });
});

describe("an items list saved as an Excel file, through the import studio's own steps", () => {
  const studio = async (wb: ExcelJS.Workbook, target: "items" | "opening_stock") => {
    const table = readSheet(await sheetToCsv(await fileOf(wb, "items.xlsx")));
    const header = detectHeader(target, table)!;
    const map = autoMap(target, header.headers);
    return { header, map, rows: toImporterRows(target, mapRows(table, header.headerIndex, map)) };
  };

  it("finds the header under title lines and keeps numeric HSN codes, percent GST cells and prices as the importer expects", async () => {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Items");
    ws.mergeCells("A1:F1");
    ws.getCell("A1").value = "Item master as on 1 April";
    ws.addRow([]);
    ws.addRow(["Item Code", "Item Name", "HSN", "GST %", "Purchase Rate", "Sale Rate", "Stock Qty"]);
    const r1 = ws.addRow(["SH-01", "Cotton Shirt", 6105, 0.05, 399.99, 649, 12]);
    r1.getCell(4).numFmt = "0%";
    const r2 = ws.addRow(["SH-02", "Linen Shirt", 61051000, 0.12, 0.1 + 0.2, 1299.9, null]);
    r2.getCell(4).numFmt = "0%";
    ws.addRow(["SV-01", "Alteration", "9988", 18, 50, 100, null]); // GST typed as a plain number
    ws.addRow([]);
    const { header, map, rows } = await studio(wb, "items");
    expect(header.headerIndex).toBe(2);
    expect(missingRequired("items", map)).toEqual([]);
    expect(rows.map((r) => r.row)).toEqual([
      expect.objectContaining({ name: "Cotton Shirt", sku: "SH-01", hsn: "6105", gstRate: "5%", purchaseRate: "399.99", saleRate: "649", openingQty: "12" }),
      expect.objectContaining({ name: "Linen Shirt", sku: "SH-02", hsn: "61051000", gstRate: "12%", purchaseRate: "0.3" }),   // 0.1 + 0.2 is 0.30000000000000004 in a float
      expect.objectContaining({ name: "Alteration", hsn: "9988", gstRate: "18" }),
    ]);
    expect(rows.map((r) => r.rowNo)).toEqual([4, 5, 6]);                        // the line numbers of the sheet, so a rejected row can be found
  });

  it("reads opening stock that names items by code only", async () => {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Stock");
    ws.addRow(["Item Code", "Qty", "Rate"]);
    ws.addRow(["SH-01", 12, 400]);
    ws.addRow(["SH-02", 8.5, 650.25]);
    const { map, rows } = await studio(wb, "opening_stock");
    expect(missingRequired("opening_stock", map)).toEqual([]);                  // a code is enough in place of a name
    expect(rows.map((r) => r.row)).toEqual([{ name: "", sku: "SH-01", qty: "12", rate: "400" }, { name: "", sku: "SH-02", qty: "8.5", rate: "650.25" }]);
  });
});
