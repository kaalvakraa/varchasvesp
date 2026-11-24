import { dec } from "@varchasv/domain";
import { ApiError } from "./client-api";
export interface RentalPeriod { month: string; base: string }
const amountPattern = /^\d+(\.\d{1,2})?$/;
export function rentalAllocationError(rows: RentalPeriod[], base: string): string | null {
  if (!rows.length || rows.some(r=>!/^\d{4}-(0[1-9]|1[0-2])$/.test(r.month) || !amountPattern.test(r.base) || !dec(r.base).gt(0))) return "Enter a rental month and a positive rent amount for every row.";
  if (new Set(rows.map(r=>r.month)).size !== rows.length) return "List each rental month only once.";
  if (!amountPattern.test(base) || !rows.reduce((n,r)=>n.plus(r.base),dec(0)).eq(base)) return "Rental allocations must equal the payment amount.";
  return null;
}
export function fundingAllocations(entries: {id:string;outstanding:string}[], picked: string[], amounts: Record<string,string>) {
  return [...new Set(picked)].map(id=>{
    const row=entries.find(r=>r.id===id);
    if(!row) throw new Error("Refresh the tax list before allocating this deposit.");
    const amount=amounts[id] ?? row.outstanding;
    if(!amountPattern.test(amount)||!dec(amount).gt(0)||dec(amount).gt(row.outstanding)) throw new Error("Each allocation must be positive and no greater than the outstanding tax.");
    return {deductionId:id,amount:dec(amount).toFixed(2)};
  });
}
export function taxErrorMessage(error: unknown): string | undefined {
  if(!(error instanceof ApiError)) return error instanceof Error ? error.message : undefined;
  const code=error.issues?.[0]?.message ?? error.code;
  const messages: Record<string,string>={
    unsupported_no_pan_exception: "No-PAN relief is unavailable until section-specific eligibility and supporting evidence can be verified. The ordinary no-PAN rate applies; a checkbox or a lower-deduction certificate does not establish eligibility.",
    legacy_rental_period_review_required: "Earlier rent payments have no verified rental months. Ask your accountant to review the rent evidence report before recording more rent under this section.",
    rental_periods_required: "Specify the rental month and rent amount for each month covered by this payment.",
    rental_allocation_total_mismatch: "Rental allocations must equal the payment amount.",
    invalid_rental_periods: "Enter each rental month once with a positive rent amount.",
    challan_allocation_exceeds_deposit: "The selected tax allocations exceed this deposit's unused amount. Reduce an allocation or use another deposit.",
    tax_allocation_exceeds_deduction: "This tax has already been allocated in part. Refresh and allocate only its outstanding amount.",
    section_not_effective: "This provision does not apply on the selected date. Section 206C(1H) was withdrawn from 1 April 2025.",
  };
  return messages[code];
}
