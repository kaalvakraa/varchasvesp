import { describe, expect, it } from "vitest";
import { tdsDepositDueDate } from "../src/index.js";

// Rule 30 of the Income-tax Rules, for a deductor who is not an office of the government: tax deducted in a
// month is to be paid to the credit of the Central Government by the 7th of the following month, and tax
// deducted in March by the 30th of April. Missing the date carries interest under section 201(1A), so the
// month-end checklist needs to know it.
describe("the day deducted tax must reach the government", () => {
  it("falls on the 7th of the month after the deduction", () => {
    expect(tdsDepositDueDate("2026-06-20")).toBe("2026-07-07");
    expect(tdsDepositDueDate("2026-06-01")).toBe("2026-07-07");
    expect(tdsDepositDueDate("2026-06-30")).toBe("2026-07-07");
  });

  it("falls on 30 April for tax deducted in March, not 7 April", () => {
    expect(tdsDepositDueDate("2027-03-25")).toBe("2027-04-30");
    expect(tdsDepositDueDate("2027-03-01")).toBe("2027-04-30");
  });

  it("carries December into the next calendar year", () => {
    expect(tdsDepositDueDate("2026-12-10")).toBe("2027-01-07");
  });

  it("reads only the month, so the day of deduction does not move it", () => {
    expect(tdsDepositDueDate("2026-01-31")).toBe(tdsDepositDueDate("2026-01-02"));
  });
});
