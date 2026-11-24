import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const target='reports/panel-review-2026-11-22/readiness-evidence';
await mkdir(target,{recursive:true});
const logs=['backend-final','backend-before-fixture-isolation','backend-before-backup-clock','backup-clock','actor-final','commwiring-isolated','first-use-red','first-use-green','i18n-final','i18n-tests-final','native-gen-preserved','native-analyze2','native-tests-final','native-build-final','domain-final','api-typecheck-final','db-typecheck-final','domain-typecheck-final','interface-build-final'];
logs.push('backup-clock-harness-error','backend-interrupted-for-scheduler-fix','backup-race-red','backup-race-green');
logs.push('backend-shared-database-timeout');
logs.push('backend-before-security-recovery','security-recovery');
const files=[];
for(const name of logs){
 const source=`.cache/readiness-${name}.log`,destination=`${target}/${name}.log`;
 const bytes=await readFile(source);await copyFile(source,destination);
 files.push({path:destination,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});
}
await writeFile('reports/panel-review-2026-11-22/readiness-evidence.json',JSON.stringify({at:new Date().toISOString(),scope:'Synthetic verification/build logs only. No configuration or provider credentials copied.',files},null,2)+'\n');
console.log(`Archived ${files.length} verification logs`);
