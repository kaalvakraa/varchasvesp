import {createReadStream} from 'node:fs';
import {readFile as read,writeFile as write} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root='reports/panel-review-2026-11-22/',demo='E:/Varchasv Demo/',stage='.cache/demo-readiness-final-stage-20261124/';
const json=async path=>JSON.parse(await read(path,'utf8'));
const hash=async path=>{const digest=createHash('sha256');for await(const chunk of createReadStream(path))digest.update(chunk);return digest.digest('hex');};
const delivery=await json(root+'readiness-delivery.json'),checks=[];
const check=(name,passed)=>{checks.push({name,passed:!!passed});if(!passed)throw Error(`Artifact mismatch: ${name}`);};
try{
 const api=await hash(demo+'server/server.mjs');
 check('installed API equals staged API and delivery receipt',api===await hash(stage+'server/server.mjs')&&api===delivery.apiSha256.toLowerCase());
 check('installed migrator equals staged migrator',await hash(demo+'migrate/migrate.mjs')===await hash(stage+'migrate/migrate.mjs'));
 const journal=await hash(demo+'migrations/meta/_journal.json');
 check('installed journal equals stage and main source',journal===await hash(stage+'migrations/meta/_journal.json')&&journal===await hash('packages/db/migrations/meta/_journal.json'));
 check('installed schema identity',(await json(demo+'migrations/meta/_journal.json')).entries.at(-1).tag===delivery.schema);
 check('installed launcher equals main source',await hash(demo+'scripts/start-demo.ps1')===await hash('scripts/demo/start-demo.ps1'));
 check('normal launcher requires keys',(await read(demo+'scripts/start-demo.ps1','utf8')).includes("IDEMPOTENCY_REQUIRED = 'all'"));
 const build=(await read(demo+'web/apps/web/.next/BUILD_ID','utf8')).trim();
 check('installed interface build identity',build===delivery.webBuildId&&build===(await read('apps/web/.next/BUILD_ID','utf8')).trim());
 check('database backup checksum',await hash(delivery.databaseBackup)===delivery.databaseBackupSha256.toLowerCase());
 const rehearsal=await json(delivery.rehearsalEvidence);
 check('migration rehearsal preserved every existing table count',rehearsal.schema===delivery.schema&&rehearsal.existingTableCountsPreserved===true&&rehearsal.before.length>0&&JSON.stringify(rehearsal.before)===JSON.stringify(rehearsal.after));
 await write(root+'readiness-rehearsal.json',JSON.stringify(rehearsal,null,2)+'\n');
 const acceptance=await json(root+'readiness-installed-acceptance.json');
 check('installed acceptance follows this delivery',acceptance.passed===true&&Date.parse(acceptance.at)>=Date.parse(delivery.appliedAt));
}finally{await write(root+'readiness-artifact-parity.json',JSON.stringify({at:new Date().toISOString(),checks,allPassed:checks.length===10&&checks.every(row=>row.passed)},null,2)+'\n');}
console.log(`All ${checks.length} artifact/preservation checks passed`);
