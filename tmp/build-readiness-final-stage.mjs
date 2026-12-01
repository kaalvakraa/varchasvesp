import {build} from 'esbuild';
import {mkdir,cp} from 'node:fs/promises';
const stage='E:/varchasverp/.cache/demo-readiness-final-stage-20261124';
await mkdir(`${stage}/server`,{recursive:true});await mkdir(`${stage}/migrate`,{recursive:true});
const common={bundle:true,platform:'node',target:'node24',format:'esm',banner:{js:'import { createRequire as __createRequire } from "node:module"; const require = __createRequire(import.meta.url);'},logLevel:'warning'};
await build({...common,entryPoints:['apps/api/src/server.ts'],outfile:`${stage}/server/server.mjs`});
await build({...common,entryPoints:['packages/db/src/migrate.ts'],outfile:`${stage}/migrate/migrate.mjs`});
await cp('packages/db/migrations',`${stage}/migrations`,{recursive:true});
console.log('Retry rollout API and migration artifacts staged');


