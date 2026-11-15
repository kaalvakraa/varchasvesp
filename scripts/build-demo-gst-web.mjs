// Update GST client boundaries from source without replacing unrelated demo features.
import {readFile,readdir,writeFile,copyFile} from "node:fs/promises";
import path from "node:path";
import {createHash} from "node:crypto";
import ts from "typescript";
import {build,transform} from "esbuild";
const root=process.argv[2];if(!root)throw Error('Usage: node scripts/build-demo-gst-web.mjs <demo-folder> [--apply]');
const next=path.join(path.resolve(root),'web/apps/web/.next'),plans=new Map(),renames=new Map();
const hash=s=>createHash('sha256').update(s).digest('hex').slice(0,12);
const imports=['react/jsx-runtime','react','next/navigation','next-intl','clsx','@/lib/client-api','@/lib/error-text','@/lib/format','../ui'];
const client=[843476,271645,618566,948148,207670,708802,634779,956324,391739],ssr=[187924,572131,50944,415925,298621,584819,556344,503444,988914];
const targets=[['ManualFiling',[477239,769658]],['Amendments',[894424,508041]],['Filing',[349400,768264]],['GstCompliance',[406419,174594]],['GstWorkspace',[754490,501096]],['ThreeBCompare',[434018,410616]]];
async function walk(dir){let out=[];for(const e of await readdir(dir,{withFileTypes:true})){if(e.name.includes('backup')||e.name==='cache')continue;const full=path.join(dir,e.name);if(e.isDirectory())out.push(...await walk(full));else out.push(full);}return out;}
const codes=new Map();for(const [name]of targets){const code=(await build({entryPoints:[`apps/web/components/gst/${name}.tsx`],bundle:true,write:false,format:'cjs',platform:'browser',target:'es2022',jsx:'automatic',external:imports.filter(k=>k!=="@/lib/format"),logLevel:'silent'})).outputFiles[0].text;codes.set(name,code);}
const files=await walk(next),counts={};
for(const full of files){if(!full.endsWith('.js')||!/[\\/]chunks[\\/]/.test(full)||full.includes('-gst-b-')||full.includes('-gstcompare-'))continue;
 const original=await readFile(full,'utf8');if(!/"(ManualFiling|Amendments|FileReturn|GstCompliance|GstWorkspace)"/.test(original))continue;
 const tree=ts.createSourceFile(full,original,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS),edits=[];const isClient=full.includes(`${path.sep}static${path.sep}`),ids=isClient?client:ssr;
 function visit(n){if(ts.isArrayLiteralExpression(n))for(let i=0;i<n.elements.length-1;i++){const id=Number(n.elements[i].getText(tree)),fn=n.elements[i+1];if(!ts.isArrowFunction(fn))continue;const text=fn.getText(tree);if(text.includes('registerClientReference'))continue;
  for(const [name,moduleIds]of targets){const exported=name==='Filing'?'FileReturn':name;if(!text.includes(`"${exported}"`)||!moduleIds.includes(id))continue;
   const runtime=fn.parameters[0].name.getText(tree),code=codes.get(name).replace(/require\("([^"]+)"\)/g,(_,k)=>{const j=imports.indexOf(k);if(j<0)throw Error(`Unknown ${name} dependency ${k}`);return `${runtime}.i(${ids[j]})${k==='clsx'?'.default':''}`;});
   const exports=name==='Filing'?['FileReturn','PortalConnection']:name==='Amendments'?['Amendments','Gstr1aPanel']:[name];
   const bindings=exports.map(k=>`"${k}",0,module.exports.${k}`).join(',');
   edits.push({start:fn.getStart(tree),end:fn.end,text:`${runtime}=>{const module={exports:{}};${code}\n${runtime}.s([${bindings}]);}`});counts[`${isClient?'client':'ssr'}:${name}`]=(counts[`${isClient?'client':'ssr'}:${name}`]??0)+1;
  }
 }ts.forEachChild(n,visit);}visit(tree);if(!edits.length)continue;
 let patched=original;let end=original.length;for(const e of edits.sort((a,b)=>b.start-a.start)){if(e.end>end)throw Error('Overlapping GST factory replacements');patched=patched.slice(0,e.start)+e.text+patched.slice(e.end);end=e.start;}
 await transform(patched,{loader:'js',target:'es2022'});
 if(isClient){const asset=full.replace(/\.js$/,`-gst-b-${hash(patched)}.js`);renames.set(path.basename(full),path.basename(asset));plans.set(asset,{original:await readFile(asset,'utf8').catch(e=>{if(e.code!=='ENOENT')throw e;return null;}),patched});}else plans.set(full,{original,patched});
}
for(const side of ['client','ssr'])for(const [name]of targets)if(!counts[`${side}:${name}`])throw Error(`Unknown installed ${side} ${name} boundary`);
// Keep the server page on the same saved ITC basis and manual-filing copy as source.
const pageBindings={"react/jsx-runtime":"a.i(907997)","lucide-react":"a.i(269924)","next-intl/server":"a.i(332776)","next/link":"a.i(395936).default","@/lib/format":"a.i(887067)","@/lib/server-api":"a.i(516490)","@/components/ui":"a.i(972034)","@/components/gst/Amendments":"a.i(835371)","@/components/gst/ThreeBCompare":"a.i(83050)","@/components/gst/DownloadJson":"a.i(311044)","@/components/gst/DownloadXlsx":"a.i(625691)","@/components/gst/Gstr1Transactions":"a.i(248341)","@/components/gst/Filing":"a.i(237306)","@/components/gst/ManualFiling":"a.i(158896)"};
const pageFull=path.join(next,'server/chunks/ssr/apps_web_11elw17._.js'),pageOriginal=await readFile(pageFull,'utf8');
const pageTree=ts.createSourceFile(pageFull,pageOriginal,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);let pageFactory;
function findPage(n){if(ts.isArrayLiteralExpression(n))for(let i=0;i<n.elements.length-1;i++)if(n.elements[i].getText(pageTree)==='790533'&&ts.isArrowFunction(n.elements[i+1]))pageFactory=n.elements[i+1];ts.forEachChild(n,findPage);}findPage(pageTree);if(!pageFactory)throw Error('Unknown GST returns page factory');
const pageCode=(await build({entryPoints:['apps/web/app/(app)/gst/returns/page.tsx'],bundle:true,write:false,format:'cjs',platform:'node',target:'es2022',jsx:'automatic',external:Object.keys(pageBindings),logLevel:'silent'})).outputFiles[0].text.replace(/require\("([^"]+)"\)/g,(_,k)=>{if(!pageBindings[k])throw Error(`Unknown page dependency ${k}`);return pageBindings[k];});
plans.set(pageFull,{original:pageOriginal,patched:pageOriginal.slice(0,pageFactory.getStart(pageTree))+`a=>{const module={exports:{}};${pageCode}\na.s(["default",0,module.exports.default,"generateMetadata",0,module.exports.generateMetadata]);}`+pageOriginal.slice(pageFactory.end)});
for(const full of files){if(!/\.(js|json|rsc|html|txt)$/.test(full)||renames.has(path.basename(full))||full.includes('-gst-b-'))continue;const original=await readFile(full,'utf8'),before=plans.get(full)?.patched??original;let patched=before;for(const [old,asset]of renames)patched=patched.replace(new RegExp(old.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace('\\.js','(?:-gst-b-[a-f0-9]+|-gstcompare-[a-f0-9]+)?\\.js'),'g'),()=>asset);if(patched!==before)plans.set(full,{original,patched});}
console.log(JSON.stringify(counts));
for(const [full,p]of plans){if(full.endsWith('.js'))await transform(p.patched,{loader:'js',target:'es2022'});}
for(const [full,{original,patched}]of plans){if(original===patched)continue;console.log(`${process.argv.includes('--apply')?'Updating':'Would update'} ${full}`);if(process.argv.includes('--apply')){if(original!==null)await copyFile(full,`${full}.gst-b-backup-${hash(original)}`);await writeFile(full,patched,'utf8');}}
