/** Read-only local evidence inventory. Never repairs or infers historical facts. */
import {readFile, mkdir, writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {createDb} from "../packages/db/dist/index.js";

const rehearsal = process.argv.includes("--installed-rehearsal");
let databaseUrl = "postgres://varchasv_owner:varchasv_owner_dev@localhost:5433/varchasv";
if (rehearsal) {
  const config = JSON.parse(await readFile("E:/Varchasv Demo/scripts/config.json", "utf8"));
  const url = new URL(config.ownerUrl);
  if (!["localhost", "127.0.0.1"].includes(url.hostname)) throw Error("Only local rehearsal databases are supported");
  url.pathname = "/varchasv_remediation_20261122";
  databaseUrl = url.toString();
}
const checks = [
  {id: "unbalanced-posted-vouchers", remedy: "Inspect source and audit trail; propose an approved correction voucher in an open period. Known integrity-test businesses contain deliberately corrupted fixtures and must be isolated from business acceptance.", sql: `select v.id,v.company_id,v.number,v.type,v.date,(c.name='integrity Traders') as matches_integrity_test_company_name,sum(e.debit-e.credit)::text as difference from vouchers v join gl_entries e on e.voucher_id=v.id join companies c on c.id=v.company_id where v.status='posted' group by v.id,c.name having sum(e.debit-e.credit)<>0`},
  {id: "legacy-invoice-item-facts", remedy: "Obtain original invoice/export evidence and approve a versioned classification repair; do not use the current item master as proof.", sql: `select l.id,d.company_id,d.date from sales_invoice_lines l join sales_invoices d on d.id=l.invoice_id where d.status='posted' and l.statutory_facts is null`},
  {id: "legacy-credit-item-facts", remedy: "Review the original invoice and credit note; retain approved source evidence before restoring export access.", sql: `select l.id,d.company_id,d.date from credit_note_lines l join credit_notes d on d.id=l.note_id where d.status='posted' and l.statutory_facts is null`},
  {id: "legacy-pos-unit-facts", remedy: "Review the original counter bill and unit evidence; current units cannot prove historical classification.", sql: `select l.id,d.company_id,d.date from pos_bill_lines l join pos_bills d on d.id=l.bill_id where d.status='paid' and l.statutory_facts is null`},
  {id: "ambiguous-zero-rate-treatment", remedy: "Determine nil-rated/exempt/non-GST treatment from original supply evidence and applicable dated rules; never infer it from a mutable master.", sql: `select l.id,d.company_id,d.date from sales_invoice_lines l join sales_invoices d on d.id=l.invoice_id where d.status='posted' and l.gst_rate=0 and l.gst_treatment is null union all select l.id,d.company_id,d.date from pos_bill_lines l join pos_bills d on d.id=l.bill_id where d.status='paid' and l.gst_rate=0 and l.gst_treatment is null`},
  {id: "legacy-asset-disposal-tax", remedy: "Reconcile original disposal voucher, buyer and invoice evidence; approve the missing return facts without posting tax twice.", sql: `select id,company_id,disposed_on as date from assets where status='disposed' and disposal_tax is null`},
  {id: "legacy-asset-purchase-tax", remedy: "Review original supplier invoice and eligibility; do not infer credit entitlement from the old input-GST posting.", sql: `select id,company_id,purchase_date as date from assets where voucher_id is not null and purchase_tax is null`},
  {id: "stock-reporting-policy-review", remedy: "Approve the dated reporting policy only after reconciling ledger/register opening values and retaining the reviewed source evidence.", sql: `select p.id,p.company_id,p.effective_from as date,p.status from stock_reporting_policies p where p.status in ('review_required','legacy_review') and not exists(select 1 from stock_reporting_policies a where a.company_id=p.company_id and a.status='approved')`},
  {id: "approved-payroll-without-tax-facts", remedy: "Keep payroll approved amounts unchanged; collect original employee/declaration/employer facts and prepare a reviewed historical revision.", sql: `select p.id,r.company_id,r.period from payslips p join payroll_runs r on r.id=p.run_id where r.status in ('finalized','paid') and p.detail->'taxFacts' is null`},
  {id: "rental-period-evidence-missing", remedy: "Collect rental agreement and month allocations; recalculate under the applicable dated rule and propose any tax correction for review.", sql: `select id,company_id,date from tds_deductions where status='posted' and section in ('194I(a)','194I(b)') and date>='2025-04-01' and rental_periods is null`},
  {id: "tax-funding-overallocated", remedy: "Reconcile bank debit/CIN and allocation audit; release or correct invalid allocations through reviewed service actions.", sql: `select c.id,c.company_id,c.paid_on as date,(sum(a.amount)-c.amount)::text as excess from tds_challans c join tax_challan_allocations a on a.challan_id=c.id group by c.id having sum(a.amount)>c.amount`},
  {id: "order-source-overconsumed", remedy: "Inspect dispatches, invoices, returns and cancellations; never decrement counters without an approved source-ledger repair.", sql: `select l.id,o.company_id,o.date,l.qty::text,l.delivered_qty::text,l.invoiced_qty::text from sales_order_lines l join sales_orders o on o.id=l.order_id where l.delivered_qty>l.qty or l.invoiced_qty>l.qty`},
];
const connection = createDb(databaseUrl, {max: 1});
try {
  const results = await connection.client.begin("isolation level repeatable read read only", async tx => {
    const results = [];
    for (const check of checks) {
      const rows = await tx.unsafe(check.sql);
      results.push({id: check.id, count: rows.length, records: [...rows], repairProposal: check.remedy, automaticRepair: false});
    }
    return results;
  });
  const evidence = {generatedAt: new Date().toISOString(), scope: rehearsal ? "installed-demo-backup-rehearsal" : "local-synthetic", readOnly: true, completeRows: true, checks: results};
  const contents = JSON.stringify(evidence, null, 2) + "\n";
  const directory = ".cache/historical-evidence";
  await mkdir(directory, {recursive: true});
  const file = `${directory}/${rehearsal ? "demo-rehearsal" : "synthetic"}.json`;
  await writeFile(file, contents);
  console.log(JSON.stringify({file, sha256: createHash("sha256").update(contents).digest("hex"), checks: results.map(({id,count}) => ({id,count}))}, null, 2));
} finally {await connection.close();}
