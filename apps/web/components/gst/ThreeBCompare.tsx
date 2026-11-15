"use client";

import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cleanCompareFigures, compareFigureProblems, compare3b, toCsv, type CompareLine, type ItcHeads } from "@varchasv/domain";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees } from "@/lib/format";
import { Alert, Button, Card, Input } from "../ui";

const HEADS = ["igst", "cgst", "sgst", "cess"] as const;
type Head = (typeof HEADS)[number];
interface Cell { erp: string; portal: string | null; final: string | null; diffPortal: string | null; diffFinal: string | null }
export interface CompareData {
  period: string; basis: string; updatedAt: string | null;
  rows: { line: string; status: "waiting" | "match" | "differs"; heads: Record<Head, Cell> }[];
  portal: Record<string, Partial<Record<Head, string>>>; final: Record<string, Partial<Record<Head, string>>>;
}

/**
 * GSTR-3B side by side: the ERP's figures, what the portal pre-filled and what was finally filed, per line and tax head.
 * The two typed columns are saved apart from the return's review, so recording them never reopens it.
 */
export function ThreeBCompare({ data, canEdit }: { data: CompareData; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [portal, setPortal] = useState(data.portal);
  const [final, setFinal] = useState(data.final);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const lineLabel=(line:string)=>({zeroRatedTax:"Zero-rated tax (3.1(b))",reverseChargeTax:"Reverse-charge tax (3.1(d))",ecoTax:"ECO operator tax (3.1.1(i))",interest:"Interest (5.1)",lateFee:"Late fee (5.1)"} as Record<string,string>)[line]??t(`gstcompare.lines.${line}`);
  const invalid = compareFigureProblems(portal).length > 0 || compareFigureProblems(final).length > 0;
  const erp = Object.fromEntries(data.rows.map(r => [r.line, { igst: r.heads.igst.erp, cgst: r.heads.cgst.erp, sgst: r.heads.sgst.erp, cess: r.heads.cess.erp }])) as Record<CompareLine, ItcHeads>;
  const rows = compare3b(erp, cleanCompareFigures(portal), cleanCompareFigures(final));

  const set = (col: "portal" | "final", line: string, head: Head, v: string) => {
    setSaved(false);
    const upd = (s: CompareData["portal"]) => ({ ...s, [line]: { ...s[line], [head]: v } });
    if (col === "portal") setPortal(upd); else setFinal(upd);
  };
  const clean = (s: CompareData["portal"]) => Object.fromEntries(Object.entries(s).map(([l, h]) => [l, Object.fromEntries(Object.entries(h).filter(([, v]) => v !== "" && v !== undefined))]));
  async function save() {
    if (invalid) { setError("Enter valid amounts with at most two decimal places. Clear a field if its value is not available."); return; }
    setBusy(true); setError(null);
    try { await api("/gst/gstr3b/compare", { method: "PUT", body: { period: data.period, portal: clean(portal), final: clean(final) } }); setSaved(true); router.refresh(); }
    catch (err) { setError(errorText(t, err, ["gstmanual.errors"])); } finally { setBusy(false); }
  }
  const diff = (d: string | null) => (d === null ? "" : Number(d) === 0 ? t("gstcompare.same") : `${Number(d) > 0 ? "+" : "-"}${rupees(Math.abs(Number(d)))}`);
  const download = () => {
    const csv = toCsv([
      ["Period", data.period, "ITC basis", data.basis],
      ["Scope", "Current comparison entries; this is not a portal filing file"],
      ["Line", "Tax head", "ERP", "Captured portal", "Accountant final", "Portal minus ERP", "Final minus ERP"],
      ...rows.flatMap(r => HEADS.map(h => { const c = r.heads[h]; return [lineLabel(r.line), h.toUpperCase(), c.erp, c.portal ?? "", c.final ?? "", c.diffPortal ?? "", c.diffFinal ?? ""]; })),
    ]);
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    Object.assign(document.createElement("a"), { href: url, download: `gstr3b-comparison-${data.period}.csv` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <Card id="compare" className="scroll-mt-32 overflow-hidden p-0">
      <div className="border-b border-border px-4 py-3">
        <h2 className="font-semibold">{t("gstcompare.title")}</h2>
        <p className="mt-0.5 text-sm text-muted">Capture the portal figures and the accountant's final figures separately. Saving this comparison does not record a filing.</p>
        <p className="mt-1 text-xs text-muted">Differences update as you type. Blank means not captured; zero is an explicit amount. Portal figures are captured here for comparison and do not update the GST portal.</p>
        <Button variant="outline" disabled={invalid} onClick={download}>Export comparison CSV</Button>
      </div>
      {error ? <div className="px-4 pt-3"><Alert>{error}</Alert></div> : null}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="text-left text-muted">
            <tr className="border-b border-border">
              <th className="px-4 py-2 font-medium">{t("gstcompare.line")}</th>
              <th className="px-3 py-2 font-medium">{t("returns.head")}</th>
              <th className="px-3 py-2 text-right font-medium">{t("gstcompare.erp")}</th>
              <th className="px-3 py-2 text-right font-medium">{t("gstcompare.portal")}</th>
              <th className="px-3 py-2 text-right font-medium">{"Accountant final"}</th>
              <th className="px-3 py-2 font-medium">{t("gstcompare.difference")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => HEADS.map((h, i) => {
              const c = r.heads[h];
              const dP = c.diffPortal, dF = c.diffFinal;
              const off = (dP !== null && Number(dP) !== 0) || (dF !== null && Number(dF) !== 0);
              return (
                <tr key={`${r.line}${h}`} className={clsx("border-b border-border", i === 0 && "border-t-2 border-t-border-strong")}>
                  <td className="px-4 py-1.5 align-top font-medium">
                    {i === 0 ? <>{lineLabel(r.line)} <span className={clsx("ml-1 rounded px-1.5 text-xs font-normal", r.status === "differs" ? "bg-danger-soft text-danger" : r.status === "match" ? "bg-success-soft text-success" : "bg-surface-2 text-muted")}>{t(`gstcompare.status.${r.status}`)}</span></> : null}
                  </td>
                  <td className="px-3 py-1.5 text-muted">{h.toUpperCase()}</td>
                  <td className="num px-3 py-1.5 text-right">{rupees(c.erp)}</td>
                  <td className="px-3 py-1"><Input aria-label={`${lineLabel(r.line)} ${h} ${t("gstcompare.portal")}`} value={portal[r.line]?.[h] ?? ""} onChange={(e) => set("portal", r.line, h, e.target.value)} disabled={!canEdit} inputMode="decimal" className="num ml-auto h-8 w-28 text-right" /></td>
                  <td className="px-3 py-1"><Input aria-label={`${lineLabel(r.line)} ${h} ${"Accountant final"}`} value={final[r.line]?.[h] ?? ""} onChange={(e) => set("final", r.line, h, e.target.value)} disabled={!canEdit} inputMode="decimal" className="num ml-auto h-8 w-28 text-right" /></td>
                  <td className={clsx("px-3 py-1.5 text-xs", off ? "text-danger" : "text-muted")}>
                    {[dP !== null ? `${t("gstcompare.portal")} ${diff(dP)}` : null, dF !== null ? `${"Accountant final"} ${diff(dF)}` : null].filter(Boolean).join("  ")}
                  </td>
                </tr>
              );
            }))}
          </tbody>
        </table>
      </div>
      {canEdit ? (
        <div className="flex items-center gap-3 border-t border-border px-4 py-3">
          <Button onClick={save} disabled={busy || invalid}>{t("common.save")}</Button>
          {invalid ? <span role="alert" className="text-sm text-danger">Enter valid amounts with at most two decimal places.</span> : null}
          {saved ? <span role="status" className="text-sm text-success">{t("gstcompare.saved")}</span> : null}
        </div>
      ) : null}
    </Card>
  );
}
