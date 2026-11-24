// The route-wide security sweep and stress fixture each saturate the shared local
// database. Run them exclusively so their time budgets measure the test itself.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const vitest=fileURLToPath(new URL('../../../node_modules/vitest/vitest.mjs',import.meta.url));
const requested=process.argv.slice(2);
const batches=requested.length ? [requested] : [
  ['--exclude','test/security.test.ts','--exclude','test/stress.test.ts'],
  ['test/security.test.ts','--fileParallelism=false'],
  ['test/stress.test.ts','--fileParallelism=false'],
];
let failed=false;
for(const args of batches){
  const result=spawnSync(process.execPath,[vitest,'run',...args],{stdio:'inherit',env:process.env});
  if(result.error) throw result.error;
  if(result.signal) process.kill(process.pid,result.signal);
  if(result.status!==0) failed=true;
}
process.exitCode=failed?1:0;
