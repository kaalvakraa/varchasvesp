/** Fingerprint dirty source, excluding ignored dependencies/builds/secrets. No commit is made. */
import {execFileSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024,stdio:['ignore','pipe','pipe']});
const sha=b=>createHash('sha256').update(b).digest('hex');
const branch=git('branch','--show-current').trim();if(branch!=='main')throw Error('Expected main');
const changed=[...new Set([...git('diff','--name-only','-z','HEAD').split('\0'),...git('ls-files','--others','--exclude-standard','-z').split('\0')].filter(path=>path&&!path.startsWith('reports/')))].sort();
const files=[];for(const path of changed){try{files.push({path,sha256:sha(await readFile(path))});}catch(error){if(error.code==='ENOENT')files.push({path,deleted:true});else throw error;}}
const report={at:new Date().toISOString(),branch,head:git('rev-parse','HEAD').trim(),committed:false,pushed:false,sourceFingerprint:sha(JSON.stringify(files)),files,limits:'Fingerprint of modified tracked and non-ignored untracked source/docs files; excludes reports to avoid self-reference and excludes ignored environment secrets/dependencies/build outputs. It is not a commit or backup.'};
await writeFile('reports/panel-review-2026-11-22/readiness-provenance.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({files:files.length,fingerprint:report.sourceFingerprint,branch}));
