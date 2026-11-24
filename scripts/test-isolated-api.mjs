/** Fresh synthetic regression database; retain it for inspection and never delete existing databases. */
import postgres from 'postgres';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {writeFile} from 'node:fs/promises';
const root=fileURLToPath(new URL('../',import.meta.url));
const owner=new URL(process.env.DATABASE_OWNER_URL??'postgres://varchasv_owner:varchasv_owner_dev@127.0.0.1:5433/varchasv');
const app=new URL(process.env.DATABASE_URL??'postgres://varchasv_app:varchasv_app_dev@127.0.0.1:5433/varchasv');
if(!['localhost','127.0.0.1'].includes(owner.hostname)||owner.port!=='5433'||app.hostname!==owner.hostname||app.port!==owner.port)throw Error('Local development database on port 5433 required');
const database='varchasv_regression_'+new Date().toISOString().replace(/\D/g,'');
const admin=postgres(owner.toString(),{max:1});
try{await admin`create database ${admin(database)} owner ${admin(decodeURIComponent(owner.username))}`;}finally{await admin.end();}
owner.pathname='/'+database;app.pathname='/'+database;
const env={...process.env,DATABASE_OWNER_URL:owner.toString(),DATABASE_URL:app.toString(),APP_DATABASE_URL:app.toString()};
const report={at:new Date().toISOString(),database,localOnly:true,freshSyntheticDatabase:true,retainedForInspection:true,existingDatabasesChanged:false,maxWorkers:2,timeLimits:'unchanged',batches:[]};
const run=(args,cwd=root)=>{const result=spawnSync(process.execPath,args,{cwd,env,stdio:'inherit'});if(result.error)throw result.error;return result.status??1;};
await writeFile(root+'reports/panel-review-2026-11-22/readiness-test-environment.json',JSON.stringify({...report,passed:'pending'},null,2)+'\n');
const tsx=fileURLToPath(new URL('../node_modules/tsx/dist/cli.mjs',import.meta.url));
if(run([tsx,root+'packages/db/src/migrate.ts'])!==0)throw Error('Fresh database migration failed');
const vitest=fileURLToPath(new URL('../node_modules/vitest/vitest.mjs',import.meta.url));
for(const args of [['--maxWorkers=2','--exclude','test/security.test.ts','--exclude','test/stress.test.ts'],['test/security.test.ts','--fileParallelism=false'],['test/stress.test.ts','--fileParallelism=false']]){
 const exit=run([vitest,'run',...args],root+'apps/api');report.batches.push({args,exit});
}
report.passed=report.batches.every(b=>b.exit===0);
await writeFile(root+'reports/panel-review-2026-11-22/readiness-test-environment.json',JSON.stringify(report,null,2)+'\n');
process.exitCode=report.passed?0:1;
