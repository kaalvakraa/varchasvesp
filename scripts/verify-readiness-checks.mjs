/** Record actual command exits and matching log digests; run after backend regression. */
import {spawnSync} from 'node:child_process';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../',import.meta.url));
const npm=process.env.npm_execpath??join(dirname(process.execPath),'node_modules/npm/bin/npm-cli.js');
const checks=[...['api','db','domain'].map(name=>({name:`${name}-typecheck-final`,args:[npm,'run','typecheck',`--workspace=@varchasv/${name}`]})),
 {name:'i18n-final',args:[npm,'run','i18n:check']},
 {name:'i18n-tests-final',args:[root+'node_modules/vitest/vitest.mjs','run','packages/i18n/test']}];
const rows=[];
for(const check of checks){
 const startedAt=new Date().toISOString();
 const result=spawnSync(process.execPath,check.args,{cwd:root,env:process.env,encoding:'utf8',maxBuffer:32*1024*1024});
 if(result.error)throw result.error;
 const bytes=(result.stdout??'')+(result.stderr??''),log=`.cache/readiness-${check.name}.log`;
 await writeFile(root+log,bytes);
 rows.push({name:check.name,command:[process.execPath,...check.args],exit:result.status??1,startedAt,completedAt:new Date().toISOString(),log,sha256:createHash('sha256').update(bytes).digest('hex')});
}
await writeFile(root+'reports/panel-review-2026-11-22/readiness-check-exits.json',JSON.stringify({at:new Date().toISOString(),checks:rows,passed:rows.every(row=>row.exit===0)},null,2)+'\n');
console.log(JSON.stringify(rows.map(({name,exit})=>({name,exit}))));
process.exitCode=rows.every(row=>row.exit===0)?0:1;
