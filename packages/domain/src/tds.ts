import { D, dec, type DecimalInput } from "./money.js";

/**
 * Tax deducted at source on payments other than salary (Form 26Q), and tax collected at source (Form 27EQ). Each rule is effective-dated: the rate and
 * the limits that apply are those in force on the date of the payment, so a payment made under last year's rule keeps last year's result when it is
 * looked at again. Where a rule changed, the older versions are kept below the current one.
 *
 * Sources and what has NOT been verified: the rates and limits are those of the Income-tax Act, 1961 up to 31 March 2026 and of the Income-tax Act, 2025
 * (section 393 for deduction, section 394 for collection) from 1 April 2026. The official text of the 2025 Act could not be read while this was written
 * (the department's site refuses automated requests), so the 2026 rows rest on the owner's review notes and published commentary and are for a qualified
 * accountant to confirm (tracker gate A5) before anyone relies on them for a return.
 */
export interface TdsLimits {
  /** A single payment above this is taxed on its own (0 = no single-payment limit). */
  singleLimit: string;
  /** Payments to one payee in the year above this are taxed (from the first rupee over, or in full: see `excessOnly`). */
  annualLimit: string;
  /** For rent: taxed when the rent for a month (or part of a month) is above this. Replaces the annual limit while it applies. */
  monthlyLimit?: string;
}
export interface TdsVersion extends Partial<TdsLimits> {
  /** First date (YYYY-MM-DD) the version applies to. */
  from: string;
  rateIndividual?: string;
  rateOther?: string;
}
export interface TdsSection extends TdsLimits {
  code: string;
  nature: string;
  /** % when the payee is an individual or HUF, and for everyone else. */
  rateIndividual: string;
  rateOther: string;
  /** Tax only the part of the year's payments above the annual limit (194Q), not all of it. */
  excessOnly?: boolean;
  /** Substitute for the 20% limb of section 206AA (5% for 194Q). */
  noPanRate?: string;
  /** The section of the Income-tax Act, 2025 that carries this deduction from 1 April 2026 (for the quarterly statement). */
  newRef?: string;
  /** First date the section exists (for sections introduced after the base set, e.g. 194R, 194T). Before it, the section does not apply. */
  effectiveFrom?: string;
  /** Changes over time, oldest first. The fields above are the rule before the first version. */
  versions?: TdsVersion[];
}

/** Whether a deduction section is in force on a date: on or after its introduction (if any). The base sections have no `effectiveFrom` and are always in force. */
export const tdsSectionEffective = (section: TdsSection, date?: string): boolean =>
  !section.effectiveFrom || (date ?? new Date().toISOString().slice(0, 10)) >= section.effectiveFrom;

const FROM_2025 = "2025-04-01";
const FROM_2026 = "2026-04-01";

export const TDS_SECTIONS: TdsSection[] = [
  { code: "194C", nature: "Contractors and job work", rateIndividual: "1", rateOther: "2", singleLimit: "30000", annualLimit: "100000", newRef: "393(1) Sl.6(i)" },
  { code: "194H", nature: "Commission and brokerage", rateIndividual: "2", rateOther: "2", singleLimit: "0", annualLimit: "20000", newRef: "393(1) Sl.1(ii)" },
  // Finance Act 2025 section 64: both rent categories use the monthly test from April 2025.
  { code: "194I(a)", nature: "Rent of plant and machinery", rateIndividual: "2", rateOther: "2", singleLimit: "0", annualLimit: "240000", newRef: "393(1) Sl.2(ii)(a)", versions: [{ from: FROM_2025, annualLimit: "0", monthlyLimit: "50000" }] },
  { code: "194I(b)", nature: "Rent of land, building or furniture", rateIndividual: "10", rateOther: "10", singleLimit: "0", annualLimit: "240000", newRef: "393(1) Sl.2(ii)(b)", versions: [{ from: FROM_2025, annualLimit: "0", monthlyLimit: "50000" }] },
  { code: "194J(a)", nature: "Technical services and call centres", rateIndividual: "2", rateOther: "2", singleLimit: "0", annualLimit: "50000", newRef: "393(1) Sl.6(iii)(a)" },
  { code: "194J(b)", nature: "Professional fees", rateIndividual: "10", rateOther: "10", singleLimit: "0", annualLimit: "50000", newRef: "393(1) Sl.6(iii)(b)" },
  // A director's fee, remuneration or commission that is not salary has no threshold: tax from the first rupee.
  { code: "194J(dir)", nature: "Director's fees and commission (not salary)", rateIndividual: "10", rateOther: "10", singleLimit: "0", annualLimit: "0", newRef: "393(1) Sl.6(iii)(c)" },
  { code: "194A", nature: "Interest other than on securities", rateIndividual: "10", rateOther: "10", singleLimit: "0", annualLimit: "10000", newRef: "393(1) Sl.5(iii)" },
  { code: "194Q", nature: "Purchase of goods over Rs 50 lakh", rateIndividual: "0.1", rateOther: "0.1", singleLimit: "0", annualLimit: "5000000", excessOnly: true, noPanRate: "5", newRef: "393(1) Sl.8(ii)" },
  // Added per CA review Q27, each with its introduction date (tdsSectionEffective gates earlier payments). Section 195 (payments to non-residents) has no flat
  // rate — it is per the Act/DTAA with Form 15CA/15CB — so it is a documented special case, not a flat-rate row here, to avoid applying a wrong rate.
  { code: "194T", nature: "Partner's remuneration, interest or commission paid by a firm or LLP (excludes profit share)", rateIndividual: "10", rateOther: "10", singleLimit: "0", annualLimit: "20000", newRef: "393(3)", effectiveFrom: "2025-04-01" },
  { code: "194R", nature: "Benefit or perquisite arising from business or profession, e.g. dealer incentives", rateIndividual: "10", rateOther: "10", singleLimit: "0", annualLimit: "20000", newRef: "393(1) Sl.8(iv)", effectiveFrom: "2022-07-01" },
];

export const tdsSection = (code: string) => TDS_SECTIONS.find((s) => s.code === code);

/** The section as it stands on a date: the latest version that had begun applies over the base rule. With no date, the newest. */
export function sectionOn(section: TdsSection, date?: string): TdsSection {
  const versions = section.versions ?? [];
  const live = date ? versions.filter((v) => v.from <= date) : versions;
  return live.reduce<TdsSection>((s, v) => ({ ...s, ...Object.fromEntries(Object.entries(v).filter(([k, x]) => k !== "from" && x !== undefined)) }), section);
}

/**
 * A reason the ordinary no-PAN or minimum rate does not apply, with who allowed it and for how long. A rate typed in by hand is NOT one: it needs this.
 * Unsupported no-PAN exceptions fail closed until their section-specific eligibility and documentary evidence can be validated.
 */
export interface RateException {
  authority: string;
  reference: string;
  validFrom: string;
  validTo: string;
  rate: DecimalInput;
  /** Legacy input retained for compatibility; cannot establish eligibility. */
  allowsNoPan?: boolean;
}

/** Whether an exception covers a payment: named authority and reference, the payment date within its validity, and PAN where the exception needs one. */
export function exceptionApplies(e: RateException | null | undefined, date: string | undefined, hasPan: boolean): e is RateException {
  if (!e || !e.authority.trim() || !e.reference.trim() || !date) return false;
  if (date < e.validFrom || date > e.validTo) return false;
  // Unsupported no-PAN exceptions fail closed: a checkbox is not legal eligibility evidence.
  return hasPan;
}

export interface TdsInput {
  /** The payment this time. */
  base: DecimalInput;
  /** The date of the payment, which picks the rule in force. */
  date?: string | undefined;
  /** Payments to this payee under this section earlier in the year, and the part of them already taxed. */
  priorBase?: DecimalInput;
  priorTaxedBase?: DecimalInput;
  /** Rent when a monthly limit applies: how many rental months (a part of a month counts as one) this payment covers, and what was already paid, and taxed, for those months. */
  rentalMonths?: number | undefined;
  periodBase?: DecimalInput | undefined;
  periodTaxedBase?: DecimalInput | undefined;
  individual: boolean;
  hasPan: boolean;
  /** Applicable rate in force, when different from the section's prescribed rate (section 206AA). */
  ratesInForce?: DecimalInput | undefined;
  /** A rate typed in by hand. Honoured only when the payee has a PAN and it is not below the rate the section prescribes. */
  rateOverride?: DecimalInput | null | undefined;
  exception?: RateException | null | undefined;
}

export interface TdsResult { rate: string; taxableBase: string; tds: string; noPan: boolean; /** The rate came from a valid exception. */ exceptionApplied: boolean; /** A typed-in rate was set aside, and why. */ overrideIgnored: "no_pan" | "below_statutory" | null }

/** The rate on a payment: the higher no-PAN rate unless a valid exception covers it, and a typed rate only where it cannot lower the deduction below what the law requires. */
function chosenRate(prescribed: ReturnType<typeof dec>, noPanRate: string | undefined, hasPan: boolean, override: DecimalInput | null | undefined, exception: RateException | null | undefined, date: string | undefined, ratesInForce?: DecimalInput) {
  if (exceptionApplies(exception, date, hasPan)) return { rate: dec(exception.rate), exceptionApplied: true, overrideIgnored: null as TdsResult["overrideIgnored"] };
  if (!hasPan) {
    const rate = D.max(prescribed, ratesInForce ?? prescribed, noPanRate ?? 20);
    return { rate, exceptionApplied: false, overrideIgnored: override != null ? ("no_pan" as const) : null };
  }
  if (override != null) {
    const typed = dec(override);
    return typed.gte(prescribed) ? { rate: typed, exceptionApplied: false, overrideIgnored: null } : { rate: prescribed, exceptionApplied: false, overrideIgnored: "below_statutory" as const };
  }
  return { rate: prescribed, exceptionApplied: false, overrideIgnored: null };
}

/** TDS on one payment: what part is over the limits in force on its date, at the right rate, rounded to the rupee (section 288B). */
export function tdsOn(rule: TdsSection, input: TdsInput): TdsResult {
  // A section not yet introduced on the payment date (e.g. 194T before 1 Apr 2025) deducts nothing.
  if (!tdsSectionEffective(rule, input.date)) return { rate: "0.00", taxableBase: "0.00", tds: "0.00", noPan: !input.hasPan, exceptionApplied: false, overrideIgnored: null };
  const section = sectionOn(rule, input.date);
  const base = dec(input.base);
  const prior = dec(input.priorBase ?? 0);
  const priorTaxed = dec(input.priorTaxedBase ?? 0);
  const total = prior.plus(base);
  const annual = dec(section.annualLimit);
  const single = dec(section.singleLimit);
  let taxable = dec(0);
  if (section.monthlyLimit !== undefined) {
    // Rent: the test is each month's rent (a part of a month counts as a month). Earlier payments for the same months are added, so rent paid in
    // instalments is taxed once the month's total is over the limit, and what was already taxed for those months is not taxed again.
    const months = Math.max(1, Math.floor(input.rentalMonths ?? 1));
    const forPeriod = dec(input.periodBase ?? 0).plus(base);
    if (forPeriod.gt(dec(section.monthlyLimit).times(months))) taxable = forPeriod.minus(input.periodTaxedBase ?? 0);
  } else if (section.excessOnly) {
    taxable = D.max(0, total.minus(annual)).minus(D.max(0, prior.minus(annual)));
  } else if (total.gt(annual)) {
    // Over the year's limit: everything not yet taxed is taxed now, including earlier small payments.
    taxable = total.minus(priorTaxed);
  } else if (single.gt(0) && base.gt(single)) {
    taxable = base;
  }
  const prescribed = dec(input.individual ? section.rateIndividual : section.rateOther);
  const picked = chosenRate(prescribed, section.noPanRate, input.hasPan, input.rateOverride, input.exception, input.date, input.ratesInForce);
  return { rate: picked.rate.toFixed(2), taxableBase: taxable.toFixed(2), tds: taxable.times(picked.rate).div(100).toDecimalPlaces(0, D.ROUND_HALF_UP).toFixed(2), noPan: !input.hasPan, exceptionApplied: picked.exceptionApplied, overrideIgnored: picked.overrideIgnored };
}

/** The quarter (1 to 4, April to March) a date falls in. */
export const tdsQuarter = (isoDate: string) => Math.floor(((Number(isoDate.slice(5, 7)) + 8) % 12) / 3) + 1;

// ---- tax collected at source (Form 27EQ) -----------------------------------------------------------------

export interface TcsVersion { from: string; rate: string; noPanRate?: string }
export interface TcsSection { withdrawnFrom?: string; /** First date the collection exists (for items notified later, e.g. luxury goods from 22 Apr 2025). */ effectiveFrom?: string; code: string; nature: string; rate: string; noPanRate: string; note?: string; /** The section of the Income-tax Act, 2025 that carries it from 1 April 2026. */ newRef?: string; versions?: TcsVersion[] }

/**
 * The common collections a seller makes under section 206C of the 1961 Act (section 394 of the 2025 Act from 1 April 2026). A seller of apparel rarely collects
 * any; scrap sales are the usual case. From 1 April 2026 scrap, timber under a forest lease and tendu leaves are collected at 2%.
 */
export const TCS_SECTIONS: TcsSection[] = [
  { code: "206C(1) scrap", nature: "Sale of scrap", rate: "1", noPanRate: "5", newRef: "394(1)", versions: [{ from: FROM_2026, rate: "2" }] },
  { code: "206C(1) timber", nature: "Timber obtained under a forest lease", rate: "2.5", noPanRate: "5", newRef: "394(1)", versions: [{ from: FROM_2025, rate: "2" }] },
  { code: "206C(1) tendu", nature: "Tendu leaves", rate: "5", noPanRate: "5", newRef: "394(1)", versions: [{ from: FROM_2026, rate: "2" }] },
  { code: "206C(1C)", nature: "Parking lot, toll plaza or mining and quarrying lease", rate: "2", noPanRate: "5" },
  { code: "206C(1H)", withdrawnFrom: FROM_2025, nature: "Sale of goods over Rs 50 lakh (omitted from 1 April 2025; for earlier years)", rate: "0.1", noPanRate: "1", note: "Only the part of the year's sales above Rs 50 lakh" },
  // Notified luxury goods over Rs 10 lakh (CBDT notification, from 22 Apr 2025; CA review Q31) — relevant to a premium apparel/footwear retailer. 1% on the whole
  // sale value when it exceeds Rs 10 lakh; the Rs 10 lakh threshold is applied by the caller (like the apparel per-piece value), not in tcsOn.
  { code: "206C(1F) luxury", effectiveFrom: "2025-04-22", nature: "Notified luxury goods over Rs 10 lakh — wrist-watches, handbags, footwear, sportswear, sunglasses and similar", rate: "1", noPanRate: "5", newRef: "394(1) Sl.6", note: "1% on the whole sale value where it exceeds Rs 10 lakh" },
];

export const tcsSection = (code: string) => TCS_SECTIONS.find((s) => s.code === code);

/** The rate and no-PAN rate in force on a date (the newest when no date is given). */
export function tcsSectionEffective(section: TcsSection, date?: string): boolean {
  const d = date ?? new Date().toISOString().slice(0, 10);
  return (!section.effectiveFrom || d >= section.effectiveFrom) && (!section.withdrawnFrom || d < section.withdrawnFrom);
}

export function tcsRateOn(section: TcsSection, date?: string): { rate: string; noPanRate: string } {
  const live = (section.versions ?? []).filter((v) => !date || v.from <= date);
  const last = live[live.length - 1];
  return { rate: last?.rate ?? section.rate, noPanRate: last?.noPanRate ?? section.noPanRate };
}

/**
 * Tax to collect on a sale: the rate in force on the date on the amount, and with no PAN twice the rate or the section's no-PAN rate, whichever is higher.
 * A rate typed in is honoured only with a PAN and not below the prescribed rate; anything lower needs a valid exception.
 */
export function tcsOn(section: TcsSection, input: { base: DecimalInput; hasPan: boolean; date?: string | undefined; rateOverride?: DecimalInput | null | undefined; exception?: RateException | null | undefined }) {
  if (!tcsSectionEffective(section, input.date)) throw new Error("section_not_effective");
  const r = tcsRateOn(section, input.date);
  const picked = chosenRate(dec(r.rate), undefined, input.hasPan, input.rateOverride, input.exception, input.date);
  // The no-PAN rate for collection is the higher of twice the rate and the section's own no-PAN rate.
  let rate = !input.hasPan && !picked.exceptionApplied ? D.max(dec(r.rate).times(2), r.noPanRate) : picked.rate;
  if (!input.hasPan && !picked.exceptionApplied && (!input.date || input.date >= "2023-07-01")) rate = D.min(rate, 20);
  return { rate: rate.toFixed(2), tcs: dec(input.base).times(rate).div(100).toDecimalPlaces(0, D.ROUND_HALF_UP).toFixed(2), noPan: !input.hasPan, exceptionApplied: picked.exceptionApplied, overrideIgnored: picked.overrideIgnored };
}
