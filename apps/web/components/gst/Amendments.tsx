"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { GST_RATES, GST_STATES, dec, money, type AmendmentKind, type Gstr1aCorrection } from "@varchasv/domain";
import { api, ApiError } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees } from "@/lib/format";
import { Alert, Button, Card, Field, Input, Select } from "../ui";

export interface Amendment {
  id: string; kind: AmendmentKind; ctin: string | null; originalNumber: string | null; originalDate: string | null; originalPeriod: string | null;
  number: string | null; docDate: string | null; noteType: string | null; pos: string; intra: boolean; value: string; reason: string;
  lines: { rate: string; taxable: string; igst: string; cgst: string; sgst: string; cess: string }[];
}
const KIND_LABEL: Record<AmendmentKind, string> = { b2b: "B2B invoice", cdn: "Registered credit/debit note", b2cs: "B2C summary", b2cl: "B2C large invoice", exp: "Export invoice", cdnu: "Unregistered credit/debit note" };
const typeOptions = (kind: AmendmentKind) => kind === "exp" ? [["WPAY", "Export with payment"], ["WOPAY", "Export without payment"]] : kind === "cdnu" ? [["B2CL", "B2C large"], ["WPAY", "Export with payment"], ["WOPAY", "Export without payment"]] : kind === "b2b" || kind === "cdn" ? [["R", "Regular"], ["SEWP", "SEZ with payment"], ["SEWOP", "SEZ without payment"]] : [["R", "Regular"]];

/**
 * Corrections to supplies reported in an earlier GSTR-1. Each is reported in this period's return, in the B2BA, CDNRA or
 * B2CSA table, against the original it replaces. The tax is worked from the rate so the heads cannot disagree with it.
 */
export function Amendments({ period, rows, canEdit, locked }: { period: string; rows: Amendment[]; canEdit: boolean; locked: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<AmendmentKind>("b2b");
  const [intra, setIntra] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    setBusy(true); setError(null);
    try {
      if (!/^\d+(?:\.\d{1,2})?$/.test(s("taxable")) || !/^\d+(?:\.\d{1,2})?$/.test(s("cess") || "0")) throw new Error("amount");
      const rate = s("rate"), taxable = money(s("taxable")), invoiceType = s("invoiceType");
      const tax = ["SEWOP", "WOPAY"].includes(invoiceType) ? dec(0) : dec(taxable).times(rate).div(100).toDecimalPlaces(2), half = tax.div(2).toDecimalPlaces(2);
      await api("/gst/amendments", { body: {
        kind, period, reason: s("reason"), pos: s("pos"), intra, invoiceType, reverseCharge: s("reverseCharge") === "Y",
        originalPeriod: s("originalPeriod"),
        ...(kind !== "b2cs" ? { ctin: s("ctin"), originalNumber: s("originalNumber"), originalDate: s("originalDate"), number: s("number"), docDate: s("docDate") } : {}),
        ...(kind === "cdn" || kind === "cdnu" ? { noteType: s("noteType") || "C" } : {}),
        lines: [{ rate, taxable, igst: intra ? "0" : money(tax), cgst: intra ? money(half) : "0", sgst: intra ? money(tax.minus(half)) : "0", cess: money(s("cess") || "0") }],
      } });
      setOpen(false); router.refresh();
    } catch (err) { setError(err instanceof ApiError && !t.has(`gstamend.errors.${err.code}`) ? oneAError(err) : errorText(t, err, ["gstamend.errors"])); } finally { setBusy(false); }
  }
  async function remove(id: string) {
    setBusy(true); setError(null);
    try { await api(`/gst/amendments/${id}`, { method: "DELETE" }); router.refresh(); } catch (err) { setError(err instanceof ApiError && !t.has(`gstamend.errors.${err.code}`) ? oneAError(err) : errorText(t, err, ["gstamend.errors"])); } finally { setBusy(false); }
  }

  return (
    <Card id="amendments" className="scroll-mt-32 overflow-hidden p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <h2 className="font-semibold">{t("gstamend.title")}</h2>
          <p className="mt-0.5 text-sm text-muted">{t("gstamend.help")}</p>
        </div>
        {canEdit && !locked ? <Button variant="outline" onClick={() => setOpen((v) => !v)}>{open ? t("common.cancel") : t("gstamend.add")}</Button> : null}
      </div>
      {error ? <div className="px-4 pt-3"><Alert>{error}</Alert></div> : null}
      {open ? (
        <form onSubmit={add} className="grid gap-3 border-b border-border bg-surface-3 px-4 py-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label={t("gstamend.kind")} htmlFor="am-kind">
            <Select id="am-kind" value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}>
              {Object.entries(KIND_LABEL).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </Select>
          </Field>
          {kind !== "b2cs" ? (
            <>
              {kind === "b2b" || kind === "cdn" ? <Field label={t("auth.gstin")} htmlFor="am-ctin"><Input id="am-ctin" name="ctin" maxLength={15} required className="uppercase" /></Field> : null}
              {kind === "cdn" || kind === "cdnu" ? <Field label={t("gstamend.noteType")} htmlFor="am-nt"><Select id="am-nt" name="noteType"><option value="C">{t("gstamend.credit")}</option><option value="D">{t("gstamend.debit")}</option></Select></Field> : null}
              <Field label={t("gstamend.originalNumber")} htmlFor="am-on"><Input id="am-on" name="originalNumber" required /></Field>
              <Field label={t("gstamend.originalDate")} htmlFor="am-od"><Input id="am-od" name="originalDate" type="date" required /></Field>
              <Field label={t("gstamend.number")} htmlFor="am-n"><Input id="am-n" name="number" required /></Field>
              <Field label={t("gstamend.date")} htmlFor="am-d"><Input id="am-d" name="docDate" type="date" required /></Field>
            </>
          ) : null}
          <Field label="Original reporting period" htmlFor="am-op" hint="The period in which the supply was reported, which may differ from its invoice date."><Input id="am-op" name="originalPeriod" placeholder="082026" pattern="(0[1-9]|1[0-2])[0-9]{4}" maxLength={6} inputMode="numeric" required /></Field>
          <Field label={t("gstmanual.pos")} htmlFor="am-pos">
            <Select id="am-pos" name="pos" defaultValue="18">{GST_STATES.map((s) => <option key={s.code} value={s.code}>{s.code} {s.name}</option>)}</Select>
          </Field>
          <Field label={t("gstamend.supply")} htmlFor="am-sup">
            <Select id="am-sup" value={intra ? "intra" : "inter"} onChange={(e) => setIntra(e.target.value === "intra")}><option value="intra">{t("gstamend.intra")}</option><option value="inter">{t("gstamend.inter")}</option></Select>
          </Field>
          <Field label={t("gstamend.rate")} htmlFor="am-rate">
            <Select id="am-rate" name="rate" defaultValue="5">{GST_RATES.map((r) => <option key={r} value={r}>{r}%</option>)}</Select>
          </Field>
          <Field label={t("gstamend.taxable")} htmlFor="am-tx" hint={t("gstamend.taxableHint")}><Input id="am-tx" name="taxable" inputMode="decimal" required className="num" /></Field>
          <Field label="Invoice / supply type" htmlFor="am-type"><Select key={kind} id="am-type" name="invoiceType">{typeOptions(kind).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</Select></Field>
          {kind === "b2b" || kind === "cdn" ? <Field label="Reverse charge" htmlFor="am-rcm"><Select id="am-rcm" name="reverseCharge"><option value="N">No</option><option value="Y">Yes — recipient pays</option></Select></Field> : null}
          <Field label="Cess amount" htmlFor="am-cess"><Input id="am-cess" name="cess" inputMode="decimal" defaultValue="0" pattern="[0-9]+([.][0-9]{1,2})?" /></Field>
          <div className="sm:col-span-2"><Field label={t("gstamend.reason")} htmlFor="am-why"><Input id="am-why" name="reason" required minLength={3} maxLength={200} /></Field></div>
          <div className="flex items-end"><Button type="submit" disabled={busy}>{t("common.save")}</Button></div>
        </form>
      ) : null}
      {rows.length ? (
        <ul className="divide-y divide-border text-sm">
          {rows.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2.5">
              <span className="w-32 shrink-0 font-medium">{KIND_LABEL[a.kind]}</span>
              <span className="min-w-0 flex-1">
                {a.kind === "b2cs" ? `${t("gstamend.originalPeriod")} ${a.originalPeriod}` : `${a.ctin ?? ""}  ${a.originalNumber} → ${a.number}`}
                <span className="block text-muted">{a.reason}</span>
              </span>
              <span className="num">{rupees(a.lines.reduce((s, l) => s + Number(l.taxable), 0))}</span>
              {canEdit && !locked ? (
                <button type="button" onClick={() => void remove(a.id)} disabled={busy} aria-label={t("common.remove")} className="rounded-md border border-border-input bg-surface grid size-8 place-items-center text-muted hover:bg-surface-2 hover:text-danger focus-visible:outline-2 focus-visible:outline-primary">
                  <Trash2 className="size-4" aria-hidden />
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : <p className="px-4 py-4 text-sm text-muted">{t("gstamend.none")}</p>}
    </Card>
  );
}

interface OneAState {
  period: string; status: string; revision: number; gstr1DueOn: string | null; blockedReason: string | null;
  corrections: Gstr1aCorrection[]; delta: Record<string, string>; workingExport: unknown;
  filing: { arn: string; filedOn: string; evidenceFileIds: string[] } | null; notice: string;
}
const ONE_A_ERRORS: Record<string, string> = {
  gstr1_not_filed: "Record this period's GSTR-1 filing first.", gstr3b_already_filed: "GSTR-3B is already filed. Use a later GSTR-1 amendment where eligible.",
  gstr1a_already_filed: "This period's single GSTR-1A filing is recorded and locked.", gstr1a_not_open_yet: "GSTR-1A opens after GSTR-1 is filed and its portal due date has passed.",
  gstr1a_changed_reload: "Another person changed this record. Reload before saving.", duplicate_amendment: "This source document or summary is already included.",
  gstr1a_evidence_required: "Attach the portal filing acknowledgement first.", invalid_arn: "Enter the 15-character portal ARN.",
  invalid_gstr1a_filed_date: "The filing date must be on or after GSTR-1 filing and its due date, and no later than today.",
  invalid_gstr1_due_date: "Confirm the GSTR-1 due date shown on the portal for this period.", gstr1a_corrections_required: "Save at least one correction first.",
  b2cl_value_below_threshold: "B2C-large invoices must exceed the applicable reporting threshold. Review the source table before recording this correction.",
  interstate_required: "Choose inter-state supply for exports, SEZ or B2C-large invoices.", tax_on_without_payment_export: "Exports or SEZ supplies without payment must have zero GST and cess.",
  annual_return_already_filed: "The annual return for this supply's financial year is already recorded as filed. The amendment window is closed.",
  amendment_time_limit_expired: "The November amendment deadline for this supply's financial year has passed.",
};
const oneAError = (e: unknown) => e instanceof ApiError ? ONE_A_ERRORS[e.code] ?? `Unable to save: ${e.code.replaceAll("_", " ")}. Check the figures and try again.` : "Unable to load or save the correction record. Try again.";

/** English-only extension of the existing filing workpaper; never sends a return to GSTN. */
export function Gstr1aPanel({ period, canEdit, canSign, sourceVersion }: { period: string; canEdit: boolean; canSign: boolean; sourceVersion?: string }) {
  const [state, setState] = useState<OneAState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [due, setDue] = useState("");
  const [kind, setKind] = useState<AmendmentKind>("b2b");
  const [operation, setOperation] = useState<"add" | "correct">("correct");
  const [files, setFiles] = useState<{ id: string; name: string }[]>([]);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  useEffect(() => {
    let active = true;
    setState(null); setError(null); setOpen(false); setFiles([]);
    api<OneAState>(`/gst/gstr1a?period=${period}`).then((r) => { if (active) { setState(r); setDue(r.gstr1DueOn ?? ""); } }).catch((e) => { if (active) setError(oneAError(e)); });
    return () => { active = false; };
  }, [period, sourceVersion]);
  const run = async (fn: () => Promise<OneAState>) => {
    setBusy(true); setError(null);
    try { setState(await fn()); router.refresh(); } catch (e) { setError(oneAError(e)); } finally { setBusy(false); }
  };
  const save = (corrections: Gstr1aCorrection[]) => run(() => api<OneAState>("/gst/gstr1a", { method: "PUT", body: { period, gstr1DueOn: due, corrections, expectedRevision: state!.revision } }));
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, f = new FormData(form), s = (k: string) => String(f.get(k) ?? "").trim();
    try {
      const intra = s("supply") === "intra", rate = s("rate");
      const line = (amount: string, lineRate = rate, lineIntra = intra, invoiceType = s("invoiceType"), cess = s("cess") || "0") => {
        if (!/^\d+(?:\.\d{1,2})?$/.test(amount)) throw new Error("amount");
        if (!/^\d+(?:\.\d{1,2})?$/.test(cess)) throw new Error("amount");
        const tax = ["SEWOP", "WOPAY"].includes(invoiceType) ? dec(0) : dec(amount).times(lineRate).div(100).toDecimalPlaces(2), half = tax.div(2).toDecimalPlaces(2);
        return { rate: lineRate, taxable: money(amount), igst: lineIntra ? "0.00" : money(tax), cgst: lineIntra ? money(half) : "0.00", sgst: lineIntra ? money(tax.minus(half)) : "0.00", cess: money(cess) };
      };
      const correction: Gstr1aCorrection = { kind, period, originalPeriod: period, operation, sourceReference: s("sourceReference"), reason: s("reason"),
        ctin: kind === "b2b" || kind === "cdn" ? s("ctin").toUpperCase() : null, originalNumber: s("originalNumber") || s("number"), number: s("number"), originalDate: s("originalDate") || s("date") || null, docDate: s("date") || null,
        noteType: kind === "cdn" || kind === "cdnu" ? s("noteType") : null, pos: s("pos"), intra, beforeIntra: s("beforeSupply") === "intra", invoiceType: s("invoiceType"), beforeInvoiceType: s("beforeInvoiceType") || s("invoiceType"), reverseCharge: s("reverseCharge") === "Y", beforeReverseCharge: s("beforeReverseCharge") === "Y", lines: [line(s("taxable"))], beforeLines: operation === "correct" ? [line(s("before"), s("beforeRate"), s("beforeSupply") === "intra", s("beforeInvoiceType"), s("beforeCess") || "0")] : [] };
      await save([...(state?.corrections ?? []), correction]);
    } catch { setError("Enter non-negative amounts with up to two decimal places."); }
  }
  async function attach(list: FileList | null) {
    if (!list) return;
    setBusy(true); setError(null);
    try {
      for (const file of Array.from(list)) {
        const base64 = await new Promise<string>((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(String(r.result).split(",")[1] ?? ""); r.onerror = reject; r.readAsDataURL(file); });
        const result = await api<{ id: string; name: string }>("/gst/evidence", { body: { name: file.name, contentType: file.type, base64 } });
        setFiles((old) => [...old, result]);
      }
    } catch (e) { setError(oneAError(e)); } finally { setBusy(false); }
  }
  const locked = !!state?.blockedReason;
  return <Card id="gstr1a" className="scroll-mt-32 p-0">
    <div className="border-b border-border px-4 py-3">
      <h2 className="font-semibold">GSTR-1A · current-period corrections</h2>
      <p className="mt-1 text-sm text-muted">Optional, once per period, after GSTR-1 and before GSTR-3B. B2B including SEZ, B2C large, export invoices, registered/unregistered credit or debit notes and B2C summaries. Recipient GSTIN changes require a subsequent GSTR-1.</p>
    </div>
    <div className="space-y-4 px-4 py-4">
      {error ? <Alert>{error}</Alert> : null}
      {!state && !error ? <p className="text-sm text-muted">Loading correction record…</p> : null}
      {state ? <>
        {state.blockedReason ? <p className="text-sm text-muted">{ONE_A_ERRORS[state.blockedReason] ?? state.blockedReason}</p> : null}
        <p className="text-sm text-muted">{state.notice}</p>
        <div className="flex flex-wrap items-end gap-3">
          <Field label="GSTR-1 portal due date" htmlFor="onea-due" hint="Confirm the applicable monthly or quarterly date, including any extension."><Input id="onea-due" type="date" value={due} disabled={busy || locked || !canEdit} onChange={(e) => setDue(e.target.value)} /></Field>
          {canEdit && !locked ? <Button variant="outline" disabled={busy || !due} onClick={() => setOpen(!open)}>{open ? "Close entry" : "Add correction or omitted supply"}</Button> : null}
          <Button variant="outline" onClick={() => { const blob = new Blob([JSON.stringify(state.workingExport, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `gstr1a-working-${period}.json`; a.click(); URL.revokeObjectURL(url); }}>Download working JSON</Button>
        </div>
        {open && !locked ? <form onSubmit={add} className="grid gap-3 border-y border-border py-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Action" htmlFor="onea-operation"><Select id="onea-operation" value={operation} onChange={(e) => setOperation(e.target.value as typeof operation)}><option value="correct">Correct reported supply</option><option value="add">Add omitted supply</option></Select></Field>
          <Field label="Supply table" htmlFor="onea-kind"><Select id="onea-kind" value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}>{Object.entries(KIND_LABEL).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</Select></Field>
          {kind !== "b2cs" ? <>
            {kind === "b2b" || kind === "cdn" ? <Field label="Recipient GSTIN (unchanged)" htmlFor="onea-ctin"><Input id="onea-ctin" name="ctin" required minLength={15} maxLength={15} /></Field> : null}
            <Field label="Document number" htmlFor="onea-number"><Input id="onea-number" name="number" required maxLength={40} /></Field>
            <Field label="Document date" htmlFor="onea-date"><Input id="onea-date" name="date" type="date" required /></Field>
            {operation === "correct" ? <>
              <Field label="Originally reported document number" htmlFor="onea-original-number"><Input id="onea-original-number" name="originalNumber" required maxLength={40} /></Field>
              <Field label="Originally reported document date" htmlFor="onea-original-date"><Input id="onea-original-date" name="originalDate" type="date" required /></Field>
            </> : null}
          </> : null}
          {kind === "cdn" || kind === "cdnu" ? <Field label="Note type" htmlFor="onea-note"><Select id="onea-note" name="noteType"><option value="C">Credit note</option><option value="D">Debit note</option></Select></Field> : null}
          <Field label="Place of supply" htmlFor="onea-pos"><Select id="onea-pos" name="pos">{GST_STATES.map((s) => <option key={s.code} value={s.code}>{s.code} {s.name}</option>)}</Select></Field>
          <Field label="Supply" htmlFor="onea-supply"><Select id="onea-supply" name="supply"><option value="intra">Intra-state</option><option value="inter">Inter-state</option></Select></Field>
          <Field label="GST rate" htmlFor="onea-rate"><Select id="onea-rate" name="rate" defaultValue="5">{GST_RATES.map((r) => <option key={r} value={r}>{r}%</option>)}</Select></Field>
          <Field label="Invoice type" htmlFor="onea-type"><Select key={kind} id="onea-type" name="invoiceType">{typeOptions(kind).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</Select></Field>
          {kind === "b2b" || kind === "cdn" ? <Field label="Reverse charge" htmlFor="onea-rcm"><Select id="onea-rcm" name="reverseCharge"><option value="N">No</option><option value="Y">Yes — recipient pays</option></Select></Field> : null}
          {operation === "correct" ? <>
            <Field label="Originally reported taxable value" htmlFor="onea-before" hint="Use the filed GSTR-1, not today's books."><Input id="onea-before" name="before" inputMode="decimal" pattern="[0-9]+([.][0-9]{1,2})?" required /></Field>
            <Field label="Originally reported rate" htmlFor="onea-before-rate"><Select id="onea-before-rate" name="beforeRate" defaultValue="5">{GST_RATES.map((r) => <option key={r} value={r}>{r}%</option>)}</Select></Field>
            <Field label="Originally reported supply" htmlFor="onea-before-supply"><Select id="onea-before-supply" name="beforeSupply"><option value="intra">Intra-state</option><option value="inter">Inter-state</option></Select></Field>
            <Field label="Originally reported invoice type" htmlFor="onea-before-type"><Select key={kind} id="onea-before-type" name="beforeInvoiceType">{typeOptions(kind).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</Select></Field>
            {kind === "b2b" || kind === "cdn" ? <Field label="Originally reported reverse charge" htmlFor="onea-before-rcm"><Select id="onea-before-rcm" name="beforeReverseCharge"><option value="N">No</option><option value="Y">Yes — recipient pays</option></Select></Field> : null}
            <Field label="Originally reported cess" htmlFor="onea-before-cess"><Input id="onea-before-cess" name="beforeCess" inputMode="decimal" defaultValue="0" pattern="[0-9]+([.][0-9]{1,2})?" /></Field>
          </> : null}
          <Field label={operation === "correct" ? "Corrected taxable value" : "Omitted taxable value"} htmlFor="onea-taxable"><Input id="onea-taxable" name="taxable" inputMode="decimal" pattern="[0-9]+([.][0-9]{1,2})?" required /></Field>
          <Field label="Corrected / omitted cess" htmlFor="onea-cess"><Input id="onea-cess" name="cess" inputMode="decimal" defaultValue="0" pattern="[0-9]+([.][0-9]{1,2})?" /></Field>
          <Field label="Source reference" htmlFor="onea-source" hint="Filed return row or omitted invoice evidence."><Input id="onea-source" name="sourceReference" required maxLength={200} /></Field>
          <Field label="Reason" htmlFor="onea-reason"><Input id="onea-reason" name="reason" required minLength={3} maxLength={200} /></Field>
          <div className="flex items-end"><Button type="submit" disabled={busy}>Save correction</Button></div>
        </form> : null}
        {state.corrections.length ? <ul className="divide-y divide-border text-sm">{state.corrections.map((r, i) => <li key={i} className="flex flex-wrap items-center gap-3 py-3"><div className="min-w-0 flex-1 break-words"><strong>{r.operation === "add" ? "Omitted" : "Corrected"} {r.kind.toUpperCase()} {r.number ?? r.pos}</strong><p className="text-muted">{r.sourceReference} · {r.reason}</p></div>{canEdit && !locked ? <Button variant="outline" disabled={busy} onClick={() => void save(state.corrections.filter((_, index) => index !== i))}>Remove</Button> : null}</li>)}</ul> : <p className="text-sm text-muted">No current-period corrections recorded.</p>}
        <div className="text-sm"><p className="font-medium">Signed liability difference for portal comparison</p><p className="mt-1 flex flex-wrap gap-x-4 gap-y-1">{Object.entries(state.delta).map(([head, value]) => <span key={head}>{head.toUpperCase()} <span className="num">{rupees(value)}</span></span>)}</p><p className="mt-1 text-muted">Compare with the portal before completing GSTR-3B. Do not add this again where the books already include the correction.</p></div>
        {state.filing ? <p className="text-sm">Portal filing recorded: {state.filing.arn} · {state.filing.filedOn}. {state.filing.evidenceFileIds.map((id, i) => <a key={id} href={`/api/gst/evidence/${id}`} target="_blank" rel="noreferrer" className="ml-2 text-primary underline">Evidence {i + 1}</a>)}</p> : null}
        {canSign && !locked && state.corrections.length ? <form className="grid gap-3 border-t border-border pt-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); void run(() => api<OneAState>("/gst/gstr1a/filing", { body: { period, expectedRevision: state.revision, arn: String(f.get("arn")), filedOn: String(f.get("filedOn")), evidenceFileIds: files.map((f) => f.id) } })); }}>
          <Field label="Portal ARN" htmlFor="onea-arn"><Input id="onea-arn" name="arn" required minLength={15} maxLength={15} /></Field>
          <Field label="Filed on" htmlFor="onea-filed"><Input id="onea-filed" name="filedOn" type="date" required /></Field>
          <Field label="Portal acknowledgement" htmlFor="onea-evidence"><input id="onea-evidence" type="file" accept="application/pdf,image/png,image/jpeg" disabled={busy} onChange={(e) => void attach(e.target.files)} className="max-w-full text-sm" /></Field>
          <div className="flex flex-wrap items-end gap-2">{files.map((f) => <span key={f.id} className="text-sm">{f.name}</span>)}<Button type="submit" disabled={busy || !files.length}>Record portal filing</Button></div>
        </form> : null}
      </> : null}
    </div>
  </Card>;
}
