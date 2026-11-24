/** Typed result envelope. Transaction callers may still need Buffer/Date methods after a replay. */
function encode(v:unknown):unknown{
  if(v===undefined)return ['undefined'];
  if(v instanceof Date)return ['date',v.toISOString()];
  if(Buffer.isBuffer(v))return ['buffer',v.toString('base64')];
  if(typeof v==='bigint')return ['bigint',v.toString()];
  if(Array.isArray(v))return ['array',v.map(encode)];
  if(v&&typeof v==='object'){
    if('toJSON' in v&&typeof v.toJSON==='function')return encode(v.toJSON());
    return ['object',Object.entries(v).map(([k,x])=>[k,encode(x)])];
  }
  return ['value',v];
}
function decode(node:unknown):unknown{
  const [kind,value]=node as [string,unknown];
  switch(kind){
    case 'undefined':return undefined;
    case 'date':return new Date(String(value));
    case 'buffer':return Buffer.from(String(value),'base64');
    case 'bigint':return BigInt(String(value));
    case 'array':return (value as unknown[]).map(decode);
    case 'object':return Object.fromEntries((value as [string,unknown][]).map(([k,x])=>[k,decode(x)]));
    default:return value;
  }
}
export const replayEncode=(value:unknown)=>({$replayFormat:2,value:encode(value)});
export function replayDecode(value:unknown):unknown{
  if(value&&typeof value==='object'&&'$replayFormat' in value&&value.$replayFormat===2&&'value' in value)return decode(value.value);
  // Receipts created before the typed codec are kept readable.
  return value;
}
