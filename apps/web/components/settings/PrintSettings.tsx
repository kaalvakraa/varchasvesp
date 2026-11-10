"use client";

import clsx from "clsx";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ACCENT_COLOURS, ACCENTS, PREFS, type PrefDef } from "@varchasv/domain";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Card } from "../ui";

type Prefs = Record<string, boolean | string>;
const SECTIONS = ["header", "totals", "footer", "paper"] as const;

/**
 * The print options of the tax invoice: what shows at the top, in the totals and at the foot, the paper and the colour. Every change is saved as it is made
 * and the sample on the right redraws at once; the printed invoice and quotation read the same choices.
 */
export function PrintSettings({ initial, canEdit }: { initial: Prefs; canEdit: boolean }) {
  const t = useTranslations();
  const s = useTranslations("settingsUi");
  const [prefs, setPrefs] = useState<Prefs>(initial);
  const [error, setError] = useState<string | null>(null);
  const on = (k: string) => prefs[k] === true;
  const accent = ACCENT_COLOURS[String(prefs["print.accent"])] ?? null;
  const landscape = prefs["print.orientation"] === "landscape";

  async function set(key: string, value: boolean | string) {
    const before = prefs;
    setPrefs({ ...prefs, [key]: value });
    setError(null);
    try { setPrefs(await api<Prefs>("/settings/preferences", { method: "PUT", body: { [key]: value } })); }
    catch (err) { setPrefs(before); setError(errorText(t, err, ["settingsUi.errors"])); }
  }

  const label = (d: PrefDef) => s(`pref.${d.key.split(".")[1]}`);
  return (
    <div className="mb-4 grid gap-4 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <Card className="flex flex-col gap-4 p-4">
        {error ? <Alert>{error}</Alert> : null}
        {!canEdit ? <p className="text-sm text-muted">{s("readOnly")}</p> : null}
        {SECTIONS.map((sec) => (
          <fieldset key={sec} disabled={!canEdit} className="min-w-0">
            <legend className="mb-2 w-full border-b border-border pb-1.5 text-[1rem] font-semibold">{s(`section.${sec}`)}</legend>
            <div className="flex flex-col gap-2">
              {PREFS.filter((d) => d.tab === "print" && d.section === sec && d.type === "bool").map((d) => (
                <label key={d.key} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <input type="checkbox" checked={on(d.key)} onChange={(e) => void set(d.key, e.target.checked)} className="size-4 accent-[var(--color-primary)]" />{label(d)}
                </label>
              ))}
              {sec === "paper" ? (
                <>
                  {PREFS.filter((d) => d.tab === "print" && d.section === "paper" && d.key !== "print.accent" && d.type === "enum").map((d) => (
                    <label key={d.key} className="flex items-center justify-between gap-3 text-sm">{label(d)}
                      <select value={String(prefs[d.key])} onChange={(e) => void set(d.key, e.target.value)} className="h-9 rounded-md border border-border bg-surface px-2">
                        {d.options!.map((o) => <option key={o} value={o}>{s.has(`opt.${d.key.split(".")[1]}.${o}`) ? s(`opt.${d.key.split(".")[1]}.${o}`) : s(`option.${o}`)}</option>)}
                      </select>
                    </label>
                  ))}
                  <div className="text-sm">
                    <span className="mb-1.5 block">{s("pref.accent")}</span>
                    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={s("pref.accent")}>
                      {ACCENTS.map((a) => (
                        <button key={a} type="button" role="radio" aria-checked={prefs["print.accent"] === a} aria-label={s(`accent.${a}`)} title={s(`accent.${a}`)} onClick={() => void set("print.accent", a)}
                          className={clsx("size-7 rounded-full border-2 focus-visible:outline-2 focus-visible:outline-primary", prefs["print.accent"] === a ? "border-text" : "border-border")}
                          style={{ background: ACCENT_COLOURS[a] ?? "linear-gradient(135deg,#fff 48%,#111 52%)" }} />
                      ))}
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </fieldset>
        ))}
      </Card>

      <div className="min-w-0 overflow-auto rounded-lg border border-border bg-surface-2 p-4" aria-label={s("preview")}>
        <div className="mx-auto bg-white p-4 text-[10px] leading-snug text-black shadow-raised" style={{ width: landscape ? "100%" : "min(100%, 30rem)", aspectRatio: landscape ? "1.414" : "0.707" }}>
          <div className="flex justify-between gap-3 border-b-2 pb-2" style={{ borderColor: accent ?? "#000" }}>
            <div>
              {on("print.showCompany") ? <p className="text-sm font-bold" style={accent ? { color: accent } : undefined}>{s("sample.company")}</p> : null}
              {on("print.showAddress") ? <p>{s("sample.address")}</p> : null}
              {on("print.showGstin") ? <p className="font-semibold">{s("sample.gstin")}</p> : null}
              {on("print.showPan") ? <p>{s("sample.pan")}</p> : null}
            </div>
            <p className="text-right text-xs font-bold">{s("sample.invoice")}</p>
          </div>
          <table className="mt-3 w-full border-collapse">
            <thead><tr>{[s("sample.item"), s("sample.qty"), s("sample.amount")].map((h, i) => (
              <th key={h} className={clsx("border border-black/50 px-1.5 py-0.5 font-semibold", i ? "text-right" : "text-left")} style={accent ? { background: accent, color: "#fff", borderColor: accent } : undefined}>{h}</th>
            ))}</tr></thead>
            <tbody>
              <tr><td className="border border-black/50 px-1.5 py-0.5">{s("sample.line")}</td><td className="border border-black/50 px-1.5 py-0.5 text-right">10</td><td className="border border-black/50 px-1.5 py-0.5 text-right">5,000.00</td></tr>
            </tbody>
          </table>
          <div className="mt-2 grid grid-cols-[1fr_auto] gap-3">
            <div>
              {on("print.showTaxSummary") ? <p className="font-semibold">{s("sample.taxSummary")}</p> : null}
              {on("print.showWords") ? <p className="mt-1">{s("sample.words")}</p> : null}
            </div>
            <p className="self-start font-bold">{s("sample.total")}</p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 border-t border-black/50 pt-2">
            <div>
              {on("print.showBank") ? <p>{s("sample.bank")}</p> : null}
              {on("print.showTerms") ? <p className="mt-1">{s("sample.terms")}</p> : null}
            </div>
            {on("print.showSignatory") ? <p className="text-right">{s("sample.signatory")}</p> : <div />}
          </div>
          <p className="mt-3 text-center text-[8px] text-black/50">{String(prefs["print.paper"])} · {s(`option.${String(prefs["print.orientation"])}`)}</p>
        </div>
      </div>
    </div>
  );
}
