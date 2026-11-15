"use client";
import { toCsv, type computeInterest, type paymentDetail, type ItcHeads } from "@varchasv/domain";
import { rupees } from "@/lib/format";
import { Button, Card } from "../ui";
type Pos={pos:string;taxable:string;igst:string};
export interface ThreeBDetailData {
  "3.1.1":{operator:ItcHeads&{taxable:string};supplier:{taxable:string};reference:string};
  "3.2":{composition:Pos[];uin:Pos[]};
  "5.1":{calculation:ReturnType<typeof computeInterest>};
  "6.1":ReturnType<typeof paymentDetail>;
}
export function ThreeBDetails({data,period}:{data:ThreeBDetailData;period:string}){
  const heads=["igst","cgst","sgst","cess"] as const;
  const rows=[
    ["3.1.1(i) ECO operator taxable value",data["3.1.1"].operator.taxable],
    ["3.1.1(ii) Supplier through ECO taxable value",data["3.1.1"].supplier.taxable],
    ...(["composition","uin"] as const).flatMap(k=>data["3.2"][k].map(r=>[`3.2 ${k}, POS ${r.pos}`,`Taxable ${rupees(r.taxable)}, IGST ${rupees(r.igst)}`])),
  ];
  const exportCsv=()=>{
    const csv=toCsv([["GSTR-3B working details",period],["Source","ERP calculations with captured statement/workpaper inputs; not a portal payment or filing file"],...rows,["Tax head","Credit used","Forward cash","RCM cash","ECO cash","ITC shortfall","Interest","Late fee","Total cash required","Captured cash ledger","Additional cash required"],...heads.map(h=>{const r=data["6.1"][h];return [h,r.creditUsed,r.forwardChargeCash,r.reverseChargeCash,r.ecoCash,r.itcShortfall,r.interest,r.lateFee,r.totalCashRequired,r.cashLedgerBalance,r.additionalCashRequired];}),["Delayed period","Due date","Offset date","Days","Head","Interest base","Computed interest"],...data["5.1"].calculation.rows.flatMap(r=>heads.map(h=>[r.period,r.dueOn,r.offsetOn,r.days,h,r.base[h],r.interest[h]]))]);
    const url=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));Object.assign(document.createElement("a"),{href:url,download:`gstr3b-workpaper-${period}.csv`}).click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  return <Card className="flex flex-col gap-4" id="three-b-details"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-semibold">3B detailed payment and classification workpaper</h2><Button variant="outline" onClick={exportCsv}>Export detailed workpaper</Button></div><p className="text-sm text-muted">Calculated from ERP records and saved workpaper inputs. ECO tax is cash-only. Captured cash balances do not represent a live GST portal ledger, and this workpaper does not offset or file a return.</p>
    <dl className="grid gap-3 sm:grid-cols-2">{rows.map(([label,value])=><div key={label} className="border-b border-border pb-2"><dt className="text-sm text-muted">{label}</dt><dd className="num font-medium">{value}</dd></div>)}</dl>
    <p className="text-xs text-muted">Source reference: {data["3.1.1"].reference||"Not captured"}. Classify composition/UIN customers and capture ECO/interest evidence in the manual workpaper below.</p>
    <h3 className="font-semibold">6.1 payment by tax head</h3><div className="grid gap-3 sm:grid-cols-2">{heads.map(h=>{const r=data["6.1"][h];return <section key={h} className="rounded-lg border border-border p-3"><h4 className="font-semibold">{h.toUpperCase()}</h4><dl className="mt-2 grid grid-cols-2 gap-2 text-sm">{Object.entries({"Tax liability":r.liability,"Paid by credit":r.creditUsed,"Forward cash":r.forwardChargeCash,"Reverse-charge cash":r.reverseChargeCash,"ECO cash":r.ecoCash,"ITC shortfall":r.itcShortfall,"Interest":r.interest,"Late fee":r.lateFee,"Total cash required":r.totalCashRequired,"Captured cash ledger":r.cashLedgerBalance,"Additional cash required":r.additionalCashRequired}).map(([label,value])=><div key={label}><dt className="text-muted">{label}</dt><dd className="num">{rupees(value)}</dd></div>)}</dl><p className="mt-3 text-xs text-muted">Credit sources: {heads.map(k=>`${k.toUpperCase()} ${rupees(r.creditBySource[k])}`).join("; ")}</p></section>;})}</div>
    <h3 className="font-semibold">5.1 interest calculation evidence</h3>{data["5.1"].calculation.rows.length?data["5.1"].calculation.rows.map((r,i)=><div key={i} className="rounded-lg border border-border p-3 text-sm"><p>{r.period}: {r.dueOn} to {r.offsetOn}, {r.days} delayed days, {r.annualRate}% per year.</p><p className="text-muted">{r.cashBenefit?"Eligible minimum cash balance deducted from interest base.":"Minimum-cash benefit not applied to periods before January 2026."}</p>{heads.map(h=><p key={h}>{h.toUpperCase()}: base {rupees(r.base[h])}, computed interest {rupees(r.interest[h])}</p>)}</div>):<p className="text-sm text-muted">No delayed-period inputs captured. Interest uses the saved self-assessed amount or portal minimum, whichever is greater.</p>}
  </Card>;
}
