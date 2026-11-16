import { describe, expect, test } from "vitest";
import { cleanExpression, evaluateExpression, hasOperator } from "../lib/expression";
import { parseDateText } from "../lib/field-format";

describe("number box calculator", () => {
  test("works out the examples from the brief", () => {
    expect(evaluateExpression("12*4+3", 2)).toBe("51.00");
    expect(evaluateExpression("(100+18)/2", 2)).toBe("59.00");
    expect(evaluateExpression("12*4+3", 0)).toBe("51");
  });
  test("follows the order of operations and brackets, and a leading minus", () => {
    expect(evaluateExpression("2+3*4", 0)).toBe("14");
    expect(evaluateExpression("(2+3)*4", 0)).toBe("20");
    expect(evaluateExpression("-5+8", 0)).toBe("3");
    expect(evaluateExpression("10-2-3", 0)).toBe("5");
    expect(evaluateExpression("2*-3", 0)).toBe("-6");
  });
  test("uses exact decimals, not floats", () => {
    expect(evaluateExpression("0.1+0.2", 2)).toBe("0.30");
    expect(evaluateExpression("1/3", 4)).toBe("0.3333");
    expect(evaluateExpression("2.5*3", 1)).toBe("7.5");
  });
  test("rounds half up to the places asked for", () => {
    expect(evaluateExpression("7/2", 0)).toBe("4");
    expect(evaluateExpression("1.005*1", 2)).toBe("1.01");
  });
  test("understands the multiplication and division signs people type, commas and the rupee sign", () => {
    expect(evaluateExpression("12x4", 0)).toBe("48");
    expect(evaluateExpression("12×4", 0)).toBe("48");
    expect(evaluateExpression("100÷4", 0)).toBe("25");
    expect(evaluateExpression("₹1,000+500", 0)).toBe("1500");
  });
  test("refuses anything that is not a calculation: no eval, no code, no unbalanced brackets, no division by zero", () => {
    for (const bad of ["", "abc", "1+", "(1+2", "1+2)", "1/0", "alert(1)", "2**3", "1;2", "process.exit()", "1e5", "5 5", "()", "*3", "1+*2"]) expect(evaluateExpression(bad, 2), bad).toBeNull();
    expect(evaluateExpression("9".repeat(200), 0)).toBeNull();
    expect(evaluateExpression("(".repeat(30) + "1" + ")".repeat(30), 0)).toBeNull();
  });
  test("tells a calculation from a number", () => {
    for (const t of ["12*4+3", "(100+18)/2", "5x3", "10-2", "1/2"]) expect(hasOperator(t), t).toBe(true);
    for (const t of ["", "12", "12.5", "-5", "+3", "1,200.50"]) expect(hasOperator(t), t).toBe(false);
  });
  test("a calculation keeps only calculator characters while it is typed", () => {
    expect(cleanExpression("12*4+3abc")).toBe("12*4+3");
  });
});

describe("date box", () => {
  const today = "2026-11-16";
  test("a bare day is that day of this month", () => {
    expect(parseDateText("5", today)).toBe("2026-11-05");
    expect(parseDateText("28", today)).toBe("2026-11-28");
  });
  test("day and month land in the financial year of today (April to March)", () => {
    expect(parseDateText("5/3", today)).toBe("2027-03-05");
    expect(parseDateText("5-3", today)).toBe("2027-03-05");
    expect(parseDateText("5/12", today)).toBe("2026-12-05");
    expect(parseDateText("1/4", today)).toBe("2026-04-01");
    expect(parseDateText("0503", today)).toBe("2027-03-05");
    expect(parseDateText("5 mar", today)).toBe("2027-03-05");
  });
  test("in January to March the year before applies to April to December", () => {
    expect(parseDateText("5/12", "2027-02-10")).toBe("2026-12-05");
    expect(parseDateText("5/3", "2027-02-10")).toBe("2027-03-05");
  });
  test("a year typed in full is kept as typed", () => {
    expect(parseDateText("5/3/2026", today)).toBe("2026-03-05");
    expect(parseDateText("050326", today)).toBe("2026-03-05");
  });
  test("t is today, +3 is three days on, and nonsense is refused", () => {
    expect(parseDateText("t", today)).toBe(today);
    expect(parseDateText("+3", today)).toBe("2026-11-19");
    expect(parseDateText("-1", today)).toBe("2026-11-15");
    expect(parseDateText("31/2", today)).toBeNull();
    expect(parseDateText("xx", today)).toBeNull();
  });
});
