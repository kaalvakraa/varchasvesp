import {createHash} from "node:crypto";
import {sql} from "drizzle-orm";
import {type Db,type Tx} from "@varchasv/db";
import {canonicalJson} from "../lib/evidence.js";
import {conflict} from "../lib/errors.js";
import {encryptSecret,decryptSecret} from "../lib/secrets.js";

const sha=(v:unknown)=>createHash('sha256').update(canonicalJson(v)).digest('hex');
const encode=(v:unknown):unknown=>v instanceof Date?{$providerDate:v.toISOString()}:Array.isArray(v)?v.map(encode):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,encode(x)])):v;
const decode=(v:unknown):unknown=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===1&&'$providerDate' in v?new Date(String(v.$providerDate)):Array.isArray(v)?v.map(decode):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,decode(x)])):v;

/** No HTTP transaction interceptor here: these receipts must survive the caller's rollback. */
const scoped=<T>(db:Db,tenantId:string,fn:(tx:Tx)=>Promise<T>)=>db.transaction(async tx=>{
  await tx.execute(sql`select set_config('app.tenant_id',${tenantId},true)`);
  return fn(tx);
});

export async function durableProviderCall<T>(db:Db,tenantId:string,provider:string,operation:string,request:unknown,send:()=>Promise<T>,options:{resource?:unknown;immutableResource?:boolean;definitelyRejected?:(e:unknown)=>boolean}={}):Promise<T>{
  const payloadHash=sha(request),resourceHash=sha(options.resource??request);
  const claim=await scoped(db,tenantId,async tx=>{
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${canonicalJson([tenantId,provider,operation,resourceHash])},0))`);
    const rows=await tx.execute<{id:string;status:string;payload_hash:string;result_enc:string|null}>(sql`select id,status,payload_hash,result_enc from provider_attempts
      where tenant_id=${tenantId}::uuid and provider=${provider} and operation=${operation} and resource_hash=${resourceHash} for update`);
    // A changed client key or payload must not bypass an unresolved remote outcome.
    if(rows.some(r=>r.status==='attempting'||r.status==='uncertain'))throw conflict('provider_outcome_uncertain');
    const prior=rows.find(r=>r.payload_hash===payloadHash);
    if(prior?.status==='accepted')return {id:prior.id,result:decode(JSON.parse(decryptSecret(prior.result_enc!))) as T,replay:true};
    if(options.immutableResource&&rows.some(r=>r.status==='accepted'))throw conflict('provider_resource_already_accepted');
    const [row]=prior?await tx.execute<{id:string}>(sql`update provider_attempts set status='attempting',error_code=null,updated_at=now() where id=${prior.id}::uuid returning id`)
      :await tx.execute<{id:string}>(sql`insert into provider_attempts(tenant_id,provider,operation,resource_hash,payload_hash,resource,status)
        values(${tenantId}::uuid,${provider},${operation},${resourceHash},${payloadHash},${JSON.stringify(options.resource??null)}::jsonb,'attempting') returning id`);
    return {id:row!.id,replay:false};
  });
  if(claim.replay)return claim.result as T;
  try{
    const result=await send();
    const sealed=encryptSecret(JSON.stringify(encode(result??null)));
    await scoped(db,tenantId,tx=>tx.execute(sql`update provider_attempts set status='accepted',result_enc=${sealed},updated_at=now() where id=${claim.id}::uuid`));
    return result;
  }catch(error){
    const status=options.definitelyRejected?.(error)?'rejected':'uncertain';
    // Never store provider messages, request payloads, OTPs or tokens in plaintext.
    await scoped(db,tenantId,tx=>tx.execute(sql`update provider_attempts set status=${status},error_code=${status==='rejected'?'provider_rejected':'outcome_unknown'},updated_at=now() where id=${claim.id}::uuid`));
    throw error;
  }
}

export function providerResource(method:string,request:Record<string,unknown>):unknown{
  if(method==='generateIrn')return [request.sellerGstin,request.fyLabel,request.docType,request.docNumber];
  if(method==='generateEwb')return [request.sellerGstin,request.docNumber,request.docDate,request.receiptRevision??'initial'];
  if(request.irn)return [request.sellerGstin,request.irn];
  if(request.ewbNo)return [request.sellerGstin,request.ewbNo];
  if(['fileReturn','saveReturn','requestEvcOtp'].includes(method))return [request.gstin,request.returnType,request.period];
  return [request.gstin,request.username,request.returnType,request.period];
}
