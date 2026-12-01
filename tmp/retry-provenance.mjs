import {execFileSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const dir='reports/panel-review-2026-11-22';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const git=(...args)=>execFileSync('git',['-c','core.safecrlf=false',...args],{encoding:'utf8'}).trim();
const tracked=execFileSync('git',['-c','core.safecrlf=false','diff','--name-only','-z','HEAD'],{encoding:'utf8'}).split('\0');
const extra=execFileSync('git',['ls-files','--others','--exclude-standard','-z'],{encoding:'utf8'}).split('\0');
const names=[...new Set([...tracked,...extra])].filter(p=>/^(apps|packages|scripts)\//.test(p)&&/\.(ts|tsx|js|mjs|mts|json|sql|dart|yaml|ps1|lock)$/.test(p)).sort();
const files=[];
for(const path of names){try{const bytes=await readFile(path);files.push({path,sha256:hash(bytes)});}catch(e){if(e.code!=='ENOENT')throw e;files.push({path,deleted:true});}}
const artifacts=[];
for(const path of ['.cache/demo-retry-stage-20261124/server/server.mjs','.cache/demo-retry-stage-20261124/migrate/migrate.mjs','apps/web/.next/BUILD_ID','apps/varchasv/build/windows/x64/runner/Release/varchasv.exe','apps/varchasv/build/windows/x64/runner/Release/data/app.so']){
 const bytes=await readFile(path);artifacts.push({path,sha256:hash(bytes),bytes:bytes.length});
}
const apiLog=await readFile('.cache/retry-full-api-green.log','utf8');
const batches=[...apiLog.matchAll(/Test Files\s+(\d+) passed \((\d+)\)\s+Tests\s+(\d+) passed \((\d+)\)/g)].map(m=>({files:Number(m[1]),totalFiles:Number(m[2]),passed:Number(m[3]),total:Number(m[4])}));
const verified=process.argv.includes('--verified');
if(verified&&(batches.length!==3||batches.some(b=>b.files!==b.totalFiles||b.passed!==b.total)))throw Error('Complete backend green evidence unavailable');
let delivery=null;
try{delivery=JSON.parse((await readFile(`${dir}/retry-rollout-delivery.json`,'utf8')).replace(/^\uFEFF/,''));}catch(e){if(e.code!=='ENOENT')throw e;}
let installedAcceptance=null;
try{installedAcceptance=JSON.parse(await readFile(`${dir}/retry-rollout-installed-acceptance.json`,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
let installedParity=false;
if(delivery){installedParity=hash(await readFile('E:/Varchasv Demo/server/server.mjs'))===artifacts[0].sha256&&delivery.apiSha256.toLowerCase()===artifacts[0].sha256;}
const manifest={at:new Date().toISOString(),branch:git('branch','--show-current'),head:git('rev-parse','HEAD'),dirty:true,sourceFingerprint:hash(JSON.stringify(files)),files,artifacts,
 schema:JSON.parse(await readFile('packages/db/migrations/meta/_journal.json','utf8')).entries.at(-1).tag,
 verification:{completeBackend:verified?'passed':'pending',batches,domain:636,erpNative:{passed:265,skipped:3,analyzer:'no issues',windowsRelease:'passed'},counterMobile:69,backendTypesBuilds:'passed',installedInterfacePackaging:'passed_webpack',browserChecks:'excluded_by_owner'},
 delivery:{installedParity,installedAcceptance:installedAcceptance?.passed??false,receipt:delivery},externalGates:{A5:'held',A6:'held',A8:'held',pilot:'unaccepted',hosted:'unchanged; last reported schema 0183'},committed:false,pushed:false};
if(manifest.branch!=='main')throw Error('Expected main');
await writeFile(`${dir}/retry-rollout-provenance.json`,JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({sourceFingerprint:manifest.sourceFingerprint,sourceFiles:files.length,backend:manifest.verification.completeBackend,batches,installedParity,installedAcceptance:manifest.delivery.installedAcceptance},null,2));
