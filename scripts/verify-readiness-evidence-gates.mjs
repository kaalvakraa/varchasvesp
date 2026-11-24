/** Negative checks against completed synthetic verification evidence; always restore original files. */
import {readFile,writeFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const receipt='reports/panel-review-2026-11-22/readiness-check-exits.json';
const catalogue='.cache/readiness-i18n-final.log',build='.cache/readiness-interface-build-final.log';
const originals=new Map(await Promise.all([receipt,catalogue,build].map(async path=>[path,await readFile(path)])));
const rows=[];
const refuse=(name,message)=>{
 const result=spawnSync(process.execPath,['scripts/record-readiness-verification.mjs'],{encoding:'utf8'});
 const ok=result.status!==0&&(result.stderr??'').includes(message);rows.push({name,refused:ok});
 if(!ok)throw Error(`Evidence gate did not refuse expected condition: ${name}`);
};
try{
 const badExit=JSON.parse(originals.get(receipt));badExit.checks.find(row=>row.name==='api-typecheck-final').exit=1;
 await writeFile(receipt,JSON.stringify(badExit));
 refuse('nonzero typecheck exit despite an outer passed flag','Missing or mismatched successful command: api-typecheck-final');
 await writeFile(receipt,originals.get(receipt));
 const emptyCatalogue=JSON.parse(originals.get(receipt));emptyCatalogue.checks.find(row=>row.name==='i18n-final').sha256=createHash('sha256').update('').digest('hex');
 await writeFile(receipt,JSON.stringify(emptyCatalogue));await writeFile(catalogue,'');
 refuse('empty catalogue log despite matching digest and zero exit','Catalogue completion evidence missing');
 await writeFile(receipt,originals.get(receipt));await writeFile(catalogue,originals.get(catalogue));
 await writeFile(build,'');refuse('empty production build log','Interface build completion evidence missing');
}finally{for(const [path,bytes] of originals)await writeFile(path,bytes);}
await writeFile('reports/panel-review-2026-11-22/readiness-evidence-gates.json',JSON.stringify({at:new Date().toISOString(),allPassed:rows.length===3&&rows.every(row=>row.refused),checks:rows,originalFilesRestored:true},null,2)+'\n');
console.log('Evidence gates refused all 3 invalid inputs; originals restored');
