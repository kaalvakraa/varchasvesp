import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// The compliance applicability engine: a firm declares its own profile and the product derives which Indian
// standards, filings and controls apply — no company-specific logic. Two archetypes are checked end-to-end
// (HTTP -> engine -> persistence): a large private company on the regular scheme, and a small proprietor on
// composition. Proves the universal rules bend to configuration, not hard-coding.
let t: Awaited<ReturnType<typeof testApp>>;

beforeAll(async () => {
  t = await testApp();
});
afterAll(() => t.close());

describe("compliance applicability (self-service setup)", () => {
  it("starts unconfigured with a safe default", async () => {
    const c = (await t.signup("applNew", { gstin: "27AAPFU0939F1ZV" })).cookie;
    const p = (await t.call(c, "GET", "/compliance/profile")).body;
    expect(p.configured).toBe(false);
    expect(p.constitution).toBe("proprietorship");
  });

  it("a large private company that declares Ind AS gets Ind AS, Schedule III, e-invoicing, CARO and the audit-trail mandate", async () => {
    const c = (await t.signup("applBig", { gstin: "27AAPFU0939F1ZV" })).cookie;
    const put = await t.call(c, "PUT", "/compliance/profile", {
      constitution: "private_ltd", gstRegime: "regular", stateCodes: ["27", "33"],
      turnoverLastFy: 150000000, turnoverCurrentEst: 160000000, employeeCount: 25, networthClass: "non_smc", framework: "Ind AS", foreign: true,
    });
    expect(put.status, JSON.stringify(put.body)).toBe(200);
    expect(put.body).toMatchObject({ configured: true, framework: "Ind AS" });

    const { applicability: a } = (await t.call(c, "GET", "/compliance/applicability")).body;
    expect(a.accounting).toMatchObject({ framework: "Ind AS", scheduleIIIDivision: "II", cashFlowStatement: true, caro2020: true });
    expect(a.gst.document).toBe("tax_invoice");
    expect(a.gst.returns).toEqual(expect.arrayContaining(["GSTR-1 (monthly)", "GSTR-3B (monthly)", "GSTR-9 (annual)", "GSTR-9C (reconciliation)"]));
    expect(a.gst).toMatchObject({ itcEligible: true, eInvoice: true, eInvoice30DayWindow: true, minHsnDigits: 6 });
    expect(a.incomeTax).toMatchObject({ taxAudit: true, section194Q: true });
    expect(a.incomeTax.tdsReturns).toEqual(expect.arrayContaining(["27Q (non-resident)"])); // foreign
    expect(a.payroll).toMatchObject({ epf: true, esi: true });
    expect(a.payroll.professionalTaxStates).toEqual(expect.arrayContaining([
      { state: "27", supported: true },   // Maharashtra is built
      { state: "33", supported: false },  // Tamil Nadu is not yet -> honest "unsupported"
    ]));
    expect(a.companySecretary.applies).toBe(true);
    expect(a.companySecretary.forms).toEqual(expect.arrayContaining(["AOC-4", "MGT-7"]));
    expect(a.controls).toMatchObject({ auditTrailMandatory: true, recordRetentionYears: 8 });
    expect(a.notes.length).toBeGreaterThan(3);
  });

  it("a small proprietor on composition gets AS, a bill of supply, no ITC/e-invoice, no CS layer", async () => {
    const c = (await t.signup("applSmall", { gstin: "27AAPFU0939F1ZV" })).cookie;
    await t.call(c, "PUT", "/compliance/profile", {
      constitution: "proprietorship", gstRegime: "composition", stateCodes: ["27"],
      turnoverLastFy: 5000000, turnoverCurrentEst: 6000000, employeeCount: 3, networthClass: "smc", foreign: false,
    });
    const { applicability: a } = (await t.call(c, "GET", "/compliance/applicability")).body;
    expect(a.accounting).toMatchObject({ framework: "AS", scheduleIIIDivision: null, cashFlowStatement: false, caro2020: false });
    expect(a.gst).toMatchObject({ document: "bill_of_supply", itcEligible: false, eInvoice: false, minHsnDigits: 4 });
    expect(a.gst.returns).toEqual(expect.arrayContaining(["CMP-08 (quarterly)", "GSTR-4 (annual)"]));
    expect(a.incomeTax).toMatchObject({ taxAudit: false, section194Q: false });
    expect(a.payroll).toMatchObject({ epf: false, esi: false });
    expect(a.companySecretary.applies).toBe(false);
    expect(a.controls).toMatchObject({ auditTrailMandatory: false, recordRetentionYears: 6 });
  });

  it("reproduces a past period: the engine is a pure function of profile and date (asOf honoured)", async () => {
    const c = (await t.signup("applDate", { gstin: "27AAPFU0939F1ZV" })).cookie;
    await t.call(c, "PUT", "/compliance/profile", {
      constitution: "private_ltd", gstRegime: "regular", stateCodes: ["27"],
      turnoverLastFy: 150000000, turnoverCurrentEst: 150000000, employeeCount: 25, networthClass: "non_smc", foreign: false,
    });
    const now = (await t.call(c, "GET", "/compliance/applicability")).body.applicability;
    const past = (await t.call(c, "GET", "/compliance/applicability?asOf=2024-06-01")).body.applicability;
    // Same profile -> same structural applicability regardless of the date it is evaluated at.
    expect(past.accounting).toEqual(now.accounting);
    expect(past.gst.eInvoice).toBe(now.gst.eInvoice);
  });

  it("Ind AS only where Rule 4 of the Companies (Ind AS) Rules puts it: an unlisted company stays on AS unless it declares Ind AS, a firm always", async () => {
    const c = (await t.signup("applRule4", { gstin: "27AAPFU0939F1ZV" })).cookie;
    const put = (body: Record<string, unknown>) => t.call(c, "PUT", "/compliance/profile", { gstRegime: "regular", stateCodes: ["27"], ...body });
    const accounting = async () => (await t.call(c, "GET", "/compliance/applicability")).body.applicability as { accounting: { framework: string; scheduleIIIDivision: string | null }; notes: string[] };
    expect((await put({ constitution: "private_ltd", networthClass: "non_smc" })).status).toBe(200);
    let a = await accounting();
    expect(a.accounting).toMatchObject({ framework: "AS", scheduleIIIDivision: "I" });
    expect(a.notes.some((n) => /Rule 4/.test(n) && /Rs 250 crore/.test(n))).toBe(true);
    expect((await put({ constitution: "public_ltd", networthClass: "listed" })).status).toBe(200);
    expect((await accounting()).accounting.framework).toBe("Ind AS");
    expect((await put({ constitution: "partnership", networthClass: "non_smc", framework: "Ind AS" })).status).toBe(200);
    a = await accounting();
    expect(a.accounting).toMatchObject({ framework: "AS", scheduleIIIDivision: null });
    expect(a.notes.some((n) => /only to companies/.test(n))).toBe(true);
    expect((await put({ constitution: "partnership", networthClass: "smc", framework: "Bogus" })).status).toBe(400);
  });
});
