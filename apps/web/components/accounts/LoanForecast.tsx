"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees, todayIso } from "@/lib/format";
import { Alert, Badge, Button, Card, Field, Input, Select, Stat } from "../ui";

export interface Loan {
  id: string; name: string; lender: string | null; principal: string; annualRate: string; firstEmiOn: string; months: number; status: string; note: string | null;
  emi: string; totalInterest: string; instalmentsDue: number; owedNow: string; next: { n: number; date: string; emi: string } | null;
}
export interface Capex { id: string; name: string; plannedOn: string; amount: string; usefulLifeMonths: number | null; monthlyDepreciation: string | null; fundedBy: string | null; status: string; note: string | null }
export interface Commitments { from: string; months: number; rows: { month: string; principal: string; interest: string; capex: string; total: string }[]; totals: { principal: string; interest: string; capex: string; total: string } }
const NS = ["forecast.errors"];

/** Loans and planned capital spending, and the cash they will take month by month. Nothing here posts to the books. */
export function LoanForecast({ loans, capex, forecast, ledgers, canCreate, canEdit }: { loans: Loan[]; capex: Capex[]; forecast: Commitments; ledgers: { id: string; name: string }[]; canCreate: boolean; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLoan, setShowLoan] = useState(false);
  const [showCapex, setShowCapex] = useState(false);
  const active = loans.filter((l) => l.status === "active");

  async function act(fn: () => Promise<unknown>) {
    setBusy(true); setError(null);
    try { await fn(); router.refresh(); } catch (err) { setError(errorText(t, err, NS)); } finally { setBusy(false); }
  }
  const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
  function addLoan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void act(async () => { await api("/loans", { body: { name: s(f, "name"), principal: s(f, "principal"), annualRate: s(f, "rate"), firstEmiOn: s(f, "first"), months: Number(s(f, "months")), ...(s(f, "lender") ? { lenderAccountId: s(f, "lender") } : {}), ...(s(f, "note") ? { note: s(f, "note") } : {}) } }); setShowLoan(false); });
  }
  function addCapex(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void act(async () => { await api("/capex-plans", { body: { name: s(f, "name"), plannedOn: s(f, "on"), amount: s(f, "amount"), ...(s(f, "life") ? { usefulLifeMonths: Number(s(f, "life")) } : {}), ...(s(f, "loan") ? { fundedByLoanId: s(f, "loan") } : {}), ...(s(f, "note") ? { note: s(f, "note") } : {}) } }); setShowCapex(false); });
  }

  return (
    <div className="flex flex-col gap-4">
      {error ? <Alert>{error}</Alert> : null}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label={t("forecast.totalOut", { months: forecast.months })} value={rupees(forecast.totals.total)} tone="primary" />
        <Stat label={t("forecast.principal")} value={rupees(forecast.totals.principal)} />
        <Stat label={t("forecast.interest")} value={rupees(forecast.totals.interest)} />
        <Stat label={t("forecast.capex")} value={rupees(forecast.totals.capex)} />
      </div>

      <Card className="p-0">
        <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("forecast.byMonth")}</h2>
        <ul className="divide-y divide-border text-sm" data-no-stack>
          {forecast.rows.map((r) => (
            <li key={r.month} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2">
              <span className="w-20 shrink-0 font-medium">{r.month}</span>
              <span className="min-w-0 flex-1 basis-48 text-muted">{t("forecast.split", { principal: rupees(r.principal), interest: rupees(r.interest), capex: rupees(r.capex) })}</span>
              <span className="num w-32 shrink-0 text-right font-semibold">{rupees(r.total)}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2">
          <h2 className="text-sm font-semibold">{t("forecast.loansTitle")}</h2>
          {canCreate ? <Button size="sm" variant="outline" onClick={() => setShowLoan((v) => !v)}>{showLoan ? t("common.cancel") : t("forecast.addLoan")}</Button> : null}
        </div>
        {showLoan ? (
          <form onSubmit={addLoan} className="flex flex-wrap items-end gap-3 border-b border-border px-4 py-3">
            <Field label={t("forecast.name")}><Input name="name" required minLength={2} maxLength={80} className="w-56" /></Field>
            <Field label={t("forecast.principalAmount")}><Input name="principal" required inputMode="decimal" className="w-36" /></Field>
            <Field label={t("forecast.rate")}><Input name="rate" required inputMode="decimal" defaultValue="0" className="w-28" /></Field>
            <Field label={t("forecast.months")}><Input name="months" type="number" min={1} max={600} required defaultValue={12} className="w-28" /></Field>
            <Field label={t("forecast.firstEmi")}><Input name="first" type="date" required defaultValue={todayIso()} className="w-44" /></Field>
            <Field label={t("forecast.lender")}><Select name="lender" className="w-56"><option value="">{t("forecast.noLender")}</option>{ledgers.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</Select></Field>
            <Field label={t("forecast.note")}><Input name="note" maxLength={200} className="w-56" /></Field>
            <Button type="submit" disabled={busy}>{t("forecast.saveLoan")}</Button>
          </form>
        ) : null}
        {loans.length ? (
          <ul className="divide-y divide-border">
            {loans.map((l) => (
              <li key={l.id} className="flex flex-col gap-1.5 px-4 py-3 text-sm">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="min-w-0 flex-1 basis-56 font-medium break-words">{l.name}{l.lender ? <span className="font-normal text-muted"> ({l.lender})</span> : null}</span>
                  <Badge tone={l.status === "active" ? "info" : "neutral"}>{t(`forecast.status.${l.status}`)}</Badge>
                </div>
                <p className="text-muted">{t("forecast.terms", { principal: rupees(l.principal), rate: Number(l.annualRate), months: l.months, emi: rupees(l.emi), interest: rupees(l.totalInterest) })}</p>
                <p>{t("forecast.owed", { amount: rupees(l.owedNow), paid: l.instalmentsDue })}{l.next && l.status === "active" ? ` ${t("forecast.nextEmi", { date: l.next.date, amount: rupees(l.next.emi) })}` : ""}</p>
                {canEdit && l.status === "active" ? <div><Button size="sm" variant="outline" disabled={busy} onClick={() => void act(() => api(`/loans/${l.id}/close`, { body: {} }))}>{t("forecast.closeLoan")}</Button></div> : null}
              </li>
            ))}
          </ul>
        ) : <p className="px-4 py-6 text-sm text-muted">{t("forecast.noLoans")}</p>}
      </Card>

      <Card className="p-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2">
          <h2 className="text-sm font-semibold">{t("forecast.capexTitle")}</h2>
          {canCreate ? <Button size="sm" variant="outline" onClick={() => setShowCapex((v) => !v)}>{showCapex ? t("common.cancel") : t("forecast.addCapex")}</Button> : null}
        </div>
        {showCapex ? (
          <form onSubmit={addCapex} className="flex flex-wrap items-end gap-3 border-b border-border px-4 py-3">
            <Field label={t("forecast.name")}><Input name="name" required minLength={2} maxLength={80} className="w-56" /></Field>
            <Field label={t("forecast.plannedOn")}><Input name="on" type="date" required defaultValue={todayIso()} className="w-44" /></Field>
            <Field label={t("forecast.amount")}><Input name="amount" required inputMode="decimal" className="w-36" /></Field>
            <Field label={t("forecast.life")}><Input name="life" type="number" min={1} max={600} className="w-28" /></Field>
            <Field label={t("forecast.fundedBy")}><Select name="loan" className="w-56"><option value="">{t("forecast.ownCash")}</option>{active.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</Select></Field>
            <Field label={t("forecast.note")}><Input name="note" maxLength={200} className="w-56" /></Field>
            <Button type="submit" disabled={busy}>{t("forecast.saveCapex")}</Button>
          </form>
        ) : null}
        {capex.length ? (
          <ul className="divide-y divide-border">
            {capex.map((c) => (
              <li key={c.id} className="flex flex-col gap-1.5 px-4 py-3 text-sm">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="min-w-0 flex-1 basis-56 font-medium break-words">{c.name}</span>
                  <Badge tone={c.status === "planned" ? "info" : c.status === "done" ? "success" : "neutral"}>{t(`forecast.capexStatus.${c.status}`)}</Badge>
                </div>
                <p className="text-muted">{t("forecast.capexLine", { date: c.plannedOn, amount: rupees(c.amount) })}{c.fundedBy ? ` ${t("forecast.paidByLoan", { loan: c.fundedBy })}` : ""}{c.monthlyDepreciation ? ` ${t("forecast.depreciation", { amount: rupees(c.monthlyDepreciation) })}` : ""}</p>
                {canEdit && c.status === "planned" ? (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" disabled={busy} onClick={() => void act(() => api(`/capex-plans/${c.id}/status`, { body: { status: "done" } }))}>{t("forecast.markDone")}</Button>
                    <Button size="sm" variant="outline" disabled={busy} onClick={() => void act(() => api(`/capex-plans/${c.id}/status`, { body: { status: "cancelled" } }))}>{t("forecast.cancelPlan")}</Button>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        ) : <p className="px-4 py-6 text-sm text-muted">{t("forecast.noCapex")}</p>}
      </Card>
      <p className="text-xs text-muted">{t("forecast.note2")}</p>
    </div>
  );
}
