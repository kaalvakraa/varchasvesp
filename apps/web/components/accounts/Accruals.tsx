"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees, todayIso } from "@/lib/format";
import { Alert, Badge, Button, Card, Field, Input, Select } from "../ui";

export interface Schedule {
  id: string; kind: string; name: string; expense: string; balance: string; total: string; startDate: string; months: number; reverses: boolean; status: string; narration: string | null;
  postedAmount: string; remaining: string | null; due: number; postings: { id: string; seq: number; role: string; postOn: string; amount: string; status: string }[];
}
const NS = ["accruals.errors", "vouchers.errors"];

/** Expenses booked at a month end and reversed next month, and prepayments spread over the months they cover. */
export function Accruals({ rows, accounts, canCreate, canEdit }: { rows: Schedule[]; accounts: { id: string; name: string }[]; canCreate: boolean; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<"accrual" | "prepaid">("accrual");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ posted: number; failed: { name: string; date: string; error: string }[] } | null>(null);
  const due = rows.reduce((s, r) => s + r.due, 0);

  async function act(fn: () => Promise<unknown>) {
    setBusy(true); setError(null);
    try { await fn(); router.refresh(); } catch (err) { setError(errorText(t, err, NS)); } finally { setBusy(false); }
  }
  function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    void act(async () => {
      await api("/accruals", { body: {
        kind, name: s("name"), expenseAccountId: s("expense"), balanceAccountId: s("balance"), total: s("total"), startDate: s("start"),
        ...(kind === "prepaid" ? { months: Number(s("months")) } : { reverses: f.get("reverses") === "on" }), ...(s("narration") ? { narration: s("narration") } : {}),
      } });
      setOpen(false);
    });
  }
  const postDue = () => act(async () => {
    const r = await api<{ posted: unknown[]; failed: { name: string; date: string; error: string }[] }>("/accruals/post-due", { body: {} });
    setResult({ posted: r.posted.length, failed: r.failed });
  });
  const roleText = (r: string) => t(`accruals.role.${r}`);
  const tone = (s: string) => (s === "active" ? "info" : s === "finished" ? "success" : "neutral") as "info" | "success" | "neutral";

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">{due ? t("accruals.dueCount", { count: due }) : t("accruals.nothingDue")}</p>
        {canCreate ? (
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => void postDue()} disabled={busy || !due}>{t("accruals.postDue")}</Button>
            <Button onClick={() => setOpen((v) => !v)}>{open ? t("common.cancel") : t("accruals.add")}</Button>
          </div>
        ) : null}
      </Card>
      {error ? <Alert>{error}</Alert> : null}
      {result ? (
        <Card>
          <p role="status" className="text-sm">{t("accruals.posted", { count: result.posted })}</p>
          {result.failed.length ? <ul className="mt-2 text-sm text-danger">{result.failed.map((f) => <li key={f.name + f.date}>{t("accruals.failedOne", { name: f.name, date: f.date, error: f.error })}</li>)}</ul> : null}
        </Card>
      ) : null}
      {open ? (
        <Card>
          <form onSubmit={add} className="flex flex-wrap items-end gap-3">
            <Field label={t("accruals.kind")}><Select value={kind} onChange={(e) => setKind(e.target.value as "accrual" | "prepaid")} className="w-56"><option value="accrual">{t("accruals.kinds.accrual")}</option><option value="prepaid">{t("accruals.kinds.prepaid")}</option></Select></Field>
            <Field label={t("accruals.name")}><Input name="name" required minLength={2} maxLength={80} className="w-56" /></Field>
            <Field label={t("accruals.expense")}><Select name="expense" required className="w-56">{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</Select></Field>
            <Field label={kind === "accrual" ? t("accruals.liability") : t("accruals.prepaidAsset")}><Select name="balance" required className="w-56">{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</Select></Field>
            <Field label={t("accruals.total")}><Input name="total" required inputMode="decimal" className="w-36" /></Field>
            <Field label={kind === "accrual" ? t("accruals.accrueOn") : t("accruals.startMonth")}><Input name="start" type="date" required defaultValue={todayIso()} className="w-44" /></Field>
            {kind === "prepaid" ? <Field label={t("accruals.months")}><Input name="months" type="number" min={1} max={120} required defaultValue={12} className="w-28" /></Field> : <label className="flex items-center gap-2 py-2 text-sm"><input type="checkbox" name="reverses" defaultChecked className="size-4 accent-primary" />{t("accruals.reverses")}</label>}
            <Field label={t("accruals.narration")}><Input name="narration" maxLength={200} className="w-64" /></Field>
            <Button type="submit" disabled={busy}>{t("accruals.save")}</Button>
          </form>
        </Card>
      ) : null}
      {rows.length ? rows.map((r) => (
        <Card key={r.id} className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="min-w-0 flex-1 basis-56 font-semibold break-words">{r.name}</h2>
            <Badge tone="neutral">{t(`accruals.kinds.${r.kind}`)}</Badge>
            <Badge tone={tone(r.status)}>{t(`accruals.status.${r.status}`)}</Badge>
          </div>
          <p className="text-sm text-muted">{t("accruals.summary", { expense: r.expense, balance: r.balance, total: rupees(r.total) })}{r.remaining !== null ? ` ${t("accruals.remaining", { amount: rupees(r.remaining) })}` : ""}</p>
          <ul className="divide-y divide-border text-sm" data-no-stack>
            {r.postings.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-1.5">
                <span className="w-28 shrink-0">{p.postOn}</span>
                <span className="min-w-0 flex-1 basis-40">{roleText(p.role)}</span>
                <span className="num w-28 shrink-0 text-right">{rupees(p.amount)}</span>
                <Badge tone={p.status === "posted" ? "success" : p.status === "cancelled" ? "neutral" : "warning"}>{t(`accruals.posting.${p.status}`)}</Badge>
              </li>
            ))}
          </ul>
          {canEdit && r.status === "active" ? <div><Button size="sm" variant="outline" disabled={busy} onClick={() => void act(() => api(`/accruals/${r.id}/cancel`, { body: {} }))}>{t("accruals.cancel")}</Button></div> : null}
        </Card>
      )) : <Card><p className="py-6 text-center text-sm text-muted">{t("accruals.none")}</p></Card>}
      <p className="text-xs text-muted">{t("accruals.note")}</p>
    </div>
  );
}
