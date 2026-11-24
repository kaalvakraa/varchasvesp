import {expect,it} from 'vitest';
import {resolveMessages} from '../fallback.js';
it('supplies missing nested errors from English while retaining existing translated messages',()=>{
 const english={errors:{retry:'Retry {number}',unknown:'Check the provider'},title:'Accounts'};
 const translated={errors:{retry:'Existing {number}'},title:'Existing title'};
 expect(resolveMessages(english,translated)).toEqual({errors:{retry:'Existing {number}',unknown:'Check the provider'},title:'Existing title'});
 expect(translated).toEqual({errors:{retry:'Existing {number}'},title:'Existing title'});
});
it('retains ICU arguments and complete missing namespaces exactly',()=>{
 expect(resolveMessages({payroll:{due:'{count, plural, one {One} other {{count} people}}'}},{})).toEqual({payroll:{due:'{count, plural, one {One} other {{count} people}}'}});
});
it('does not silently hide an invalid translated catalogue shape',()=>{
 expect(()=>resolveMessages({errors:{missing:'Missing'}},{errors:'Wrong shape'})).toThrow('catalogue_shape_mismatch');
 expect(()=>resolveMessages({title:'Title'},{title:{wrong:'Wrong'}})).toThrow('catalogue_shape_mismatch');
});
it('does not mutate the English source when a caller edits its resolved messages',()=>{
 const english={group:{name:'English'}};const effective=resolveMessages(english,{});
 (effective.group as {name:string}).name='Changed';expect(english.group.name).toBe('English');
});
