import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import JSZip from "jszip";
import { and, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, money, businessDate, gstExportIssues, taxPeriod, type Gstr1Json } from "@varchasv/domain";
import { resolveCompany } from "./accounting.js";
import { getGstr1a } from "./gstamend.js";
import { getAnnualWorkpaper } from "./gstannualreview.js";
import { annualWorkpaperCsv } from "./gstannual.js";
import { gstFiler } from "./gstwork.js";
import { gstr1, gstr3b, type Manual3b } from "./returns.js";
import { outwardWorkbook, threeBInputs, utilityWorkbook } from "./gst-utility.js";
import { badRequest, notFound } from "../lib/errors.js";

const runtime = dirname(process.execPath);
const installed = basename(runtime).toLowerCase() === "runtime";
const root = installed ? dirname(runtime) : process.cwd();
const folder = () => join(process.env.VARCHASV_BACKUP_DIR || join(root, installed ? "backups" : ".cache/backups"), "GST Returns");
const templates = () => process.env.GST_TEMPLATE_DIR || join(root, installed ? "server/gst-templates" : "gst-templates");

export function exportPeriods(period: string, qrmp: boolean) {
  taxPeriod(period);
  const month = Number(period.slice(0, 2));
  if (!qrmp) return [period];
  if (month % 3) throw badRequest("select_quarter_end");
  return [2, 1, 0].map(i => String(month - i).padStart(2, "0") + period.slice(2));
}

export async function gstExportData(tx: Tx, period: string, basis: "books" | "2b", fy: number) {
  const company = await resolveCompany(tx);
  const { qrmp } = await gstFiler(tx, company.id);
  const periods = exportPeriods(period, qrmp);
  const papers = await tx.select().from(tables.gstWorkpapers).where(and(
    eq(tables.gstWorkpapers.companyId, company.id), inArray(tables.gstWorkpapers.period, periods)));
  const one = await gstr1(tx, company.id, period, qrmp);
  const corrections = await getGstr1a(tx, period, company.id);
  const three = [];
  for (const fp of periods) {
    const manual = papers.find(p => p.period === fp && p.returnType === "GSTR3B")?.manual;
    three.push(await gstr3b(tx, company.id, fp, (manual ?? {}) as Manual3b, basis));
  }
  const annual = [];
  for (const kind of ["GSTR4", "GSTR9", "GSTR9C"] as const) annual.push(await getAnnualWorkpaper(tx, kind, fy));

  // GSTR-9 4A is net of consumer notes. Registered and export notes go to 4I/5H.
  const sales = await tx.execute<{ slot: string; taxable: string; cgst: string; sgst: string; igst: string; cess: string }>(sql `
    with docs as (
      select s.supply_kind as kind,s.lut,s.reverse_charge,coalesce(s.customer_gstin,'')<>'' as reg,false as note,
        l.gst_rate,l.gst_treatment,l.taxable,l.cgst,l.sgst+l.utgst as sgst,l.igst,l.cess
      from sales_invoices s join sales_invoice_lines l on l.invoice_id=s.id
      where s.company_id=${company.id} and s.status='posted' and s.date between ${fy+'-04-01'}::date and ${fy+1+'-03-31'}::date
      union all
      select n.supply_kind,s.lut,s.reverse_charge,coalesce(s.customer_gstin,'')<>'',true,l.gst_rate,l.gst_treatment,
        l.taxable,l.cgst,l.sgst+l.utgst,l.igst,l.cess
      from credit_notes n join credit_note_lines l on l.note_id=n.id join sales_invoices s on s.id=n.invoice_id
      where n.company_id=${company.id} and n.status='posted' and n.date between ${fy+'-04-01'}::date and ${fy+1+'-03-31'}::date
      union all
      select 'intra',false,false,false,false,l.gst_rate,l.gst_treatment,l.taxable,l.cgst,l.sgst,0,l.cess
      from pos_bills b join pos_bill_lines l on l.bill_id=b.id
      where b.company_id=${company.id} and b.status='paid' and b.date between ${fy+'-04-01'}::date and ${fy+1+'-03-31'}::date
      union all
      select 'intra',false,false,false,true,x."gstRate",coalesce(x."gstTreatment", l.gst_treatment),x.taxable,x.cgst,x.sgst,0,x.cess
      from pos_returns r cross join lateral jsonb_to_recordset(r.lines) as x("gstRate" numeric,"gstTreatment" text,"billLineId" uuid,taxable numeric,cgst numeric,sgst numeric,cess numeric)
      left join pos_bill_lines l on l.id=x."billLineId"
      where r.company_id=${company.id} and r.date between ${fy+'-04-01'}::date and ${fy+1+'-03-31'}::date
      union all
      select disposal_tax->>'supplyKind',false,false,coalesce(disposal_tax->>'buyerGstin','')<>'',false,
        (disposal_tax->>'gstRate')::numeric,'nil_rated',(disposal_tax->>'taxable')::numeric,(disposal_tax->>'cgst')::numeric,
        (disposal_tax->>'sgst')::numeric+(disposal_tax->>'utgst')::numeric,(disposal_tax->>'igst')::numeric,(disposal_tax->>'cess')::numeric
      from assets where company_id=${company.id} and status='disposed' and (disposal_tax->>'taxable')::numeric > 0
        and disposed_on between ${fy+'-04-01'}::date and ${fy+1+'-03-31'}::date
    ), lines as (
      select case when note and (reverse_charge or (kind in ('export','sez') and lut) or (kind not in ('export','sez') and gst_rate=0)) then '5H'
        when note and (reg or kind in ('export','sez')) then '4I'
        when kind='export' then case when lut then '5A' else '4C' end
        when kind='sez' then case when lut then '5B' else '4D' end
        when reverse_charge then '5C'
        when gst_rate=0 then case gst_treatment when 'exempt' then '5D' when 'non_gst' then '5F' else '5E' end
        when reg then '4B' else '4A' end as slot, * from docs
    )
    select slot,sum(taxable*sign)::text taxable,sum(cgst*sign)::text cgst,sum(sgst*sign)::text sgst,sum(igst*sign)::text igst,sum(cess*sign)::text cess
    from (select *,case when note and slot='4A' then -1 else 1 end as sign from lines) x group by slot`);
  return { companyId: company.id, period, periods, basis, fy, one, corrections, three, annual, sales: [...sales],
    filed: papers.filter(p => p.period === period && p.status === "filed").map(p => ({ type: p.returnType, date: p.filedOn })) };
}

type Data = Awaited<ReturnType<typeof gstExportData>>;
type Scope = { tenantId: string; userId: string };
const storage = (scope: Scope, id: string) => join(folder(), scope.tenantId, scope.userId, id);
export async function readGstArchive(scope: Scope, id: string) {
  try { return await readFile(join(storage(scope, id), "returns.zip")); }
  catch { throw notFound("gst_export_missing"); }
}

export async function saveGstArchive(scope: Scope, data: Data) {
  const { period, periods, one, corrections, three, annual, basis, fy } = data;
  const frequency = periods.length === 3 ? "quarterly" : "monthly";
  const date = businessDate();
  const id = randomUUID();
  const dir = storage(scope, id);
  const zip = new JSZip();
  const issues = gstExportIssues(one.json as Gstr1Json, period);
  const gstin = one.json.gstin;
  const prefix = (kind: string) => kind + "_" + frequency + "_" + (data.filed.find(p => p.type === kind)?.date ?? date);
  const year = fy + "-" + String(fy+1).slice(-2);
  const warnings: string[] = [...issues];
  if (three.some(r => r["3.1.1"].operator.taxable !== "0.00" || r["3.1.1"].supplier.taxable !== "0.00")) warnings.push("Complete e-commerce Tables 14 and 15 separately in GSTR-1.");
  const add = async (name: string, value: string | Buffer) => {
    const target = join(dir, name);
    await mkdir(dirname(target), { recursive: true, mode: 0o700 });
    await writeFile(target, value, { flag: "wx", mode: 0o600 });
    zip.file(name, value);
  };
  const utility = async (name: string, generate: () => Promise<Buffer>) => {
    let file: Buffer;
    try { file = await generate(); }
    catch (error) {
      warnings.push(name + " withheld. " + (error instanceof Error && !("code" in error) ? error.message : "Install the verified GSTN workbook."));
      return;
    }
    await add("Validate in GSTN/" + name, file);
  };
  await add("Workpapers/" + prefix("GSTR1") + ".csv", annualWorkpaperCsv(one));
  if (!issues.length) {
    await add("Draft JSON/" + prefix("GSTR1") + ".json", JSON.stringify(one.json));
    await utility(prefix("GSTR1") + ".xlsx", () => outwardWorkbook(templates(), one.json as Gstr1Json));
  }
  await add("Workpapers/" + prefix("GSTR1A") + ".csv", annualWorkpaperCsv(corrections.workingExport));
  await add("Workpapers/" + prefix("GSTR3B") + ".csv", annualWorkpaperCsv(three.map(r => ({ period: r.period, json: r.json, payment: r["6.1"] }))));
  if (three.some(r => r["4"].itcBasisNote)) warnings.push("Missing GSTR-2B statement for the selected basis. 3B withheld.");
  else if (!gstExportIssues(three.at(-1)!.json, period).length) {
    if (frequency === "monthly") await add("Draft JSON/" + prefix("GSTR3B") + ".json", JSON.stringify(three[0]!.json));
    await utility(prefix("GSTR3B") + ".xlsm", () => utilityWorkbook(templates(), "gstr3b", threeBInputs(three.map(r => r.json))));
  }
  if (frequency === "quarterly") warnings.push("Reconcile the three months with any IFF submissions and quarter-specific ITC adjustments before validation.");
  for (const a of annual) {
    const name = a.returnType + "_annual_" + (a.filedOn ?? date);
    await add("Workpapers/" + name + ".csv", annualWorkpaperCsv({ fy, calculated: a.calculated, capture: a.capture, status: a.status, changedSinceReview: a.changedSinceReview }));
    if (a.changedSinceReview) warnings.push(a.returnType + " has changed since review.");
    if (fy !== 2025) { warnings.push(name + " is outside the checked FY 2025-26 utility mappings."); continue; }
    const calc = a.calculated;
    if ("quarters" in calc) {
      const row = { "1": 8, "5": 10, "6": 11 }[a.capture.rate];
      const tax = Number(money(dec(calc.totals.tax).div(2)));
      await utility(name + ".xlsm", () => utilityWorkbook(templates(), "gstr4", {
        2: { B7: gstin, C7: year }, 8: { ["E"+row]: Number(calc.totals.turnover), ["G"+row]: tax, ["H"+row]: Number(money(dec(calc.totals.tax).minus(tax))) },
      }));
    } else if ("tables" in calc) {
      const rcm = calc.tables.reverseCharge;
      const four: Record<string, number> = { F13: Number(rcm.taxable), G13: Number(rcm.cgst), H13: Number(rcm.sgst), I13: Number(rcm.igst), J13: Number(rcm.cess) };
      const five: Record<string, number> = {};
      for (const r of data.sales) {
        const n = ({ "4A": 7, "4B": 8, "4C": 9, "4D": 10, "4I": 16, "5A": 7, "5B": 8, "5C": 9, "5D": 11, "5E": 12, "5F": 13, "5H": 15 } as Record<string, number>)[r.slot]!;
        if (r.slot.startsWith("5")) five["D"+n] = Number(r.taxable);
        else Object.assign(four, { ["F"+n]: Number(r.taxable), ["G"+n]: Number(r.cgst), ["H"+n]: Number(r.sgst), ["I"+n]: Number(r.igst), ["J"+n]: Number(r.cess) });
      }
      await utility(name + ".xlsm", () => utilityWorkbook(templates(), "gstr9", { 4: { B7: gstin, D7: year }, 5: four, 6: five }));
    } else {
      const confirmed = (key: string, fallback: string) => Number(a.capture.schedules.find(s => s.schedule.toUpperCase() === key)?.amount ?? fallback);
      const turn = calc.rows.find(r => r.key === "turnover")!;
      const input = calc.rows.find(r => r.key === "inputCredit")!;
      await utility(name + ".xlsm", () => utilityWorkbook(templates(), "gstr9c", {
        5: { D9: gstin, D10: year }, 6: { H6: confirmed("5A", turn.books) }, 13: { H6: confirmed("12A", input.books) },
      }));
    }
  }
  await add("READ ME.txt", [
    "GST return preparation | " + gstin + " | " + periods.join(", ") + " | Annual FY " + year + " | ITC " + basis,
    "Generated " + date + ". Filenames use the recorded filing date or, for a draft, the generation date. Current books may differ from a filed return.",
    "No return has been filed or accepted by GSTN. Never upload demo data or this ZIP.",
    "Check draft JSON against the portal. Use the GSTN utilities to validate and generate final JSON. Do not upload workpapers or Excel files.",
    "GSTR-1: verify HSN, UQC, document series, advances, amendments, IFF and e-commerce data. GSTR-1A: enter applicable corrections on the portal.",
    "For viewing in WPS, open the CSV workpapers. GSTN XLSM buttons require VBA support. The ERP also includes draft JSON where available.",
    "GSTR-3B: reconcile 3.2, ITC and interest with portal data. Confirm cash and credit balances on the portal.",
    "GSTR-4 applies to composition taxpayers. Check the turnover basis, rate, inward supplies, CMP-08 and payments.",
    "GSTR-9: review 4 and 5 against all outward records. Complete remaining schedules and reconcile with the portal including Table 8A.",
    "GSTR-9C: verify 5A and 12A against audited figures. Complete adjustments, reconciliation and certification. Only use applicable forms.",
    ...warnings,
  ].join("\r\n"));
  const bytes = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
  await writeFile(join(dir, "returns.zip"), bytes, { flag: "wx", mode: 0o600 });
  return { id, frequency, year, warnings, filename: "GST_" + frequency + "_" + date + "_" + period + ".zip" };
}
