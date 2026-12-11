import { describe, expect, it } from "vitest";
import { statutoryDueDate, upcomingDeadlines, type DueRule } from "../src/duedates.js";

// The seeded rows of migration 0230 (the CA must confirm them; these tests check the arithmetic, not the law).
const RULES: DueRule[] = [
  { kind: "gstr1", label: "GSTR-1", frequency: "monthly", monthsAfter: 1, dueDay: 11, overrides: {}, remindDays: 7 },
  { kind: "gstr3b", label: "GSTR-3B", frequency: "monthly", monthsAfter: 1, dueDay: 20, overrides: {}, remindDays: 7 },
  { kind: "tds_deposit", label: "TDS deposit", frequency: "monthly", monthsAfter: 1, dueDay: 7, overrides: { "03": { monthsAfter: 1, dueDay: 30 } }, remindDays: 7 },
  { kind: "tds_return", label: "TDS return", frequency: "quarterly", monthsAfter: 1, dueDay: 31, overrides: { "03": { monthsAfter: 2, dueDay: 31 } }, remindDays: 7 },
  { kind: "pf", label: "PF", frequency: "monthly", monthsAfter: 1, dueDay: 15, overrides: {}, remindDays: 7 },
  { kind: "esi", label: "ESI", frequency: "monthly", monthsAfter: 1, dueDay: 15, overrides: {}, remindDays: 7 },
  { kind: "pt", label: "PT", frequency: "monthly", monthsAfter: 0, dueDay: 31, overrides: {}, remindDays: 7 },
];
const rule = (kind: string) => RULES.find((r) => r.kind === kind)!;

describe("statutory due dates (CS-011)", () => {
  it("GSTR-1 by the 11th and GSTR-3B by the 20th of the next month, across the year end", () => {
    expect(statutoryDueDate(rule("gstr1"), "2026-11")).toBe("2026-12-11");
    expect(statutoryDueDate(rule("gstr3b"), "2026-11")).toBe("2026-12-20");
    expect(statutoryDueDate(rule("gstr1"), "2026-12")).toBe("2027-01-11");
    expect(statutoryDueDate(rule("gstr3b"), "2027-03")).toBe("2027-04-20");
  });

  it("TDS deposit by the 7th, but March by 30 April", () => {
    expect(statutoryDueDate(rule("tds_deposit"), "2026-11")).toBe("2026-12-07");
    expect(statutoryDueDate(rule("tds_deposit"), "2027-02")).toBe("2027-03-07");
    expect(statutoryDueDate(rule("tds_deposit"), "2027-03")).toBe("2027-04-30");
  });

  it("TDS returns once a quarter: 31 Jul, 31 Oct, 31 Jan, and 31 May for the last quarter", () => {
    expect(statutoryDueDate(rule("tds_return"), "2026-06")).toBe("2026-07-31");
    expect(statutoryDueDate(rule("tds_return"), "2026-09")).toBe("2026-10-31");
    expect(statutoryDueDate(rule("tds_return"), "2026-12")).toBe("2027-01-31");
    expect(statutoryDueDate(rule("tds_return"), "2027-03")).toBe("2027-05-31");
    expect(statutoryDueDate(rule("tds_return"), "2026-05")).toBeNull(); // not a quarter end
  });

  it("PF and ESI by the 15th of the next month", () => {
    expect(statutoryDueDate(rule("pf"), "2027-01")).toBe("2027-02-15");
    expect(statutoryDueDate(rule("esi"), "2027-01")).toBe("2027-02-15");
  });

  it("a due day past the month's end falls on its last day (PT on the 31st in February, leap and common years)", () => {
    expect(statutoryDueDate(rule("pt"), "2027-02")).toBe("2027-02-28");
    expect(statutoryDueDate(rule("pt"), "2028-02")).toBe("2028-02-29");
    expect(statutoryDueDate(rule("pt"), "2026-11")).toBe("2026-11-30");
    expect(statutoryDueDate(rule("pt"), "2026-12")).toBe("2026-12-31");
  });

  it("refuses a malformed period", () => {
    expect(() => statutoryDueDate(rule("pf"), "2026-13")).toThrow();
    expect(() => statutoryDueDate(rule("pf"), "202611")).toThrow();
  });
});

describe("upcoming deadlines", () => {
  it("lists what falls due from today to each rule's reminder window, soonest first", () => {
    const list = upcomingDeadlines(RULES, "2026-12-08");
    // TDS for November fell due yesterday (past), GSTR-3B on the 20th is beyond the 7-day window.
    expect(list.map((d) => `${d.kind} ${d.period} ${d.dueOn} ${d.daysLeft}`)).toEqual([
      "gstr1 2026-11 2026-12-11 3",
      "pf 2026-11 2026-12-15 7",
      "esi 2026-11 2026-12-15 7",
    ]);
  });

  it("includes a deadline due today, and nothing beyond the window", () => {
    const list = upcomingDeadlines(RULES, "2026-12-15");
    expect(list.map((d) => d.kind)).toEqual(["pf", "esi", "gstr3b"]);
    expect(list[0]).toMatchObject({ period: "2026-11", dueOn: "2026-12-15", daysLeft: 0, label: "PF" });
    expect(upcomingDeadlines(RULES, "2026-12-15", { horizonDays: 0 }).map((d) => d.kind)).toEqual(["pf", "esi"]);
  });

  it("finds a quarterly return and a same-month PT deadline", () => {
    expect(upcomingDeadlines(RULES, "2027-05-28").map((d) => `${d.kind} ${d.period} ${d.dueOn}`)).toEqual([
      "tds_return 2027-03 2027-05-31",
      "pt 2027-05 2027-05-31",
    ]);
    expect(upcomingDeadlines(RULES, "2027-04-25").map((d) => `${d.kind} ${d.period} ${d.dueOn}`)).toEqual([
      "tds_deposit 2027-03 2027-04-30",
      "pt 2027-04 2027-04-30",
    ]);
  });
});
