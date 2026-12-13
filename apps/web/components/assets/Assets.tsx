"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { useDocumentFormShortcuts } from "@/components/shortcuts/useDocumentFormShortcuts";
import { GST_STATES, devanagari, gstRatesInForce } from "@varchasv/domain";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { localName, rupees, todayIso } from "@/lib/format";
import { downloadCsv } from "@/lib/csv";
import { StatusBadge } from "../StatusBadge";
import { Alert, Button, Card, Field, Input, Select } from "../ui";

export const ASSET_NS = ["assets.errors", "vouchers.errors"];
type Opt = { id: string; name: string; nameHi: string | null };
export interface AssetClass { id: string; name: string; nameHi: string | null; method: "slm" | "wdv"; lifeYears: string; residualPct: string; itBlock: string; itRate: string; archived: boolean }
export interface Preset { key: string; name: string; nameHi: string; lifeYears: number; itBlock: string; itRate: number }
const BLOCKS = ["building", "plant_machinery", "furniture", "computers", "intangibles"];

export function ClassesEditor({ classes, presets, canEdit }: { classes: AssetClass[]; presets: Preset[]; canEdit: boolean }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const unused = presets.filter((p) => !classes.some((c) => c.name === p.name));
  const [preset, setPreset] = useState(unused[0]?.key ?? "");
  const [error, setError] = useState<string | null>(null);
  const create = async (body: object) => {
    setError(null);
    try { await api("/assets/classes", { body }); router.refresh(); } catch (err) { setError(errorText(t, err, ASSET_NS)); }
  };
  return (
    <Card className="flex flex-col gap-4">
      <h2 className="font-semibold">{t("assets.classes.title")}</h2>
      {classes.length ? (
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th:last-child]:border-r-0 [&>th]:px-3">
            <th className="py-2 pr-3 font-medium">{t("assets.classes.name")}</th><th className="py-2 pr-3 font-medium">{t("assets.classes.method")}</th>
            <th className="py-2 pr-3 text-right font-medium">{t("assets.classes.life")}</th><th className="py-2 pr-3 text-right font-medium">{t("assets.classes.residual")}</th>
            <th className="py-2 pr-3 font-medium">{t("assets.classes.itBlock")}</th><th className="py-2 text-right font-medium">{t("assets.classes.itRate")}</th>
          </tr></thead>
          <tbody>
            {classes.map((c) => (
              <tr key={c.id} data-key={c.id} className="border-b border-rule last:border-0 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0 [&>td]:px-3">
                <td className="py-2 pr-3">{localName(c, locale)}</td><td className="py-2 pr-3">{t(`assets.classes.methods.${c.method}`)}</td>
                <td className="num py-2 pr-3 text-right">{Number(c.lifeYears)}</td><td className="num py-2 pr-3 text-right">{Number(c.residualPct)}%</td>
                <td className="py-2 pr-3">{t.has(`assets.classes.blocks.${c.itBlock}`) ? t(`assets.classes.blocks.${c.itBlock}`) : c.itBlock}</td><td className="num py-2 text-right">{Number(c.itRate)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      {canEdit ? (
        <>
          {unused.length ? (
            <div className="flex flex-wrap items-end gap-3">
              <Field label={t("assets.classes.presets")} htmlFor="ac-preset">
                <Select id="ac-preset" value={preset} onChange={(e) => setPreset(e.target.value)} className="w-72">
                  {unused.map((p) => <option key={p.key} value={p.key}>{devanagari(locale) ? p.nameHi : p.name} · {p.lifeYears} / {p.itRate}%</option>)}
                </Select>
              </Field>
              <Button variant="outline" onClick={() => create({ preset })} disabled={!preset}><Plus className="size-4" aria-hidden />{t("assets.classes.add")}</Button>
            </div>
          ) : null}
          <details>
            <summary className="cursor-pointer text-sm text-primary">{t("assets.classes.custom")}</summary>
            <form className="mt-3 grid gap-3 md:grid-cols-3 xl:grid-cols-6" onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              void create({ name: f.get("name"), method: f.get("method"), lifeYears: f.get("life"), residualPct: f.get("residual") || "5", itBlock: f.get("block"), itRate: f.get("rate") });
            }}>
              <Field label={t("assets.classes.name")} htmlFor="ac-name"><Input id="ac-name" name="name" required minLength={2} maxLength={60} /></Field>
              <Field label={t("assets.classes.method")} htmlFor="ac-method"><Select id="ac-method" name="method">{(["slm", "wdv"] as const).map((m) => <option key={m} value={m}>{t(`assets.classes.methods.${m}`)}</option>)}</Select></Field>
              <Field label={t("assets.classes.life")} htmlFor="ac-life"><Input id="ac-life" name="life" required inputMode="decimal" className="num" /></Field>
              <Field label={t("assets.classes.residual")} htmlFor="ac-res"><Input id="ac-res" name="residual" defaultValue="5" inputMode="decimal" className="num" /></Field>
              <Field label={t("assets.classes.itBlock")} htmlFor="ac-block"><Select id="ac-block" name="block">{BLOCKS.map((b) => <option key={b} value={b}>{t(`assets.classes.blocks.${b}`)}</option>)}</Select></Field>
              <Field label={t("assets.classes.itRate")} htmlFor="ac-rate"><Input id="ac-rate" name="rate" required inputMode="decimal" className="num" /></Field>
              <div className="md:col-span-3 xl:col-span-6"><Button type="submit" variant="outline">{t("assets.classes.add")}</Button></div>
            </form>
          </details>
        </>
      ) : null}
      {error ? <Alert>{error}</Alert> : null}
    </Card>
  );
}

export function AssetForm({ classes, suppliers, cashBank, employees }: { classes: AssetClass[]; suppliers: Opt[]; cashBank: Opt[]; employees: { id: string; code: string; name: string }[] }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [acquisition, setAcq] = useState<"supplier" | "paid" | "opening">("supplier");
  const [gstRate, setGstRate] = useState("0");
  const [itcTreatment, setItcTreatment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useDocumentFormShortcuts({ formRef });
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim() || undefined;
    setBusy(true);
    setError(null);
    try {
      const a = await api<{ id: string }>("/assets", {
        body: {
          classId: s("classId"), name: s("name"), purchaseDate: s("purchaseDate"), putToUseOn: s("putToUseOn"), cost: s("cost"), acquisition,
          accountId: acquisition === "opening" ? undefined : s("accountId"), gstRate: acquisition === "opening" ? undefined : s("gstRate"),
          itcTreatment: acquisition === "opening" ? undefined : s("itcTreatment"), itcReason: acquisition === "opening" ? undefined : s("itcReason"), itcEvidence: acquisition === "opening" ? undefined : s("itcEvidence"),
          supplierGstin: s("supplierGstin"), openingAccumulated: acquisition === "opening" ? s("openingAccumulated") : undefined,
          location: s("location"), serialNo: s("serialNo"), custodianId: s("custodianId"), invoiceRef: s("invoiceRef"), notes: s("notes"),
        },
      });
      router.push(`/assets/${a.id}`);
    } catch (err) { setError(errorText(t, err, ASSET_NS)); setBusy(false); }
  }
  return (
    <Card>
      <form ref={formRef} onSubmit={save} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="md:col-span-2"><Field label={t("assets.register.name")} htmlFor="as-name"><Input id="as-name" name="name" required minLength={2} maxLength={120} autoFocus /></Field></div>
        <Field label={t("assets.register.class")} htmlFor="as-class">
          <Select id="as-class" name="classId" required>{classes.filter((c) => !c.archived).map((c) => <option key={c.id} value={c.id}>{localName(c, locale)}</option>)}</Select>
        </Field>
        <Field label={t("assets.register.cost")} htmlFor="as-cost"><Input id="as-cost" name="cost" required inputMode="decimal" className="num" /></Field>
        <Field label={t("assets.register.purchased")} htmlFor="as-pd"><Input id="as-pd" name="purchaseDate" type="date" defaultValue={todayIso()} required /></Field>
        <Field label={t("assets.register.putToUse")} htmlFor="as-pu"><Input id="as-pu" name="putToUseOn" type="date" /></Field>
        <div className="md:col-span-2">
          <Field label={t("assets.form.acquisition")} htmlFor="as-acq">
            <Select id="as-acq" value={acquisition} onChange={(e) => setAcq(e.target.value as typeof acquisition)}>
              {(["supplier", "paid", "opening"] as const).map((a) => <option key={a} value={a}>{t(`assets.form.acquisitions.${a}`)}</option>)}
            </Select>
          </Field>
        </div>
        {acquisition === "opening" ? (
          <Field label={t("assets.form.openingAccumulated")} htmlFor="as-oa"><Input id="as-oa" name="openingAccumulated" inputMode="decimal" className="num" /></Field>
        ) : (
          <>
            <Field label={acquisition === "supplier" ? t("assets.form.supplier") : t("assets.form.paidFrom")} htmlFor="as-acct">
              <Select id="as-acct" name="accountId" required>
                <option value="">-</option>
                {(acquisition === "supplier" ? suppliers : cashBank).map((a) => <option key={a.id} value={a.id}>{localName(a, locale)}</option>)}
              </Select>
            </Field>
            <Field label={t("assets.form.gstRate")} htmlFor="as-gst"><Select id="as-gst" name="gstRate" value={gstRate} onChange={e=>setGstRate(e.target.value)}>{gstRatesInForce().map((r) => <option key={r} value={r}>{r}%</option>)}</Select></Field>
            <Field label={t("assets.form.supplierGstin")} htmlFor="as-sg"><Input id="as-sg" name="supplierGstin" maxLength={15} className="font-mono uppercase" /></Field>
            <Field label={t("assets.form.invoiceRef")} htmlFor="as-ref"><Input id="as-ref" name="invoiceRef" maxLength={40} /></Field>
            <Field label={t("assets.form.itcTreatment")} htmlFor="as-itc"><Select id="as-itc" name="itcTreatment" required={Number(gstRate) > 0} disabled={!(Number(gstRate) > 0)} value={itcTreatment} onChange={(e) => setItcTreatment(e.target.value)}><option value="">{t("assets.form.itcChoose")}</option>{(["capitalise", "eligible"] as const).map((k) => <option key={k} value={k}>{t(`assets.form.itcTreatments.${k}`)}</option>)}</Select></Field>
            <Field label={t("assets.form.itcReason")} htmlFor="as-itc-reason"><Input id="as-itc-reason" name="itcReason" required={Number(gstRate) > 0} disabled={!(Number(gstRate) > 0)} maxLength={500} /></Field>
            <Field label={t("assets.form.itcEvidence")} htmlFor="as-itc-evidence"><Input id="as-itc-evidence" name="itcEvidence" required={Number(gstRate) > 0} disabled={!(Number(gstRate) > 0)} maxLength={300} /></Field>
            <p className="text-sm text-muted md:col-span-2 xl:col-span-4">{t("assets.form.itcHint")}</p>
          </>
        )}
        <Field label={t("assets.register.location")} htmlFor="as-loc"><Input id="as-loc" name="location" maxLength={80} /></Field>
        <Field label={t("assets.register.serialNo")} htmlFor="as-sn"><Input id="as-sn" name="serialNo" maxLength={60} /></Field>
        <Field label={t("assets.register.custodian")} htmlFor="as-cust">
          <Select id="as-cust" name="custodianId"><option value="">-</option>{employees.map((e) => <option key={e.id} value={e.id}>{e.code} {e.name}</option>)}</Select>
        </Field>
        <div className="md:col-span-2 xl:col-span-4"><Field label={t("assets.form.notes")} htmlFor="as-notes"><Input id="as-notes" name="notes" maxLength={500} /></Field></div>
        {error ? <div className="md:col-span-2 xl:col-span-4"><Alert>{error}</Alert></div> : null}
        <div className="md:col-span-2 xl:col-span-4"><Button type="submit" loading={busy} disabled={busy || !classes.length}>{t("assets.form.save")}</Button></div>
      </form>
    </Card>
  );
}

export function DisposeForm({ id, receivers, homeState, gstRate }: { id: string; receivers: Opt[]; homeState: string; gstRate: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState<Record<string, string | undefined> | null>(null);
  const [result, setResult] = useState<{ profit: string; s186: { additional: string } | null } | null>(null);
  const rates = gstRatesInForce();
  const confirming = pending !== null;
  // Ctrl+S asks for the sale like the button does; Esc steps back from the question (the Back button is data-cancel).
  useDocumentFormShortcuts({ formRef });
  function ask(form: HTMLFormElement) {
    // Read the fields before the question disables them: a disabled field is left out of FormData.
    const f = new FormData(form);
    const s = (k: string) => String(f.get(k) ?? "").trim() || undefined;
    setError(null);
    setPending({ date: s("date"), saleValue: s("saleValue") ?? "0", accountId: s("accountId"), gstRate: s("gstRate"), buyerStateCode: s("buyerState"), buyerGstin: s("buyerGstin")?.toUpperCase(), hsn: s("hsn") });
  }
  async function record() {
    if (!pending) return;
    setBusy(true);
    try {
      setResult(await api(`/assets/${id}/dispose`, { body: pending }));
      setPending(null);
      router.refresh();
    } catch (err) { setError(errorText(t, err, ASSET_NS)); setPending(null); }
    setBusy(false);
  }
  return (
    <Card>
      <h2 className="mb-3 font-semibold">{t("assets.detail.dispose")}</h2>
      {/* The sale posts a voucher and closes the asset, so the first press (or Enter) only asks; the second records it. */}
      <form ref={formRef} className="grid gap-4 md:grid-cols-3 xl:grid-cols-6" onSubmit={(e) => { e.preventDefault(); if (!busy && !confirming) ask(e.currentTarget); }}>
        <fieldset disabled={confirming || busy} className="contents">
          <Field label={t("assets.detail.disposeDate")} htmlFor="ds-date"><Input id="ds-date" name="date" type="date" defaultValue={todayIso()} required /></Field>
          <Field label={t("assets.detail.saleValue")} htmlFor="ds-val"><Input id="ds-val" name="saleValue" defaultValue="0" inputMode="decimal" pattern="[0-9]+(\.[0-9]{1,2})?" className="num" required /></Field>
          <Field label={t("assets.detail.receivedIn")} htmlFor="ds-acct">
            <Select id="ds-acct" name="accountId"><option value="">-</option>{receivers.map((a) => <option key={a.id} value={a.id}>{localName(a, locale)}</option>)}</Select>
          </Field>
          <Field label={t("assets.detail.saleGst")} htmlFor="ds-gst"><Select id="ds-gst" name="gstRate" defaultValue={rates.includes(gstRate) ? gstRate : "0"}>{rates.map((r) => <option key={r} value={r}>{r}%</option>)}</Select></Field>
          <Field label={t("assets.detail.buyerGstin")} htmlFor="ds-gstin"><Input id="ds-gstin" name="buyerGstin" maxLength={15} className="font-mono uppercase" /></Field>
          <Field label={t("assets.detail.buyerState")} htmlFor="ds-st">
            <Select id="ds-st" name="buyerState" defaultValue={homeState}>{GST_STATES.map((s) => <option key={s.code} value={s.code}>{s.code} · {devanagari(locale) ? s.nameHi : s.name}</option>)}</Select>
          </Field>
          <Field label={t("assets.detail.hsn")} htmlFor="ds-hsn"><Input id="ds-hsn" name="hsn" inputMode="numeric" pattern="[0-9]{4,8}" maxLength={8} className="num" /></Field>
          <div className="flex items-end"><Button type="submit" variant="outline">{t("assets.detail.disposeButton")}</Button></div>
        </fieldset>
        {confirming ? (
          <div role="alertdialog" aria-labelledby="ds-confirm-title" className="flex flex-wrap items-center gap-3 border-t border-rule pt-3 md:col-span-3 xl:col-span-6">
            <p className="text-sm"><span id="ds-confirm-title" className="font-semibold">{t("assets.detail.confirmTitle")}</span> {t("assets.detail.confirmText")}</p>
            <Button type="button" variant="danger" loading={busy} disabled={busy} autoFocus onClick={record}>{t("assets.detail.confirm")}</Button>
            <Button type="button" variant="ghost" data-cancel disabled={busy} onClick={() => setPending(null)}>{t("assets.detail.back")}</Button>
          </div>
        ) : null}
        {result ? <p className="text-sm md:col-span-3 xl:col-span-6">{Number(result.profit) >= 0 ? t("assets.detail.profit") : t("assets.detail.loss")}: <span className="num font-semibold">{rupees(Math.abs(Number(result.profit)))}</span>{result.s186 && Number(result.s186.additional) > 0 ? <> {t("assets.detail.s186Short", { extra: rupees(result.s186.additional) })}</> : null}</p> : null}
        {error ? <div className="md:col-span-3 xl:col-span-6"><Alert>{error}</Alert></div> : null}
      </form>
    </Card>
  );
}

export function DepreciationRunner() {
  const t = useTranslations();
  const format = useFormatter();
  const router = useRouter();
  const today = todayIso();
  const fyStart = today.slice(5) >= "04-01" ? `${today.slice(0, 4)}-04-01` : `${Number(today.slice(0, 4)) - 1}-04-01`;
  const [from, setFrom] = useState(fyStart);
  const [to, setTo] = useState(today);
  const [preview, setPreview] = useState<{ total: string; lines: { assetId: string; code: string; name: string; className: string; from: string; amount: string; days: number }[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const day = (iso: string) => format.dateTime(new Date(`${iso}T00:00:00`), { dateStyle: "medium" });
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <Field label={t("assets.depreciation.from")} htmlFor="dp-from"><Input id="dp-from" type="date" value={from} onChange={(e) => { setFrom(e.target.value); setPreview(null); }} /></Field>
        <Field label={t("assets.depreciation.to")} htmlFor="dp-to"><Input id="dp-to" type="date" value={to} onChange={(e) => { setTo(e.target.value); setPreview(null); }} /></Field>
        <Button variant="outline" onClick={async () => {
          setError(null);
          try { setPreview(await api(`/assets/depreciation/preview?from=${from}&to=${to}`)); } catch (err) { setError(errorText(t, err, ASSET_NS)); }
        }}>{t("assets.depreciation.preview")}</Button>
      </div>
      {preview ? (
        preview.lines.length ? (
          <>
            <table className="w-full text-sm">
              <tbody>
                {preview.lines.map((l) => (
                  <tr key={l.assetId} data-key={l.assetId} className="border-b border-rule [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0 [&>td]:px-3">
                    <td className="py-1.5 pr-3 font-mono text-xs">{l.code}</td><td className="py-1.5 pr-3">{l.name}<span className="block text-xs text-muted">{l.className}</span></td>
                    <td className="py-1.5 pr-3 text-muted">{day(l.from)} · {l.days}</td><td className="num py-1.5 text-right">{rupees(l.amount)}</td>
                  </tr>
                ))}
                <tr className="border-t border-border [&>td]:px-3"><td colSpan={3} className="py-2 font-semibold">{t("assets.depreciation.total")}</td><td className="num py-2 text-right font-semibold">{rupees(preview.total)}</td></tr>
              </tbody>
            </table>
            <div><Button onClick={async () => {
              setError(null);
              try { await api("/assets/depreciation", { body: { from, to } }); setPreview(null); router.refresh(); } catch (err) { setError(errorText(t, err, ASSET_NS)); }
            }}>{t("assets.depreciation.post")}</Button></div>
          </>
        ) : <p className="text-sm text-muted">{t("assets.depreciation.none")}</p>
      ) : null}
      {error ? <Alert>{error}</Alert> : null}
    </Card>
  );
}

export function BlockOpening({ fy, blocks }: { fy: string; blocks: { block: string; rate: string }[] }) {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  return (
    <Card className="flex flex-col gap-3">
      <h2 className="font-semibold">{t("assets.it.openingTitle")}</h2>
      <p className="text-sm text-muted">{t("assets.it.openingHint")}</p>
      <form className="flex flex-wrap items-end gap-3" onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const [block, rate] = String(f.get("block")).split("|");
        setError(null);
        try { await api("/assets/income-tax/openings", { method: "PUT", body: { fy, block, rate, openingWdv: String(f.get("wdv") || "0") } }); router.refresh(); } catch (err) { setError(errorText(t, err, ASSET_NS)); }
      }}>
        <Field label={t("assets.it.block")} htmlFor="bo-b">
          <Select id="bo-b" name="block" className="w-64">
            {blocks.map((b) => <option key={`${b.block}|${b.rate}`} value={`${b.block}|${b.rate}`}>{t.has(`assets.classes.blocks.${b.block}`) ? t(`assets.classes.blocks.${b.block}`) : b.block} · {Number(b.rate)}%</option>)}
          </Select>
        </Field>
        <Field label={t("assets.it.opening")} htmlFor="bo-w"><Input id="bo-w" name="wdv" inputMode="decimal" className="num w-40" required /></Field>
        <Button type="submit" variant="outline" disabled={!blocks.length}>{t("assets.it.save")}</Button>
      </form>
      {error ? <Alert>{error}</Alert> : null}
    </Card>
  );
}

export interface RegisterRow { id: string; code: string; name: string; className: string; purchaseDate: string; cost: string; accumulated: string; bookValue: string; status: string; location: string | null; custodian: string | null }

/** The asset register: search, a status filter and a CSV export of what is shown. Totals add paise, so they never drift from the rows. */
export function AssetRegister({ assets }: { assets: RegisterRow[] }) {
  const t = useTranslations();
  const format = useFormatter();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | "active" | "disposed">("all");
  const needle = q.trim().toLowerCase();
  const shown = assets.filter((a) => (status === "all" || a.status === status) && (!needle || [a.code, a.name, a.className, a.location ?? "", a.custodian ?? ""].some((v) => v.toLowerCase().includes(needle))));
  const paise = (v: string) => Math.round(Number(v) * 100);
  const total = (k: "cost" | "accumulated" | "bookValue") => shown.filter((a) => a.status === "active").reduce((s, a) => s + paise(a[k]), 0) / 100;
  const day = (iso: string) => format.dateTime(new Date(`${iso}T00:00:00`), { dateStyle: "medium" });
  const exportCsv = () => downloadCsv("fixed-assets", [
    [t("assets.register.code"), t("assets.register.name"), t("assets.register.class"), t("assets.register.location"), t("assets.register.purchased"), t("assets.register.cost"), t("assets.register.accumulated"), t("assets.register.bookValue"), t("assets.register.status")],
    ...shown.map((a) => [a.code, a.name, a.className, a.location, a.purchaseDate, a.cost, a.accumulated, a.bookValue, t(`assets.register.statuses.${a.status}`)]),
  ]);
  const cell = "px-3 py-2";
  return (
    <Card className="p-0">
      <div className="flex flex-wrap items-end gap-3 border-b border-border px-3 py-3">
        <Field label={t("assets.register.search")} htmlFor="ar-q"><Input id="ar-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} className="w-72" /></Field>
        <Field label={t("assets.register.filterStatus")} htmlFor="ar-st">
          <Select id="ar-st" value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
            <option value="all">{t("assets.register.all")}</option>
            {(["active", "disposed"] as const).map((s) => <option key={s} value={s}>{t(`assets.register.statuses.${s}`)}</option>)}
          </Select>
        </Field>
        <Button variant="outline" onClick={exportCsv} disabled={!shown.length}>{t("assets.register.export")}</Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-sm">
          <thead><tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th:last-child]:border-r-0">
            <th className={cell}>{t("assets.register.code")}</th>
            <th className={cell}>{t("assets.register.name")}</th>
            <th className={cell}>{t("assets.register.purchased")}</th>
            <th className={`${cell} text-right`}>{t("assets.register.cost")}</th>
            <th className={`${cell} text-right`}>{t("assets.register.accumulated")}</th>
            <th className={`${cell} text-right`}>{t("assets.register.bookValue")}</th>
            <th className={cell}>{t("assets.register.status")}</th>
          </tr></thead>
          <tbody>
            {shown.map((a) => (
              <tr key={a.id} data-key={a.id} className="border-b border-rule hover:bg-surface-2/60 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                <td className={`${cell} font-mono text-xs`}>{a.code}</td>
                <td className={cell}><Link href={`/assets/${a.id}`} className="font-medium text-primary hover:underline">{a.name}</Link>
                  <span className="block text-xs text-muted">{[a.className, a.location, a.custodian].filter(Boolean).join(" · ")}</span></td>
                <td className={`${cell} whitespace-nowrap`}>{day(a.purchaseDate)}</td>
                <td className={`num ${cell} text-right`}>{rupees(a.cost)}</td>
                <td className={`num ${cell} text-right`}>{rupees(a.accumulated)}</td>
                <td className={`num ${cell} text-right font-medium`}>{rupees(a.bookValue)}</td>
                <td className={cell}><StatusBadge status={a.status === "active" ? "open" : "closed"} label={t(`assets.register.statuses.${a.status}`)} /></td>
              </tr>
            ))}
            {shown.length ? (
              <tr className="border-t border-border font-semibold"><td colSpan={3} className={cell}>{t("assets.register.totalActive")}</td><td className={`num ${cell} text-right`}>{rupees(total("cost"))}</td><td className={`num ${cell} text-right`}>{rupees(total("accumulated"))}</td><td className={`num ${cell} text-right`}>{rupees(total("bookValue"))}</td><td /></tr>
            ) : <tr><td colSpan={7} className="px-5 py-10 text-center text-muted">{t(assets.length ? "assets.register.noMatch" : "assets.register.none")}</td></tr>}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
