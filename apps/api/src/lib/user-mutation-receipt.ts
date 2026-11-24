import {createHash} from 'node:crypto';
import {sql} from 'drizzle-orm';
import type {Tx} from '@varchasv/db';
import {HttpError,badRequest,conflict} from './errors.js';
import {canonicalJson} from './evidence.js';
import {replayEncode,replayDecode} from './replay-codec.js';

/** Business creation cannot key its receipt to the active business it changes. Actor is authenticated server context. */
export async function withUserMutationReceipt<T>(tx:Tx,userId:string,key:string|undefined,payload:unknown,mutate:()=>Promise<T>):Promise<T>{
 if(!key){if(process.env.IDEMPOTENCY_REQUIRED==='all')throw new HttpError(428,'idempotency_key_required');return mutate();}
 if(!/^[A-Za-z0-9._:-]{8,80}$/.test(key))throw badRequest('invalid_idempotency_key');
 await tx.execute(sql`select set_config('app.user_id',${userId},true)`);
 const scope='create_business',hash=createHash('sha256').update(canonicalJson(payload)).digest('hex');
 await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${JSON.stringify([userId,scope,key])},0))`);
 const [prior]=await tx.execute<{payload_hash:string;result:unknown}>(sql`select payload_hash,result from user_mutation_receipts where user_id=${userId}::uuid and scope=${scope} and request_key=${key}`);
 if(prior){if(prior.payload_hash!==hash)throw conflict('idempotency_conflict');return replayDecode(prior.result) as T;}
 const result=await mutate();
 await tx.execute(sql`insert into user_mutation_receipts(user_id,scope,request_key,payload_hash,result) values(${userId}::uuid,${scope},${key},${hash},${JSON.stringify(replayEncode(result))}::jsonb)`);
 return result;
}
