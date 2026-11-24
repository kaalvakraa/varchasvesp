import {afterAll,beforeAll,expect,it} from 'vitest';
import {sql} from 'drizzle-orm';
import {runDueBackups} from '../src/services/backups.js';
import {testApp} from './helpers.js';
let t:Awaited<ReturnType<typeof testApp>>,tenantId:string;
const now=new Date('2001-01-02T00:00:00Z');
beforeAll(async()=>{
 t=await testApp();const s=await t.signup('backup-race');tenantId=s.body.tenantId;
 const settings=await t.call(s.cookie,'PUT','/backups',{enabled:true,frequency:'daily',hour:2,weekday:0,recipients:['race@example.test'],passphrase:'a long synthetic backup passphrase'});
 expect(settings.status).toBe(200);
 await t.ownerDb.db.execute(sql`update backup_settings set next_run_at='2001-01-01T00:00:00Z' where tenant_id=${tenantId}`);
});
afterAll(()=>t.close());
it('two runners selecting the same due backup send one copy and record one run',async()=>{
 let selected=0,release!:()=>void;
 const bothSelected=new Promise<void>(resolve=>{release=resolve;});
 // Both real due queries finish before either worker can act. Scope the returned
 // fixture candidates so retained unrelated businesses receive no test email.
 const db=new Proxy(t.appDb.db,{get(target,key){
  if(key==='execute')return async(query:Parameters<typeof target.execute>[0])=>{
   const rows=await target.execute(query);if(++selected===2)release();await bothSelected;
   return rows.filter((row)=>row.tenant_id===tenantId);
  };
  const value=Reflect.get(target,key);return typeof value==='function'?value.bind(target):value;
 }});
 const counts=await Promise.all([runDueBackups(db,t.mailer,now),runDueBackups(db,t.mailer,now)]);
 expect(counts.reduce((a,b)=>a+b,0)).toBe(1);
 expect(t.mailer.sent.filter(mail=>mail.attachments?.length)).toHaveLength(1);
 const [result]=await t.ownerDb.db.execute<{runs:number}>(sql`select count(*)::int as runs from backup_runs where tenant_id=${tenantId}`);
 expect(result?.runs).toBe(1);
});
