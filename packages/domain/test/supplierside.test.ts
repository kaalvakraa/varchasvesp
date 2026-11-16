import { describe, expect, it } from "vitest";
import { SUPPLIER_CLAIM_DAYS, addDaysToDate, billMatchStatus, claimValue, currentEta, daysLate, matchLine, rankQuotes, supplierClaimState, withinApprovalLimit, type MatchLine } from "../src/index.js";

const base: MatchLine = { ordered: "100", received: "100", billed: "100", orderRate: "300", billedRate: "300", short: "0", damaged: "0", hold: "0", orderDone: true };

describe("a bill against the order and the receipt, with tolerances", () => {
  it("flags a rate beyond the half paisa, but not one within it", () => {
    expect(matchLine({ ...base, billedRate: "300.004" }).flags).toEqual([]);
    expect(matchLine({ ...base, billedRate: "300.006" }).flags).toEqual(["rate_differs"]);
  });

  it("lets a percent of the rate through, measured on the ordered rate", () => {
    expect(matchLine({ ...base, billedRate: "306", tolerance: { ratePct: "2" } }).flags).toEqual([]);
    expect(matchLine({ ...base, billedRate: "306.5", tolerance: { ratePct: "2" } }).flags).toEqual(["rate_differs"]);
  });

  it("lets an amount through only when the whole difference on the billed quantity is within it", () => {
    expect(matchLine({ ...base, billedRate: "305", tolerance: { amount: "500" } }).flags).toEqual([]);
    expect(matchLine({ ...base, billedRate: "305", tolerance: { amount: "499.99" } }).flags).toEqual(["rate_differs"]);
  });

  it("compares the bill with the rate the goods were received at when it agrees with the order", () => {
    const r = matchLine({ ...base, billedRate: "300", receiptRate: "290" });
    expect(r.flags).toEqual(["rate_differs_from_receipt"]);
    expect(r.receiptRateDifference).toBe("10.00");
    expect(r.status).toBe("exception");
    // The order rate is reported once: when the bill already differs from the order, the receipt is not flagged as well.
    expect(matchLine({ ...base, billedRate: "310", receiptRate: "290" }).flags).toEqual(["rate_differs"]);
  });

  it("flags a different tax rate and says how much tax it changed", () => {
    const r = matchLine({ ...base, orderGstRate: "5", billedGstRate: "12", billedTaxable: "30000", billedTax: "3600" });
    expect(r.flags).toEqual(["tax_rate_differs"]);
    expect(r.taxDifference).toBe("2100.00");
    expect(matchLine({ ...base, orderGstRate: "5", billedGstRate: "5", billedTaxable: "30000", billedTax: "1500" })).toMatchObject({ flags: [], taxDifference: "0.00" });
  });

  it("allows a percent of the received quantity to be billed over", () => {
    expect(matchLine({ ...base, billed: "101" }).flags).toContain("billed_more_than_received");
    expect(matchLine({ ...base, billed: "101", tolerance: { qtyPct: "1" } }).flags).not.toContain("billed_more_than_received");
    expect(matchLine({ ...base, billed: "102", tolerance: { qtyPct: "1" } }).flags).toContain("billed_more_than_received");
  });

  it("holds a bill against what it says itself, not against goods still to come or still to bill", () => {
    expect(billMatchStatus([matchLine({ ...base, billed: "40" })])).toBe("matched");
    expect(billMatchStatus([matchLine(base), matchLine({ ...base, billedRate: "310" })])).toBe("exception");
    expect(billMatchStatus([matchLine({ ...base, short: "5" })])).toBe("matched");
  });
});

describe("supplier quotes with a quantity and the supplier's usual freight", () => {
  const q = (id: string, rate: string, extra: Partial<Parameters<typeof rankQuotes>[0][number]> = {}) => ({ id, supplier: id, rate, extraCost: "0", minQty: null, leadDays: null, validUntil: null, quotedOn: "2026-06-01", ...extra });

  it("uses the usual freight only when the quote has no extra cost of its own", () => {
    const ranked = rankQuotes([q("a", "100", { profileFreight: "5" }), q("b", "100", { extraCost: "3", profileFreight: "5" })], "2026-06-10", null);
    expect(ranked.find((r) => r.id === "a")).toMatchObject({ landed: "105.00", freightEstimated: true });
    expect(ranked.find((r) => r.id === "b")).toMatchObject({ landed: "103.00", freightEstimated: false });
    expect(ranked[0]!.id).toBe("b");
  });

  it("ranks a quote below those that can supply the quantity, never marks it cheapest, and breaks a tie on lead time", () => {
    const ranked = rankQuotes([q("cheap", "90", { minQty: "500" }), q("slow", "100", { leadDays: 9 }), q("fast", "100", { leadDays: 2 }), q("old", "50", { validUntil: "2026-05-01" })], "2026-06-10", null, "50");
    expect(ranked.map((r) => r.id)).toEqual(["fast", "slow", "cheap", "old"]);
    expect(ranked.find((r) => r.id === "cheap")).toMatchObject({ belowMoq: true, cheapest: false, overCheapestPct: null });
    expect(ranked.find((r) => r.id === "fast")!.cheapest).toBe(true);
  });

  it("ignores the minimum when no quantity is asked", () => {
    expect(rankQuotes([q("cheap", "90", { minQty: "500" }), q("other", "100")], "2026-06-10", null)[0]).toMatchObject({ id: "cheap", belowMoq: false, cheapest: true });
  });
});

describe("claims on a supplier and the dates of an order", () => {
  it("values a claim with GST at the item's rate", () => {
    expect(claimValue("5", "300", "5")).toBe("1575.00");
    expect(claimValue("3", "99.99", "12")).toBe("335.97");
  });

  it("is open, due soon inside three days, overdue after the deadline, and closed once settled or waived", () => {
    expect(supplierClaimState("open", "2026-06-20", "2026-06-10")).toBe("open");
    expect(supplierClaimState("open", "2026-06-20", "2026-06-17")).toBe("due_soon");
    expect(supplierClaimState("open", "2026-06-20", "2026-06-20")).toBe("due_soon");
    expect(supplierClaimState("open", "2026-06-20", "2026-06-21")).toBe("overdue");
    expect(supplierClaimState("settled", "2026-06-20", "2026-07-21")).toBe("closed");
    expect(supplierClaimState("waived", "2026-06-20", "2026-07-21")).toBe("closed");
  });

  it("puts the deadline fifteen days after the receipt, across a month end", () => {
    expect(SUPPLIER_CLAIM_DAYS).toBe(15);
    expect(addDaysToDate("2026-06-20", SUPPLIER_CLAIM_DAYS)).toBe("2026-07-05");
  });

  it("takes the supplier's confirmed date over the one asked for, and counts days late from it", () => {
    expect(currentEta("2026-07-10", "2026-07-20")).toBe("2026-07-20");
    expect(currentEta("2026-07-10", null)).toBe("2026-07-10");
    expect(currentEta(null, null)).toBeNull();
    expect(daysLate("2026-07-10", "2026-07-15")).toBe(5);
    expect(daysLate("2026-07-10", "2026-07-10")).toBe(0);
    expect(daysLate(null, "2026-07-15")).toBeNull();
  });

  it("holds an approver to the limit of their role, with no limit meaning none", () => {
    expect(withinApprovalLimit("1000", "1000")).toBe(true);
    expect(withinApprovalLimit("1000.01", "1000")).toBe(false);
    expect(withinApprovalLimit("99999999", null)).toBe(true);
  });
});
