/** Resume the interrupted security batch; retain original failures and successful checkpoints. */
import {readFile,writeFile,readdir,stat} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),reports=root+'reports/panel-review-2026-11-22/';
const environment=JSON.parse(await readFile(reports+'readiness-test-environment.json','utf8'));
if(environment.recoveries?.length||!/^varchasv_regression_\d+$/.test(environment.database)||environment.batches.length!==3||environment.batches[0].exit!==0||environment.batches[1].exit!==1||environment.batches[2].exit!==0||environment.passed!==false)throw Error('Successful ordinary/stress checkpoints and unrecovered interrupted security batch required');
const frozenAt=Date.parse('2026-11-24T00:34:43Z');
async function unchanged(path){for(const entry of await readdir(path,{withFileTypes:true})){const file=path+'/'+entry.name;if(entry.isDirectory())await unchanged(file);else if((await stat(file)).mtimeMs>frozenAt)throw Error('Backend/test source changed since checkpoint: '+file);}}
for(const path of ['apps/api/src','apps/api/test','packages/db/src','packages/db/migrations','packages/domain/src'])await unchanged(root+path);
const original=await readFile(root+'.cache/readiness-backend-final.log','utf8');
const parts=original.split(/(?= RUN\s+v\d)/);
const ordinary=parts.find(p=>/Test Files\s+214 passed \(214\)\s+Tests\s+1358 passed \(1358\)/.test(p));
const stress=parts.find(p=>/Test Files\s+1 passed \(1\)\s+Tests\s+5 passed \(5\)/.test(p)&&!p.includes('failed'));
if(!ordinary||!stress)throw Error('Checkpoint completion summaries missing');
await writeFile(root+'.cache/readiness-backend-before-security-recovery.log',original);
const owner=new URL(process.env.DATABASE_OWNER_URL??'postgres://varchasv_owner:varchasv_owner_dev@127.0.0.1:5433/varchasv');
const app=new URL(process.env.DATABASE_URL??'postgres://varchasv_app:varchasv_app_dev@127.0.0.1:5433/varchasv');
if(![owner,app].every(url=>['localhost','127.0.0.1'].includes(url.hostname)&&url.port==='5433'))throw Error('Local development database required');
owner.pathname=app.pathname='/'+environment.database;
const startedAt=new Date().toISOString();
const result=spawnSync(process.execPath,[root+'node_modules/vitest/vitest.mjs','run','test/security.test.ts','--fileParallelism=false'],{cwd:root+'apps/api',env:{...process.env,DATABASE_OWNER_URL:owner.toString(),DATABASE_URL:app.toString(),APP_DATABASE_URL:app.toString()},encoding:'utf8',maxBuffer:32*1024*1024});
if(result.error)throw result.error;
const log=(result.stdout??'')+(result.stderr??'');
await writeFile(root+'.cache/readiness-security-recovery.log',log);
const passed=result.status===0&&/Test Files\s+1 passed \(1\)\s+Tests\s+11 passed \(11\)/.test(log);
const recovery={at:new Date().toISOString(),startedAt,passed,exit:result.status,reason:'Windows sleep/resume interrupted the initial security sweep; no source/test/time-limit changes',sleepLocal:'2026-11-24T06:22:04+05:30',resumeLocal:'2026-11-24T16:09:55+05:30',sourceUnchangedSinceCheckpoint:true,initialLog:'.cache/readiness-backend-before-security-recovery.log',initialLogSha256:createHash('sha256').update(original).digest('hex'),ordinaryCheckpoint:{files:214,passed:1358},stressCheckpoint:{files:1,passed:5},securityRecovery:{files:1,passed:passed?11:null}};
await writeFile(reports+'readiness-security-recovery.json',JSON.stringify(recovery,null,2)+'\n');
if(passed){
 environment.initialAttemptPassed=false;environment.recoveries=[recovery];environment.batches[1].initialExit=environment.batches[1].exit;environment.batches[1].exit=0;environment.passed=true;
 await writeFile(reports+'readiness-test-environment.json',JSON.stringify(environment,null,2)+'\n');
 await writeFile(root+'.cache/readiness-backend-final.log','Recovered verification: successful original ordinary/stress checkpoints plus security rerun. Initial interrupted run retained separately.\n'+ordinary+'\n'+log+'\n'+stress);
}
await writeFile(root+'.cache/readiness-backend-final-exit.txt',passed?'0':'1');
console.log(log);process.exitCode=passed?0:1;
