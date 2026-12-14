import { dec, money, sum } from "@varchasv/domain";

const sections = [
  ["B2B", "B2B"], ["B2CL", "B2CL"], ["B2CS", "B2CS"], ["EXP", "Exports"],
  ["POS", "Counter sales"], ["assetDisposals", "Asset sales"],
  ["creditNotes", "Credit notes (deduct)"], ["posReturns", "Counter returns (deduct)"],
] as const;
type Section = typeof sections[number][0];
export type G1Summary = Partial<Record<Section, { count: number; taxable: string; tax: string }>> & { cancelledInvoices: number };

export function documentTotals(summary?: G1Summary) {
  const rows = sections.map(([key, name]) => {
    const amount = summary?.[key];
    const sign = key === "creditNotes" || key === "posReturns" ? -1 : 1;
    const signed = (x?: string) => money(dec(x ?? 0).times(sign));
    return { key, name, count: amount?.count ?? 0, taxable: signed(amount?.taxable), tax: signed(amount?.tax) };
  });
  return {
    rows, count: rows.reduce((total, r) => total + r.count, 0),
    taxable: money(sum(rows.map(r => r.taxable))), tax: money(sum(rows.map(r => r.tax))),
  };
}
