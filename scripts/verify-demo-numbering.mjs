/** Read-only aggregate inventory; never deduplicate financial numbering automatically. */
import {readFile,writeFile} from 'node:fs/promises';
import postgres from 'postgres';
const cfg=JSON.parse(await readFile('E:/Varchasv Demo/scripts/config.json','utf8'));
const url=new URL(cfg.ownerUrl);
if(!['localhost','127.0.0.1'].includes(url.hostname))throw Error('Expected local demo only');
const db=postgres(url.toString(),{max:1});
try{
 const [series]=await db`select count(*)::int as ambiguous_device_series_groups from (select company_id,fiscal_year_id,device_id,doc_type from number_series where device_id is not null group by company_id,fiscal_year_id,device_id,doc_type having count(*)>1) s`;
 const [vouchers]=await db`select count(*)::int as duplicate_voucher_number_groups from (select company_id,fiscal_year_id,type,number from vouchers group by company_id,fiscal_year_id,type,number having count(*)>1) v`;
 const report={at:new Date().toISOString(),readOnly:true,...series,...vouchers,limits:'Aggregate inventory only. Document allocator regression covers current first-use boundary; historical R62 reproduction remains unproven. No rows repaired/deleted.'};
 await writeFile('reports/panel-review-2026-11-22/readiness-numbering-inventory.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
}finally{await db.end();}
