import { dec, money } from "./money.js";
import type { ItcHeads } from "./gstfiling.js";
const GST_HEADS = ["igst", "cgst", "sgst", "cess"] as const;
export const emptyHeads = (): ItcHeads => ({igst:"0.00",cgst:"0.00",sgst:"0.00",cess:"0.00"});
export interface InterestInput { period:string; dueOn:string; offsetOn:string; annualRate:string; netCashLiability:ItcHeads; minimumCashBalance:ItcHeads }
function day(s:string) { const n=Date.parse(s+"T00:00:00Z");if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||!Number.isFinite(n)||new Date(n).toISOString().slice(0,10)!==s)throw Error("invalid_interest_date");return n; }
export function computeInterest(inputs:InterestInput[], portalMinimum:Partial<ItcHeads>={}, selfAssessed:Partial<ItcHeads>={}) {
  let computed=emptyHeads();
  const rows=inputs.map(i=>{
    if(!/^(0[1-9]|1[0-2])\d{4}$/.test(i.period)||!/^\d+(\.\d{1,2})?$/.test(i.annualRate)||dec(i.annualRate).gt(100))throw Error("invalid_interest_input");
    const days=Math.max(0,(day(i.offsetOn)-day(i.dueOn))/86400000);
    const cashBenefit=Number(i.period.slice(2)+i.period.slice(0,2))>=202601;
    const base=emptyHeads(), interest=emptyHeads();
    for(const h of GST_HEADS){
      if(!/^\d+(\.\d{1,2})?$/.test(i.netCashLiability[h])||!/^\d+(\.\d{1,2})?$/.test(i.minimumCashBalance[h]))throw Error("invalid_interest_input");
      const net=dec(i.netCashLiability[h]).minus(cashBenefit?i.minimumCashBalance[h]:0);
      base[h]=money(net.gt(0)?net:0);interest[h]=money(dec(base[h]).times(days).times(i.annualRate).div(36500));computed[h]=money(dec(computed[h]).plus(interest[h]));
    }
    return {...i,days,cashBenefit,base,interest};
  });
  const payable=emptyHeads();for(const h of GST_HEADS){payable[h]=money([computed[h],portalMinimum[h]??"0",selfAssessed[h]??"0"].reduce((a,b)=>dec(a).gte(b)?a:b));}
  return {rows,computed,portalMinimum:{...emptyHeads(),...portalMinimum},payable};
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
