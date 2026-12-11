import { describe, expect, it } from "vitest";
import { receiptLines, type ReceiptData } from "../src/receiptprint.js";

const receipt = (total: string, received: string): ReceiptData => ({
  number: "INV/26-27/00001", createdAt: "2026-12-07T00:00:00+05:30", status: "paid", customerName: null, customerPhone: null,
  discount: "0", roundOff: "0", total, change: "0", taxable: total, cgst: "0", sgst: "0", cess: "0",
  payments: [], taxByRate: [], lines: [], terminal: null, footer: null, company: { name: "Low Info" },
  branch: { gstin: null, address: null, stateCode: "27" }, received,
});

/** DEV-018: the printed balance is a decimal subtraction, not a float one. */
describe("DEV-018: receipt balance arithmetic", () => {
  it("computes total minus received with the money decimals, not JavaScript floats", () => {
    const lines = receiptLines(receipt("2.675", "0"), { "thermal.showBalance": true, "thermal.amountDecimal": true }, 40);
    const line = lines.find((l) => l.text.includes("Balance"));
    expect(line, "a balance line on the receipt").toBeTruthy();
    expect(line!.text.trim().endsWith("2.68")).toBe(true);
  });

  it("never prints a negative balance", () => {
    const lines = receiptLines(receipt("0.10", "0.30"), { "thermal.showBalance": true, "thermal.amountDecimal": true }, 40);
    const line = lines.find((l) => l.text.includes("Balance"));
    expect(line!.text.trim().endsWith("0.00")).toBe(true);
  });
});
