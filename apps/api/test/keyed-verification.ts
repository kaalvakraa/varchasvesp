/** Opt-in execution coverage using existing business fixtures; never counts an unexecuted route as verified. */
import {randomUUID,createHash} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {sql} from 'drizzle-orm';
import {withTenant,type Db} from '@varchasv/db';
import type {FastifyInstance} from 'fastify';
import type {LogMailer} from '../src/lib/mailer.js';

type Observation={method:string;route:string;tenantId?:string};
type Result={statusCode:number;rawPayload:Buffer};
export function keyedVerification(app:FastifyInstance,db:Db,mailer:LogMailer,run:string){
 if(process.env.VERIFY_KEYED_REPLAY!=='1')return null;
 const observed=new Map<string,Observation>(),verified=new Set<string>();
 const rows:{method:string;route:string;status:number;responseEquivalent:boolean|null;effectsEquivalent:boolean|null;note?:string}[]=[];
 let active=0,epoch=0;
 app.addHook('onResponse',async(req)=>{
  const key=req.headers['idempotency-key'];
  if(typeof key==='string'&&key.startsWith('verify-'))observed.set(key,{method:req.method,route:req.routeOptions.url??req.url,tenantId:req.auth?.tenantId??undefined});
 });
 const eligible=(cookie:string,method:string,url:string)=>!!cookie&&['POST','PUT','PATCH','DELETE'].includes(method)&&!/^\/(auth|sync|iclock)\//.test(url)&&!url.startsWith('/comms/webhook')&&url!=='/comms/process';
 const footprint=async(tenantId:string)=>db.transaction(async tx=>{
  await tx.execute(sql`select set_config('app.tenant_id',${tenantId},true)`);
  const [facts]=await tx.execute(sql`select
   (select count(*)::text from audit_log) as audit_count,
   (select count(*)::text from vouchers) as vouchers,
   (select count(*)::text from gl_entries) as gl_rows,
   (select coalesce(sum(debit),0)::text from gl_entries) as debit,
   (select coalesce(sum(credit),0)::text from gl_entries) as credit,
   (select count(*)::text from stock_ledger) as stock_rows,
   (select coalesce(sum(qty_in),0)::text from stock_ledger) as stock_in,
   (select coalesce(sum(qty_out),0)::text from stock_ledger) as stock_out`);
  return JSON.stringify(facts);
 });
 return {
  eligible,
  begin(){active++;if(active>1)epoch++;return {key:`verify-${randomUUID()}`,epoch};},
  async check(key:string,startEpoch:number,first:Result,replay:()=>Promise<Result>){
   try{
    const meta=observed.get(key);if(!meta)return;
    const routeKey=`${meta.method} ${meta.route}`;
    if(verified.has(routeKey)||first.statusCode<200||first.statusCode>=300)return;
    verified.add(routeKey);
    const before=meta.tenantId?await footprint(meta.tenantId):null;
    const mailHash=()=>createHash('sha256').update(JSON.stringify(mailer.sent)).digest('hex');
    const mailBefore=mailHash();
    const second=await replay();
    const equivalent=second.statusCode===first.statusCode&&second.rawPayload.equals(first.rawPayload);
    const after=meta.tenantId?await footprint(meta.tenantId):null;
    const isolated=active===1&&epoch===startEpoch;
    const effects=isolated?before===after&&mailBefore===mailHash():null;
    rows.push({method:meta.method,route:meta.route,status:first.statusCode,responseEquivalent:equivalent,effectsEquivalent:effects,...(!isolated?{note:'Other fixture operations overlapped; no isolated effect proof claimed'}:{})});
    if(!equivalent)throw Error(`Keyed replay changed HTTP response: ${routeKey}`);
    if(effects===false)throw Error(`Keyed replay repeated a ledger/stock/audit/email effect: ${routeKey}`);
   }finally{active--;}
  },
  async finish(){
   const directory=process.env.KEYED_COVERAGE_DIR??resolve('..','..','.cache','keyed-coverage');
   await mkdir(directory,{recursive:true});
   await writeFile(resolve(directory,`${run}.json`),JSON.stringify({run,at:new Date().toISOString(),rows,routes:app.routeTable.filter(r=>['POST','PUT','PATCH','DELETE'].includes(r.method)).map(r=>({method:r.method,route:r.url})),limits:'Fixtures exercised selected supported operations; equivalent response plus coarse ledger/stock/audit/email effect footprint is not economic or statutory certification.'},null,2)+'\n');
  }
 };
}
