import { PT_RULES } from "./payroll.js";

/**
 * Applicability engine (Phase 1 of the compliance programme, docs/compliance/APPLICABILITY.md).
 *
 * The product serves many businesses, so compliance is not hard-coded: each firm declares its own profile
 * (constitution, GST regime, turnover, states, net-worth class, headcount, foreign activity) and this pure
 * function derives which Indian standards, filings, controls and product features apply. It is deterministic and
 * explainable — every non-obvious decision is accompanied by a note citing the instrument. Thresholds that were
 * verified this session carry the date; any still unconfirmed say so. This decides *what applies*; the exact
 * rates/slabs live, effective-dated, in the compliance rule register (ENG-01).
 */

export type Constitution =
  | "proprietorship" | "partnership" | "llp" | "private_ltd" | "public_ltd" | "opc" | "section_8" | "trust" | "society";
export type GstRegime = "unregistered" | "regular" | "composition" | "qrmp" | "sez" | "exporter_lut";
export type NetworthClass = "smc" | "non_smc" | "listed";

export interface EntityProfile {
  constitution: Constitution;
  sector?: string | undefined;
  gstRegime: GstRegime;
  stateCodes: string[]; // states of operation (for PT and multi-state GST)
  turnoverLastFy: number; // rupees
  turnoverCurrentEst: number; // rupees
  employeeCount: number;
  networthClass: NetworthClass; // SMC exemptions; listed companies are on Ind AS
  /** The framework the company declares (for example Ind AS for net worth of Rs 250 crore or more, or by choice). Ignored for a non-company. */
  framework?: "AS" | "Ind AS" | null | undefined;
  foreign: boolean; // import/export of goods or services, or foreign payments
}

export interface Applicability {
  accounting: { framework: "AS" | "Ind AS"; scheduleIIIDivision: "I" | "II" | null; cashFlowStatement: boolean; caro2020: boolean };
  gst: { registered: boolean; returns: string[]; document: "tax_invoice" | "bill_of_supply" | "none"; itcEligible: boolean; eInvoice: boolean; eInvoice30DayWindow: boolean; ewayBill: boolean; minHsnDigits: number | null };
  incomeTax: { taxAudit: boolean; section194Q: boolean; tdsReturns: string[] };
  payroll: { epf: boolean; esi: boolean; professionalTaxStates: { state: string; supported: boolean }[] };
  companySecretary: { applies: boolean; forms: string[] };
  controls: { auditTrailMandatory: boolean; recordRetentionYears: number };
  dataProtection: { dpdpApplies: boolean };
  notes: string[];
}

const CR = 10_000_000; // one crore, in rupees
const isCorporate = (c: Constitution) => c === "private_ltd" || c === "public_ltd" || c === "opc" || c === "section_8";

/** Derive the applicable standards/filings/controls for a firm's profile, as of `asOf` (YYYY-MM-DD, default today). */
export function resolveApplicability(p: EntityProfile, asOf: string = new Date().toISOString().slice(0, 10)): Applicability {
  const notes: string[] = [];
  const corporate = isCorporate(p.constitution);
  const registered = p.gstRegime !== "unregistered";
  const turnover = Math.max(p.turnoverLastFy, p.turnoverCurrentEst);

  // --- Accounting framework (Companies (Ind AS) Rules, 2015) ---
  // Rule 4 of the Companies (Ind AS) Rules 2015 applies Ind AS to companies only: listed companies (and those in the process of listing), unlisted
  // companies with net worth of Rs 250 crore or more, their holding, subsidiary, joint venture and associate companies, and any company that
  // chooses it. Everyone else, and every non-company, keeps the Accounting Standards (AS). Net worth is not in the profile, so an unlisted
  // company is on AS unless it declares Ind AS.
  const framework: "AS" | "Ind AS" = !corporate ? "AS" : p.framework ?? (p.networthClass === "listed" ? "Ind AS" : "AS");
  if (!corporate && p.framework === "Ind AS") notes.push("Ind AS applies only to companies (Companies (Ind AS) Rules, 2015, Rule 4); a non-company keeps the Accounting Standards, so the declared Ind AS is not used.");
  else if (corporate && !p.framework && p.networthClass !== "smc") notes.push("Ind AS also applies to an unlisted company with net worth of Rs 250 crore or more and to its group companies (Companies (Ind AS) Rules, 2015, Rule 4); declare Ind AS in the profile if that is the case.");
  const scheduleIIIDivision = corporate ? (framework === "Ind AS" ? "II" : "I") : null;
  const cashFlowStatement = corporate && p.networthClass !== "smc";
  if (corporate && p.networthClass === "smc") notes.push("SMC is exempt from the cash-flow statement (AS-3) and some other AS disclosures.");
  if (!corporate) notes.push("Schedule III / CARO / cash-flow are Companies Act items; a non-corporate entity keeps books under Income-tax s.44AA instead.");

  // --- GST ---
  const returns: string[] = [];
  let document: Applicability["gst"]["document"] = "tax_invoice";
  if (!registered) { document = "none"; notes.push("Unregistered: no GST returns or tax invoices until registration thresholds are crossed."); }
  else if (p.gstRegime === "composition") {
    returns.push("CMP-08 (quarterly)", "GSTR-4 (annual)");
    document = "bill_of_supply";
    notes.push("Composition: bill of supply (no tax collected, no ITC); CMP-08 + GSTR-4.");
  } else if (p.gstRegime === "qrmp") {
    returns.push("GSTR-1 / IFF (quarterly)", "GSTR-3B (quarterly)");
  } else {
    returns.push("GSTR-1 (monthly)", "GSTR-3B (monthly)");
  }
  if (registered && p.gstRegime !== "composition") {
    if (turnover > 2 * CR) returns.push("GSTR-9 (annual)");
    if (turnover > 5 * CR) returns.push("GSTR-9C (reconciliation)");
  }
  if (p.gstRegime === "sez" || p.gstRegime === "exporter_lut") notes.push("Zero-rated supplies: maintain LUT / claim IGST refund.");
  const itcEligible = registered && p.gstRegime !== "composition";
  const eInvoice = registered && p.gstRegime !== "composition" && turnover > 5 * CR;
  const eInvoice30DayWindow = eInvoice && turnover >= 10 * CR;
  if (eInvoice) notes.push("e-invoicing applies above AATO Rs 5 cr (since 1 Aug 2023); it is based on turnover in ANY FY from 2017-18, so confirm historical turnover too.");
  if (eInvoice30DayWindow) notes.push("AATO >= Rs 10 cr: covered invoices must get an IRN within 30 days (GSTN advisory, from 1 Apr 2025).");
  const ewayBill = registered;
  if (ewayBill) notes.push("e-way bill per consignment above the value threshold (Rs 50,000 assumed; verify the current notification).");
  const minHsnDigits = registered ? (turnover > 5 * CR ? 6 : 4) : null;

  // --- Income-tax / TDS ---
  const taxAudit = turnover > CR;
  if (turnover > CR) notes.push("Tax audit (s.44AB) may apply above Rs 1 cr turnover; the limit is Rs 10 cr where cash receipts and payments are each <= 5%, and presumptive schemes (44AD/44ADA) change this. Confirm with the CA.");
  const section194Q = p.turnoverLastFy > 10 * CR;
  if (section194Q) notes.push("Buyer turnover > Rs 10 cr: s.194Q TDS 0.1% on purchases from a seller above Rs 50 lakh/yr.");
  const tdsReturns = ["24Q (salary)", "26Q (resident non-salary)"];
  if (p.foreign) tdsReturns.push("27Q (non-resident)");
  notes.push("Income-tax Act, 2025 is in force from 1 Apr 2026 (Tax Year 2026-27); section numbers are renumbered but rates are unchanged.");

  // --- Payroll ---
  const epf = p.employeeCount >= 20;
  const esi = p.employeeCount >= 10;
  if (p.employeeCount >= 10 && p.employeeCount < 20) notes.push("ESI applicability starts at 10 employees in most states (20 in a few); EPF at 20 (voluntary below). Confirm the state.");
  const professionalTaxStates = p.stateCodes.map((state) => ({ state, supported: Object.prototype.hasOwnProperty.call(PT_RULES, state) }));
  const unsupportedPt = professionalTaxStates.filter((s) => !s.supported).map((s) => s.state);
  if (unsupportedPt.length) notes.push(`Professional tax slabs not yet built for state(s): ${unsupportedPt.join(", ")} (shown as unsupported rather than a silent zero).`);
  notes.push("Labour Codes are in force from 21 Nov 2025; the 'wages' definition (basic >= 50% of total pay) affects PF/gratuity/bonus bases once the rules settle.");

  // --- Company Secretary ---
  const csForms: string[] = [];
  if (corporate) {
    csForms.push("AOC-4", p.constitution === "opc" ? "MGT-7A" : "MGT-7", "ADT-1", "DIR-3 KYC", "DPT-3", "MSME-1");
    if (p.constitution !== "opc" && p.constitution !== "section_8") csForms.push("Board & AGM minutes (SS-1/SS-2)");
  } else if (p.constitution === "llp") {
    csForms.push("Form 8", "Form 11", "Form 3 (agreement changes)");
  }
  const companySecretary = { applies: corporate || p.constitution === "llp", forms: csForms };
  if (!companySecretary.applies) notes.push("No ROC/secretarial layer for a proprietorship or (non-LLP) partnership.");

  // --- Controls & data ---
  const auditTrailMandatory = corporate;
  if (corporate) notes.push("Audit trail / edit log is mandatory and cannot be disabled for companies keeping books in software (Companies (Accounts) Rules, proviso to 3(1); auditor reports under Rule 11(g)), in force since 1 Apr 2023.");
  const recordRetentionYears = corporate ? 8 : 6;
  const dpdpApplies = true;
  notes.push("DPDP Act personal-data obligations (notice, consent, retention, breach) are phased; substantive duties commence 13 May 2027.");

  return {
    accounting: { framework, scheduleIIIDivision, cashFlowStatement, caro2020: corporate },
    gst: { registered, returns, document, itcEligible, eInvoice, eInvoice30DayWindow, ewayBill, minHsnDigits },
    incomeTax: { taxAudit, section194Q, tdsReturns },
    payroll: { epf, esi, professionalTaxStates },
    companySecretary,
    controls: { auditTrailMandatory, recordRetentionYears },
    dataProtection: { dpdpApplies },
    notes,
  };
}
