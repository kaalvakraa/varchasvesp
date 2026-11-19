"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { todayIso } from "@/lib/format";
import { Alert, Badge, Button, Card, Field, Input } from "../ui";

const NS = ["cashForecast.errors", "hr.errors"];

interface Week { n: number; from: string; to: string; receiptsExisting: string; receiptsNew: string; paymentsExisting: string; paymentsNew: string; costs: string; payroll: string; gst: string; loans: string; capex: string; loanProceeds: string; moneyIn: string; moneyOut: string; net: string; closing: string }
interface Result { weeks: Week[]; summary: { opening: string; closing: string; lowestClosing: string; lowestWeek: number; weeksBelowZero: number[] } }
interface Run { asOf: string; basis: Record<string, string | number>; baseline: Result; scenarios: (Result & { name: string; versusBase: { lowestClosing: string; closing: string } })[] }
type Assumptions = Record<string, unknown>;
interface Saved { id: string; name: string; note: string | null; assumptions: Assumptions }
interface Form { collectionDelayDays: string; paymentDelayDays: string; salesGrowthPct: string; gstShiftDays: string; includeCommitments: boolean; overdueReceiptWeek: string; overduePaymentWeek: string; salaryPayDay: string; loanAmount: string; loanRate: string; loanMonths: string; loanStart: string; capexAmount: string; capexDate: string }

const BLANK: Form = { collectionDelayDays: "0", paymentDelayDays: "0", salesGrowthPct: "0", gstShiftDays: "0", includeCommitments: true, overdueReceiptWeek: "3", overduePaymentWeek: "2", salaryPayDay: "", loanAmount: "", loanRate: "12", loanMonths: "12", loanStart: "", capexAmount: "", capexDate: "" };
const BASIS_MONEY = ["openingCash", "openReceivables", "openPayables", "weeklyCreditSales", "weeklyCashSales", "weeklyPurchases", "weeklyCosts", "gstPayable", "loanInstalments", "plannedCapex"] as const;
/** Shown only when they apply: what the books count as running cost but the weeks do not, and the payroll figures that replace it. */
const BASIS_COSTS = ["runningCostsBooked", "excludedDepreciation", "excludedInterest", "excludedPayroll", "salaryPerMonth", "duesPerMonth"] as const;

/** Only what differs from the plain base case is sent, so a saved what-if is exactly the changes that were made. */
function toAssumptions(f: Form): Assumptions {
  const a: Assumptions = {};
  const int = (v: string) => Math.round(Number(v) || 0);
  if (int(f.collectionDelayDays)) a.collectionDelayDays = int(f.collectionDelayDays);
  if (int(f.paymentDelayDays)) a.paymentDelayDays = int(f.paymentDelayDays);
  if (Number(f.salesGrowthPct)) a.salesGrowthPct = Number(f.salesGrowthPct);
  if (int(f.gstShiftDays)) a.gstShiftDays = int(f.gstShiftDays);
  if (!f.includeCommitments) a.includeCommitments = false;
  if (int(f.overdueReceiptWeek) !== 3) a.overdueReceiptWeek = int(f.overdueReceiptWeek);
  if (int(f.overduePaymentWeek) !== 2) a.overduePaymentWeek = int(f.overduePaymentWeek);
  if (int(f.salaryPayDay) >= 1) a.salaryPayDay = Math.min(28, int(f.salaryPayDay));
  if (Number(f.loanAmount) > 0 && f.loanStart) a.newLoan = { amount: Number(f.loanAmount).toFixed(2), annualRatePercent: String(Number(f.loanRate) || 0), months: Math.max(1, int(f.loanMonths)), startDate: f.loanStart };
  if (Number(f.capexAmount) > 0 && f.capexDate) a.newCapex = { amount: Number(f.capexAmount).toFixed(2), date: f.capexDate };
  return a;
}
function toForm(a: Assumptions): Form {
  const n = a.newLoan as { amount: string; annualRatePercent: string; months: number; startDate: string } | undefined;
  const c = a.newCapex as { amount: string; date: string } | undefined;
  return {
    ...BLANK, collectionDelayDays: String(a.collectionDelayDays ?? 0), paymentDelayDays: String(a.paymentDelayDays ?? 0), salesGrowthPct: String(a.salesGrowthPct ?? 0), gstShiftDays: String(a.gstShiftDays ?? 0),
    includeCommitments: a.includeCommitments !== false, overdueReceiptWeek: String(a.overdueReceiptWeek ?? 3), overduePaymentWeek: String(a.overduePaymentWeek ?? 2), salaryPayDay: a.salaryPayDay ? String(a.salaryPayDay) : "",
    loanAmount: n?.amount ?? "", loanRate: n?.annualRatePercent ?? "12", loanMonths: String(n?.months ?? 12), loanStart: n?.startDate ?? "", capexAmount: c?.amount ?? "", capexDate: c?.date ?? "",
  };
}

/**
 * The thirteen week cash view. The base case comes from the books; each what-if changes some assumptions and is worked out again, and several can be set
 * side by side. Saved what-ifs keep only their assumptions, so each is compared against today's books whenever it is opened.
 */
export function CashForecast({ canSave }: { canSave: boolean }) {
  const t = useTranslations();
  const format = useFormatter();
  const money = (v: string | number) => format.number(Number(v), { style: "currency", currency: "INR" });
  const [form, setForm] = useState<Form>({ ...BLANK, loanStart: todayIso(), capexDate: todayIso() });
  const [compare, setCompare] = useState<{ name: string; assumptions: Assumptions }[]>([]);
  const [run, setRun] = useState<Run | null>(null);
  const [saved, setSaved] = useState<Saved[]>([]);
  const [name, setName] = useState("");
  const [showing, setShowing] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const fail = useCallback((err: unknown) => setError(errorText(t, err, NS)), [t]);

  const load = useCallback(async (list: { name: string; assumptions: Assumptions }[]) => {
    setBusy(true); setError(null);
    try { setRun(await api<Run>("/forecast/cash-weeks", { body: { scenarios: list } })); } catch (err) { fail(err); } finally { setBusy(false); }
  }, [fail]);
  const loadSaved = useCallback(() => api<Saved[]>("/forecast/cash-scenarios").then(setSaved).catch(() => setSaved([])), []);
  useEffect(() => { void load([]); void loadSaved(); }, [load, loadSaved]);

  const set = (k: keyof Form, v: string | boolean) => setForm({ ...form, [k]: v });
  const add = (n: string, a: Assumptions) => {
    const list = [...compare.filter((c) => c.name !== n), { name: n, assumptions: a }].slice(-6);
    setCompare(list); setShowing(list.length); void load(list);
  };
  const remove = (n: string) => { const list = compare.filter((c) => c.name !== n); setCompare(list); setShowing(0); void load(list); };
  const nextName = () => name.trim() || `${t("cashForecast.whatIf")} ${compare.length + 1}`;
  const save = async () => {
    setBusy(true); setError(null); setNotice(null);
    try { await api("/forecast/cash-scenarios", { body: { name: name.trim(), assumptions: toAssumptions(form) } }); setNotice(t("cashForecast.savedNotice")); await loadSaved(); } catch (err) { fail(err); } finally { setBusy(false); }
  };
  const del = async (id: string) => { setBusy(true); try { await api(`/forecast/cash-scenarios/${id}`, { method: "DELETE" }); await loadSaved(); } catch (err) { fail(err); } finally { setBusy(false); } };
  const columns = run ? [{ name: t("cashForecast.base"), result: run.baseline as Result, versus: null as null | { lowestClosing: string; closing: string } }, ...run.scenarios.map((s) => ({ name: s.name, result: s as Result, versus: s.versusBase }))] : [];
  const detail = columns[showing] ?? columns[0];
  const num = (k: keyof Form, label: string, step = "1") => <Field label={label} htmlFor={`cf-${k}`}><Input id={`cf-${k}`} type="number" step={step} value={form[k] as string} onChange={(e) => set(k, e.target.value)} disabled={busy} /></Field>;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">{t("cashForecast.plan")}</p>
      {error ? <Alert>{error}</Alert> : null}
      {notice ? <p role="status" className="text-sm text-success">{notice}</p> : null}

      {run ? (
        <Card>
          <h2 className="mb-3 text-sm font-semibold">{t("cashForecast.basisTitle")}</h2>
          <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {BASIS_MONEY.map((k) => <div key={k} className="flex min-w-0 items-baseline justify-between gap-3 border-b border-rule py-1.5 text-sm"><dt>{t(`cashForecast.basis.${k}`)}</dt><dd className="num shrink-0">{money(run.basis[k] as string)}</dd></div>)}
            {BASIS_COSTS.filter((k) => Number(run.basis[k]) > 0).map((k) => <div key={k} className="flex min-w-0 items-baseline justify-between gap-3 border-b border-rule py-1.5 text-sm"><dt>{t(`cashForecast.basis.${k}`)}</dt><dd className="num shrink-0">{money(run.basis[k] as string)}</dd></div>)}
            {(["receivableDays", "payableDays"] as const).map((k) => <div key={k} className="flex min-w-0 items-baseline justify-between gap-3 border-b border-rule py-1.5 text-sm"><dt>{t(`cashForecast.basis.${k}`)}</dt><dd className="num shrink-0">{String(run.basis[k])}</dd></div>)}
          </dl>
          {Number(run.basis.payDay) > 0 ? <p className="mt-2 text-xs text-muted">{t(Number(run.basis.payDayObserved) ? "cashForecast.basis.payDayObserved" : "cashForecast.basis.payDayAssumed", { day: Number(run.basis.payDay) })}</p> : null}
        </Card>
      ) : <p className="text-sm text-muted">{t("cashForecast.loading")}</p>}

      <Card>
        <h2 className="mb-3 text-sm font-semibold">{t("cashForecast.whatIf")}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {num("collectionDelayDays", t("cashForecast.collectionDelayDays"))}{num("paymentDelayDays", t("cashForecast.paymentDelayDays"))}
          {num("salesGrowthPct", t("cashForecast.salesGrowthPct"), "0.1")}{num("gstShiftDays", t("cashForecast.gstShiftDays"))}
          {num("overdueReceiptWeek", t("cashForecast.overdueReceiptWeek"))}{num("overduePaymentWeek", t("cashForecast.overduePaymentWeek"))}
          {Number(run?.basis.payDay) > 0 ? <Field label={t("cashForecast.salaryPayDay")} htmlFor="cf-salaryPayDay" hint={t("cashForecast.salaryPayDayHint")}><Input id="cf-salaryPayDay" type="number" min={1} max={28} step={1} value={form.salaryPayDay} onChange={(e) => set("salaryPayDay", e.target.value)} disabled={busy} /></Field> : null}
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={form.includeCommitments} onChange={(e) => set("includeCommitments", e.target.checked)} disabled={busy} />{t("cashForecast.includeCommitments")}</label>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <fieldset className="rounded-lg border border-border p-3"><legend className="px-1 text-sm font-medium">{t("cashForecast.newLoan")}</legend>
            <div className="grid gap-3 sm:grid-cols-2">{num("loanAmount", t("cashForecast.loanAmount"), "0.01")}{num("loanRate", t("cashForecast.loanRate"), "0.01")}{num("loanMonths", t("cashForecast.loanMonths"))}
              <Field label={t("cashForecast.loanStart")} htmlFor="cf-loanStart"><Input id="cf-loanStart" type="date" value={form.loanStart} onChange={(e) => set("loanStart", e.target.value)} disabled={busy} /></Field></div>
          </fieldset>
          <fieldset className="rounded-lg border border-border p-3"><legend className="px-1 text-sm font-medium">{t("cashForecast.newCapex")}</legend>
            <div className="grid gap-3 sm:grid-cols-2">{num("capexAmount", t("cashForecast.capexAmount"), "0.01")}
              <Field label={t("cashForecast.capexDate")} htmlFor="cf-capexDate"><Input id="cf-capexDate" type="date" value={form.capexDate} onChange={(e) => set("capexDate", e.target.value)} disabled={busy} /></Field></div>
          </fieldset>
        </div>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <Field label={t("cashForecast.scenarioName")} htmlFor="cf-name"><Input id="cf-name" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} className="w-full sm:w-64" /></Field>
          <Button disabled={busy} onClick={() => add(nextName(), toAssumptions(form))}>{t("cashForecast.addToCompare")}</Button>
          {canSave ? <Button variant="outline" disabled={busy || !name.trim()} onClick={save}>{t("cashForecast.save")}</Button> : null}
          <Button variant="outline" disabled={busy} onClick={() => { setForm({ ...BLANK, loanStart: todayIso(), capexDate: todayIso() }); setCompare([]); setShowing(0); void load([]); }}>{t("cashForecast.clear")}</Button>
        </div>
      </Card>

      {run ? (
        <Card className="p-0">
          <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("cashForecast.compareTitle")}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-no-stack>
              <thead className="text-left text-muted"><tr className="border-b border-border"><th className="px-4 py-2 font-medium">{t("cashForecast.week")}</th>{columns.map((c, i) => <th key={c.name} className="px-4 py-2 text-right font-medium">{c.name}{i > 0 ? <button type="button" className="ml-2 text-xs text-primary hover:underline" onClick={() => remove(c.name)}>{t("cashForecast.remove")}</button> : null}</th>)}</tr></thead>
              <tbody>{run.baseline.weeks.map((w, i) => (
                <tr key={w.n} className="border-b border-rule"><td className="whitespace-nowrap px-4 py-1.5">{w.n} <span className="text-xs text-muted">{w.from}</span></td>{columns.map((c) => <td key={c.name} className={`num px-4 py-1.5 text-right ${Number(c.result.weeks[i]!.closing) < 0 ? "text-danger" : ""}`}>{money(c.result.weeks[i]!.closing)}</td>)}</tr>
              ))}</tbody>
              <tfoot><tr className="font-medium"><td className="px-4 py-2">{t("cashForecast.lowest")}</td>{columns.map((c) => <td key={c.name} className="px-4 py-2 text-right align-top"><span className={`num ${Number(c.result.summary.lowestClosing) < 0 ? "text-danger" : ""}`}>{t("cashForecast.lowestWeek", { amount: money(c.result.summary.lowestClosing), week: c.result.summary.lowestWeek })}</span>
                <div className="mt-1 font-normal">{c.result.summary.weeksBelowZero.length ? <Badge tone="danger">{t("cashForecast.belowZero", { count: c.result.summary.weeksBelowZero.length })}</Badge> : <Badge tone="success">{t("cashForecast.staysAbove")}</Badge>}</div>
                {c.versus ? <div className="mt-1 text-xs font-normal text-muted">{t("cashForecast.versusBase", { amount: money(c.versus.lowestClosing) })}</div> : null}</td>)}</tr>
                <tr><td className="px-4 py-2 text-muted">{t("cashForecast.ends")}</td>{columns.map((c) => <td key={c.name} className="num px-4 py-2 text-right">{money(c.result.summary.closing)}{c.versus ? <div className="text-xs text-muted">{t("cashForecast.versusBase", { amount: money(c.versus.closing) })}</div> : null}</td>)}</tr></tfoot>
            </table>
          </div>
        </Card>
      ) : null}

      {detail ? (
        <Card className="p-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-2"><h2 className="text-sm font-semibold">{t("cashForecast.detailTitle")}</h2>
            {columns.length > 1 ? <label className="ml-auto flex items-center gap-2 text-sm">{t("cashForecast.showWeeks")}<select value={showing} onChange={(e) => setShowing(Number(e.target.value))} className="rounded-md border border-border bg-surface px-2 py-1 text-sm">{columns.map((c, i) => <option key={c.name} value={i}>{c.name}</option>)}</select></label> : null}</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-no-stack>
              <thead className="text-left text-muted"><tr className="border-b border-border">{(["week", "customers", "suppliers", "costs", "payroll", "gst", "loansAndEquipment", "loanReceived", "net", "closing"] as const).map((k, i) => <th key={k} className={`px-3 py-2 font-medium ${i ? "text-right" : ""}`}>{t(`cashForecast.${k}`)}</th>)}</tr></thead>
              <tbody>{detail.result.weeks.map((w) => (
                <tr key={w.n} className="border-b border-rule"><td className="whitespace-nowrap px-3 py-1.5">{w.n} <span className="text-xs text-muted">{w.from}</span></td>
                  <td className="num px-3 py-1.5 text-right">{money(Number(w.receiptsExisting) + Number(w.receiptsNew))}</td><td className="num px-3 py-1.5 text-right">{money(Number(w.paymentsExisting) + Number(w.paymentsNew))}</td>
                  <td className="num px-3 py-1.5 text-right">{money(w.costs)}</td><td className="num px-3 py-1.5 text-right">{money(w.payroll)}</td><td className="num px-3 py-1.5 text-right">{money(w.gst)}</td><td className="num px-3 py-1.5 text-right">{money(Number(w.loans) + Number(w.capex))}</td>
                  <td className="num px-3 py-1.5 text-right">{money(w.loanProceeds)}</td><td className={`num px-3 py-1.5 text-right ${Number(w.net) < 0 ? "text-danger" : ""}`}>{money(w.net)}</td><td className={`num px-3 py-1.5 text-right font-medium ${Number(w.closing) < 0 ? "text-danger" : ""}`}>{money(w.closing)}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </Card>
      ) : null}

      <Card className="p-0">
        <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("cashForecast.saved")}</h2>
        {saved.length ? <ul>{saved.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule px-4 py-2 text-sm last:border-0"><span className="font-medium">{s.name}</span>{s.note ? <span className="text-muted">{s.note}</span> : null}
            <span className="ml-auto flex gap-3"><button type="button" className="text-primary hover:underline" disabled={busy} onClick={() => { setForm(toForm(s.assumptions)); add(s.name, s.assumptions); }}>{t("cashForecast.use")}</button>{canSave ? <button type="button" className="text-danger hover:underline" disabled={busy} onClick={() => del(s.id)}>{t("cashForecast.delete")}</button> : null}</span></li>
        ))}</ul> : <p className="px-4 py-6 text-center text-muted">{t("cashForecast.none")}</p>}
      </Card>
    </div>
  );
}
