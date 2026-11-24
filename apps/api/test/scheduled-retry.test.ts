import {afterAll,beforeAll,expect,it} from "vitest";
import {withTenant} from "@varchasv/db";
import {businessDate} from "@varchasv/domain";
import {testApp} from "./helpers.js";
import {runDueRecurring} from "../src/services/recurring.js";
import {postDue} from "../src/services/accruals.js";
import {postDepreciation} from '../src/services/assets.js';

let t:Awaited<ReturnType<typeof testApp>>,cookie:string,tenantId:string,userId:string;
let ids:Record<string,string>;
const today=businessDate();
beforeAll(async()=>{
  t=await testApp();const s=await t.signup('scheduledretry');cookie=s.cookie;tenantId=s.body.tenantId;
  userId=(await t.call(cookie,'GET','/auth/me')).body.user.id;
  const accounts=(await t.call(cookie,'GET','/accounts')).body as {key:string|null;id:string}[];
  ids=Object.fromEntries(accounts.filter(a=>a.key).map(a=>[a.key!,a.id]));
});
afterAll(()=>t.close());

it('parallel server-initiated recurring runners produce one voucher per due date without an HTTP key',async()=>{
  const created=await t.call(cookie,'POST','/recurring-vouchers',{name:'parallel daily intent',type:'journal',frequency:'monthly',dayOfMonth:Number(today.slice(8)),startOn:today,endsOn:today,
    lines:[{accountId:ids.cash,debit:'10'},{accountId:ids.sales,credit:'10'}]});
  expect(created.status,JSON.stringify(created.body)).toBe(201);
  const results=await Promise.all(Array.from({length:3},()=>withTenant(t.appDb.db,tenantId,tx=>runDueRecurring(tx,{tenantId,userId},today))));
  expect(results.flatMap(r=>r.failed)).toEqual([]);
  expect(results.flatMap(r=>r.posted)).toHaveLength(1);
  expect((await withTenant(t.appDb.db,tenantId,tx=>runDueRecurring(tx,{tenantId,userId},today))).posted).toEqual([]);
});

it('parallel accrual runners consume each posting once without an HTTP key',async()=>{
  const created=await t.call(cookie,'POST','/accruals',{name:'parallel accrual',kind:'accrual',startDate:today,reverses:false,total:'20',expenseAccountId:ids.sales,balanceAccountId:ids.cash});
  expect(created.status,JSON.stringify(created.body)).toBe(201);
  const results=await Promise.all(Array.from({length:3},()=>withTenant(t.appDb.db,tenantId,tx=>postDue(tx,{tenantId,userId},today))));
  expect(results.flatMap(r=>r.failed)).toEqual([]);
  expect(results.flatMap(r=>r.posted)).toHaveLength(1);
  expect((await withTenant(t.appDb.db,tenantId,tx=>postDue(tx,{tenantId,userId},today))).posted).toEqual([]);
});
it('parallel depreciation runs never charge the same asset-period twice',async()=>{
  const cls=await t.call(cookie,'POST','/assets/classes',{preset:'computers'});
  expect(cls.status,JSON.stringify(cls.body)).toBe(201);
  const asset=await t.call(cookie,'POST','/assets',{classId:cls.body.id,name:'Retry test computer',purchaseDate:today,putToUseOn:today,cost:'36500',acquisition:'opening'});
  expect(asset.status,JSON.stringify(asset.body)).toBe(201);
  const results=await Promise.allSettled(Array.from({length:3},()=>withTenant(t.appDb.db,tenantId,tx=>postDepreciation(tx,{tenantId,userId},today,today))));
  expect(results.filter(r=>r.status==='fulfilled')).toHaveLength(1);
  expect(results.filter(r=>r.status==='rejected').map(r=>(r as PromiseRejectedResult).reason.code)).toEqual(['nothing_to_depreciate','nothing_to_depreciate']);
  expect((await t.call(cookie,'GET','/assets/depreciation/runs')).body).toHaveLength(1);
});
