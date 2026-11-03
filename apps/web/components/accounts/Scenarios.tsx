"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Button, Card, Field, Input } from "../ui";

type Ranged = [string, string, string];
interface Draft { id: number; kind: string; values: Record<string, Ranged> }
interface Case { sales: string; grossMargin: string; operatingCost: string; interest: string; profit: string; capex: string; workingCapital: string; cashChange: string; closingCash: string }
interface Result { baseline: Case; cases: { worst: Case; expected: Case; best: Case } }
interface Baseline { from: string; to: string; sales: string; costOfGoods: string; operatingCost: string; cash: string; receivableDays: number; payableDays: number; stockDays: number }
interface Saved { id: string; name: string; note: string | null; createdAt: string; adjustments: unknown[]; result: Result }

/** The fields each kind of change asks for, with what an owner is unsure of shown as worst, expected and best. */
const FIELDS: Record<string, string[]> = {
  hire: ["count", "monthlyCost", "startMonth", "yearlySalesPerHire"],
  store: ["capex", "monthlyRent", "monthlyStaff", "monthlySales", "rampMonths", "startMonth"],
  price: ["changePct", "volumeChangePct"],
  discount: ["extraDiscountPct", "volumeUpliftPct"],
  supplier: ["costChangePct"],
  credit: ["receivableDaysChange", "payableDaysChange"],
  loan: ["amount", "ratePct", "tenureMonths", "startMonth", "capexSpend"],
  demand: ["salesChangePct"],
  stock: ["stockDaysChange"],
};
const KINDS = Object.keys(FIELDS);
const CASES = ["worst", "expected", "best"] as const;
const NS = ["scen.errors"];
let nextId = 1;

const toAdjustment = (d: Draft) => ({ kind: d.kind, ...Object.fromEntries(Object.entries(d.values).map(([k, v]) => [k, v.map((x) => Number(x) || 0) as [number, number, number]])) });

/** What-if planning: pick changes, give each a worst, expected and best value, and see the year ahead as a range. */
export function Scenarios() {
  const t = useTranslations();
  const format = useFormatter();
  const [base, setBase] = useState<Baseline | null>(null);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [saved, setSaved] = useState<Saved[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const money = (v: string) => format.number(Number(v), { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const fail = useCallback((err: unknown) => setError(errorText(t, err, NS)), [t]);
  const loadSaved = useCallback(() => { api<Saved[]>("/scenarios").then(setSaved).catch(fail); }, [fail]);
  useEffect(() => { api<Baseline>("/scenarios/baseline").then(setBase).catch(fail); loadSaved(); }, [fail, loadSaved]);

  const add = (kind: string) => { setDrafts((d) => [...d, { id: nextId++, kind, values: Object.fromEntries(FIELDS[kind]!.map((f) => [f, ["0", "0", "0"] as Ranged])) }]); setResult(null); };
  const setValue = (id: number, field: string, i: number, v: string) => { setDrafts((d) => d.map((x) => (x.id === id ? { ...x, values: { ...x.values, [field]: x.values[field]!.map((y, j) => (j === i ? v : y)) as Ranged } } : x))); setResult(null); };
  const run = async () => { setBusy(true); setError(null); try { setResult(await api<Result>("/scenarios/preview", { method: "POST", body: { adjustments: drafts.map(toAdjustment) } })); } catch (err) { fail(err); } finally { setBusy(false); } };
  const save = async () => { setBusy(true); setError(null); try { await api("/scenarios", { method: "POST", body: { name, adjustments: drafts.map(toAdjustment) } }); setName(""); loadSaved(); } catch (err) { fail(err); } finally { setBusy(false); } };
  const remove = async (id: string) => { setBusy(true); try { await api(`/scenarios/${id}`, { method: "DELETE" }); loadSaved(); } catch (err) { fail(err); } finally { setBusy(false); } };

  const ROWS: { key: keyof Case; strong?: boolean }[] = [{ key: "sales" }, { key: "grossMargin" }, { key: "operatingCost" }, { key: "interest" }, { key: "profit", strong: true }, { key: "capex" }, { key: "workingCapital" }, { key: "cashChange" }, { key: "closingCash", strong: true }];
  const table = (r: Result) => (
    <table className="w-full text-sm">
      <thead className="text-left text-xs text-muted"><tr className="border-y border-rule"><th className="px-4 py-1.5 font-medium" /><th className="px-4 py-1.5 text-right font-medium">{t("scen.now")}</th>{CASES.map((c) => <th key={c} className="px-4 py-1.5 text-right font-medium">{t(`scen.${c}`)}</th>)}</tr></thead>
      <tbody>{ROWS.map((row) => (
        <tr key={row.key} className="border-b border-rule last:border-0">
          <td className={`px-4 py-1.5 ${row.strong ? "font-medium" : ""}`}>{t(`scen.rows.${row.key}`)}</td>
          {[r.baseline, r.cases.worst, r.cases.expected, r.cases.best].map((c, i) => <td key={i} className={`num px-4 py-1.5 text-right ${row.strong ? "font-medium" : ""} ${Number(c[row.key]) < 0 && ["profit", "cashChange", "closingCash"].includes(row.key) ? "text-danger" : ""}`}>{money(c[row.key])}</td>)}
        </tr>
      ))}</tbody>
    </table>
  );

  return (
    <div className="flex flex-col gap-4">
      {error ? <Alert>{error}</Alert> : null}
      {base ? (
        <Card className="p-4">
          <p className="text-sm text-muted">{t("scen.baselineHelp", { from: base.from, to: base.to })}</p>
          <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-4">
            {([["sales", money(base.sales)], ["costOfGoods", money(base.costOfGoods)], ["operatingCost", money(base.operatingCost)], ["cash", money(base.cash)], ["receivableDays", String(base.receivableDays)], ["payableDays", String(base.payableDays)], ["stockDays", String(base.stockDays)]] as const).map(([k, v]) => (
              <div key={k}><dt className="text-xs text-muted">{t(`scen.base.${k}`)}</dt><dd className="num font-medium">{v}</dd></div>
            ))}
          </dl>
        </Card>
      ) : null}

      <Card className="p-4">
        <p className="mb-2 text-sm font-medium">{t("scen.addChange")}</p>
        <div className="flex flex-wrap gap-2">{KINDS.map((k) => <Button key={k} type="button" variant="outline" onClick={() => add(k)}>{t(`scen.kinds.${k}`)}</Button>)}</div>
        {drafts.length === 0 ? <p className="mt-3 text-sm text-muted">{t("scen.empty")}</p> : null}
        <div className="mt-3 flex flex-col gap-3">
          {drafts.map((d) => (
            <div key={d.id} className="rounded-lg border border-border p-3">
              <div className="mb-2 flex items-center justify-between"><span className="text-sm font-medium">{t(`scen.kinds.${d.kind}`)}</span><button type="button" className="text-xs text-danger" onClick={() => { setDrafts((x) => x.filter((y) => y.id !== d.id)); setResult(null); }}>{t("scen.removeChange")}</button></div>
              <div className="grid gap-2">
                <div className="grid grid-cols-[1fr_repeat(3,6rem)] items-end gap-2 text-xs text-muted"><span />{CASES.map((c) => <span key={c}>{t(`scen.${c}`)}</span>)}</div>
                {FIELDS[d.kind]!.map((f) => (
                  <div key={f} className="grid grid-cols-[1fr_repeat(3,6rem)] items-center gap-2">
                    <span className="text-sm">{t(`scen.fields.${f}`)}</span>
                    {CASES.map((c, i) => <Input key={c} type="number" inputMode="decimal" aria-label={`${t(`scen.fields.${f}`)} ${t(`scen.${c}`)}`} value={d.values[f]![i]} onChange={(e) => setValue(d.id, f, i, e.target.value)} />)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <Button type="button" disabled={busy || drafts.length === 0} onClick={run}>{t("scen.run")}</Button>
          <Field label={t("scen.name")}><Input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} /></Field>
          <Button type="button" variant="outline" disabled={busy || drafts.length === 0 || name.trim().length < 2} onClick={save}>{t("scen.save")}</Button>
        </div>
      </Card>

      {result ? <Card className="p-0">{table(result)}</Card> : null}

      {saved.length ? (
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium">{t("scen.saved")}</h2>
          {saved.map((s) => (
            <Card key={s.id} className="p-0">
              <div className="flex items-center justify-between px-4 py-2"><div><span className="font-medium">{s.name}</span> <span className="text-xs text-muted">{new Date(s.createdAt).toLocaleDateString("en-IN")}</span></div><button type="button" className="text-xs text-danger" disabled={busy} onClick={() => remove(s.id)}>{t("scen.delete")}</button></div>
              {table(s.result)}
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}
