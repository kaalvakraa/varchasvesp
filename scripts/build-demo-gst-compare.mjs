// Version-specific GST comparison delivery; preserves other installed modules.
import { readFile, readdir, copyFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import ts from "typescript";
import { build, transform } from "esbuild";
const root = process.argv[2];
if (!root) throw Error("Usage: node scripts/build-demo-gst-compare.mjs <demo-folder> [--apply]");
const next = path.join(path.resolve(root), "web/apps/web/.next"), plans = new Map();
const hash = x => createHash("sha256").update(x).digest("hex").slice(0,12);
const imports = ["react/jsx-runtime", "clsx", "next/navigation", "next-intl", "react", "@/lib/client-api", "@/lib/error-text", "@/lib/format", "../ui"];
const compile = async (entry, external = []) => (await build({ entryPoints:[entry], bundle:true, write:false, format:"cjs", platform:"node", target:"es2022", jsx:"automatic", external, logLevel:"silent" })).outputFiles[0].text;
const source = await compile("apps/web/components/gst/ThreeBCompare.tsx", imports);
let rename;
for (const [relative, id, ids] of [
  ["static/chunks/38lkr3xxzioqe.js",434018,[843476,207670,618566,948148,271645,708802,634779,956324,391739]],
  ["server/chunks/ssr/apps_web_components_gst_0ndjelk._.js",410616,[187924,298621,50944,415925,572131,584819,556344,503444,988914]],
]) {
  const full = path.join(next,relative), original = await readFile(full,"utf8");
  const tree = ts.createSourceFile(full,original,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
  let factory;
  function visit(n) { if(ts.isArrayLiteralExpression(n)) for(let i=0;i<n.elements.length-1;i++) if(n.elements[i].getText(tree)===String(id)&&ts.isArrowFunction(n.elements[i+1])) factory=n.elements[i+1]; ts.forEachChild(n,visit); }
  visit(tree);
  if(!factory) throw Error(`Unknown comparison factory ${relative}`);
  const runtime=factory.parameters[0].name.getText(tree);
  const code=source.replace(/require\("([^"]+)"\)/g,(_,name)=>{const i=imports.indexOf(name);if(i<0)throw Error(name);return `${runtime}.i(${ids[i]})${name==='clsx'?'.default':''}`;});
  const patched=original.slice(0,factory.getStart(tree))+`${runtime}=>{const module={exports:{}};${code}\n${runtime}.s(["ThreeBCompare",0,module.exports.ThreeBCompare]);}`+original.slice(factory.end);
  if(relative.startsWith('static')) { const asset=full.replace(/\.js$/,`-gstcompare-${hash(patched)}.js`);rename=[path.basename(full),path.basename(asset)];plans.set(asset,{original:await readFile(asset,'utf8').catch(e=>{if(e.code!=='ENOENT')throw e;return null;}),patched}); }
  else plans.set(full,{original,patched});
}
async function walk(dir){let out=[];for(const e of await readdir(dir,{withFileTypes:true})){if(e.name.includes('backup')||e.name==='cache')continue;const f=path.join(dir,e.name);if(e.isDirectory())out.push(...await walk(f));else out.push(f);}return out;}
for(const full of await walk(next)){
  if(!/\.(js|json|html|rsc|txt)$/.test(full)||path.basename(full)===rename[0]||full.includes('-gstcompare-'))continue;
  const original=await readFile(full,'utf8'), current=plans.get(full)?.patched??original;
  const patched=current.replace(/38lkr3xxzioqe(?:-gstcompare-[a-f0-9]+)?\.js/g,rename[1]);
  if(patched!==current)plans.set(full,{original,patched});
}
const full=path.join(path.resolve(root),'server/server.mjs'),original=await readFile(full,'utf8');
const begin='// BEGIN:gst-comparison-validation',end='// END:gst-comparison-validation';
const helper=await compile('packages/domain/src/gstr3bcompare.ts');
const injection=`${begin}\nvar __gstCompareValidation=(()=>{const module={exports:{}};${helper}\nreturn module.exports.compareFigureProblems;})();\n${end}\n`;
let patched=original;
if(patched.includes(begin))patched=patched.slice(0,patched.indexOf(begin))+injection+patched.slice(patched.indexOf(end)+end.length+1);
else patched=patched.replace('async function saveThreeBCompare(',injection+'async function saveThreeBCompare(');
const signature='async function saveThreeBCompare(tx, actor2, b2) {';
if(!patched.includes(signature))throw Error('Unknown API comparison signature');
if(!patched.includes('if (__gstCompareValidation(b2.portal)'))patched=patched.replace(signature,signature+'\n  if (__gstCompareValidation(b2.portal).length || __gstCompareValidation(b2.final).length) throw badRequest("invalid_comparison_amount");');
plans.set(full,{original,patched});
for(const [full,p]of plans)if(full.endsWith('.js')||full.endsWith('.mjs'))await transform(p.patched,{loader:'js',target:'es2022'});
for(const [full,{original,patched}]of plans){if(original===patched)continue;console.log(`${process.argv.includes('--apply')?'Updating':'Would update'} ${full}`);if(process.argv.includes('--apply')){if(original!==null)await copyFile(full,`${full}.gstcompare-backup-${hash(original)}`);await writeFile(full,patched,'utf8');}}
