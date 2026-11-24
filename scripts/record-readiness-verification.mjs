import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const read=p=>readFile(p,'utf8');const json=async p=>JSON.parse(await read(p));
const root='reports/panel-review-2026-11-22/';
if(Number((await read('.cache/readiness-backend-final-exit.txt')).trim())!==0)throw Error('Final backend command did not pass');
const backend=await read('.cache/readiness-backend-final.log');
const batches=[...backend.matchAll(/Test Files\s+(\d+) passed \((\d+)\)\s+Tests\s+(\d+) passed \((\d+)\)/g)].map(m=>({files:Number(m[1]),totalFiles:Number(m[2]),passed:Number(m[3]),total:Number(m[4])}));
if(batches.length!==3||batches.some(b=>b.files!==b.totalFiles||b.passed!==b.total)||/FAIL|\d+ failed/.test(backend))throw Error('Backend evidence incomplete or failed');
const staged=await json(root+'readiness-staged-acceptance.json'),installed=await json(root+'readiness-installed-acceptance.json');
if(!staged.passed||!installed.passed||staged.checks.length!==21||installed.checks.length!==21)throw Error('Acceptance incomplete');
const preservation=await json(root+'installed-financial-preservation.json');if(!preservation.allMatch||preservation.checks.length!==17)throw Error('Financial preservation mismatch');
const native=await read('.cache/readiness-native-tests-final.log');if(!native.includes('+265 ~3: All tests passed!'))throw Error('Native evidence missing');
if(!(await read('.cache/readiness-native-analyze2.log')).includes('No issues found!'))throw Error('Native analyzer evidence missing');
if(!(await read('.cache/readiness-native-build-final.log')).includes('Built build\\windows\\x64\\runner\\Release\\varchasv.exe'))throw Error('Windows release evidence missing');
if(!(await read('.cache/readiness-domain-final.log')).match(/Tests\s+636 passed/))throw Error('Domain evidence missing');
const exits=await json(root+'readiness-check-exits.json');
if(exits.passed!==true)throw Error('Command exit evidence did not pass');
for(const name of ['api-typecheck-final','db-typecheck-final','domain-typecheck-final','i18n-final','i18n-tests-final']){
 const command=exits.checks.find(row=>row.name===name);
 if(!command||command.exit!==0||createHash('sha256').update(await read(command.log)).digest('hex')!==command.sha256)throw Error(`Missing or mismatched successful command: ${name}`);
}
const catalogue=(await read('.cache/readiness-i18n-final.log')).match(/i18n ok: (\d+) keys.*?; (\d+) explicit English fallbacks/);
const catalogueTests=(await read('.cache/readiness-i18n-tests-final.log')).match(/Tests\s+(\d+) passed \((\d+)\)/);
if(!catalogue||!catalogueTests||catalogueTests[1]!==catalogueTests[2])throw Error('Catalogue completion evidence missing');
const interfaceLog=await read('.cache/readiness-interface-build-final.log');
if(!interfaceLog.includes('Compiled successfully')||!interfaceLog.includes('Finished TypeScript')||!interfaceLog.includes('(Static)')||!interfaceLog.includes('(Dynamic)'))throw Error('Interface build completion evidence missing');
const coverage=await json(root+'readiness-keyed-coverage.json'),delivery=await json(root+'readiness-delivery.json');
if((await json(root+'readiness-artifact-parity.json')).allPassed!==true)throw Error('Artifact parity evidence incomplete');
const report={at:new Date().toISOString(),branch:'main',backend:{exit:0,files:batches.reduce((s,b)=>s+b.files,0),passed:batches.reduce((s,b)=>s+b.passed,0),batches,log:'.cache/readiness-backend-final.log',initialRun:'One STOP fixture timeout; retained in readiness-backend-before-fixture-isolation.log. 351 retained businesses shared its fixed phone. Per-run contact repair passed 7 tests alone before the final verification sequence. Timeouts/assertions were not relaxed.'},domain:636,native:{passed:265,skipped:3,analyzer:'clean',windowsRelease:'passed',realDeviceAcceptance:false},catalogues:{effectiveCheck:'passed',sharedKeys:9340,englishFallbacks:407,unitTests:7,rawTranslationCompleteness:'incomplete; separate strict audit exits 1 intentionally',newOtherLanguageTranslations:false},backendTypes:['api','db','domain'],interfacePackage:'webpack production build passed; no browser/web UI tests',keyedCoverage:{executedFamilies:coverage.executedRouteFamilies,totalRegisteredFamilies:coverage.registeredMutatingFamilies,observations:coverage.observations,allRoutesCertified:false},acceptance:{staged:21,installed:21,syntheticOnly:true},historicalFinancialPreservation:{checks:17,allMatch:true},schema:delivery.schema,apiSha256:delivery.apiSha256,committed:false,pushed:false,hosted:'unchanged',testDatabaseDeletion:false,scores:{QA:6,ARCH:7,CA_evidence:2},verdict:'no-go for unsupervised use',limits:'Scoped repairs; external accountant/original-file/policy/device/capacity/pilot gates and complete accounting/GST/scenario/invariant phases remain open.'};
report.backend.additionalRun='The next full run crossed 03:00 IST; the scheduler correctly ran a backup while its fixture expected zero. Retained in readiness-backend-before-backup-clock.log. Fixed scheduler time and own-business-only settings replace the wall-clock/global-update fixture. Seven focused backup tests passed before the final verification sequence.';
report.backend.repairHarness='The first fixed-time test attempt encoded a raw Date SQL parameter incorrectly; corrected to ISO text with an explicit timestamptz cast. This fixture error was not a product defect.';
report.backend.schedulerConcurrency='R81: two real due queries gated before either worker acted reproduced two backups. Locked enabled/due recheck fixes the stale candidate; eight focused tests passed, including one attachment and one persisted run. The superseded in-progress full run was explicitly interrupted and retained before this frozen final run. External email acceptance followed by database rollback/unknown outcome is not certified by this repair.';
const environment=await json(root+'readiness-test-environment.json');
if(environment.passed!==true)throw Error('Isolated test environment evidence incomplete');
report.backend.environment=environment;
report.backend.sharedDatabaseTimeout='An additional shared-database run hit a 20-second GST annual-control timeout under load; that run was stopped and its log retained. Final verification uses a fresh local migrated database, two ordinary workers, the same fixtures/assertions/time limits, and exclusive security/stress batches. No GST code was changed to silence this timeout.';
if(environment.recoveries?.length){
 const recovery=await json(root+'readiness-security-recovery.json');
 if(recovery.passed!==true)throw Error('Security recovery evidence incomplete');
 report.backend.recovery='Successful original 214-file/1358-test ordinary and 5-test stress checkpoints plus an 11-test security rerun after confirmed Windows sleep/resume. Initial interrupted run retained. This is recovered verification, not one uninterrupted all-green command.';
}
report.catalogues.sharedKeys=Number(catalogue[1]);report.catalogues.englishFallbacks=Number(catalogue[2]);report.catalogues.unitTests=Number(catalogueTests[1]);
report.commandExitEvidence='readiness-check-exits.json';
await writeFile(root+'readiness-verification.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({backend:report.backend.passed,files:report.backend.files,schema:report.schema,acceptance:report.acceptance}));
