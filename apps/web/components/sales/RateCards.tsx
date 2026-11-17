"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees } from "@/lib/format";
import { Alert, Badge, Button, Field, Input, Select } from "../ui";

export interface RateCardRow {
  id: string; transporter: string; zone: string | null; basis: "kg" | "carton" | "flat"; minQty: string; maxQty: string | null; rate: string; minCharge: string; gstRate: string;
  validFrom: string | null; validTo: string | null; archived: boolean; note: string | null;
}
const BASES = ["kg", "carton", "flat"] as const;
const n = (v: string) => Number(v).toLocaleString("en-IN", { maximumFractionDigits: 3 });

/** The rate cards. A card is changed by archiving it and adding another, so an old LR still points at the rate it used. */
export function RateCards({ rows, transporters, canEdit }: { rows: RateCardRow[]; transporters: string[]; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function send(path: string, method: "POST" | "PATCH", body: Record<string, unknown>) {
    setError(null); setBusy(true);
    try { await api(path, { method, body }); router.refresh(); return true; } catch (err) { setError(errorText(t, err, ["rateCards.errors"])); return false; } finally { setBusy(false); }
  }
  const band = (r: RateCardRow) => `${n(r.minQty)}${r.maxQty ? ` - ${n(r.maxQty)}` : "+"} ${r.basis === "carton" ? t("rateCards.cartons") : t("rateCards.kg")}`;

  return (
    <div className="flex flex-col gap-4">
      {error ? <Alert>{error}</Alert> : null}
      {canEdit ? (
        <form className="grid gap-3 rounded-md border border-border bg-surface p-3 sm:grid-cols-2 lg:grid-cols-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const f = new FormData(form);
            const v = (k: string) => String(f.get(k) ?? "").trim();
            const ok = await send("/transporter-rates", "POST", {
              transporter: v("transporter"), zone: v("zone") || null, basis: v("basis"), rate: v("rate"),
              ...(v("minQty") ? { minQty: v("minQty") } : {}), ...(v("maxQty") ? { maxQty: v("maxQty") } : {}), ...(v("minCharge") ? { minCharge: v("minCharge") } : {}), ...(v("gstRate") ? { gstRate: v("gstRate") } : {}),
              validFrom: v("validFrom") || null, validTo: v("validTo") || null, note: v("note") || null,
            });
            if (ok) form.reset();
          }}>
          <Field label={t("lr.transporter")} htmlFor="rc-tr"><Input id="rc-tr" name="transporter" required maxLength={80} list="rc-transporters" /><datalist id="rc-transporters">{transporters.map((x) => <option key={x} value={x} />)}</datalist></Field>
          <Field label={t("rateCards.zone")} htmlFor="rc-zone" hint={t("rateCards.zoneHint")}><Input id="rc-zone" name="zone" maxLength={120} /></Field>
          <Field label={t("rateCards.basis")} htmlFor="rc-basis"><Select id="rc-basis" name="basis" defaultValue="kg">{BASES.map((b) => <option key={b} value={b}>{t(`rateCards.bases.${b}`)}</option>)}</Select></Field>
          <Field label={t("rateCards.rate")} htmlFor="rc-rate"><Input id="rc-rate" name="rate" inputMode="decimal" required className="num text-right" /></Field>
          <Field label={t("rateCards.minQty")} htmlFor="rc-min"><Input id="rc-min" name="minQty" inputMode="decimal" className="num text-right" placeholder="0" /></Field>
          <Field label={t("rateCards.maxQty")} htmlFor="rc-max"><Input id="rc-max" name="maxQty" inputMode="decimal" className="num text-right" /></Field>
          <Field label={t("rateCards.minCharge")} htmlFor="rc-mc"><Input id="rc-mc" name="minCharge" inputMode="decimal" className="num text-right" placeholder="0" /></Field>
          <Field label={t("lr.gstRate")} htmlFor="rc-gst"><Input id="rc-gst" name="gstRate" inputMode="decimal" className="num text-right" placeholder="0" /></Field>
          <Field label={t("rateCards.validFrom")} htmlFor="rc-vf"><Input id="rc-vf" name="validFrom" type="date" /></Field>
          <Field label={t("rateCards.validTo")} htmlFor="rc-vt"><Input id="rc-vt" name="validTo" type="date" /></Field>
          <Field label={t("rateCards.note")} htmlFor="rc-note"><Input id="rc-note" name="note" maxLength={200} /></Field>
          <div className="flex items-end"><Button type="submit" disabled={busy}><Plus className="size-4" aria-hidden />{t("rateCards.add")}</Button></div>
        </form>
      ) : null}
      <p className="text-sm text-muted">{t("rateCards.help")}</p>
      <div data-no-stack className="overflow-x-auto rounded-md border border-border bg-surface">
        {rows.length ? (
          <table className="w-full min-w-[760px] text-[0.9286rem]">
            <thead><tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted">
              <th className="px-3 py-1.5">{t("lr.transporter")}</th><th className="px-3 py-1.5">{t("rateCards.zone")}</th><th className="px-3 py-1.5">{t("rateCards.basis")}</th><th className="px-3 py-1.5">{t("rateCards.band")}</th>
              <th className="px-3 py-1.5 text-right">{t("rateCards.rate")}</th><th className="px-3 py-1.5 text-right">{t("rateCards.minCharge")}</th><th className="px-3 py-1.5 text-right">{t("lr.gstRate")}</th><th className="px-3 py-1.5">{t("rateCards.validity")}</th><th className="w-24" />
            </tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className={`border-b border-rule last:border-0 ${r.archived ? "text-faint" : ""}`}>
                  <td className="px-3 py-2 font-medium">{r.transporter}</td>
                  <td className="px-3 py-2">{r.zone ?? t("rateCards.anywhere")}</td>
                  <td className="px-3 py-2">{t(`rateCards.bases.${r.basis}`)}</td>
                  <td className="num px-3 py-2">{band(r.basis === "flat" ? { ...r, basis: "kg" } : r)}</td>
                  <td className="num px-3 py-2 text-right">{rupees(r.rate)}</td>
                  <td className="num px-3 py-2 text-right">{Number(r.minCharge) ? rupees(r.minCharge) : "-"}</td>
                  <td className="num px-3 py-2 text-right">{Number(r.gstRate) ? `${Number(r.gstRate)}%` : "-"}</td>
                  <td className="px-3 py-2 text-xs">{r.validFrom || r.validTo ? `${r.validFrom ?? "..."} - ${r.validTo ?? "..."}` : "-"}{r.archived ? <Badge tone="neutral">{t("rateCards.archived")}</Badge> : null}</td>
                  <td className="px-3 py-2 text-right">{canEdit ? <button type="button" disabled={busy} onClick={() => void send(`/transporter-rates/${r.id}`, "PATCH", { archived: !r.archived })} className="text-primary hover:underline disabled:opacity-50">{r.archived ? t("rateCards.restore") : t("rateCards.archive")}</button> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="px-4 py-8 text-center text-muted">{t("rateCards.empty")}</p>}
      </div>
    </div>
  );
}
