import { dec, type DecimalInput } from "./money.js";

/**
 * Freight for one consignment, three ways. What the LR says it cost (recorded), what was charged on to the customer (billed), and what the
 * transporter's own bill says. When we paid the freight the customer should have been charged exactly what it cost; when the customer pays the
 * transporter on delivery, we should have charged nothing. Cartons are counted against the packages on the LR.
 */
export type FreightFlag = "unrecovered" | "over_recovered" | "transporter_bill_differs" | "packages_differ";

export interface FreightInput {
  recorded: DecimalInput; billed: DecimalInput; freightBy: "paid" | "to_pay"; transporterBill?: DecimalInput | null;
  packages: number; boxCount?: number | null;
}

export function reconcileFreight(i: FreightInput) {
  const recorded = dec(i.recorded), billed = dec(i.billed);
  const expected = i.freightBy === "paid" ? recorded : dec(0);
  const difference = billed.minus(expected);
  const flags: FreightFlag[] = [];
  if (difference.lt(0)) flags.push("unrecovered");
  if (difference.gt(0)) flags.push("over_recovered");
  const hasBill = i.transporterBill != null && i.transporterBill !== "";
  const billDifference = hasBill ? dec(i.transporterBill!).minus(recorded) : null;
  if (billDifference && !billDifference.isZero()) flags.push("transporter_bill_differs");
  const packagesDiffer = i.boxCount != null && i.boxCount !== i.packages;
  if (packagesDiffer) flags.push("packages_differ");
  return {
    recorded: recorded.toFixed(2), billed: billed.toFixed(2), expected: expected.toFixed(2), difference: difference.toFixed(2),
    transporterBill: hasBill ? dec(i.transporterBill!).toFixed(2) : null, transporterDifference: billDifference ? billDifference.toFixed(2) : null,
    packages: i.packages, boxCount: i.boxCount ?? null, flags, ok: flags.length === 0,
  };
}
export type FreightReconciliation = ReturnType<typeof reconcileFreight>;
