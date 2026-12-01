import {writeFile} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
const base='http://127.0.0.1:4188';let cookie='';const checks=[];
const check=(name,ok)=>{checks.push({name,ok:!!ok});if(!ok)throw Error(`Acceptance failed: ${name}`);};
async function call(method,path,body,{key=randomUUID(),noKey=false}={}){
  const res=await fetch(base+path,{method,headers:{'content-type':'application/json',...(cookie?{cookie}:{}),...(method!=='GET'&&!noKey?{'idempotency-key':key}:{})},body:body===undefined?undefined:JSON.stringify(body)});
  const token=/vsid=[^;]+/.exec(res.headers.get('set-cookie')??'');if(token)cookie=token[0];
  const bytes=Buffer.from(await res.arrayBuffer());let data;try{data=JSON.parse(bytes.toString());}catch{data=null;}
  return {status:res.status,data,bytes};
}
try{
  const day=new Date(Date.now()+330*60000).toISOString().slice(0,10),period=day.slice(5,7)+day.slice(0,4);
  const signup=await call('POST','/auth/signup',{name:'Retry Acceptance',email:`retry-${randomUUID()}@test.varchasv.in`,password:'correct horse battery',businessName:'Synthetic retry acceptance',stateCode:'27',gstin:'27AAPFU0939F1ZV'});
  check('synthetic tenant created',signup.status===201);
  const accounts=(await call('GET','/accounts')).data;
  const ids=Object.fromEntries(accounts.filter(a=>a.key).map(a=>[a.key,a.id]));
  const voucher={type:'journal',date:day,lines:[{accountId:ids.cash,debit:'10'},{accountId:ids.sales,credit:'10'}]};
  check('mandatory mode refuses an unkeyed mutation',(await call('POST','/vouchers',voucher,{noKey:true})).status===428);
  const key=randomUUID();
  const results=await Promise.all(Array.from({length:3},()=>call('POST','/vouchers',voucher,{key})));
  check('three copies produce the same voucher',results.every(r=>r.status===201)&&new Set(results.map(r=>r.data.id)).size===1);
  check('changed content conflicts',(await call('POST','/vouchers',{...voucher,narration:'changed'},{key})).status===409);
  await call('POST',`/vouchers/${results[0].data.id}/cancel`,{reason:'Synthetic acceptance cancellation'});
  const replay=await call('POST','/vouchers',voucher,{key});
  check('replay after cancellation retains original result',replay.status===201&&replay.data.id===results[0].data.id);
  const fyBefore=(await call('GET','/fiscal-years')).data;
  check('extreme future date rejected',(await call('POST','/vouchers',{...voucher,date:'9999-12-31'})).status===400);
  check('invalid date creates no financial year',(await call('GET','/fiscal-years')).data.length===fyBefore.length);
  const farDay=new Date(Date.parse(day+'T00:00:00Z')+31*86400000).toISOString().slice(0,10);
  check('ordinary owner cannot bypass the 30-day window',(await call('POST','/vouchers',{...voucher,date:farDay})).status===403);
  const nextYear=Number(day.slice(0,4))+(Number(day.slice(5,7))>=4?1:0);
  check('explicit year opening works',(await call('POST','/fiscal-years',{fromYear:nextYear})).status===201);
  check('opened year appears',(await call('GET','/fiscal-years')).data.some(y=>y.startsOn===`${nextYear}-04-01`));
  const bs=await call('GET',`/reports/balance-sheet?asOf=${day}`);
  check('balance-sheet difference remains zero',bs.status===200&&Number(bs.data.difference)===0);
  check('provider review is available',(await call('GET','/gst/provider-attempts')).status===200);
  const portal=await call('GET','/gst/portal');
  check('external provider is simulator only',portal.status===200&&portal.data.provider==='simulator');
  check('simulated portal connection works',(await call('POST','/gst/portal/connect',{username:'synthetic',otp:portal.data.testOtp})).status===200);
  const uploadKey=randomUUID();
  const up=await call('POST','/gst/filings/upload',{returnType:'GSTR1',period},{key:uploadKey});
  const again=await call('POST','/gst/filings/upload',{returnType:'GSTR1',period},{key:uploadKey});
  check('simulator upload is replayed with original reference',up.status===200&&again.status===200&&up.data.referenceId===again.data.referenceId);
  const backupKey=randomUUID();
  const a=await call('POST','/export/business.vbk',{passphrase:'synthetic acceptance backup'},{key:backupKey});
  const b=await call('POST','/export/business.vbk',{passphrase:'synthetic acceptance backup'},{key:backupKey});
  check('encrypted backup replay is byte-identical',a.status===200&&b.status===200&&a.bytes.equals(b.bytes));
  check('review list exposes no plaintext provider result',(await call('GET','/gst/provider-attempts')).data.every(r=>!('result_enc' in r)&&!('token' in r)));
}finally{
  const stage=process.argv.includes('--staged')?'staged':'installed';
  await writeFile(`reports/panel-review-2026-11-22/retry-rollout-${stage}-acceptance.json`,JSON.stringify({at:new Date().toISOString(),stage,syntheticOnly:true,mandatoryKeys:true,browserChecks:'excluded',checks,passed:checks.every(c=>c.ok)&&checks.length===17},null,2)+'\n');
}
console.log(`Acceptance ${checks.length} checks passed`);
