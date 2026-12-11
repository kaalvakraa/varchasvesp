import { describe, expect, it } from "vitest";
import { addMoney, limitsBroken, tender } from "../lib/pos-money";

// DEV-027: the POS screen worked money out in floating point (with 0.001 / 0.004 fudges).
// These figures must come out exactly, in paise, the way the server computes them.

describe("addMoney", () => {
  it("adds 0.1 and 0.2 to 0.30", () => {
    expect(addMoney("0.1", "0.2")).toBe("0.30");
  });
  it("treats blank and missing amounts as zero", () => {
    expect(addMoney("", undefined, "5")).toBe("5.00");
  });
});

describe("limitsBroken", () => {
  const items = [{ id: "a", saleRate: "0.70" }];
  const s = { allowRateChange: true, maxLineDiscountPct: "10", maxBillDiscountPct: "10" };

  it("lets a line discount of exactly the limit through (0.21 off 3 × 0.70 is 10%)", () => {
    expect(limitsBroken([{ itemId: "a", qty: "3", discount: "0.21" }], items, "", s)).toEqual([]);
  });
  it("flags a line discount one paisa over the limit", () => {
    expect(limitsBroken([{ itemId: "a", qty: "3", discount: "0.22" }], items, "", s)).toEqual(["line_discount"]);
  });
  it("lets a bill discount of exactly the limit through", () => {
    expect(limitsBroken([{ itemId: "a", qty: "3" }], items, "0.21", s)).toEqual([]);
  });
  it("flags a changed rate when rate changes are not allowed, but not the same rate written differently", () => {
    const strict = { ...s, allowRateChange: false };
    expect(limitsBroken([{ itemId: "a", qty: "1", price: "0.7" }], items, "", strict)).toEqual([]);
    expect(limitsBroken([{ itemId: "a", qty: "1", price: "0.69" }], items, "", strict)).toEqual(["rate"]);
  });
});

describe("tender", () => {
  it("works out what is left to pay after exchange credit and vouchers, to the paisa", () => {
    const r = tender({ total: "100.30", exchangeCredit: "0.10", vouchers: ["0.20"], payments: ["50", "49.9"] });
    expect(r).toMatchObject({ exUsed: "0.10", vTotal: "0.20", toPay: "100.00", paid: "99.90", due: "0.10", voucherOverBill: false, creditLeft: "0.00" });
  });
  it("keeps exchange credit beyond the bill as credit left", () => {
    const r = tender({ total: "10.00", exchangeCredit: "10.30", vouchers: [], payments: [] });
    expect(r).toMatchObject({ exUsed: "10.00", toPay: "0.00", creditLeft: "0.30", due: "0.00" });
  });
  it("refuses vouchers worth more than the bill, but not vouchers worth exactly the bill", () => {
    expect(tender({ total: "0.30", exchangeCredit: null, vouchers: ["0.1", "0.2"], payments: [] }).voucherOverBill).toBe(false);
    expect(tender({ total: "0.30", exchangeCredit: null, vouchers: ["0.1", "0.21"], payments: [] }).voucherOverBill).toBe(true);
  });
  it("says how much a new voucher may take: the lesser of its balance and what is left", () => {
    const r = tender({ total: "100.30", exchangeCredit: null, vouchers: ["0.20"], payments: [] });
    expect(r.voucherRoom("500")).toBe("100.10");
    expect(r.voucherRoom("25.5")).toBe("25.50");
  });
});
