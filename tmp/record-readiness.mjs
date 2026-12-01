import {readFile,writeFile,readdir} from 'node:fs/promises';
const root='reports/panel-review-2026-11-22/';
const register=JSON.parse(await readFile(root+'continuation-findings.json','utf8'));
const rows=[
 ['R73','Concurrent first use created two device numbering series','apps/api/src/services/accounting.ts','Transaction-scoped device/company/year/document lock; refuse pre-existing ambiguous series.','apps/api/test/remaining-first-use.test.ts'],
 ['R74','Concurrent first use of an alterations service failed with a uniqueness error','apps/api/src/services/alterations.ts','Serialize service-name creation and recover the winning master after a competing generic creator.','apps/api/test/remaining-first-use.test.ts'],
 ['R75','An existing goods item could be reused as a labour service','apps/api/src/services/alterations.ts','Refuse incompatible or archived service-name masters without changing their history.','apps/api/test/remaining-first-use.test.ts'],
 ['R76','Invitation retries could return an invalid token and resend email','apps/api/src/routes/team.ts','Persist encrypted token with mutation receipt, protect email with durable provider attempt, refuse unrecoverable legacy receipts.','apps/api/test/tenant-replay.test.ts'],
 ['R77','Business creation retry could create another business after changing the active business','apps/api/src/routes/team.ts; apps/api/src/lib/user-mutation-receipt.ts; apps/web/lib/retry-request.ts','Actor-scoped atomic receipt and session selection; stable actor-scoped client identity across business changes; retain user-context checks. Migration 0195 adds actor-isolated receipts.','apps/api/test/tenant-replay.test.ts'],
 ['R78','Missing English fallback and unsafe native catalogue generation','packages/i18n; apps/web/i18n/request.ts; apps/varchasv/l10n.yaml','Explicit fallback preserves translations; validate effective catalogue; keep strict translation audit; parse ICU arguments, handle Dart names/collisions/escaping, preserve 95 native-only messages in a deterministic source.','packages/i18n/test; native generation/analyzer/tests/build'],
 ['R79','STOP callback fixture reused the same phone across retained test businesses','apps/api/test/commwiring.test.ts','Use a per-run synthetic contact rather than revisiting 351 unrelated retained businesses; retain consent assertions and timeouts. High-volume callback performance remains a separate capacity gate.','apps/api/test/commwiring.test.ts'],
 ['R80','Backup scheduler fixture assumed its scheduled hour could not pass during the test','apps/api/test/backups.test.ts','Use fixed scheduler time and only the fixture business settings; verify no early backup, one successful due backup and advancement beyond the fixed instant. Remove global changes to other businesses.','apps/api/test/backups.test.ts'],
 ['R81','Concurrent scheduler workers could send two backups for one due slot','apps/api/src/services/backups.ts','Recheck enabled and due state under the schedule row lock before performing a scheduled backup. Skip stale candidates without counting a run; preserve forced/manual backup behavior and response shape.','apps/api/test/backup-scheduler-concurrency.test.ts; apps/api/test/backups.test.ts'],
 ['R82','Readiness recorder lacked successful completion gates for auxiliary checks','scripts/record-readiness-verification.mjs','Require successful command exits tied to log digests, positive catalogue and production-build completion summaries; record actual parsed catalogue counts. Reject failed commands and empty logs.','scripts/verify-readiness-checks.mjs; scripts/verify-readiness-evidence-gates.mjs']
];
for(const [id,title,location,repair,test] of rows){
 if(register.findings.some(f=>f.id===id))continue;
 register.findings.push({id,title,severity:['R79','R80'].includes(id)?'S3':['R75','R82'].includes(id)?'S2':'S1',classification:['R79','R80'].includes(id)?'test reliability':'A',evidenceStatus:id==='R82'?'independent static review; negative gate verification recorded separately':'executed reproduction',location,repair,tests:[test],status:'fixed in source; delivery and final verification recorded separately in readiness-follow-up.md',perspectives:['R79','R80'].includes(id)?['QA']:['QA','ARCH',...(id==='R78'?[]:['CA'])],confidence:'high',limits:'Scoped repair; no legal/accountant certification, all-route guarantee or historical data correction implied.'});
}
register.updated='2026-11-24';await writeFile(root+'continuation-findings.json',JSON.stringify(register,null,1)+'\n');
const dirs=['.cache/keyed-coverage-fixed-20261124','.cache/keyed-coverage-broad-20261124'];
const observations=[];let routes=[];
for(const dir of dirs)for(const file of await readdir(dir)){
 if(!file.endsWith('.json'))continue;
 const report=JSON.parse(await readFile(dir+'/'+file,'utf8'));routes=report.routes;
 observations.push(...report.rows.map(row=>({...row,evidence:dir+'/'+file})));
}
const families=[...new Set(observations.map(r=>r.method+' '+r.route))].sort();
const all=[...new Set(routes.map(r=>r.method+' '+r.route))].sort();
await writeFile(root+'readiness-keyed-coverage.json',JSON.stringify({at:new Date().toISOString(),observations:observations.length,executedRouteFamilies:families.length,registeredMutatingFamilies:all.length,responseChecksPassed:observations.every(r=>r.responseEquivalent===true),effectFailures:observations.filter(r=>r.effectsEquivalent===false).length,overlappedWithoutEffectProof:observations.filter(r=>r.effectsEquivalent===null).length,families,unexecuted:all.filter(r=>!families.includes(r)),rows:observations,limits:'Selected existing synthetic fixtures. Not each route, each branch, scheduler, live provider or economic correctness certification. Early failed probe reports excluded. Clean post-fix observations retained; coverage rows do not imply the whole originating fixture suite passed.'},null,2)+'\n');
console.log(JSON.stringify({families:families.length,total:all.length,observations:observations.length}));
