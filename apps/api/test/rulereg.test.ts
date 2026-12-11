import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { ESI, PF, PT_RULES, pfWageCeilingOn } from "@varchasv/domain";
import { tables } from "@varchasv/db";
import { and, eq } from "drizzle-orm";
import { resolveRule, ruleHistory } from "../src/services/rulereg.js";
import { testApp } from "./helpers.js";

// ENG-01: the effective-dated compliance rule register. These tests prove (1) the seeded rules faithfully encode
// the current code constants (a drift guard: change a constant without a new rule version and this fails), (2) the
// resolver picks the version in force at a date and reproduces a past period exactly, and (3) an unknown rule or a
// pre-effective date resolves to null. The register does not yet drive any engine (that is the per-gap next step),
// so no existing behaviour changes.
let t: Awaited<ReturnType<typeof testApp>>;
const resolve = (ruleId: string, asOf: string, jurisdiction?: string) =>
  t.ownerDb.db.transaction((tx) => resolveRule(tx, ruleId, asOf, jurisdiction));

const TEST_RULE = "TEST.ENG01.EFFDATE";

beforeAll(async () => {
  t = await testApp();
  // Clean any leftover fixture rows, then seed two versions of a throwaway rule to exercise effective-dating.
  await t.ownerDb.db.delete(tables.complianceRules).where(eq(tables.complianceRules.ruleId, TEST_RULE));
  await t.ownerDb.db.insert(tables.complianceRules).values([
    { ruleId: TEST_RULE, domain: "PAY", jurisdiction: "IN", sourceCitation: "fixture v1", effectiveFrom: "2020-01-01", effectiveTo: "2024-01-01", version: 1, parameters: { rate: "10" }, status: "DRAFT" },
    { ruleId: TEST_RULE, domain: "PAY", jurisdiction: "IN", sourceCitation: "fixture v2", effectiveFrom: "2024-01-01", effectiveTo: null, version: 2, parameters: { rate: "12" }, status: "DRAFT" },
  ]);
});
afterAll(async () => {
  await t.ownerDb.db.delete(tables.complianceRules).where(eq(tables.complianceRules.ruleId, TEST_RULE));
  await t.close();
});

describe("compliance rule register (ENG-01)", () => {
  it("seeds the current PF/ESI/PT constants faithfully (drift guard)", async () => {
    // Resolve before the 17 Sep 2026 ceiling change so v1 (the current code constant) is in force.
    const pf = await resolve("PAY.PF", "2026-08-01");
    expect(pf, "PAY.PF is seeded").not.toBeNull();
    // The ceiling lives in the effective-dated PF_WAGE_CEILINGS table, the rates in PF (CA-008).
    expect(pf!.parameters, "register PAY.PF v1 equals the code constants").toEqual({ ...PF, wageCeiling: pfWageCeilingOn("2026-08-01") });
    expect((await resolve("PAY.PF", "2026-09-17"))!.parameters.wageCeiling, "register v2 equals the ceiling from 17 Sep 2026").toBe(pfWageCeilingOn("2026-09-17"));
    expect(pf!.status).toBe("IMPLEMENTED-SOURCE-UNVERIFIED");

    const esi = await resolve("PAY.ESI", "2026-11-25");
    expect(esi!.parameters, "register PAY.ESI equals the code constant").toEqual({ ...ESI });

    // Maharashtra (state 27) professional tax: register must equal PT_RULES["27"] exactly.
    const pt = await resolve("PAY.PT.27", "2026-11-25", "27");
    expect(pt, "PAY.PT.27 is seeded under jurisdiction 27").not.toBeNull();
    expect(pt!.parameters, "register PAY.PT.27 equals PT_RULES['27']").toEqual(PT_RULES["27"]);
  });

  it("every seeded rule carries a source citation (explainability)", async () => {
    for (const id of ["PAY.PF", "PAY.ESI"]) {
      const r = await resolve(id, "2026-11-25");
      expect(r!.sourceCitation.length, `${id} cites a source`).toBeGreaterThan(10);
    }
  });

  it("resolves the version in force at a date, and reproduces a past period exactly", async () => {
    expect((await resolve(TEST_RULE, "2022-06-01"))!.version, "mid-2022 is under v1").toBe(1);
    expect((await resolve(TEST_RULE, "2022-06-01"))!.parameters).toEqual({ rate: "10" });
    expect((await resolve(TEST_RULE, "2025-06-01"))!.version, "mid-2025 is under v2").toBe(2);
    expect((await resolve(TEST_RULE, "2025-06-01"))!.parameters).toEqual({ rate: "12" });
    // The boundary belongs to the new version (effective_from inclusive, effective_to exclusive).
    expect((await resolve(TEST_RULE, "2024-01-01"))!.version, "the changeover date is v2").toBe(2);
    expect((await resolve(TEST_RULE, "2023-12-31"))!.version, "the day before is still v1").toBe(1);
  });

  it("returns null before a rule is in force, and for an unknown rule", async () => {
    expect(await resolve(TEST_RULE, "2019-06-01"), "before any version").toBeNull();
    expect(await resolve("NO.SUCH.RULE", "2026-11-25"), "unknown rule").toBeNull();
    expect(await resolve("PAY.PT.27", "2026-11-25", "99"), "wrong jurisdiction").toBeNull();
  });

  it("exposes the full version history of a rule, newest first", async () => {
    const hist = await t.ownerDb.db.transaction((tx) => ruleHistory(tx, TEST_RULE));
    expect(hist.map((h) => h.version)).toEqual([2, 1]);
  });

  it("the register table is append-only to the app role (SELECT only, no INSERT/UPDATE grant)", async () => {
    // The app connection may read the law but not write it; rules are maintained by migration/maintainer.
    const readable = await t.appDb.db.select().from(tables.complianceRules).where(and(eq(tables.complianceRules.ruleId, "PAY.PF"), eq(tables.complianceRules.jurisdiction, "IN")));
    expect(readable.length, "app role can read the rule's versions").toBeGreaterThanOrEqual(1);
    await expect(
      t.appDb.db.insert(tables.complianceRules).values({ ruleId: "PAY.HACK", domain: "PAY", sourceCitation: "x", effectiveFrom: "2026-01-01", version: 1, parameters: {}, status: "DRAFT" }),
      "app role cannot insert a rule",
    ).rejects.toThrow();
  });
});

describe("research deltas recorded in the register (W1)", () => {
  it("D1: the EPF wage ceiling is effective-dated — Rs 15,000 before 17 Sep 2026, Rs 25,000 on/after", async () => {
    const before = await resolve("PAY.PF", "2026-08-31");
    expect(before!.version, "pre-change resolves v1").toBe(1);
    expect(before!.parameters.wageCeiling).toBe("15000");
    const after = await resolve("PAY.PF", "2026-10-01");
    expect(after!.version, "post-change resolves the newer version").toBe(2);
    expect(after!.parameters.wageCeiling, "ceiling raised to 25,000 (S.O. 5109(E))").toBe("25000");
    // The changeover day itself is on the new ceiling.
    expect((await resolve("PAY.PF", "2026-09-17"))!.parameters.wageCeiling).toBe("25000");
    expect(after!.sourceCitation).toMatch(/5109/);
  });

  it("D4: section 194T is recorded (firm->partner TDS, 10%, over Rs 20,000, from 1 Apr 2025)", async () => {
    const before = await resolve("IT.TDS.194T", "2025-03-31");
    expect(before, "not in force before 1 Apr 2025").toBeNull();
    const r = await resolve("IT.TDS.194T", "2026-11-26");
    expect(r, "194T in force now").not.toBeNull();
    expect(r!.parameters).toMatchObject({ ratePct: "10", thresholdAnnual: "20000", newSectionAct2025: "393" });
  });
});
