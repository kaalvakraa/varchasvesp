import { dec, money } from "./money.js";
import type { ItcHeads } from "./gstfiling.js";
const GST_HEADS = ["igst", "cgst", "sgst", "cess"] as const;
export const emptyHeads = (): ItcHeads => ({igst:"0.00",cgst:"0.00",sgst:"0.00",cess:"0.00"});
/**
 * Interest rates under s.50 CGST (CA-013), coded to the owner/CA decision sheet of 8 December 2026, PENDING THE CA'S SIGN-OFF.
 * s.50(1): 18% a year, only on the tax paid in cash (not on tax set off against input credit).
 * s.50(3): 18% a year, only on input credit wrongly taken AND used.
 */
export const GST_INTEREST_RATES = { "50(1)": "18", "50(3)": "18" } as const;
/** `annualRate` is what was typed; the statutory s.50(1) rate is used whatever it says, and a different one is reported as set aside. */
export interface InterestInput { period:string; dueOn:string; offsetOn:string; annualRate?:string|undefined; netCashLiability:ItcHeads; minimumCashBalance:ItcHeads }
function day(s:string) { const n=Date.parse(s+"T00:00:00Z");if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||!Number.isFinite(n)||new Date(n).toISOString().slice(0,10)!==s)throw Error("invalid_interest_date");return n; }
/** s.50(1) interest on tax paid late. The base is the net tax paid in cash; credit set off is never part of it. */
export function computeInterest(inputs:InterestInput[], portalMinimum:Partial<ItcHeads>={}, selfAssessed:Partial<ItcHeads>={}) {
  let computed=emptyHeads();
  const rate=GST_INTEREST_RATES["50(1)"];
  const rows=inputs.map(i=>{
    if(!/^(0[1-9]|1[0-2])\d{4}$/.test(i.period)||(i.annualRate!==undefined&&(!/^\d+(\.\d{1,2})?$/.test(i.annualRate)||dec(i.annualRate).gt(100))))throw Error("invalid_interest_input");
    const days=Math.max(0,(day(i.offsetOn)-day(i.dueOn))/86400000);
    const cashBenefit=Number(i.period.slice(2)+i.period.slice(0,2))>=202601;
    const base=emptyHeads(), interest=emptyHeads();
    for(const h of GST_HEADS){
      if(!/^\d+(\.\d{1,2})?$/.test(i.netCashLiability[h])||!/^\d+(\.\d{1,2})?$/.test(i.minimumCashBalance[h]))throw Error("invalid_interest_input");
      const net=dec(i.netCashLiability[h]).minus(cashBenefit?i.minimumCashBalance[h]:0);
      base[h]=money(net.gt(0)?net:0);interest[h]=money(dec(base[h]).times(days).times(rate).div(36500));computed[h]=money(dec(computed[h]).plus(interest[h]));
    }
    return {...i,annualRate:rate,typedRateIgnored:i.annualRate!==undefined&&!dec(i.annualRate).eq(rate),days,cashBenefit,base,interest};
  });
  const payable=emptyHeads();for(const h of GST_HEADS){payable[h]=money([computed[h],portalMinimum[h]??"0",selfAssessed[h]??"0"].reduce((a,b)=>dec(a).gte(b)?a:b));}
  return {rows,computed,portalMinimum:{...emptyHeads(),...portalMinimum},payable};
}

/** Credit wrongly taken, by head, how much of it was used (the extent the credit ledger fell below it), and when it was used and reversed. */
export interface ItcInterestInput { utilisedOn:string; reversedOn:string; wronglyAvailed:ItcHeads; utilised:ItcHeads }
/** s.50(3) interest: 18% a year on the part of wrongly taken credit that was also used, from the day it was used to the day it was reversed. */
export function computeItcInterest(inputs:ItcInterestInput[]) {
  const computed=emptyHeads();
  const rate=GST_INTEREST_RATES["50(3)"];
  const rows=inputs.map(i=>{
    const days=Math.max(0,(day(i.reversedOn)-day(i.utilisedOn))/86400000);
    const base=emptyHeads(), interest=emptyHeads();
    for(const h of GST_HEADS){
      if(!/^\d+(\.\d{1,2})?$/.test(i.wronglyAvailed[h])||!/^\d+(\.\d{1,2})?$/.test(i.utilised[h]))throw Error("invalid_interest_input");
      const used=dec(i.utilised[h]).lt(i.wronglyAvailed[h])?dec(i.utilised[h]):dec(i.wronglyAvailed[h]);
      base[h]=money(used);interest[h]=money(used.times(days).times(rate).div(36500));computed[h]=money(dec(computed[h]).plus(interest[h]));
    }
    return {...i,annualRate:rate,days,base,interest};
  });
  return {rows,computed};
}

/**
 * Late fee under s.47 CGST for GSTR-3B and GSTR-1, as data: a fee per day of delay (CGST and SGST together, split half each) up to a cap set by the
 * aggregate annual turnover of the previous year, with a lower day rate and cap for a nil return. `from` is the first tax period (YYYY-MM) a row
 * applies to.
 * SEEDED FROM THE VALUES ALREADY RECORDED IN THE REPOSITORY (docs/compliance/research/02_gst_procedural.md s.9.4, Notifications 19/2021-CT and
 * 20/2021-CT); there was no late-fee calculation in the code before. THE CA MUST CONFIRM THE DAY RATES AND THE CAPS (decision sheet CA-013) before
 * these figures are relied on.
 */
export interface GstLateFeeRule { from:string; perDay:string; nilPerDay:string; nilCap:string; caps:{ aatoUpTo:string|null; cap:string }[] }
export const GST_LATE_FEE_RULES: GstLateFeeRule[] = [
  { from:"2021-06", perDay:"50", nilPerDay:"20", nilCap:"500", caps:[{ aatoUpTo:"15000000", cap:"2000" },{ aatoUpTo:"50000000", cap:"5000" },{ aatoUpTo:null, cap:"10000" }] },
];
/** The late fee for a return filed after its due date. `period` is MMYYYY, `aato` the previous year's aggregate turnover. */
export function gstLateFee(i:{ period:string; dueOn:string; filedOn:string; nil:boolean; aato:string }, rules:GstLateFeeRule[]=GST_LATE_FEE_RULES) {
  if(!/^(0[1-9]|1[0-2])\d{4}$/.test(i.period)||!/^\d+(\.\d{1,2})?$/.test(i.aato))throw Error("invalid_late_fee_input");
  const ym=`${i.period.slice(2)}-${i.period.slice(0,2)}`;
  const rule=[...rules].sort((a,b)=>a.from.localeCompare(b.from)).filter(r=>r.from<=ym).pop();
  if(!rule)throw Error("late_fee_rule_not_found");
  const days=Math.max(0,(day(i.filedOn)-day(i.dueOn))/86400000);
  const perDay=i.nil?rule.nilPerDay:rule.perDay;
  const cap=i.nil?rule.nilCap:rule.caps.find(c=>c.aatoUpTo===null||dec(i.aato).lte(c.aatoUpTo))!.cap;
  const fee=dec(perDay).times(days);
  const total=fee.gt(cap)?dec(cap):fee;
  const cgst=money(total.div(2));
  return { days, perDay, cap, total:money(total), cgst, sgst:money(total.minus(cgst)) };
}
/** Columns are by liability head; credit matrix is by source head then liability head. */
export function paymentDetail(liability:ItcHeads,credit:Record<keyof ItcHeads,ItcHeads>,forwardCash:ItcHeads,rcm:ItcHeads,eco:ItcHeads,shortfall:ItcHeads,interest:ItcHeads,fees:ItcHeads,cashBalance:Partial<ItcHeads>={}) {
  return Object.fromEntries(GST_HEADS.map(h=>{
    const creditUsed=money(GST_HEADS.reduce((s,k)=>s.plus(credit[k][h]),dec(0)));
    const cashTax=money(dec(forwardCash[h]).plus(rcm[h]).plus(eco[h]).plus(shortfall[h]));
    const total=dec(cashTax).plus(interest[h]).plus(fees[h]), gap=total.minus(cashBalance[h]??0);
    return [h,{liability:liability[h],creditUsed,creditBySource:Object.fromEntries(GST_HEADS.map(k=>[k,credit[k][h]])),forwardChargeCash:forwardCash[h],reverseChargeCash:rcm[h],ecoCash:eco[h],itcShortfall:shortfall[h],cashTax,interest:money(interest[h]),lateFee:money(fees[h]),totalCashRequired:money(total),cashLedgerBalance:money(cashBalance[h]??0),additionalCashRequired:money(gap.gt(0)?gap:0)}];
  })) as Record<keyof ItcHeads,{liability:string;creditUsed:string;creditBySource:Record<keyof ItcHeads,string>;forwardChargeCash:string;reverseChargeCash:string;ecoCash:string;itcShortfall:string;cashTax:string;interest:string;lateFee:string;totalCashRequired:string;cashLedgerBalance:string;additionalCashRequired:string}>;
}
