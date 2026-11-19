import { describe, expect, it } from "vitest";
import { autoMap, detectHeader, mapFromNames, mapRows, mapToNames, missingRequired, partyType, readSheet, rejectedCsvRows, rowWarnings, splitDrCr, toImporterRows } from "../src/importstudio.js";

describe("header detection and mapping", () => {
  it("finds the header below title lines and maps columns by the names tools use", () => {
    const table = readSheet("Shree Ganesh Textiles,,,\nList of ledgers,,,\nName,Under,GSTIN/UIN,Opening Balance,Mobile\nArvind Fabrics,Sundry Creditors,24AABCA1234B1ZN,\"1,20,000.00 Cr\",9876543210");
    const h = detectHeader("parties", table, "tally")!;
    expect(h.headerIndex).toBe(2);
    const map = autoMap("parties", h.headers, "tally");
    expect(map).toMatchObject({ name: 0, type: 1, gstin: 2, openingBalance: 3, phone: 4, email: null });
    expect(missingRequired("parties", map)).toEqual([]);
  });

  it("reads a G-Retail style item sheet and uses a column for one field only", () => {
    const table = readSheet("Item Name,HSN Code,Tax %,MRP,Sale Rate,Pur Rate,Stock Qty\nCotton Shirt,6105,5,999,799,400,12");
    const map = autoMap("items", detectHeader("items", table, "gretail")!.headers, "gretail");
    expect(map).toMatchObject({ name: 0, hsn: 1, gstRate: 2, purchaseRate: 5, openingQty: 6 });
    expect(map.saleRate).toBe(3); // "MRP" comes first in the sheet and fits sale rate; the second price column is not reused
    const used = Object.values(map).filter((c) => c !== null);
    expect(new Set(used).size).toBe(used.length);
  });

  it("reports a required field no column fits, and says nothing for a sheet with no header at all", () => {
    expect(missingRequired("opening_stock", autoMap("opening_stock", ["Item", "Godown"]))).toEqual(["qty"]);
    expect(detectHeader("parties", readSheet("12,34,56\n78,90,11"))).toBeNull();
  });

  it("saves a mapping by header text so it fits a later file with the columns in another order", () => {
    const first = ["Ledger", "Dr", "Cr"];
    const saved = mapToNames(autoMap("opening_balances", first), first);
    expect(saved).toEqual({ name: "Ledger", debit: "Dr", credit: "Cr" });
    expect(mapFromNames(saved, ["Cr", "Notes", "Ledger", "Dr"], "opening_balances")).toMatchObject({ name: 2, debit: 3, credit: 0 });
  });

  it("maps rows with their line numbers and drops blank lines", () => {
    const table = readSheet("Name,Mobile\nA,111\n,\nB,222");
    expect(mapRows(table, 0, { name: 0, phone: 1 })).toEqual([{ rowNo: 2, values: { name: "A", phone: "111" } }, { rowNo: 4, values: { name: "B", phone: "222" } }]);
  });
});

describe("turning mapped rows into importer rows", () => {
  it("splits Dr and Cr balances, with commas, rupee signs and minus signs", () => {
    expect(splitDrCr("1,20,000.00 Cr")).toEqual({ credit: "120000.00" });
    expect(splitDrCr("₹500 Dr")).toEqual({ debit: "500.00" });
    expect(splitDrCr("-300")).toEqual({ credit: "300.00" });
    expect(splitDrCr("")).toEqual({});
    expect(splitDrCr("abc")).toEqual({ debit: "abc" });
  });

  it("types a party from the group a sheet names it under, else the chosen default", () => {
    expect(partyType("Sundry Creditors", "customer")).toBe("supplier");
    expect(partyType("Sundry Debtors", "supplier")).toBe("customer");
    expect(partyType(undefined, "supplier")).toBe("supplier");
  });

  it("builds party rows with the unsigned balance, and flags a balance on the unusual side instead of losing it", () => {
    const rows = toImporterRows("parties", [
      { rowNo: 3, values: { name: "Arvind", type: "Sundry Creditors", openingBalance: "100 Cr" } },
      { rowNo: 4, values: { name: "Mehta", type: "Sundry Debtors", openingBalance: "50 Cr" } },
    ]);
    expect(rows[0]).toMatchObject({ rowNo: 3, row: { name: "Arvind", type: "supplier", openingBalance: "100.00" }, extraWarnings: [] });
    expect(rows[1]).toMatchObject({ row: { type: "customer", openingBalance: "50.00" }, extraWarnings: ["balance_on_unusual_side"] });
  });

  it("builds item, opening balance and opening stock rows", () => {
    expect(toImporterRows("items", [{ rowNo: 2, values: { name: "Cotton", hsn: "6105", kind: "Services" } }])[0]!.row).toMatchObject({ name: "Cotton", hsn: "6105", kind: "service" });
    expect(toImporterRows("opening_balances", [{ rowNo: 2, values: { name: "Cash", balance: "4,500.00 Dr" } }])[0]!.row).toEqual({ name: "Cash", debit: "4500.00" });
    expect(toImporterRows("opening_balances", [{ rowNo: 3, values: { name: "Bank", debit: "10", credit: "" } }])[0]!.row).toEqual({ name: "Bank", debit: "10" });
    expect(toImporterRows("opening_stock", [{ rowNo: 2, values: { name: "Cotton", qty: "12", rate: "400", warehouse: "Main" } }])[0]!.row).toEqual({ name: "Cotton", qty: "12", rate: "400", warehouse: "Main" });
  });
});

describe("warnings", () => {
  it("advises on parties without stopping anything", () => {
    expect(rowWarnings("parties", { name: "A" })).toEqual(["no_gstin"]);
    expect(rowWarnings("parties", { name: "A", gstin: "24AABCA1234B1ZN", stateCode: "27", phone: "12345", creditDays: "400" })).toEqual(["state_differs_from_gstin", "phone_not_ten_digits", "credit_days_high"]);
    expect(rowWarnings("parties", { name: "A", gstin: "24AABCA1234B1ZN", phone: "+91 98765 43210" })).toEqual([]);
  });

  it("advises on items: no HSN on goods, no rates, a sale rate under cost, stock with no rate", () => {
    expect(rowWarnings("items", { name: "X", kind: "goods" })).toEqual(["no_hsn", "no_rates"]);
    expect(rowWarnings("items", { name: "X", kind: "service" })).toEqual(["no_rates"]);
    expect(rowWarnings("items", { name: "X", hsn: "6105", purchaseRate: "100", saleRate: "80" })).toEqual(["sale_below_purchase"]);
    expect(rowWarnings("items", { name: "X", hsn: "6105", saleRate: "80", openingQty: "5" })).toEqual(["opening_without_rate"]);
    expect(rowWarnings("opening_stock", { name: "X", qty: "5" })).toEqual(["zero_rate"]);
  });
});

describe("rejected rows file", () => {
  it("lists each rejected line with its reason and the values, ready to correct and upload again", () => {
    const rows = rejectedCsvRows([{ row: 7, name: "Bad GST", error: "gstin_checksum", values: { name: "Bad GST", gstin: "24AAAAA0000A1Z0" } }, { row: 9, name: "", error: "name_required", values: { phone: "98" } }]);
    expect(rows[0]).toEqual(["Line in file", "Name", "Reason", "name", "gstin", "phone"]);
    expect(rows[1]).toEqual([7, "Bad GST", "gstin_checksum", "Bad GST", "24AAAAA0000A1Z0", ""]);
    expect(rows[2]).toEqual([9, "", "name_required", "", "", "98"]);
  });
});

describe("item codes and barcodes", () => {
  it("maps item code and barcode columns from the usual headers, in every source's vocabulary", () => {
    const headers = ["Item Code", "Bar Code", "Item Name", "Stock Qty"];
    for (const source of ["generic", "tally", "gretail"] as const) {
      const map = autoMap("items", headers, source);
      expect(map).toMatchObject({ sku: 0, barcode: 1, name: 2, openingQty: 3 });
    }
  });

  it("lets opening stock name an item by its code or barcode alone", () => {
    expect(missingRequired("opening_stock", autoMap("opening_stock", ["Qty", "Rate"]))).toEqual(["name"]);
    expect(missingRequired("opening_stock", autoMap("opening_stock", ["Item Code", "Qty"]))).toEqual([]);
    expect(missingRequired("opening_stock", autoMap("opening_stock", ["Barcode", "Qty"]))).toEqual([]);
    expect(missingRequired("items", autoMap("items", ["Item Code", "Rate"]))).toEqual(["name"]);   // items still need a name to be created
  });

  it("passes the code and barcode on to the importer rows", () => {
    const rows = toImporterRows("items", [{ rowNo: 2, values: { name: "Kurta", sku: "K-1", barcode: "890123" } }]);
    expect(rows[0]!.row).toMatchObject({ name: "Kurta", sku: "K-1", barcode: "890123" });
    expect(toImporterRows("opening_stock", [{ rowNo: 2, values: { sku: "K-1", qty: "4" } }])[0]!.row).toEqual({ name: "", sku: "K-1", qty: "4" });
  });
});

describe("G-Retail headers as recorded from the owner's archive", () => {
  it("maps the stock export's headers to opening stock by barcode, and the tax invoice and sales line headers to items", () => {
    const stock = ["Brand Name", "Company Barcode", "Design No.", "Color", "Quantity", "Packing Quantity", "Style", "Sleeves", "Neck", "Gender", "WhSales Rate", "MRP"];
    expect(autoMap("opening_stock", stock, "gretail")).toMatchObject({ barcode: 1, sku: 2, qty: 4, name: null });
    expect(missingRequired("opening_stock", autoMap("opening_stock", stock, "gretail"))).toEqual([]);
    const sales = ["Brand Name", "Branch Name", "Voucher Date", "Barcode", "Item ID", "Account Name", "Item Name", "HSNCode", "Qty", "WhSale Rate1", "Mobile1", "GST No", "City Name"];
    expect(autoMap("items", sales, "gretail")).toMatchObject({ barcode: 3, sku: 4, name: 6, hsn: 7, openingQty: 8, saleRate: 9 });
    expect(autoMap("parties", sales, "gretail")).toMatchObject({ name: 5, phone: 10, gstin: 11, city: 12 });
  });
});
