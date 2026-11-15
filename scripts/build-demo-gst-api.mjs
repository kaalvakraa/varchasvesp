// Build the GST boundary from source and retain all unrelated installed API modules.
import {readFile,writeFile,copyFile} from "node:fs/promises";
import path from "node:path";
import {createHash} from "node:crypto";
import {build,transform} from "esbuild";
import ts from "typescript";
const root=process.argv[2];if(!root)throw Error("Usage: node scripts/build-demo-gst-api.mjs <demo-folder> [--apply]");
const bindings={
  "drizzle-orm":"({and,asc,desc,eq,gte,inArray,lte,sql})",
  "@varchasv/db":"({tables:schema_exports,withTenant})",
  "@varchasv/i18n/locales":"({READY_LOCALES})",
  "audit":"({audit})","errors":"({badRequest,conflict,forbidden,notFound})",
  "auth":"({can,canAll,canAny,requireTenant})","accounting":"({resolveCompany})",
  "file-storage":"({FILE_TYPES,getFile,saveFile})",
  "importer":"({importItems,importOpeningBalances,importParties,importTally})",
  "secrets":"({decryptSecret,encryptSecret})","gsp":"({SIMULATOR_OTP,gsp})",
};
const aliases={"../services/files.js":"file-storage","../lib/audit.js":"audit","../lib/errors.js":"errors","../plugins/auth.js":"auth","../lib/secrets.js":"secrets","../integrations/gsp.js":"gsp","./accounting.js":"accounting","../services/accounting.js":"accounting","../services/importer.js":"importer"};
const result=await build({stdin:{contents:'export {gstRoutes} from "./apps/api/src/routes/gst.ts"; export {gstWorkRoutes} from "./apps/api/src/routes/gstwork.ts"; export {gstr1,gstr3b} from "./apps/api/src/services/returns.ts";',resolveDir:process.cwd(),loader:"ts"},bundle:true,write:false,format:"cjs",platform:"node",target:"es2022",external:["node:crypto"],plugins:[{name:"installed-boundary",setup(b){b.onResolve({filter:/.*/},a=>{const key=aliases[a.path]??(bindings[a.path]?a.path:null);return key?{path:key,external:true}:undefined;});}}],logLevel:"silent"});
const code=result.outputFiles[0].text.replace(/require\("([^"]+)"\)/g,(s,k)=>{if(k==='node:crypto')return s;if(!bindings[k])throw Error(`Unknown GST dependency ${k}`);return bindings[k];});
const full=path.join(path.resolve(root),'server/server.mjs'),original=await readFile(full,'utf8');let patched=original;
for(const table of ['gstr2bImports','gstr2bRows']){const start=patched.indexOf(`${table} = pgTable(`),end=patched.indexOf('\n    });',start);if(start<0||end<start)throw Error('Unknown installed schema');const chunk=patched.slice(start,end);if(!chunk.includes('metadata: jsonb("metadata")')){const at=patched.indexOf('\n',start)+1;patched=patched.slice(0,at)+'      metadata: jsonb("metadata"),\n'+patched.slice(at);}}
const begin='// BEGIN:GST-PART-B',end='// END:GST-PART-B';
if(patched.includes(begin)){const a=patched.indexOf(begin),b=patched.indexOf(end,a)+end.length;patched=patched.slice(0,a)+patched.slice(b);}
const tree=ts.createSourceFile(full,patched,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS),edits=[];
for(const name of ['gstRoutes','gstWorkRoutes','gstr1','gstr3b']){let fn;function visit(n){if(ts.isFunctionDeclaration(n)&&n.name?.text===name)fn=n;ts.forEachChild(n,visit);}visit(tree);if(!fn)throw Error(`Missing installed ${name}`);edits.push({start:fn.getStart(tree),end:fn.end,text:`async function ${name}(...args){return __gstPartB.${name}(...args);}`});}
for(const e of edits.sort((a,b)=>b.start-a.start))patched=patched.slice(0,e.start)+e.text+patched.slice(e.end);
const marker='// apps/api/src/server.ts';if(!patched.includes(marker))throw Error('Unknown runtime boundary');
patched=patched.replace(marker,()=>`${begin}\nvar __gstPartB=(()=>{const module={exports:{}};\n${code}\nreturn module.exports;})();\n${end}\n${marker}`);
await transform(patched,{loader:'js',target:'es2022'});
const digest=createHash('sha256').update(original).digest('hex').slice(0,12);
console.log(`${process.argv.includes('--apply')?'Updating':'Would update'} ${full}, ${code.length} GST bundle bytes`);
if(process.argv.includes('--apply')&&original!==patched){await copyFile(full,`${full}.gst-b-backup-${digest}`);await writeFile(full,patched,'utf8');}
