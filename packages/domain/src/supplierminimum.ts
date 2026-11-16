import { dec, type DecimalInput } from "./money.js";

/** Supplier minimum value is net of discount, before GST; quantities must share a base unit. */
export function supplierMinimumVerdict(input: { netValue: DecimalInput; quantity: DecimalInput; minValue: DecimalInput | null; minQuantity: DecimalInput | null }) {
  const value = dec(input.minValue ?? 0).minus(input.netValue);
  const quantity = dec(input.minQuantity ?? 0).minus(input.quantity);
  return { valueShort: (value.gt(0) ? value : dec(0)).toFixed(2), quantityShort: (quantity.gt(0) ? quantity : dec(0)).toFixed(4), allowed: value.lte(0) && quantity.lte(0) };
}
