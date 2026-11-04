import { Landmark } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { DownloadJson } from "@/components/gst/DownloadJson";
import { DownloadXlsx } from "@/components/gst/DownloadXlsx";
import { FileReturn, PortalConnection, type Filing, type PortalStatus } from "@/components/gst/Filing";
import { Button, Card, PageHeader, Select } from "@/components/ui";
import { rupees, todayIso } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

interface Sum { count: number; taxable: string; tax: string; total: string }
interface Gstr1 { summary: Record<"B2B" | "B2CL" | "B2CS" | "EXP" | "creditNotes", Sum> & { cancelledInvoices: number }; json: unknown }
type Heads = { igst: string; cgst: string; sgst: string; cess: string };
interface Gstr3b {
  "3.1": Record<"a_taxable" | "b_zeroRated" | "c_nilExempt" | "d_inwardReverseCharge", Heads & { taxable: string }>;
  "4": { a3_reverseCharge: Heads; a5_allOther: Heads; netItc: Heads };
  liability: Heads;
  setOff: { paidByCredit: Record<keyof Heads, Heads>; cashPayable: Heads; creditCarriedForward: Heads; reverseChargeCash: Heads };
}

export async function generateMetadata() {
  return { title: (await getTranslations("returns"))("title") };
}

/** The last 13 months as MMYYYY, newest first. */
function periods(today: string) {
  const out: { fp: string; label: string }[] = [];
  let y = Number(today.slice(0, 4));
  let m = Number(today.slice(5, 7));
  for (let i = 0; i < 13; i++) {
    out.push({ fp: `${String(m).padStart(2, "0")}${y}`, label: new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }) });
    m -= 1;
    if (m === 0) { m = 12; y -= 1; }
  }
  return out;
}

export default async function GstReturnsPage({ searchParams }: { searchParams: Promise<{ period?: string }> }) {
  const options = periods(todayIso());
  const period = (await searchParams).period ?? options[0]!.fp;
  const t = await getTranslations();
  let g1: Gstr1 | null = null;
  let g3: Gstr3b | null = null;
  let portal: PortalStatus | null = null;
  let filings: Filing[] = [];
  let problem: string | null = null;
  const me = await serverApi<Me>("/auth/me");
  try {
    [g1, g3, portal, filings] = await Promise.all([
      serverApi<Gstr1>(`/gst/gstr1?period=${period}`), serverApi<Gstr3b>(`/gst/gstr3b?period=${period}`), serverApi<PortalStatus>("/gst/portal"), serverApi<Filing[]>("/gst/filings"),
    ]);
  } catch {
    problem = t("einvoice.errors.branch_gstin_required");
  }
  const filingOf = (rt: "GSTR1" | "GSTR3B") => filings.find((f) => f.returnType === rt && f.period === period);
  const canUpload = me.permissions.includes("gst.submit");
  const canFile = me.permissions.includes("gst.approve");
  const cashTotal = g3 ? heads2cash(g3) : "0";
  const heads = ["igst", "cgst", "sgst", "cess"] as const;
  const headRow = (label: string, h: Heads & { taxable?: string }, strong = false) => (
    <tr className={`border-b border-border ${strong ? "font-semibold" : ""}`}>
      <td className="px-4 py-2">{label}</td>
      <td className="num whitespace-nowrap px-4 py-2 text-right">{h.taxable !== undefined ? rupees(h.taxable) : ""}</td>
      {heads.map((k) => <td key={k} className="num whitespace-nowrap px-4 py-2 text-right">{Number(h[k]) ? rupees(h[k]) : "-"}</td>)}
    </tr>
  );
  const headHeader = (
    <thead className="text-left text-muted">
      <tr className="border-b border-border">
        <th className="px-4 py-2 font-medium" />
        <th className="px-4 py-2 text-right font-medium">{t("returns.taxable")}</th>
        {heads.map((k) => <th key={k} className="px-4 py-2 text-right font-medium">{k.toUpperCase()}</th>)}
      </tr>
    </thead>
  );

  const periodLabel = options.find((o) => o.fp === period)?.label ?? period;
  const n = (v: string) => Number(v) || 0;
  const g1Sheets = g1 ? [{
    title: "GSTR-1", note: `${periodLabel}. ${t("returns.cancelled")}: ${g1.summary.cancelledInvoices}`, totalLabel: t("table.total", { count: 5 }),
    columns: [{ label: t("returns.section"), type: "text" as const, width: 28 }, { label: t("returns.count"), type: "count" as const }, { label: `${t("returns.taxable")} (₹)`, type: "money" as const }, { label: `${t("returns.tax")} (₹)`, type: "money" as const }],
    rows: (["b2b", "b2cl", "b2cs", "exp", "cdn"] as const).map((label, i) => { const k = (["B2B", "B2CL", "B2CS", "EXP", "creditNotes"] as const)[i]!; return [t(`returns.${label}`), g1!.summary[k].count, n(g1!.summary[k].taxable), n(g1!.summary[k].tax)]; }),
  }] : [];
  const g3Rows = g3 ? ([
    [t("returns.outward"), g3["3.1"].a_taxable], [t("returns.zeroRated"), g3["3.1"].b_zeroRated], [t("returns.nil"), g3["3.1"].c_nilExempt], [t("returns.rcm"), g3["3.1"].d_inwardReverseCharge], [t("returns.itc"), g3["4"].netItc],
  ] as [string, Heads & { taxable?: string }][]) : [];
  const g3Sheets = g3 ? [
    { title: "GSTR-3B", note: periodLabel,
      columns: [{ label: "", type: "text" as const, width: 36 }, { label: `${t("returns.taxable")} (₹)`, type: "money" as const }, ...heads.map((k) => ({ label: `${k.toUpperCase()} (₹)`, type: "money" as const }))],
      rows: g3Rows.map(([label, h]) => [label, h.taxable === undefined ? null : n(h.taxable), ...heads.map((k) => n(h[k]))]) },
    { title: t("returns.setOff"), note: periodLabel, totalLabel: t("table.total", { count: 4 }),
      columns: [{ label: t("returns.head"), type: "text" as const }, ...[t("returns.liability"), t("returns.paidByCredit"), t("returns.cash"), t("returns.carryForward")].map((label) => ({ label: `${label} (₹)`, type: "money" as const }))],
      rows: heads.map((h) => [h.toUpperCase(), n(g3!.liability[h]), heads.reduce((sm, from) => sm + n(g3!.setOff.paidByCredit[from][h]), 0), n(g3!.setOff.cashPayable[h]) + n(g3!.setOff.reverseChargeCash[h]), n(g3!.setOff.creditCarriedForward[h])]) },
  ] : [];

  return (
    <>
      <PageHeader icon={Landmark} title={t("returns.title")} subtitle={t("returns.subtitle")}
        actions={(
          <form className="flex items-end gap-3">
            <label className="flex flex-col gap-1 text-sm"><span className="text-muted">{t("returns.period")}</span>
              <Select name="period" defaultValue={period} className="w-48">{options.map((o) => <option key={o.fp} value={o.fp}>{o.label}</option>)}</Select>
            </label>
            <Button type="submit" variant="outline">{t("common.apply")}</Button>
          </form>
        )}
      />
      {problem ? <Card><p className="text-sm text-danger">{problem}</p></Card> : null}
      {g1 && g3 && portal ? (
        <div className="flex flex-col gap-6">
          <PortalConnection status={portal} canConnect={canUpload} />
          <Card className="p-0">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-3">
              <div className="flex items-center gap-4">
                <h2 className="font-semibold">{t("returns.gstr1")}</h2>
                <DownloadJson data={g1.json} filename={`GSTR1_${period}.json`} label={t("returns.download")} />
                <DownloadXlsx filename={`GSTR1_${period}_summary`} sheets={g1Sheets} label={t("returns.downloadExcel")} />
              </div>
              <FileReturn returnType="GSTR1" period={period} filing={filingOf("GSTR1")} connected={portal.connected} canUpload={canUpload} canFile={canFile} />
            </div>
            <table className="w-full text-sm">
              <thead className="text-left text-muted">
                <tr className="border-b border-border">
                  <th className="px-4 py-2 font-medium">{t("returns.section")}</th>
                  <th className="px-4 py-2 text-right font-medium">{t("returns.count")}</th>
                  <th className="px-4 py-2 text-right font-medium">{t("returns.taxable")}</th>
                  <th className="px-4 py-2 text-right font-medium">{t("returns.tax")}</th>
                </tr>
              </thead>
              <tbody>
                {([["B2B", "b2b"], ["B2CL", "b2cl"], ["B2CS", "b2cs"], ["EXP", "exp"], ["creditNotes", "cdn"]] as const).map(([k, label]) => (
                  <tr key={k} className="border-b border-border">
                    <td className="px-4 py-2">{t(`returns.${label}`)}</td>
                    <td className="num whitespace-nowrap px-4 py-2 text-right">{g1!.summary[k].count}</td>
                    <td className="num whitespace-nowrap px-4 py-2 text-right">{rupees(g1!.summary[k].taxable)}</td>
                    <td className="num whitespace-nowrap px-4 py-2 text-right">{rupees(g1!.summary[k].tax)}</td>
                  </tr>
                ))}
                <tr><td className="px-4 py-2 text-muted" colSpan={4}>{t("returns.cancelled")}: {g1.summary.cancelledInvoices}</td></tr>
              </tbody>
            </table>
          </Card>
          <Card className="p-0">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-3">
              <div className="flex items-center gap-4">
                <h2 className="font-semibold">{t("returns.gstr3b")}</h2>
                <DownloadJson data={(g3 as Gstr3b & { json: unknown }).json} filename={`GSTR3B_${period}.json`} label={t("returns.download")} />
                <DownloadXlsx filename={`GSTR3B_${period}_workings`} sheets={g3Sheets} label={t("returns.downloadExcel")} />
              </div>
              <FileReturn returnType="GSTR3B" period={period} filing={filingOf("GSTR3B")} connected={portal.connected} canUpload={canUpload} canFile={canFile} cashPayable={cashTotal} />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                {headHeader}
                <tbody>
                  {headRow(t("returns.outward"), g3["3.1"].a_taxable)}
                  {headRow(t("returns.zeroRated"), g3["3.1"].b_zeroRated)}
                  {headRow(t("returns.nil"), g3["3.1"].c_nilExempt)}
                  {headRow(t("returns.rcm"), g3["3.1"].d_inwardReverseCharge)}
                  {headRow(t("returns.itc"), g3["4"].netItc, true)}
                </tbody>
              </table>
              <h3 className="border-t border-border px-4 pt-3 text-sm font-semibold">{t("returns.setOff")}</h3>
              <table className="w-full min-w-[640px] text-sm">
                <thead className="text-left text-muted">
                  <tr className="border-b border-border">
                    <th className="px-4 py-2 font-medium">{t("returns.head")}</th>
                    <th className="px-4 py-2 text-right font-medium">{t("returns.liability")}</th>
                    <th className="px-4 py-2 text-right font-medium">{t("returns.paidByCredit")}</th>
                    <th className="px-4 py-2 text-right font-medium">{t("returns.cash")}</th>
                    <th className="px-4 py-2 text-right font-medium">{t("returns.carryForward")}</th>
                  </tr>
                </thead>
                <tbody>
                  {heads.map((h) => {
                    const paid = heads.reduce((s, from) => s + Number(g3!.setOff.paidByCredit[from][h]), 0);
                    const cash = Number(g3!.setOff.cashPayable[h]) + Number(g3!.setOff.reverseChargeCash[h]);
                    return (
                      <tr key={h} className="border-b border-border">
                        <td className="px-4 py-2 font-medium">{h.toUpperCase()}</td>
                        <td className="num whitespace-nowrap px-4 py-2 text-right">{rupees(g3!.liability[h])}</td>
                        <td className="num whitespace-nowrap px-4 py-2 text-right">{rupees(paid.toFixed(2))}</td>
                        <td className="num px-4 py-2 text-right font-semibold">{rupees(cash.toFixed(2))}</td>
                        <td className="num whitespace-nowrap px-4 py-2 text-right">{rupees(g3!.setOff.creditCarriedForward[h])}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      ) : null}
      <p className="mt-4 text-xs text-muted">{t("returns.filingNote")} {t("filing.locked")}</p>
    </>
  );
}

/** Tax to pay in cash this month: what credit doesn't cover, plus reverse-charge tax. */
function heads2cash(g3: Gstr3b) {
  const keys = ["igst", "cgst", "sgst", "cess"] as const;
  return keys.reduce((sum, k) => sum + Number(g3.setOff.cashPayable[k]) + Number(g3.setOff.reverseChargeCash[k]), 0).toFixed(2);
}
