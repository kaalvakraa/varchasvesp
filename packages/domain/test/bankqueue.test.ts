import { describe, expect, it } from "vitest";
import { ageBucket, brsCsvRows, lineAgeDays, exceptionCsvRows, narrationTokens, proposeFromHistory, queueTotals } from "../src/bankqueue.js";

describe("bank exception queue", () => {
  it("bands a line by how long it has been open", () => {
    expect([0, 7, 8, 30, 31, 90, 91, -3].map(ageBucket)).toEqual(["0-7", "0-7", "8-30", "8-30", "31-90", "31-90", "90+", "0-7"]);
    expect(lineAgeDays("2026-10-01", "2026-11-15")).toBe(45);
    expect(lineAgeDays("2026-12-01", "2026-11-15")).toBe(0);
  });

  it("keeps the words of a narration and drops numbers and references", () => {
    expect(narrationTokens("NEFT-HDFC0001234-ACME TRADERS 99887")).toEqual(["neft", "hdfc", "acme", "traders"]);
  });

  it("suggests a ledger only when at least two similar lines agree", () => {
    const history = [
      { description: "ACH DR HDFC BANK LOAN EMI 0091", direction: "out" as const, accountId: "loan" },
      { description: "ACH DR HDFC BANK LOAN EMI 0092", direction: "out" as const, accountId: "loan" },
      { description: "POS CHARGES MONTHLY", direction: "out" as const, accountId: "charges" },
    ];
    expect(proposeFromHistory({ description: "ACH DR HDFC BANK LOAN EMI 0093", direction: "out" }, history)).toEqual({ accountId: "loan", similar: 2, score: 1 });
    // One example is not enough.
    expect(proposeFromHistory({ description: "POS CHARGES MONTHLY", direction: "out" }, history)).toBeNull();
    // The same words the other way round are a different thing.
    expect(proposeFromHistory({ description: "ACH DR HDFC BANK LOAN EMI 0093", direction: "in" }, history)).toBeNull();
  });

  it("makes no suggestion when similar lines went to different ledgers", () => {
    const history = [
      { description: "UPI PAYMENT RAMESH STORES", direction: "out" as const, accountId: "a" },
      { description: "UPI PAYMENT RAMESH STORES", direction: "out" as const, accountId: "b" },
    ];
    expect(proposeFromHistory({ description: "UPI PAYMENT RAMESH STORES", direction: "out" }, history)).toBeNull();
  });

  it("totals the queue by band and counts the lines nobody owns", () => {
    const t = queueTotals([
      { ageDays: 2, debit: "100.00", credit: "0", ownerId: null },
      { ageDays: 40, debit: "0", credit: "250.50", ownerId: "u1" },
      { ageDays: 45, debit: "10.25", credit: "0", ownerId: null },
    ]);
    expect(t.count).toBe(3);
    expect(t.unassigned).toBe(2);
    expect(t.bands).toEqual([
      { bucket: "0-7", count: 1, amount: "100.00" }, { bucket: "8-30", count: 0, amount: "0.00" },
      { bucket: "31-90", count: 2, amount: "260.75" }, { bucket: "90+", count: 0, amount: "0.00" },
    ]);
  });

  it("lays out the reconciliation statement and the queue for a spreadsheet", () => {
    const rows = brsCsvRows({
      asOf: "2026-10-31", account: "HDFC Current", balancePerBooks: "1000", balancePerBank: "1150.00",
      notPresented: { total: "200", rows: [{ date: "2026-10-30", number: "PMT/1", party: "Supplier", amount: "200" }] },
      notCredited: { total: "50", rows: [{ date: "2026-10-31", number: "RCT/9", party: null, amount: "50" }] },
      bankDebits: { total: "0", rows: [] }, bankCredits: { total: "0", rows: [] },
      statement: { date: "2026-10-31", balance: "1150.00", difference: "0" },
    });
    expect(rows[4]).toEqual(["Balance as per books", "", "", "", "1000.00"]);
    expect(rows).toContainEqual(["Add: cheques issued, not yet presented", "2026-10-30", "PMT/1", "Supplier", "200.00"]);
    expect(rows.at(-1)).toEqual(["Difference", "", "", "", "0.00"]);
    const q = exceptionCsvRows([{ account: "HDFC", date: "2026-10-01", description: "CHQ 12", reference: null, debit: "10", credit: "0", ageDays: 45, reasonCode: "timing", owner: "Asha", dueOn: null, note: null, proposal: null }]);
    expect(q[1]).toEqual(["HDFC", "2026-10-01", "CHQ 12", "", "10.00", "0.00", 45, "31-90", "timing", "Asha", "", "", ""]);
  });
});
