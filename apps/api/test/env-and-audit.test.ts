import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { diff } from "../src/lib/audit.js";

describe("QA-D-024 / DEV-014: env.ts requires DATABASE_URL with no hardcoded credentials", () => {
  it("does not hardcode dev credentials or port 5433 in env.ts and rejects missing DATABASE_URL", async () => {
    const envSrc = readFileSync(join(__dirname, "../src/env.ts"), "utf8");
    expect(envSrc).not.toContain("varchasv_app_dev");
    expect(envSrc).not.toContain("5433");
    const mod = await import("../src/env.js") as { parseEnv?: (raw: Record<string, string | undefined>) => unknown };
    expect(typeof mod.parseEnv).toBe("function");
    expect(() => mod.parseEnv!({})).toThrow();
  });
});

describe("CS-019: audit diff ignores unchanged reordered objects and equivalent decimals", () => {
  it("excludes unchanged nested objects with different key order and equivalent money decimals", () => {
    const before = {
      name: "Bengaluru Trends",
      address: { city: "Bengaluru", line1: "Main Market Road", pincode: "560009" },
      creditLimit: "500000.00",
      code: "0123",
    };
    const patch = {
      name: "Bengaluru Trends Renamed",
      address: { line1: "Main Market Road", city: "Bengaluru", pincode: "560009" },
      creditLimit: "500000",
      code: "0123",
    };
    const result = diff(before, patch);
    expect(result.changed).toBe(true);
    expect(result.before).toEqual({ name: "Bengaluru Trends" });
    expect(result.after).toEqual({ name: "Bengaluru Trends Renamed" });
  });

  it("treats leading-zero identifier changes and actual numeric changes as real changes", () => {
    const d1 = diff({ code: "0123", creditLimit: "500000.00" }, { code: "123", creditLimit: "500000.00" });
    expect(d1.changed).toBe(true);
    expect(d1.before).toEqual({ code: "0123" });
    expect(d1.after).toEqual({ code: "123" });

    const d2 = diff({ creditLimit: "500000.00" }, { creditLimit: "500001" });
    expect(d2.changed).toBe(true);
    expect(d2.before).toEqual({ creditLimit: "500000.00" });
    expect(d2.after).toEqual({ creditLimit: "500001" });
  });
});
