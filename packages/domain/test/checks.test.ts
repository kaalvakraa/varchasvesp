import { describe, expect, it } from "vitest";
import { assertUniqueKeys, checksOk, compareOutcome, defineCheck, rowsOutcome, runChecks } from "../src/checks.js";

describe("check registry", () => {
  const fine = defineCheck<number>("fine", "error", "books", async () => rowsOutcome([]));
  const broken = defineCheck<number>("broken", "error", "books", async (n) => rowsOutcome(Array.from({ length: n }, (_, i) => ({ ref: `R${i}`, detail: "off" }))));
  const loose = defineCheck<number>("loose", "warn", "supply", async () => rowsOutcome([{ ref: "A", detail: "look" }], "5.00"));
  const total = defineCheck<number>("total", "error", "books", async () => compareOutcome("7.00", [{ ref: "T", detail: "x" }]));
  const agree = defineCheck<number>("agree", "error", "books", async () => compareOutcome(null, [{ ref: "T", detail: "x" }]));

  it("returns results in registry order with the full count but a short list", async () => {
    const r = await runChecks([fine, broken], 30, { limit: 5 });
    expect(r.map((x) => x.key)).toEqual(["fine", "broken"]);
    expect(r[0]).toMatchObject({ ok: true, count: 0, difference: null, items: [] });
    expect(r[1]).toMatchObject({ ok: false, count: 30, difference: "30" });
    expect(r[1]!.items).toHaveLength(5);
  });

  it("keeps an explicit difference and drops the rows of a comparison that agrees", async () => {
    const r = await runChecks([loose, total, agree], 0);
    expect(r[0]).toMatchObject({ difference: "5.00", count: 1, severity: "warn", group: "supply" });
    expect(r[1]).toMatchObject({ ok: false, difference: "7.00", count: 1 });
    expect(r[2]).toMatchObject({ ok: true, difference: null, items: [] });
  });

  it("runs only the named checks", async () => {
    const r = await runChecks([fine, broken, loose], 1, { only: ["loose"] });
    expect(r.map((x) => x.key)).toEqual(["loose"]);
  });

  it("treats a failing warning as acceptable and a failing error as not", async () => {
    expect(checksOk(await runChecks([fine, loose], 0))).toBe(true);
    expect(checksOk(await runChecks([fine, broken], 2))).toBe(false);
  });

  it("refuses a registry with a repeated key", () => {
    expect(() => assertUniqueKeys([fine, fine])).toThrow(/duplicate check key/);
    expect(() => assertUniqueKeys([fine, broken])).not.toThrow();
  });
});
