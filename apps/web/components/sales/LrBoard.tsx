"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useFormatter, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees, todayIso } from "@/lib/format";
import { Alert, Badge, Button, Field, Input, Select } from "../ui";

export interface LrRow {
  id: string; date: string; transporter: string; lrNumber: string; destination: string | null; packages: number; weightKg: string | null; freight: string; freightBy: "paid" | "to_pay";
  status: "booked" | "in_transit" | "delivered"; deliveredOn: string | null; note: string | null; invoiceNumber: string | null; customer: string | null; daysOut: number | null;
  voucherId?: string | null; freightBilled?: string; freightBilledTo?: "customer" | "transporter";
  /** GST charged on the freight (a percentage), and the tax booked with it once posted. */
  freightGstRate?: string; freightTax?: string;
}
const STATUS = ["booked", "in_transit", "delivered"] as const;

/** Add a consignment on the top form, change its status in the row, filter by status or search. */
export function LrBoard({ rows, invoices, challans, transporters, status, q, canCreate, canEdit, canPost = false, canUnpost = false }: {
  rows: LrRow[]; invoices: { id: string; label: string }[]; challans: { id: string; label: string }[]; transporters: string[]; status: string; q: string; canCreate: boolean; canEdit: boolean;
  /** May book freight to the ledger (accounts.create) and take it out again (accounts.cancel). */
  canPost?: boolean; canUnpost?: boolean;
}) {
  const t = useTranslations();
  const format = useFormatter();
  const router = useRouter();
  const day = (iso: string) => format.dateTime(new Date(`${iso}T00:00:00`), { dateStyle: "medium" });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [hint, setHint] = useState<string | null>(null);

  /** Asks the rate cards what this consignment should cost and fills the freight and its GST; what is typed afterwards still wins. */
  async function suggest() {
    const form = formRef.current;
    if (!form) return;
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | null;
    const q = new URLSearchParams({ transporter: field("transporter")?.value.trim() ?? "", date: field("date")?.value ?? todayIso() });
    if (!q.get("transporter")) { setHint(t("lr.suggestNeedsTransporter")); return; }
    for (const [param, name] of [["destination", "destination"], ["weightKg", "weightKg"], ["packages", "packages"]] as const) { const v = field(name)?.value.trim(); if (v) q.set(param, v); }
    try {
      const r = await api<{ suggestion: { freight: string; gstRate: string } | null }>(`/lr-entries/suggest-freight?${q.toString()}`);
      if (!r.suggestion) { setHint(t("lr.noRateCard")); return; }
      const fr = field("freight"), gst = field("freightGstRate");
      if (fr) fr.value = r.suggestion.freight;
      if (gst) gst.value = Number(r.suggestion.gstRate) ? String(Number(r.suggestion.gstRate)) : "";
      setHint(t("lr.suggested", { amount: rupees(r.suggestion.freight) }));
    } catch (err) { setError(errorText(t, err, ["lr.errors"])); }
  }

  async function send(path: string, method: "POST" | "PATCH", body: Record<string, unknown>) {
    setError(null);
    setBusy(true);
    try { await api(path, { method, body }); router.refresh(); return true; } catch (err) { setError(errorText(t, err, ["lr.errors", "lrPost.errors"])); return false; } finally { setBusy(false); }
  }
  async function unpost(id: string) {
    const reason = window.prompt(t("lrPost.unpostPrompt"));
    if (reason && reason.trim().length >= 3) await send(`/lr-entries/${id}/unpost-freight`, "POST", { reason: reason.trim() });
  }
  const tone = (s: LrRow["status"]) => (s === "delivered" ? "success" : s === "in_transit" ? "info" : "warning");

  return (
    <div className="flex flex-col gap-4">
      {error ? <Alert>{error}</Alert> : null}
      {canCreate ? (
        <form ref={formRef} className="grid gap-3 rounded-md border border-border bg-surface p-3 sm:grid-cols-2 lg:grid-cols-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const f = new FormData(form);
            const v = (k: string) => String(f.get(k) ?? "").trim();
            const ok = await send("/lr-entries", "POST", {
              date: v("date"), transporter: v("transporter"), lrNumber: v("lrNumber"), invoiceId: v("invoiceId") || null, destination: v("destination") || null,
              packages: Number(v("packages")) || 1, weightKg: v("weightKg") || null, ...(v("freight") ? { freight: v("freight") } : {}), freightBy: v("freightBy") || "paid",
              ...(v("freightGstRate") ? { freightGstRate: v("freightGstRate") } : {}), freightStateCode: v("freightStateCode") || null,
              deliveryNoteId: v("deliveryNoteId") || null, freightBilled: v("freightBilled") || "0", transporterBill: v("transporterBill") || null,
            });
            if (ok) { form.reset(); setHint(null); }
          }}>
          <Field label={t("common.date")} htmlFor="lr-date"><Input id="lr-date" type="date" name="date" defaultValue={todayIso()} required /></Field>
          <Field label={t("lr.transporter")} htmlFor="lr-tr"><Input id="lr-tr" name="transporter" required maxLength={80} list="lr-transporters" /><datalist id="lr-transporters">{transporters.map((n) => <option key={n} value={n} />)}</datalist></Field>
          <Field label={t("lr.lrNumber")} htmlFor="lr-no"><Input id="lr-no" name="lrNumber" required maxLength={30} className="font-mono" /></Field>
          <Field label={t("lr.invoice")} htmlFor="lr-inv">
            <Select id="lr-inv" name="invoiceId" defaultValue=""><option value="">{t("lr.noInvoice")}</option>{invoices.map((i) => <option key={i.id} value={i.id}>{i.label}</option>)}</Select>
          </Field>
          <Field label={t("lr.challan")} htmlFor="lr-dn">
            <Select id="lr-dn" name="deliveryNoteId" defaultValue=""><option value="">{t("lr.noChallan")}</option>{challans.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</Select>
          </Field>
          <Field label={t("lr.destination")} htmlFor="lr-dest"><Input id="lr-dest" name="destination" maxLength={120} /></Field>
          <Field label={t("lr.packages")} htmlFor="lr-pk"><Input id="lr-pk" name="packages" inputMode="numeric" defaultValue="1" className="num text-right" /></Field>
          <Field label={t("lr.weight")} htmlFor="lr-wt"><Input id="lr-wt" name="weightKg" inputMode="decimal" className="num text-right" /></Field>
          <Field label={t("lr.freight")} htmlFor="lr-fr">
            <div className="flex gap-2"><Input id="lr-fr" name="freight" inputMode="decimal" className="num text-right" /><Select name="freightBy" defaultValue="paid" aria-label={t("lr.freightBy")} className="w-44"><option value="paid">{t("lr.paid")}</option><option value="to_pay">{t("lr.toPay")}</option></Select></div>
          </Field>
          <Field label={t("lr.gstRate")} htmlFor="lr-gst"><Input id="lr-gst" name="freightGstRate" inputMode="decimal" className="num text-right" placeholder="0" /></Field>
          <Field label={t("lr.stateCode")} htmlFor="lr-state"><Input id="lr-state" name="freightStateCode" inputMode="numeric" maxLength={2} className="num text-right" placeholder="27" /></Field>
          <div className="flex flex-wrap items-end gap-3 sm:col-span-2">
            <Button type="button" variant="outline" onClick={() => void suggest()} disabled={busy}>{t("lr.suggest")}</Button>
            {hint ? <p className="text-sm text-muted" role="status">{hint}</p> : null}
          </div>
          <Field label={t("lr.freightBilled")} htmlFor="lr-fb"><Input id="lr-fb" name="freightBilled" inputMode="decimal" className="num text-right" /></Field>
          <Field label={t("lr.transporterBill")} htmlFor="lr-tb"><Input id="lr-tb" name="transporterBill" inputMode="decimal" className="num text-right" /></Field>
          <div className="sm:col-span-2 lg:col-span-4"><Button type="submit" disabled={busy}><Plus className="size-4" aria-hidden />{t("lr.add")}</Button></div>
        </form>
      ) : null}

      <form method="get" className="flex flex-wrap items-end gap-3 print:hidden">
        <Field label={t("lr.status")} htmlFor="lr-st"><Select id="lr-st" name="status" defaultValue={status} className="w-44"><option value="">{t("lr.allStatuses")}</option>{STATUS.map((s) => <option key={s} value={s}>{t(`lr.statuses.${s}`)}</option>)}</Select></Field>
        <Field label={t("common.search")} htmlFor="lr-q"><Input id="lr-q" name="q" defaultValue={q} className="w-56" /></Field>
        <Button type="submit" variant="outline">{t("books.show")}</Button>
      </form>

      <div className="overflow-x-auto rounded-md border border-border bg-surface">
        {rows.length ? (
          <table className="w-full min-w-[820px] text-[0.9286rem]">
            <thead><tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted">
              <th className="px-3 py-1.5">{t("common.date")}</th><th className="px-3 py-1.5">{t("lr.transporter")}</th><th className="px-3 py-1.5">{t("lr.lrNumber")}</th>
              <th className="px-3 py-1.5">{t("lr.invoice")}</th><th className="px-3 py-1.5 text-right">{t("lr.packages")}</th><th className="px-3 py-1.5 text-right">{t("lr.freight")}</th><th className="px-3 py-1.5">{t("lr.status")}</th>
            </tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-rule align-top last:border-0">
                  <td className="px-3 py-2 whitespace-nowrap">{day(r.date)}</td>
                  <td className="px-3 py-2 font-medium">{r.transporter}{r.destination ? <div className="text-xs font-normal text-muted">{r.destination}</div> : null}</td>
                  <td className="px-3 py-2 font-mono text-xs">{r.lrNumber}</td>
                  <td className="px-3 py-2">{r.invoiceNumber ? <span className="font-mono text-xs">{r.invoiceNumber}</span> : null}{r.customer ? <div className="text-xs text-muted">{r.customer}</div> : null}</td>
                  <td className="num px-3 py-2 text-right">{r.packages}</td>
                  <td className="num px-3 py-2 text-right">{rupees(r.freight)}<div className="text-xs text-muted">{t(r.freightBy === "to_pay" ? "lr.toPay" : "lr.paid")}</div>
                    {Number(r.freightGstRate ?? 0) > 0 ? <div className="text-xs text-muted">{t("lr.plusGst", { rate: Number(r.freightGstRate) })}</div> : null}
                    {r.freightBy === "paid" && Number(r.freight) > 0 ? (
                      r.voucherId ? (
                        <div className="mt-1 flex items-center gap-2 text-xs"><Badge tone="success">{t("lrPost.posted")}</Badge>{canUnpost ? <button type="button" disabled={busy} onClick={() => void unpost(r.id)} className="text-primary hover:underline disabled:opacity-50">{t("lrPost.unpost")}</button> : null}</div>
                      ) : canPost ? (
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          <button type="button" disabled={busy} onClick={() => void send(`/lr-entries/${r.id}/post-freight`, "POST", {})} className="text-primary hover:underline disabled:opacity-50">{t("lrPost.post")}</button>
                          {Number(r.freightBilled ?? 0) > 0 && r.freightBilledTo !== "transporter" ? <button type="button" disabled={busy} onClick={() => void send(`/lr-entries/${r.id}/post-freight`, "POST", { includeRecovery: true })} title={t("lrPost.withRecoveryHint")} className="text-primary hover:underline disabled:opacity-50">{t("lrPost.withRecovery")}</button> : null}
                        </div>
                      ) : null
                    ) : null}
                  </td>
                  <td className="px-3 py-2">
                    {canEdit ? (
                      <Select aria-label={t("lr.status")} value={r.status} disabled={busy} onChange={(e) => void send(`/lr-entries/${r.id}`, "PATCH", { status: e.target.value })} className="h-8 w-36">
                        {STATUS.map((s) => <option key={s} value={s}>{t(`lr.statuses.${s}`)}</option>)}
                      </Select>
                    ) : <Badge tone={tone(r.status)}>{t(`lr.statuses.${r.status}`)}</Badge>}
                    <div className="mt-1 text-xs text-muted">{r.status === "delivered" && r.deliveredOn ? t("lr.deliveredOn", { date: day(r.deliveredOn) }) : r.daysOut !== null ? t("lr.daysOut", { n: r.daysOut }) : ""}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="px-4 py-8 text-center text-muted">{t("lr.empty")}</p>}
      </div>
    </div>
  );
}
