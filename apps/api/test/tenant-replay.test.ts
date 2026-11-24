import {beforeAll,afterAll,expect,it,vi} from 'vitest';
import {randomUUID} from 'node:crypto';
import {testApp} from './helpers.js';
import {sql} from 'drizzle-orm';
let t:Awaited<ReturnType<typeof testApp>>,cookie:string,originalTenant:string,userId:string;
beforeAll(async()=>{t=await testApp();const s=await t.signup('tenantreplay');cookie=s.cookie;originalTenant=s.body.tenantId;userId=(await t.call(cookie,'GET','/auth/me')).body.user.id;});
afterAll(()=>t.close());
const create=(key:string,body={businessName:'Replay-safe business',stateCode:'27'})=>t.app.inject({method:'POST',url:'/tenants',headers:{cookie,'idempotency-key':key,'x-request-tenant':originalTenant,'x-request-user':userId},payload:body});
it('business creation and session selection commit once, including retry after changing active business',async()=>{
 const key=randomUUID();const first=await create(key);expect(first.statusCode,first.body).toBe(201);
 const created=first.json().tenantId;
 const second=await create(key);expect(second.statusCode,second.body).toBe(201);expect(second.json().tenantId).toBe(created);
 expect((await t.call(cookie,'GET','/auth/me')).body.tenants).toHaveLength(2);
 await t.call(cookie,'POST','/auth/switch',{tenantId:originalTenant});
 expect((await create(key)).json().tenantId).toBe(created);
 const me=(await t.call(cookie,'GET','/auth/me')).body;
 expect(me.tenantId).toBe(originalTenant);expect(me.tenants).toHaveLength(2);
 const changed=await create(key,{businessName:'Changed business',stateCode:'27'});
 expect(changed.statusCode).toBe(409);expect(changed.json().error).toBe('idempotency_conflict');
});
it('an old receipt without recoverable invite token is refused without sending a different link',async()=>{
 const role=(await t.call(cookie,'GET','/roles')).body.find((r:{key:string})=>r.key==='viewer');
 const key=randomUUID(),payload={email:`legacy-${randomUUID()}@test.varchasv.in`,roleId:role.id};
 const send=()=>t.app.inject({method:'POST',url:'/invitations',headers:{cookie,'idempotency-key':key},payload});
 const first=await send();expect(first.statusCode).toBe(201);
 // Fixture of a receipt made before token recovery was implemented. Never modify real receipts.
 await t.ownerDb.db.execute(sql`update mutation_receipts set result=jsonb_build_object('id',${first.json().id}::text,'tenantName','Legacy','roleName','Viewer') where tenant_id=${originalTenant}::uuid and request_key=${key+'#0'}`);
 const count=t.mailer.sent.length;
 const again=await send();expect(again.statusCode).toBe(409);expect(again.json().error).toBe('invitation_replay_review_required');
 expect(t.mailer.sent.length).toBe(count);
});
it('a keyed invitation returns one valid link and sends one email',async()=>{
 const role=(await t.call(cookie,'GET','/roles')).body.find((r:{key:string})=>r.key==='viewer');
 const key=randomUUID();const payload={email:`invite-${randomUUID()}@test.varchasv.in`,roleId:role.id};
 const send=()=>t.app.inject({method:'POST',url:'/invitations',headers:{cookie,'idempotency-key':key},payload});
 const count=t.mailer.sent.length;
 const first=await send(),again=await send();
 expect(first.statusCode,first.body).toBe(201);expect(again.json()).toEqual(first.json());expect(t.mailer.sent.length).toBe(count+1);
 const token=first.json().inviteUrl.split('/invite/')[1];
 const accepted=await t.call('','POST','/invitations/accept',{token,name:'Invited viewer',password:'correct horse battery'});
 expect(accepted.status,JSON.stringify(accepted.body)).toBe(200);
});
it('business creation receipts are actor-isolated and transaction-local user context does not leak',async()=>{
 const s=await t.signup('tenant-other');
 const key=randomUUID(),payload={businessName:'Separate actor business',stateCode:'27'};
 const a=await create(key,payload);expect(a.statusCode).toBe(201);
 const b=await t.app.inject({method:'POST',url:'/tenants',headers:{cookie:s.cookie,'idempotency-key':key},payload});
 expect(b.statusCode,b.body).toBe(201);expect(b.json().tenantId).not.toBe(a.json().tenantId);
 const exposed=await t.appDb.db.execute(sql`select id from user_mutation_receipts`);
 expect(exposed).toHaveLength(0);
});
it('client transport retains the actor request key after business creation commits but its response is lost',async()=>{
 const s=await t.signup('transporttenant');
 const before=(await t.call(s.cookie,'GET','/auth/me')).body;
 const saved=new Map<string,string>(),sentKeys:string[]=[];let lost=true;
 vi.stubGlobal('localStorage',{getItem:(k:string)=>saved.get(k)??null,setItem:(k:string,v:string)=>saved.set(k,v),removeItem:(k:string)=>saved.delete(k)});
 vi.stubGlobal('location',{origin:'http://local.test'});vi.stubGlobal('navigator',{});
 vi.stubGlobal('fetch',async(path:string,init:RequestInit={})=>{
  const headers=Object.fromEntries(new Headers(init.headers));
  const result=await t.app.inject({method:(init.method??'GET') as 'GET',url:path.replace(/^\/api/,''),headers:{...headers,cookie:s.cookie},payload:init.body as string|undefined});
  if(path==='/api/tenants'){
    sentKeys.push(headers['idempotency-key']!);
    if(lost){lost=false;throw new TypeError('Network response lost after commit');}
  }
  return new Response(result.rawPayload,{status:result.statusCode,headers:{'content-type':'application/json'}});
 });
 try{
  const first=await import('../../web/lib/retry-request.js');first.setRetryContext(before.tenantId,before.user.id);
  const request={method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({businessName:'Transport safe tenant',stateCode:'27'})};
  await expect(first.retryRequest('/api/tenants',request)).rejects.toThrow('response lost');
  const after=(await t.call(s.cookie,'GET','/auth/me')).body;
  vi.resetModules();const restarted=await import('../../web/lib/retry-request.js');restarted.setRetryContext(after.tenantId,after.user.id);
  const replay=await restarted.retryRequest('/api/tenants',request);expect(replay.status).toBe(201);
  expect(sentKeys).toHaveLength(2);expect(sentKeys[1]).toBe(sentKeys[0]);
  expect((await t.call(s.cookie,'GET','/auth/me')).body.tenants).toHaveLength(2);
 }finally{vi.unstubAllGlobals();}
});
