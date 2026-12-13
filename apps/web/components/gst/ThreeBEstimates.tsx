"use client";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { computeItcInterest, gstLateFee } from "@varchasv/domain";
import { Card, Field, Input } from "@/components/ui";
import { rupees } from "@/lib/format";

const HEADS = ["igst", "cgst", "sgst"] as const;
const AMOUNT = /^\d+(\.\d{1,2})?$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * CA-5 (owner/CA answers, 9 Dec 2026): what a late GSTR-3B costs, as an estimate beside the return. Late fee under s.47 with the caps of Notification
 * 19/2021-CT by the previous year's turnover, and s.50(3) interest at 18% on credit wrongly taken and used (Rule 88B(3)). s.50(1) interest on late cash
 * tax is worked out in the return itself (5.1). The portal's own figure is the one that is paid.
 */
export function ThreeBEstimates({ period, dueOn, today }: { period: string; dueOn: string; today: string }) {
  const t = useTranslations("gst3bEst");
  const [filedOn, setFiledOn] = useState(today);
  const [aato, setAato] = useState("");
  const [nil, setNil] = useState(false);
  const [usedOn, setUsedOn] = useState("");
  const [reversedOn, setReversedOn] = useState(today);
  const [used, setUsed] = useState<Record<(typeof HEADS)[number], string>>({ igst: "", cgst: "", sgst: "" });

  const fee = useMemo(() => {
    if (!DATE.test(filedOn) || !(nil || AMOUNT.test(aato))) return null;
    try { return gstLateFee({ period, dueOn, filedOn, nil, aato: nil ? "0" : aato }); } catch { return null; }
  }, [period, dueOn, filedOn, nil, aato]);

  const itc = useMemo(() => {
    if (!DATE.test(usedOn) || !DATE.test(reversedOn) || reversedOn < usedOn) return null;
    const heads = { igst: used.igst || "0", cgst: used.cgst || "0", sgst: used.sgst || "0", cess: "0" };
    if (!Object.values(heads).every((v) => AMOUNT.test(v))) return null;
    try { return computeItcInterest([{ utilisedOn: usedOn, reversedOn, wronglyAvailed: heads, utilised: heads }]); } catch { return null; }
  }, [usedOn, reversedOn, used]);

  const cell = "border-r border-rule px-2 py-1 last:border-r-0";
  return (
    <Card id="gstr3b-estimates" className="scroll-mt-32">
      <h2 className="font-semibold">{t("title")}</h2>
      <p className="mt-0.5 text-sm text-muted">{t("note")}</p>
      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        <section aria-labelledby="est-fee">
          <h3 id="est-fee" className="text-sm font-semibold">{t("feeTitle")}</h3>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Field label={t("filedOn")} htmlFor="est-filed"><Input id="est-filed" type="date" value={filedOn} onChange={(e) => setFiledOn(e.target.value)} /></Field>
            <Field label={t("aato")} htmlFor="est-aato" hint={t("aatoHint")}><Input id="est-aato" inputMode="decimal" className="num text-right" value={aato} disabled={nil} onChange={(e) => setAato(e.target.value.replace(/[,\s₹]/g, ""))} /></Field>
          </div>
          <label className="mt-2 inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={nil} onChange={(e) => setNil(e.target.checked)} />{t("nil")}</label>
          <table className="mt-2 w-full border border-rule text-sm">
            <tbody>
              <tr className="border-b border-rule"><th scope="row" className={`${cell} text-left font-medium`}>{t("due")}</th><td className={`${cell} num text-right`}>{dueOn}</td></tr>
              <tr className="border-b border-rule"><th scope="row" className={`${cell} text-left font-medium`}>{t("daysLate")}</th><td className={`${cell} num text-right`}>{fee ? fee.days : "-"}</td></tr>
              <tr className="border-b border-rule"><th scope="row" className={`${cell} text-left font-medium`}>{t("perDayCap")}</th><td className={`${cell} num text-right`}>{fee ? `${rupees(fee.perDay)} / ${rupees(fee.cap)}` : "-"}</td></tr>
              <tr className="border-b border-rule"><th scope="row" className={`${cell} text-left font-medium`}>CGST / SGST</th><td className={`${cell} num text-right`}>{fee ? `${rupees(fee.cgst)} / ${rupees(fee.sgst)}` : "-"}</td></tr>
              <tr><th scope="row" className={`${cell} text-left font-semibold`}>{t("feeTotal")}</th><td className={`${cell} num text-right font-semibold`}>{fee ? rupees(fee.total) : "-"}</td></tr>
            </tbody>
          </table>
        </section>
        <section aria-labelledby="est-itc">
          <h3 id="est-itc" className="text-sm font-semibold">{t("itcTitle")}</h3>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Field label={t("usedOn")} htmlFor="est-used"><Input id="est-used" type="date" value={usedOn} onChange={(e) => setUsedOn(e.target.value)} /></Field>
            <Field label={t("reversedOn")} htmlFor="est-rev"><Input id="est-rev" type="date" value={reversedOn} onChange={(e) => setReversedOn(e.target.value)} /></Field>
          </div>
          <table className="mt-2 w-full border border-rule text-sm">
            <thead><tr className="border-b border-border text-left text-xs text-muted"><th className={cell}>{t("head")}</th><th className={`${cell} text-right`}>{t("usedAmount")}</th><th className={`${cell} text-right`}>{t("interest")}</th></tr></thead>
            <tbody>
              {HEADS.map((h) => (
                <tr key={h} className="border-b border-rule">
                  <th scope="row" className={`${cell} text-left font-medium`}>{h.toUpperCase()}</th>
                  <td className="border-r border-rule p-0"><Input aria-label={`${t("usedAmount")} ${h.toUpperCase()}`} inputMode="decimal" className="num h-8 rounded-none border-0 text-right" value={used[h]} onChange={(e) => setUsed({ ...used, [h]: e.target.value.replace(/[,\s₹]/g, "") })} /></td>
                  <td className={`${cell} num text-right`}>{itc ? rupees(itc.computed[h]) : "-"}</td>
                </tr>
              ))}
              <tr><th scope="row" className={`${cell} text-left font-semibold`}>{t("itcTotal")}</th><td className={cell}>{itc ? t("days", { count: itc.rows[0]!.days }) : ""}</td><td className={`${cell} num text-right font-semibold`}>{itc ? rupees(HEADS.reduce((s, h) => s + Number(itc.computed[h]), 0).toFixed(2)) : "-"}</td></tr>
            </tbody>
          </table>
          <p className="mt-2 text-xs text-muted">{t("itcNote")}</p>
        </section>
      </div>
    </Card>
  );
}
