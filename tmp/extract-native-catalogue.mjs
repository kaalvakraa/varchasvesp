// Preserve native-only messages that already exist in committed ARBs; do not invent translations.
import {readFile,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {READY_LOCALES} from '../packages/i18n/locales.js';
const shared=JSON.parse(await readFile('apps/varchasv/lib/l10n/app_en.arb','utf8'));
const original=code=>JSON.parse(execFileSync('git',['show',`HEAD:apps/varchasv/lib/l10n/app_${code}.arb`],{encoding:'utf8',maxBuffer:1<<24,stdio:['ignore','pipe','pipe']}));
const english=original('en');
const keys=Object.keys(english).filter(k=>!k.startsWith('@')&&!(k in shared));
const result={};
for(const code of READY_LOCALES){
 let messages;try{messages=original(code);}catch{messages={};}
 result[code]=Object.fromEntries(keys.flatMap(k=>[k,'@'+k]).filter(k=>k in messages).map(k=>[k,messages[k]]));
}
await writeFile('packages/i18n/native-messages.json',JSON.stringify(result,null,2)+'\n');
console.log(`Preserved ${keys.length} existing native-only English messages and their existing locale entries`);
