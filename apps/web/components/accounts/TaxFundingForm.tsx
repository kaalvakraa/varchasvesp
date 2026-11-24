"use client";
import { useEffect, useId, useState } from "react";
import { dec } from "@varchasv/domain";
import { api } from "@/lib/client-api";
import { fundingAllocations } from "@/lib/tax-evidence";
import { todayIso } from "@/lib/format";
import { Alert, Button, Field, Input, Select } from "../ui";
interface Entry { id:string; label:string; outstanding:string }
interface Deposit { id:string; paidOn:string; bsrCode:string; challanSerial:string; amount:string; availableAmount:string; status:string }
export function TaxFundingForm({entries,challans,banks,kind,companyId,busy,call,money}:{entries:Entry[];challans:Deposit[];banks:{id:string;name:string}[];kind:"tds"|"tcs";companyId?:string;busy:boolean;call:(fn:()=>Promise<unknown>,done?:()=>void)=>Promise<void>;money:(value:string)=>string}) {
 const prefix=useId();
 const [picked,setPicked]=useState<string[]>([]),[amounts,setAmounts]=useState<Record<string,string>>({}),[existing,setExisting]=useState("");
 const [paidOn,setPaidOn]=useState(""),[bank,setBank]=useState(""),[bsr,setBsr]=useState(""),[serial,setSerial]=useState(""),[amount,setAmount]=useState("");
 useEffect(()=>setPaidOn(todayIso()),[]);
 let allocations:{deductionId:string;amount:string}[]=[],error:string|null=null;
 try {allocations=fundingAllocations(entries,picked,amounts);}catch(e){error=e instanceof Error?e.message:"Check the selected allocations.";}
 const total=allocations.reduce((n,a)=>n.plus(a.amount),dec(0)).toFixed(2);
 useEffect(()=>setAmount(total==="0.00"?"":total),[total]);
 const deposits=challans.filter(c=>c.status==="posted" && Number(c.availableAmount)>0);
 const deposit=deposits.find(c=>c.id===existing);
 const capacity=existing?deposit?.availableAmount:amount;
 const exceeds=!!capacity && /^\d+(\.\d{1,2})?$/.test(capacity) && dec(total).gt(capacity);
 const submit=(event:React.FormEvent)=>{
  event.preventDefault();
  if(error||exceeds) return;
  void call(()=>existing?api(`/tds/challans/${existing}/allocations`,{body:{allocations}}):api("/tds/challans",{body:{kind,companyId,paidOn,amount,accountId:bank,bsrCode:bsr,challanSerial:serial,...(allocations.length?{allocations}:{})}}),()=>{setPicked([]);setAmounts({});setBsr("");setSerial("");});
 };
 return <form onSubmit={submit} className="flex flex-col gap-4">
  <p className="text-sm text-muted">Allocate all or part of each outstanding tax amount. Each deposit can fund only its unused balance.</p>
  <fieldset><legend className="mb-2 text-sm font-medium">Tax to deposit</legend>
   {entries.length?<ul className="max-h-64 overflow-y-auto divide-y divide-rule">{entries.map(row=><li key={row.id} className="flex flex-wrap items-center gap-2 py-2 text-sm">
    <label className="flex min-w-0 flex-1 items-center gap-2"><input type="checkbox" checked={picked.includes(row.id)} disabled={busy} onChange={e=>setPicked(e.target.checked?[...picked,row.id]:picked.filter(id=>id!==row.id))}/><span>{row.label}<span className="ml-2 text-muted">Outstanding {money(row.outstanding)}</span></span></label>
    {picked.includes(row.id)?<Input aria-label={`Allocate for ${row.label}`} value={amounts[row.id]??row.outstanding} onChange={e=>setAmounts({...amounts,[row.id]:e.target.value})} inputMode="decimal" className="num w-32" required/>:null}
   </li>)}</ul>:<p className="text-sm text-muted">There is no outstanding tax in this year.</p>}
  </fieldset>
  <div className="flex flex-wrap items-end gap-4">
   <Field label="Deposit" htmlFor={`${prefix}-existing`}><Select id={`${prefix}-existing`} value={existing} onChange={e=>setExisting(e.target.value)} className="max-w-full"><option value="">Record a new deposit</option>{deposits.map(c=><option key={c.id} value={c.id}>{c.paidOn} · {c.bsrCode}/{c.challanSerial} · unused {money(c.availableAmount)}</option>)}</Select></Field>
   {!existing?<>
    <Field label="Paid on" htmlFor={`${prefix}-date`}><Input id={`${prefix}-date`} type="date" value={paidOn} onChange={e=>setPaidOn(e.target.value)} required/></Field>
    <Field label="Bank or cash account" htmlFor={`${prefix}-bank`}><Select id={`${prefix}-bank`} value={bank} onChange={e=>setBank(e.target.value)} required className="w-56"><option value=""/>{banks.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</Select></Field>
    <Field label="BSR code" htmlFor={`${prefix}-bsr`}><Input id={`${prefix}-bsr`} value={bsr} onChange={e=>setBsr(e.target.value)} pattern="\d{7}" maxLength={7} className="num w-32" required/></Field>
    <Field label="Challan serial" htmlFor={`${prefix}-serial`}><Input id={`${prefix}-serial`} value={serial} onChange={e=>setSerial(e.target.value)} pattern="\d{1,8}" maxLength={8} className="num w-32" required/></Field>
    <Field label="Amount deposited" htmlFor={`${prefix}-amount`}><Input id={`${prefix}-amount`} value={amount} onChange={e=>setAmount(e.target.value)} pattern="\d+(\.\d{1,2})?" inputMode="decimal" className="num w-36" required/></Field>
   </>:null}
   <Button type="submit" disabled={busy||!!error||exceeds||(existing?!deposit||!allocations.length:!bank||!bsr||!serial||!amount)}>{existing?"Allocate deposit":"Record deposit"}</Button>
  </div>
  <p role="status" className="text-sm">Selected allocations: <span className="num font-medium">{money(total)}</span>{deposit?` · Deposit unused balance: ${money(deposit.availableAmount)}`:""}</p>
  {error||exceeds?<Alert>{error??"Selected allocations exceed the deposit amount. Reduce an allocation or increase the amount deposited."}</Alert>:null}
 </form>;
}
