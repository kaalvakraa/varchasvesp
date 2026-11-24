import { describe, expect, it } from "vitest";
import { TaxInputError, computeLineTax } from "../src/index.js";

// Tax inputs that cannot be real are refused with a code; real inputs are unchanged. Written after the defect (a 500 percent rate posted) was found.
const intra = { supplierState: "27", placeOfSupply: "27" };
const line = (over: Record<string, unknown>) => ({ qty: "1", rate: "100", gstRate: "5", ...over }) as Parameters<typeof computeLineTax>[0];
const codeOf = (fn: () => unknown) => { try { fn(); } catch (e) { return e instanceof TaxInputError ? e.code : `other:${(e as Error).message}`; } return "no error"; };

describe("computeLineTax input bounds", () => {
  it("refuses a discount larger than the line", () => expect(codeOf(() => computeLineTax(line({ discount: "150" }), intra))).toBe("discount_exceeds_line"));
  it("allows a discount equal to the line", () => expect(computeLineTax(line({ discount: "100" }), intra).total).toBe("0.00"));
  it("refuses a rate above 100 and a negative rate", () => {
    expect(codeOf(() => computeLineTax(line({ gstRate: "500" }), intra))).toBe("gst_rate_invalid");
    expect(codeOf(() => computeLineTax(line({ gstRate: "100.01" }), intra))).toBe("gst_rate_invalid");
    expect(codeOf(() => computeLineTax(line({ gstRate: "-5" }), intra))).toBe("gst_rate_invalid");
  });
  it("accepts the whole range up to 100, including fractional rates", () => {
    for (const gstRate of ["0", "0.25", "1.5", "3", "5", "12", "18", "28", "40", "100"]) expect(codeOf(() => computeLineTax(line({ gstRate }), intra))).toBe("no error");
  });
  it("still splits 5 percent on 100 into 2.50 and 2.50", () => {
    const t = computeLineTax(line({}), intra);
    expect([t.cgst, t.sgst, t.igst, t.total]).toEqual(["2.50", "2.50", "0.00", "105.00"]);
  });
});
