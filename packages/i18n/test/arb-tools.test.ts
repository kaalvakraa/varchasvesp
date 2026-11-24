import {expect,it} from 'vitest';
import {buildResourceNames,extractArguments,flutterMessage} from '../scripts/arb-tools.js';
import {parse} from '@formatjs/icu-messageformat-parser';
it('creates valid native names for age-band keys without dropping colliding source paths',()=>{
 const names=buildResourceNames({bankQueue:{bands:{'0-7':'First','90+':'Last'}},items:{slabApparel:'Old label',slab:{apparel:'New label'}}});
 expect([...names.values()].every(n=>/^[a-zA-Z][a-zA-Z0-9]*$/.test(n))).toBe(true);
 expect(new Set(names.values()).size).toBe(4);
 expect(names.get('items.slab.apparel')).toBe('itemsSlabApparel');
 expect(names.get('items.slabApparel')).not.toBe('itemsSlabApparel');
});
it('normalizes Flutter apostrophes while preserving ICU output and numbering-token literals',()=>{
 const original="The supplier's side: INV/'{FY}'/'{SEQ:5}' and 'cash'.";
 expect(flutterMessage(original)).toBe("The supplier''s side: INV/'{FY}'/'{SEQ:5}' and ''cash''.");
 expect(parse(flutterMessage(original))).toEqual(parse(original));
});
it('extracts real ICU arguments, never plural branch literals or quoted numbering tokens',()=>{
 expect(extractArguments("'{FY}' {count, plural, one {One person} other {{count} people for {name}}}")).toEqual({count:'num',name:'String'});
 expect(extractArguments('{choice, select, yes {Yes} other {No}}')).toEqual({choice:'String'});
});
