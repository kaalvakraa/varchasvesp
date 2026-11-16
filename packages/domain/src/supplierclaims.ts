import { dec, money, type DecimalInput } from "./money.js";

/** Days after a goods receipt within which a short or damaged delivery should be claimed. */
export const SUPPLIER_CLAIM_DAYS = 15;
/** A claim this many days from its deadline, or closer, is shown as due soon. */
export const CLAIM_WARN_DAYS = 3;

export type SupplierClaimState = "open" | "due_soon" | "overdue" | "closed";

const dayMs = 86_400_000;

function addDaysIso(date: string, days: number) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * dayMs).toISOString().slice(0, 10);
}

function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / dayMs);
}

/** What a claim is worth: the quantity at the receipt rate, with GST at the item's rate. */
export function claimValue(qty: DecimalInput, rate: DecimalInput, gstRate: DecimalInput) {
  const taxable = dec(qty).times(rate);
  return money(taxable.plus(taxable.times(gstRate).div(100)));
}

/** Where a claim stands today: closed once settled or waived, otherwise overdue past its deadline, due soon within the warning window. */
export function supplierClaimState(status: string, deadline: string, today: string): SupplierClaimState {
  if (status !== "open") return "closed";
  const left = daysBetween(today, deadline);
  if (left < 0) return "overdue";
  return left <= CLAIM_WARN_DAYS ? "due_soon" : "open";
}

/**
 * Whether someone may approve an order of this value: within the company limit, and within the limit set for their own role if there is one.
 * A limit of null means none. The company limit only matters to people without the approve right, so it is not checked here.
 */
export function withinApprovalLimit(total: DecimalInput, roleLimit: DecimalInput | null) {
  return roleLimit === null || dec(total).lte(roleLimit);
}

/** The date an order is now expected: the supplier's confirmed date if there is one, otherwise the one we asked for. */
export function currentEta(expectedOn: string | null, confirmedOn: string | null) {
  return confirmedOn ?? expectedOn;
}

/** Days an order is past its date (zero or less is not late); null when no date was ever given. */
export function daysLate(eta: string | null, today: string) {
  return eta === null ? null : daysBetween(eta, today);
}

export { addDaysIso as addDaysToDate };
