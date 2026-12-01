const fs = require('node:fs');
const cp = require('node:child_process');
let source = fs.readFileSync('packages/i18n/scripts/check.ts', 'utf8');
source = 'import { execFileSync } from "node:child_process";\n' + source
  .replace('from "../locales.js"', 'from "../packages/i18n/locales.js"')
  .replace('from "./pound.js"', 'from "../packages/i18n/scripts/pound.js"')
  .replace(/^const load = .*$/m, 'const load = (code: string): Tree => JSON.parse(execFileSync("git", ["show", "HEAD:packages/i18n/messages/" + code + ".json"], { encoding: "utf8" }));');
fs.writeFileSync('tmp/i18n-baseline.ts', source);
for (const [name,file] of [['baseline','tmp/i18n-baseline.ts'],['current','packages/i18n/scripts/check.ts']]) {
  const r = cp.spawnSync(process.execPath, ['node_modules/tsx/dist/cli.mjs',file],{encoding:'utf8'});
  fs.writeFileSync(`tmp/i18n-${name}.log`,r.stdout+r.stderr);
  console.log(name, 'exit',r.status,(r.stdout+r.stderr).trim().split('\n').at(-1));
}
const lines = name => new Set(fs.readFileSync(`tmp/i18n-${name}.log`,'utf8').split(/\r?\n/).filter(l=>l && !l.includes('i18n problem(s)')));
const before=lines('baseline'), after=lines('current');
console.log('new catalogue diagnostics', [...after].filter(l=>!before.has(l)).length);
