"use client";
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {api} from '@/lib/client-api';
import {Alert,Button,Field,Input} from '../ui';

export function OpenFinancialYear(){
  const router=useRouter();
  const [year,setYear]=useState('');
  const [confirm,setConfirm]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState<string|null>(null);
  const [message,setMessage]=useState<string|null>(null);
  async function submit(e:React.FormEvent){
    e.preventDefault();setError(null);setMessage(null);
    const value=Number(year);
    if(!Number.isInteger(value)||value<2000||value>2098){setError('Enter a starting year from 2000 to 2098.');return;}
    if(!confirm){setConfirm(true);return;}
    setBusy(true);
    try{const result=await api<{opened:string[]}>('/fiscal-years',{body:{fromYear:value}});setMessage(result.opened.length?'Financial year opened.':'That year is already configured.');setConfirm(false);router.refresh();}
    catch{setError('The year could not be opened. Check your connection and permissions, then retry.');}
    finally{setBusy(false);}
  }
  return <form onSubmit={submit} className="mb-6 max-w-lg space-y-3 rounded-lg border border-border bg-surface p-4">
    <h2 className="font-semibold">Open a financial year</h2>
    <p className="text-sm text-muted">Configure the year before posting into it. Posting windows and period locks still apply.</p>
    {error?<Alert>{error}</Alert>:null}
    {message?<p role="status" className="text-sm">{message}</p>:null}
    <Field label="Starting year"><Input type="number" min={2000} max={2098} required value={year} disabled={busy} placeholder="2027" onChange={e=>{setYear(e.target.value);setConfirm(false);}} /></Field>
    {confirm?<p className="text-sm">Confirm opening 1 April {year} to 31 March {Number(year)+1}.</p>:null}
    <Button disabled={busy} type="submit">{busy?'Opening…':confirm?'Confirm opening':'Open financial year'}</Button>
    {confirm?<Button type="button" variant="outline" disabled={busy} onClick={()=>setConfirm(false)}>Cancel</Button>:null}
  </form>;
}
