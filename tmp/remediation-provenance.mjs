import {execFileSync} from 'node:child_process';
import {readFile,writeFile,stat,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const git=(...args)=>execFileSync('git',['-c','core.safecrlf=false',...args],{encoding:'utf8'}).trim();
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const dirty=execFileSync('git',['-c','core.safecrlf=false','diff','--name-only','-z','HEAD'],{encoding:'utf8'}).split('\0');
const untracked=execFileSync('git',['ls-files','--others','--exclude-standard','-z'],{encoding:'utf8'}).split('\0');
const paths=[...new Set([...dirty,...untracked])].filter(p=>/^(apps|packages|scripts)\//.test(p)&&/\.(ts|tsx|js|mjs|mts|json|sql|dart|yaml|ps1)$/.test(p)).sort();
const files=[];
for(const path of paths){try{const bytes=await readFile(path);files.push({path,bytes:bytes.length,sha256:hash(bytes)});}catch(error){if(error.code!=='ENOENT')throw error;files.push({path,deleted:true});}}
const journal=JSON.parse(await readFile('packages/db/migrations/meta/_journal.json','utf8'));
const artifacts=[];
for(const path of ['.cache/demo-remediation-stage/server/server.mjs','.cache/demo-remediation-stage/migrate/migrate.mjs','apps/varchasv/build/windows/x64/runner/Release/varchasv.exe','apps/varchasv/build/windows/x64/runner/Release/data/app.so','apps/varchasv/build/windows/x64/runner/Release/flutter_secure_storage_windows_plugin.dll']){
 const bytes=await readFile(path);artifacts.push({path,bytes:bytes.length,sha256:hash(bytes)});
}
const delivery=JSON.parse(await readFile('reports/panel-review-2026-11-22/installed-delivery.json','utf8'));
const acceptance=JSON.parse(await readFile('reports/panel-review-2026-11-22/artifact-acceptance-installed.json','utf8'));
const preservation=JSON.parse(await readFile('reports/panel-review-2026-11-22/installed-financial-preservation.json','utf8'));
const installedBytes=await readFile('E:/Varchasv Demo/server/server.mjs');
if(hash(installedBytes)!==artifacts[0].sha256 || hash(installedBytes)!==delivery.apiSha256.toLowerCase())throw Error('Installed API parity mismatch');
if(delivery.backendAcceptance!=='passed_synthetic_2026-11-23'||acceptance.stage!=='installed'||!acceptance.syntheticOnly||acceptance.balanceSheetDifference!=='0.00'||!preservation.allMatch)throw Error('Installed acceptance evidence incomplete');
const manifest={generatedAt:new Date().toISOString(),branch:git('branch','--show-current'),baseline:git('rev-parse','HEAD'),dirty:true,sourceFingerprint:hash(JSON.stringify(files)),files,artifacts,schema:journal.entries.at(-1).tag,englishOnly:true,browserAcceptance:'excluded_by_owner_2026-11-23',externalAcceptance:{accountant:'held',realGstFiles:'held',gretailBackup:'held',pilot:'unverified'},installedDelivery:'verified_synthetic_backend',deliveryEvidence:['installed-delivery.json','artifact-acceptance-installed.json','installed-financial-preservation.json']};
if(manifest.branch!=='main')throw Error('Expected main checkout');
await mkdir('reports/panel-review-2026-11-22',{recursive:true});
await writeFile('reports/panel-review-2026-11-22/release-provenance.json',JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({sourceFingerprint:manifest.sourceFingerprint,sourceFiles:files.length,schema:manifest.schema,artifacts},null,2));
