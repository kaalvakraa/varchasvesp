import {expect,it} from "vitest";
import {sql} from "drizzle-orm";
import {withTenant} from "@varchasv/db";
import {closeMonth} from "../src/services/close.js";
import {testApp} from "./helpers.js";

for(const commit of [true,false]) for(const seed of [1,2,3]) it(`opening edits serialize with ${commit?'committed':'rolled-back'} close, seed${seed}`,async()=>{
 const t=await testApp();let release=()=>{};let closing:Promise<unknown>|undefined;
 try {
  const signed=await t.signup(`opening-close-${commit}-${seed}`);expect(signed.status).toBe(201);
  const me=(await t.call(signed.cookie,"GET","/auth/me")).body;
  const account=(await t.call(signed.cookie,"GET","/accounts")).body.find((a:{key:string})=>a.key==="cash");
  let signal=()=>{};const held=new Promise<void>(resolve=>{signal=resolve;});const gate=new Promise<void>(resolve=>{release=resolve;});let backend=0;
  closing=withTenant(t.appDb.db,signed.body.tenantId,async tx=>{
   backend=(await tx.execute<{id:number}>(sql`select pg_backend_pid() as id`))[0]!.id;
   await closeMonth(tx,{tenantId:signed.body.tenantId,userId:me.user.id},"2026-09");
   signal();await gate;
   if(!commit)throw Error("synthetic-close-rollback");
  });
  // Attach rejection handling before the held transaction is released.
  const closeOutcome=closing.then(()=>true,error=>{if(!commit&&error.message==="synthetic-close-rollback")return false;throw error;});
  await Promise.race([held,closeOutcome.then(()=>{throw Error("Close ended before the barrier");})]);
  let settled=false;
  const edit=t.call(signed.cookie,"PATCH",`/accounts/${account.id}`,{openingBalance:"75"}).then(result=>{settled=true;return result;});
  let blocked=false;
  for(let attempt=0;attempt<100&&!settled;attempt++){
   const [row]=await t.ownerDb.db.execute<{blocked:boolean}>(sql`select exists(select 1 from pg_stat_activity where ${backend}::integer=any(pg_blocking_pids(pid))) as blocked`);
   if(row?.blocked){blocked=true;break;}
   await new Promise(resolve=>setTimeout(resolve,20));
  }
  release();await closeOutcome;
  const result=await edit;
  expect(blocked,"Opening edit must wait for the actual close transaction").toBe(true);
  expect(result.status).toBe(commit?409:200);
  if(commit)expect(result.body.error).toBe("opening_frozen");
  const fresh=(await t.call(signed.cookie,"GET","/accounts")).body.find((a:{id:string})=>a.id===account.id);
  expect(fresh.openingBalance).toBe(commit?"0.00":"75.00");
 } finally {release();await closing?.catch(()=>{});await t.close();}
},30000);
