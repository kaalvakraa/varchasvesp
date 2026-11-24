import {afterAll,beforeAll,expect,it} from 'vitest';
import {randomUUID} from 'node:crypto';
import {PgDialect} from 'drizzle-orm/pg-core';
import {and,eq,sql} from 'drizzle-orm';
import {tables,withTenant,type Tx} from '@varchasv/db';
import {businessDate} from '@varchasv/domain';
import {testApp} from './helpers.js';
import {ensureServiceItem} from '../src/services/alterations.js';
import {allocateNumber,postVoucher,resolveCompany} from '../src/services/accounting.js';

let t:Awaited<ReturnType<typeof testApp>>,tenantId:string,userId:string,cookie:string;
let company:Awaited<ReturnType<typeof resolveCompany>>;
beforeAll(async()=>{
 t=await testApp();const s=await t.signup('remainingfirst');tenantId=s.body.tenantId;cookie=s.cookie;
 userId=(await t.call(cookie,'GET','/auth/me')).body.user.id;
 company=await withTenant(t.appDb.db,tenantId,tx=>resolveCompany(tx));
 await t.call(cookie,'GET','/inventory/setup');
});
afterAll(()=>t.close());

function barrier(){let count=0,release!:()=>void;const done=new Promise<void>(r=>release=r);return async()=>{if(++count===2)release();await done;};}
/** Real SELECTs finish on both connections before either creator can proceed; later rechecks are not gated. */
function gateSelect(tx:Tx,table:string,arrive:()=>Promise<void>):Tx{
 let gated=false;
 const wrap=(query:object):object=>new Proxy(query,{get(target,key){
  const member=Reflect.get(target,key);
  if(key==='then')return (yes:(v:unknown)=>unknown,no:(e:unknown)=>unknown)=>Promise.resolve(target).then(async rows=>{
   const q=target as {toSQL?:()=>{sql:string}};
   if(!gated&&Array.isArray(rows)&&rows.length===0&&q.toSQL?.().sql.includes(`from "${table}"`)){gated=true;await arrive();}
   return rows;
  }).then(yes,no);
  if(typeof member==='function')return (...args:unknown[])=>{const value=Reflect.apply(member,target,args);return value&&typeof value==='object'?wrap(value):value;};
  return member;
 }});
 return new Proxy(tx,{get(target,key){const member=Reflect.get(target,key);return key==='select'?(...args:unknown[])=>wrap(Reflect.apply(member,target,args)):typeof member==='function'?member.bind(target):member;}}) as Tx;
}

it('two first-use service charges resolve to one service item rather than a unique violation',async()=>{
 const arrive=barrier(),name=`Concurrent charge ${randomUUID().slice(0,8)}`;
 const results=await Promise.allSettled([1,2].map(()=>withTenant(t.appDb.db,tenantId,tx=>ensureServiceItem(gateSelect(tx,'items',arrive),company,{name,hsn:'998821',gstRate:'5'}))));
 expect(results.filter(r=>r.status==='rejected')).toEqual([]);
 expect(new Set(results.map(r=>(r as PromiseFulfilledResult<string>).value)).size).toBe(1);
 const rows=await withTenant(t.appDb.db,tenantId,tx=>tx.select().from(tables.items).where(and(eq(tables.items.companyId,company.id),eq(tables.items.name,name))));
 expect(rows).toHaveLength(1);expect(rows[0]?.kind).toBe('service');
});

it('a goods item with the charge name cannot silently become the service used for labour billing',async()=>{
 const setup=(await t.call(cookie,'GET','/inventory/setup')).body;
 const name=`Occupied charge ${randomUUID().slice(0,8)}`;
 expect((await t.call(cookie,'POST','/items',{name,uomId:setup.uoms[0].id})).status).toBe(201);
 await expect(withTenant(t.appDb.db,tenantId,tx=>ensureServiceItem(tx,company,{name,hsn:'998821',gstRate:'5'}))).rejects.toMatchObject({code:'service_item_name_conflict'});
});

it('parallel first-use offline vouchers retain one device series and the highest next sequence',async()=>{
 const device=(await t.call(cookie,'POST','/devices',{name:'Series regression',platform:'windows'})).body;
 const fy=(await t.call(cookie,'GET','/fiscal-years')).body.find((f:{startsOn:string;endsOn:string})=>f.startsOn<=businessDate()&&f.endsOn>=businessDate());
 await withTenant(t.appDb.db,tenantId,tx=>tx.delete(tables.numberSeries).where(eq(tables.numberSeries.deviceId,device.id)));
 const accounts=(await t.call(cookie,'GET','/accounts')).body as {key:string|null;id:string}[];
 const ids=Object.fromEntries(accounts.filter(a=>a.key).map(a=>[a.key!,a.id]));
 const short=`${fy.startsOn.slice(2,4)}-${fy.endsOn.slice(2,4)}`;
 const arrive=barrier();
 const results=await Promise.allSettled([1,2].map(seq=>withTenant(t.appDb.db,tenantId,tx=>postVoucher(gateSelect(tx,'number_series',arrive),{tenantId,userId},{type:'journal',date:businessDate(),id:randomUUID(),device:{id:device.id,seq,number:`J${device.code}/${short}/${String(seq).padStart(5,'0')}`},lines:[{accountId:ids.cash!,debit:'10'},{accountId:ids.sales!,credit:'10'}]}))));
 expect(results.filter(r=>r.status==='rejected')).toEqual([]);
 const series=await withTenant(t.appDb.db,tenantId,tx=>tx.select().from(tables.numberSeries).where(and(eq(tables.numberSeries.deviceId,device.id),eq(tables.numberSeries.docType,'journal'))));
 expect(series).toHaveLength(1);expect(series[0]?.nextSeq).toBe(3);
});

it('R62: a controlled empty first allocation is rechecked under the singleton lock',async()=>{
 const fy=(await t.call(cookie,'GET','/fiscal-years')).body.find((f:{startsOn:string;endsOn:string})=>f.startsOn<=businessDate()&&f.endsOn>=businessDate());
 const arrive=barrier(),dialect=new PgDialect(),docType=`race_${randomUUID().slice(0,8)}`;
 const numbers=await Promise.all([1,2].map(()=>withTenant(t.appDb.db,tenantId,async tx=>{
  let gated=false;
  const proxy=new Proxy(tx,{get(target,key){const member=Reflect.get(target,key);if(key!=='execute')return typeof member==='function'?member.bind(target):member;
   return async(query:Parameters<Tx['execute']>[0])=>{const result=await target.execute(query);const text=dialect.sqlToQuery(query as ReturnType<typeof sql>).sql;
    if(!gated&&Array.isArray(result)&&!result.length&&text.includes('update number_series')){gated=true;await arrive();}return result;};
  }}) as Tx;
  return allocateNumber(proxy,tenantId,company.id,fy,{docType,name:'Controlled allocation',pattern:'Z/{FY}/{SEQ:5}'});
 })));
 expect(new Set(numbers).size).toBe(2);expect(numbers.map(n=>n.slice(-5)).sort()).toEqual(['00001','00002']);
 const rows=await withTenant(t.appDb.db,tenantId,tx=>tx.select().from(tables.numberSeries).where(eq(tables.numberSeries.docType,docType)));
 expect(rows).toHaveLength(1);expect(rows[0]?.nextSeq).toBe(3);
});
