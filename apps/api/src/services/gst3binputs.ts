import { z } from "zod";
const Amount=z.string().regex(/^\d+(\.\d{1,2})?$/);
const Heads=z.object({igst:Amount.default("0"),cgst:Amount.default("0"),sgst:Amount.default("0"),cess:Amount.default("0")});
const Day=z.iso.date();
export const ThreeBControls=z.object({
  customerTypes:z.record(z.uuid(),z.enum(["regular","composition","uin"])).default({}),
  ecoOperator:z.object({taxable:Amount.default("0"),...Heads.shape}).default({taxable:"0",igst:"0",cgst:"0",sgst:"0",cess:"0"}),
  ecoSupplierTaxable:Amount.default("0"),
  ecoSupplierIncludedInBooks:z.boolean().default(false),
  ecoOperatorIncludedInBooks:z.boolean().default(false),
  interestPeriods:z.array(z.object({period:z.string().regex(/^(0[1-9]|1[0-2])\d{4}$/),dueOn:Day,offsetOn:Day,annualRate:Amount.refine(v=>Number(v)<=100),netCashLiability:Heads,minimumCashBalance:Heads})).max(36).refine(rows=>new Set(rows.map(r=>r.period)).size===rows.length,"duplicate_interest_period").default([]),
  portalInterestMinimum:Heads.default({igst:"0",cgst:"0",sgst:"0",cess:"0"}),
  cashLedgerBalance:Heads.default({igst:"0",cgst:"0",sgst:"0",cess:"0"}),
  useStatementImports:z.boolean().default(false),
  evidenceReference:z.string().trim().max(300).default(""),
});
export type ThreeBControlInput=z.infer<typeof ThreeBControls>;
