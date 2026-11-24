/** Compare historical financial rows with the restored pre-upgrade copy. Read only. */
import {readFile,writeFile} from "node:fs/promises";
import {createDb} from "../packages/db/dist/index.js";
const cfg=JSON.parse(await readFile("E:/Varchasv Demo/scripts/config.json","utf8"));
const original=new URL(cfg.ownerUrl);
if(!["localhost","127.0.0.1"].includes(original.hostname))throw Error("Local installed demo only");
const clone=new URL(original);clone.pathname="/varchasv_remediation_20261122";
const connections=[createDb(clone.toString(),{max:1}),createDb(original.toString(),{max:1})];
const cutoff="2026-11-22T13:55:25Z";
const tables=["vouchers","voucher_lines","gl_entries","stock_ledger","sales_invoices","sales_invoice_lines","credit_notes","credit_note_lines","purchase_bills","purchase_bill_lines","payroll_runs","payslips","tds_deductions","tds_challans","tcs_collections","assets"];
try{
 const snapshots=[];
 for(const connection of connections){
  const result:Record<string,{rows:string;digest:string}>={};
  await connection.client.begin("isolation level repeatable read read only",async tx=>{
   for(const table of tables){
    const [row]=await tx.unsafe(`select count(*)::text as rows, encode(sha256(convert_to(coalesce(string_agg(encode(sha256(convert_to(to_jsonb(r)::text,'UTF8')),'hex'),'' order by r.id),''),'UTF8')),'hex') as digest from ${table} r where r.tenant_id in(select tenant_id from companies where created_at<=$1::timestamptz)`,[cutoff]);
    result[table]=row as {rows:string;digest:string};
   }
   const [opening]=await tx.unsafe(`select count(*)::text as rows,encode(sha256(convert_to(coalesce(string_agg(jsonb_build_array(id,company_id,group_id,opening_balance)::text,'' order by id),''),'UTF8')),'hex') as digest from accounts where tenant_id in(select tenant_id from companies where created_at<=$1::timestamptz)`,[cutoff]);
   result.account_openings=opening as {rows:string;digest:string};
  });
  snapshots.push(result);
 }
 const checks=Object.keys(snapshots[0]!).map(table=>({table,rows:snapshots[0]![table]!.rows,matches:JSON.stringify(snapshots[0]![table])===JSON.stringify(snapshots[1]![table]),before:snapshots[0]![table],after:snapshots[1]![table]}));
 const report={generatedAt:new Date().toISOString(),scope:"Historical financial rows and opening classifications for businesses present in original backup; new synthetic acceptance businesses excluded",cutoff,readOnly:true,allMatch:checks.every(c=>c.matches),checks};
 await writeFile("reports/panel-review-2026-11-22/installed-financial-preservation.json",JSON.stringify(report,null,2)+"\n");
 console.log(JSON.stringify({allMatch:report.allMatch,checks:checks.map(({table,rows,matches})=>({table,rows,matches}))},null,2));
 if(!report.allMatch)process.exitCode=1;
}finally{for(const connection of connections)await connection.close();}
