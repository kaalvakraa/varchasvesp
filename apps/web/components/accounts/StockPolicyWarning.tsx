import Link from "next/link";
import {Alert} from "../ui";

export type StockPolicyStatus = {basis: "ledger" | "register"; effectiveFrom: string | null; reviewRequired: boolean};
export function StockPolicyWarning({policy, comparisonPolicy}: {policy?: StockPolicyStatus; comparisonPolicy?: StockPolicyStatus}) {
  if (!policy?.reviewRequired && !comparisonPolicy?.reviewRequired) return null;
  return <div className="mb-4" role="alert"><Alert>
    Stock reporting needs accounting review{comparisonPolicy?.reviewRequired ? " in the current or comparison period" : ""}. Historical figures have been preserved, but the opening bridge has not been approved. These statements must not be treated as reconciled financial evidence. <Link href="/settings/financial-years" className="font-medium underline">Review the stock reporting policy</Link>.
  </Alert></div>;
}
