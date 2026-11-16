"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { todayIso } from "@/lib/format";
import { Alert, Button, Card, Field, Input } from "../ui";

interface Change { kind: string; from: string | null; to: string | null; reason: string | null; by: string | null; at: string }
export interface OrderDatesDoc { id: string; date: string; expectedOn: string | null; confirmedOn: string | null; supplierRef: string | null; promisedOn: string | null }

/** When the goods are due: the date we asked for, what the supplier confirmed, any revisions with their reasons, and late/not late. */
export function OrderDates({ doc, canEdit }: { doc: OrderDatesDoc; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [mode, setMode] = useState<"confirm" | "revise" | null>(null);
  const [history, setHistory] = useState<Change[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { api<Change[]>(`/purchase-orders/${doc.id}/eta-history`).then(setHistory).catch(() => {}); }, [doc.id, doc.confirmedOn, doc.expectedOn]);

  const eta = doc.confirmedOn ?? doc.expectedOn;
  const late = eta !== null && eta < todayIso();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    setBusy(true); setError(null);
    try {
      if (mode === "confirm") await api(`/purchase-orders/${doc.id}/confirm`, { body: { ...(s("supplierRef") ? { supplierRef: s("supplierRef") } : {}), ...(s("confirmedOn") ? { confirmedOn: s("confirmedOn") } : {}), ...(s("promisedOn") ? { promisedOn: s("promisedOn") } : {}) } });
      else await api(`/purchase-orders/${doc.id}/eta`, { body: { newDate: s("newDate"), reason: s("reason") } });
      setMode(null); router.refresh();
    } catch (err) { setError(errorText(t, err, ["supplierCycle.errors", "purchase.errors"])); } finally { setBusy(false); }
  }

  return (
    <Card className="mt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">{t("supplierCycle.dates.title")}</h2>
        {canEdit ? (
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setMode(mode === "confirm" ? null : "confirm")}>{t("supplierCycle.dates.confirm")}</Button>
            <Button variant="outline" onClick={() => setMode(mode === "revise" ? null : "revise")}>{t("supplierCycle.dates.revise")}</Button>
          </div>
        ) : null}
      </div>
      <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div><dt className="text-muted">{t("supplierCycle.dates.expected")}</dt><dd className="num">{doc.expectedOn ?? "-"}</dd></div>
        <div><dt className="text-muted">{t("supplierCycle.dates.confirmed")}</dt><dd className="num">{doc.confirmedOn ?? "-"}</dd></div>
        <div><dt className="text-muted">{t("supplierCycle.dates.promised")}</dt><dd className="num">{doc.promisedOn ?? "-"}</dd></div>
        <div><dt className="text-muted">{t("supplierCycle.dates.supplierRef")}</dt><dd>{doc.supplierRef ?? "-"}</dd></div>
      </dl>
      {late ? <p className="mt-2 text-sm text-danger">{t("supplierCycle.dates.late", { date: eta })}</p> : null}
      {mode ? (
        <form onSubmit={submit} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {mode === "confirm" ? (
            <>
              <Field label={t("supplierCycle.dates.supplierRef")} htmlFor="od-ref"><Input id="od-ref" name="supplierRef" maxLength={40} /></Field>
              <Field label={t("supplierCycle.dates.confirmedOn")} htmlFor="od-conf"><Input id="od-conf" name="confirmedOn" type="date" min={doc.date} /></Field>
              <Field label={t("supplierCycle.dates.promised")} htmlFor="od-prom"><Input id="od-prom" name="promisedOn" type="date" min={doc.date} /></Field>
            </>
          ) : (
            <>
              <Field label={t("supplierCycle.dates.newDate")} htmlFor="od-new"><Input id="od-new" name="newDate" type="date" min={doc.date} required /></Field>
              <Field label={t("supplierCycle.dates.reason")} htmlFor="od-why"><Input id="od-why" name="reason" required minLength={3} maxLength={200} /></Field>
            </>
          )}
          <div className="flex items-end"><Button type="submit" disabled={busy}>{t("common.save")}</Button></div>
        </form>
      ) : null}
      {error ? <div className="mt-3"><Alert>{error}</Alert></div> : null}
      {history.length ? (
        <div className="mt-4">
          <h3 className="text-xs font-medium text-muted">{t("supplierCycle.dates.history")}</h3>
          <ul className="mt-1 text-sm">{history.map((h, i) => (
            <li key={i} className="border-b border-rule py-1 last:border-0">
              {t(`supplierCycle.dates.kind.${h.kind}`)}: {h.from ?? "-"} → {h.to ?? "-"}{h.reason ? ` · ${h.reason}` : ""}<span className="text-muted"> · {h.by ?? ""} {h.at.slice(0, 10)}</span>
            </li>
          ))}</ul>
        </div>
      ) : null}
    </Card>
  );
}
