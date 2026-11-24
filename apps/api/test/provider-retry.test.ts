import {afterAll,beforeAll,expect,it} from "vitest";
import {randomUUID} from "node:crypto";
import {sql} from "drizzle-orm";
import {withTenant} from "@varchasv/db";
import {testApp} from "./helpers.js";
import {durableProviderCall} from "../src/services/provider-receipts.js";
import {gsp,SimulatorGsp,useGsp,GspError} from '../src/integrations/gsp.js';
import {requestContext} from '../src/lib/requestcontext.js';

let t:Awaited<ReturnType<typeof testApp>>;
let tenantId:string;
beforeAll(async()=>{t=await testApp();const s=await t.signup('providerretry');tenantId=s.body.tenantId;});
afterAll(()=>t.close());
const run=(op:string,request:unknown,send:()=>Promise<unknown>)=>durableProviderCall(t.appDb.db,tenantId,'test-provider',op,request,send);

it('accepted provider result survives a financial rollback and process-independent retry, retaining dates',async()=>{
  let sends=0;const op=randomUUID();const date=new Date('2026-11-23T00:00:00Z');
  await expect(withTenant(t.appDb.db,tenantId,async()=>{
    await run(op,{doc:'one'},async()=>{sends++;return {ackDate:date,reference:'accepted'};});
    throw Error('local posting failed');
  })).rejects.toThrow('local posting failed');
  const again=await run(op,{doc:'one'},async()=>{sends++;return {};}) as {ackDate:Date;reference:string};
  expect(sends).toBe(1);expect(again.reference).toBe('accepted');expect(again.ackDate).toBeInstanceOf(Date);expect(again.ackDate.toISOString()).toBe(date.toISOString());
});
it('concurrent identical calls never invoke the provider twice',async()=>{
  let sends=0;const op=randomUUID();
  const rs=await Promise.allSettled(Array.from({length:4},()=>run(op,{doc:'parallel'},async()=>{sends++;await new Promise(r=>setTimeout(r,30));return {id:'one'};})));
  expect(sends).toBe(1);expect(rs.some(r=>r.status==='fulfilled')).toBe(true);
  expect(await run(op,{doc:'parallel'},async()=>{throw Error('must not resend');})).toEqual({id:'one'});
});
it('unknown acceptance blocks blind retries even under a different client request',async()=>{
  const op=randomUUID();let sends=0;
  await expect(run(op,{doc:'timeout'},async()=>{sends++;throw Error('connection lost after send');})).rejects.toThrow();
  await expect(run(op,{doc:'timeout'},async()=>{sends++;return {};})).rejects.toMatchObject({code:'provider_outcome_uncertain'});
  expect(sends).toBe(1);
  const rows=await withTenant(t.appDb.db,tenantId,tx=>tx.execute(sql`select status,result_enc from provider_attempts where operation=${op}`));
  expect(rows[0]?.status).toBe('uncertain');expect(rows[0]?.result_enc).toBeNull();
});
it('provider and tenant boundaries do not share accepted results',async()=>{
  const op=randomUUID();await run(op,{doc:'scope'},async()=>({id:'a'}));
  const other=await t.signup('providerother');
  expect(await durableProviderCall(t.appDb.db,other.body.tenantId,'test-provider',op,{doc:'scope'},async()=>({id:'b'}))).toEqual({id:'b'});
  expect(await durableProviderCall(t.appDb.db,tenantId,'another-provider',op,{doc:'scope'},async()=>({id:'c'}))).toEqual({id:'c'});
});
it('the actual GSP boundary persists acceptance independently of the caller transaction',async()=>{
  let sends=0;
  class CountingProvider extends SimulatorGsp{override async generateEwb(req:Parameters<SimulatorGsp['generateEwb']>[0]){sends++;return super.generateEwb(req);}}
  useGsp(new CountingProvider());
  const send=()=>requestContext.run({requestId:'provider-test',providerDb:t.appDb.db,posting:{tenantId,userId:'unused',permissions:new Set(),ip:'test',route:'test',audited:new Set()}},()=>
    gsp().generateEwb({sellerGstin:'27AAPFU0939F1ZV',docNumber:randomDoc,docDate:'2026-11-23',value:'100',distanceKm:10,vehicleNo:'MH12AB1234',fromPincode:'411001',toPincode:'411002'}));
  const randomDoc=randomUUID();
  try{
    await expect(withTenant(t.appDb.db,tenantId,async()=>{await send();throw Error('local audit failed');})).rejects.toThrow('local audit failed');
    const result=await send();expect(sends).toBe(1);expect(result.ewbDate).toBeInstanceOf(Date);
  }finally{useGsp(new SimulatorGsp());}
});
it('definite rejection can be retried, while changed content cannot bypass an uncertain resource',async()=>{
  const op=randomUUID(),resource=randomUUID();
  await expect(durableProviderCall(t.appDb.db,tenantId,'test',op,{x:1},async()=>{throw new GspError('invalid_input');},{resource,definitelyRejected:e=>e instanceof GspError})).rejects.toMatchObject({code:'invalid_input'});
  expect(await durableProviderCall(t.appDb.db,tenantId,'test',op,{x:1},async()=>({ok:true}),{resource})).toEqual({ok:true});
  const unknown=randomUUID();
  await expect(durableProviderCall(t.appDb.db,tenantId,'test',unknown,{x:1},async()=>{throw Error('timeout');},{resource})).rejects.toThrow();
  await expect(durableProviderCall(t.appDb.db,tenantId,'test',unknown,{x:2},async()=>({ok:true}),{resource})).rejects.toMatchObject({code:'provider_outcome_uncertain'});
});
it('an accepted filing ARN cannot be replayed against a changed uploaded return version',async()=>{
  let sends=0;
  class FilingProvider extends SimulatorGsp{override async fileReturn(){sends++;return {arn:'synthetic-arn',filedAt:new Date()};}}
  useGsp(new FilingProvider());
  const period=randomUUID();
  const send=(revision:string)=>requestContext.run({requestId:randomUUID(),providerDb:t.appDb.db,posting:{tenantId,userId:'unused',permissions:new Set(),ip:'test',route:'test',audited:new Set()}},()=>
    gsp().fileReturn({gstin:'27AAPFU0939F1ZV',username:'first',token:'not-persisted',pan:'AAPFU0939F',returnType:'GSTR1',period,otp:'123456',receiptRevision:revision}));
  try{
    await expect(withTenant(t.appDb.db,tenantId,async()=>{await send('payload-a:upload-a');throw Error('rollback');})).rejects.toThrow('rollback');
    await expect(send('payload-b:upload-b')).rejects.toMatchObject({code:'provider_resource_already_accepted'});
    expect(sends).toBe(1);
  }finally{useGsp(new SimulatorGsp());}
});
it('changing portal username cannot bypass an uncertain fiscal submission',async()=>{
  let sends=0;
  class UnknownProvider extends SimulatorGsp{override async fileReturn():Promise<{arn:string;filedAt:Date}>{sends++;throw Error('accepted but response lost');}}
  useGsp(new UnknownProvider());
  const period=randomUUID();
  const send=(username:string)=>requestContext.run({requestId:randomUUID(),providerDb:t.appDb.db,posting:{tenantId,userId:'unused',permissions:new Set(),ip:'test',route:'test',audited:new Set()}},()=>
    gsp().fileReturn({gstin:'27AAPFU0939F1ZV',username,token:'not-persisted',pan:'AAPFU0939F',returnType:'GSTR1',period,otp:'123456',receiptRevision:'original'}));
  try{
    await expect(send('first')).rejects.toThrow();
    await expect(send('second')).rejects.toMatchObject({code:'provider_outcome_uncertain'});
    expect(sends).toBe(1);
  }finally{useGsp(new SimulatorGsp());}
});
