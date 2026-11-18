import { describe, expect, it } from "vitest";
import { classifyDifferences, parseStatementAmount, parseStatementDate, parseSupplierStatement, proposeCorrections } from "../src/supplierstatement.js";

describe("statement dates and amounts", () => {
  it("reads the date styles a supplier uses, day first", () => {
    expect(parseStatementDate("05/11/2026")).toBe("2026-11-05");
    expect(parseStatementDate("5-11-26")).toBe("2026-11-05");
    expect(parseStatementDate("05.11.2026")).toBe("2026-11-05");
    expect(parseStatementDate("05-Nov-2026")).toBe("2026-11-05");
    expect(parseStatementDate("5 November 2026")).toBe("2026-11-05");
    expect(parseStatementDate("2026-11-05")).toBe("2026-11-05");
    expect(parseStatementDate("31/02/2026")).toBeNull();
    expect(parseStatementDate("soon")).toBeNull();
  });

  it("reads amounts with commas, brackets, minus signs and Dr or Cr", () => {
    expect(parseStatementAmount("₹ 1,23,456.5")).toBe("123456.50");
    expect(parseStatementAmount("(1,200.00)")).toBe("-1200.00");
    expect(parseStatementAmount("-300")).toBe("-300.00");
    expect(parseStatementAmount("500 Cr")).toBe("-500.00");
    expect(parseStatementAmount("500 Dr")).toBe("500.00");
    expect(parseStatementAmount("abc")).toBeNull();
    expect(parseStatementAmount("")).toBeNull();
  });
});

describe("parseSupplierStatement", () => {
  const csv = [
    "Date,Document No,Description,Debit,Credit,Balance",
    "01/10/2026,Opening Balance,,,,10000.00",
    "05/10/2026,INV-101,Goods,5000.00,,15000.00",
    "12/10/2026,PMT-7,NEFT payment,,8000.00,7000.00",
    "20/10/2026,CN-3,Rate difference,,500.00,6500.00",
    "Total,,,5000.00,8500.00,6500.00",
  ].join("\n");

  it("turns debit and credit columns into one signed amount and reads opening and closing from the balance column", () => {
    const p = parseSupplierStatement(csv);
    expect(p.hadHeader).toBe(true);
    expect(p.errors).toEqual([]);
    expect(p.rows.map((r) => [r.date, r.ref, r.amount])).toEqual([
      ["2026-10-05", "INV-101", "5000.00"], ["2026-10-12", "PMT-7", "-8000.00"], ["2026-10-20", "CN-3", "-500.00"],
    ]);
    expect(p.opening).toBe("10000.00");
    expect(p.closing).toBe("6500.00");
    expect(p.warnings.filter((w) => w.code === "balance_chain_break")).toEqual([]);
  });

  it("warns where the running balance does not follow from the lines", () => {
    const broken = csv.replace("7000.00", "7100.00");
    const p = parseSupplierStatement(broken);
    expect(p.warnings.some((w) => w.code === "balance_chain_break")).toBe(true);
  });

  it("derives the opening balance from the first row when there is no opening line", () => {
    const p = parseSupplierStatement("Date,Invoice No,Debit,Credit,Balance\n05/10/2026,A1,100.00,,600.00\n06/10/2026,A2,,50.00,550.00");
    expect(p.opening).toBe("500.00");
    expect(p.closing).toBe("550.00");
  });

  it("reports bad rows by line number and keeps the good ones", () => {
    const p = parseSupplierStatement("Date,Ref,Debit,Credit\n05/10/2026,A1,100,\n31/02/2026,A2,100,\n06/10/2026,A3,xx,\n07/10/2026,A4,10,20\n08/10/2026,A5,,");
    expect(p.rows).toHaveLength(1);
    expect(p.errors).toEqual([
      { rowNo: 3, code: "bad_date" }, { rowNo: 4, code: "bad_amount" }, { rowNo: 5, code: "both_sides" }, { rowNo: 6, code: "no_amount" },
    ]);
  });

  it("flips every sign for a statement written from our side", () => {
    const p = parseSupplierStatement("Date,Ref,Debit,Credit\n05/10/2026,P1,800,", { perspective: "ours" });
    expect(p.rows[0]!.amount).toBe("-800.00");
  });

  it("still reads the plain layout of date, reference, amount, description, tab or comma separated", () => {
    const a = parseSupplierStatement("2026-10-05,INV-1,1000.00,Goods\n2026-10-09,PMT-1,-400.00,UPI");
    expect(a.hadHeader).toBe(false);
    expect(a.rows.map((r) => r.amount)).toEqual(["1000.00", "-400.00"]);
    const b = parseSupplierStatement("2026-10-05\tINV-1\t1000.00\tGoods");
    expect(b.rows).toHaveLength(1);
  });

  it("handles quoted commas in descriptions and a byte order mark", () => {
    const p = parseSupplierStatement('﻿Date,Ref,Amount,Description\n05/10/2026,A1,"1,500.00","Goods, rice and dal"');
    expect(p.rows[0]).toMatchObject({ amount: "1500.00", description: "Goods, rice and dal" });
  });
});

describe("classifyDifferences", () => {
  const item = (id: string, side: "ours" | "theirs", ref: string, amount: string, date = "2026-10-05", description = "") => ({ id, side, ref, amount, date, description });

  it("makes one amount difference of a reference present on both sides, and sorts the rest", () => {
    const d = classifyDifferences([
      item("t1", "theirs", "INV-101", "5000.00"), item("o1", "ours", "inv101", "4800.00"),
      item("t2", "theirs", "INV-102", "700.00"), item("o2", "ours", "PUR-9", "250.00"),
    ]);
    expect(d.amountDifferences).toEqual([{ oursId: "o1", theirsId: "t1", ref: "INV-101", oursAmount: "4800.00", theirsAmount: "5000.00", difference: "-200.00" }]);
    expect(d.missingInOurBooks.map((i) => i.id)).toEqual(["t2"]);
    expect(d.missingInTheirStatement.map((i) => i.id)).toEqual(["o2"]);
  });

  it("uses a record once and never pairs records with no reference", () => {
    const d = classifyDifferences([item("t1", "theirs", "", "10.00"), item("o1", "ours", "", "10.00"), item("t2", "theirs", "A1", "5.00"), item("t3", "theirs", "A1", "6.00"), item("o3", "ours", "A1", "9.00")]);
    expect(d.amountDifferences).toHaveLength(1);
    expect(d.missingInOurBooks.map((i) => i.id).sort()).toEqual(["t1", "t3"]);
    expect(d.missingInTheirStatement.map((i) => i.id)).toEqual(["o1"]);
  });
});

describe("proposeCorrections", () => {
  it("drafts the entry each kind of difference calls for, never anything that posts", () => {
    const d = classifyDifferences([
      { id: "t1", side: "theirs", ref: "INV-7", date: "2026-10-05", amount: "900.00", description: "Goods" },
      { id: "t2", side: "theirs", ref: "UTR123", date: "2026-10-06", amount: "-400.00", description: "NEFT received" },
      { id: "t3", side: "theirs", ref: "CN-1", date: "2026-10-07", amount: "-60.00", description: "Rate difference" },
      { id: "o4", side: "ours", ref: "PUR-4", date: "2026-10-08", amount: "300.00", description: "" },
      { id: "o5", side: "ours", ref: "PAY-2", date: "2026-10-09", amount: "-120.00", description: "" },
      { id: "t6", side: "theirs", ref: "INV-8", date: "2026-10-10", amount: "1000.00", description: "" },
      { id: "o6", side: "ours", ref: "INV-8", date: "2026-10-10", amount: "1100.00", description: "" },
    ]);
    const kinds = Object.fromEntries(proposeCorrections(d, "Anand Dairy").map((p) => [p.itemId, p]));
    expect(kinds.t1).toMatchObject({ kind: "enter_bill", voucherType: "purchase", amount: "900.00", date: "2026-10-05", reference: "INV-7" });
    expect(kinds.t2).toMatchObject({ kind: "enter_payment", voucherType: "payment", amount: "400.00" });
    expect(kinds.t3).toMatchObject({ kind: "enter_credit_note", voucherType: "purchase_return", amount: "60.00" });
    expect(kinds.o4).toMatchObject({ kind: "ask_supplier_bill", voucherType: null });
    expect(kinds.o5).toMatchObject({ kind: "ask_supplier_payment", voucherType: null, amount: "120.00" });
    expect(kinds.t6).toMatchObject({ kind: "fix_amount", amount: "100.00" });
    expect(kinds.t6!.narration).toContain("higher by 100.00");
    expect(Object.keys(kinds)).toHaveLength(6);
  });
});
