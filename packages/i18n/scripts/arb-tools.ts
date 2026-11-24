import {createHash} from 'node:crypto';
import {parse,TYPE,type MessageFormatElement} from '@formatjs/icu-messageformat-parser';

/** Keep legacy getter names where possible; retain formerly overwritten colliding paths under stable aliases. */
export function buildResourceNames(english:Record<string,unknown>):Map<string,string>{
 const groups=new Map<string,string[]>();
 const walk=(tree:Record<string,unknown>,parts:string[]=[])=>{
  for(const[key,value]of Object.entries(tree)){
   const path=[...parts,key];
   if(typeof value==='string'){
    let name=path.flatMap(p=>p.split('_')).map((p,i)=>i?p.charAt(0).toUpperCase()+p.slice(1):p).join('').replace(/[^A-Za-z0-9]/g,'');
    if(!/^[A-Za-z]/.test(name))name=`message${name}`;
    groups.set(name,[...(groups.get(name)??[]),path.join('.')]);
   }else if(value&&typeof value==='object')walk(value as Record<string,unknown>,path);
  }
 };
 walk(english);
 const used=new Set(groups.keys()),names=new Map<string,string>();
 for(const[name,paths]of groups){
  names.set(paths.at(-1)!,name); // The old generator's last path owned this getter.
  for(const path of paths.slice(0,-1)){
   let alias=`${name}Key${createHash('sha256').update(path).digest('hex').slice(0,8)}`;
   while(used.has(alias))alias+='X';
   used.add(alias);names.set(path,alias);
  }
 }
 return names;
}

export function extractArguments(message:string):Record<string,'String'|'num'|'DateTime'>{
 const result:Record<string,'String'|'num'|'DateTime'>={};
 const walk=(elements:MessageFormatElement[])=>{
  for(const element of elements){
   if(element.type===TYPE.argument)result[element.value]??='String';
   else if(element.type===TYPE.number||element.type===TYPE.plural)result[element.value]='num';
   else if(element.type===TYPE.date||element.type===TYPE.time)result[element.value]='DateTime';
   else if(element.type===TYPE.select)result[element.value]='String';
   if(element.type===TYPE.plural||element.type===TYPE.select)for(const option of Object.values(element.options))walk(option.value);
  }
 };
 walk(parse(message,{ignoreTag:true}));
 return result;
}

/** Flutter's use-escaping mode requires ordinary apostrophes doubled; ICU only quotes syntax characters. */
export function flutterMessage(message:string):string{
 let result='',quoted=false;
 for(let i=0;i<message.length;i++){
  const char=message[i]!;
  if(char!=="'"){result+=char;continue;}
  if(message[i+1]==="'"){result+="''";i++;continue;}
  if(quoted){quoted=false;result+="'";}
  else if(/[{}#]/.test(message[i+1]??'')){quoted=true;result+="'";}
  else result+="''";
 }
 return result;
}
