"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { todayIso } from "@/lib/format";
import { Alert, Button, Card, Field, Input, Select } from "../ui";

interface Schedule { schedule: string; description: string; amount: string; sourceReference: string }
interface Capture { taxpayerType: string; panTurnover?: string; applicabilityNote: string; basis: string; rate: string; schedules: Schedule[]; paymentEvidence: string }
interface Evidence { id: string; name: string }
interface Workpaper { capture: Capture; status: string; changedSinceReview: boolean; reviewedAt: string | null; arn: string | null; filedOn: string | null; evidence: Evidence[] }
const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader(); reader.onload = () => resolve(String(reader.result).split(",")[1] ?? ""); reader.onerror = reject; reader.readAsDataURL(file);
});

/** Captures supplemental annual schedules without presenting them as a GSTN return. */
export function AnnualWorkpaper({ fy, canSubmit, canApprove }: { fy: string; canSubmit: boolean; canApprove: boolean }) {
  const [returnType, setReturnType] = useState("GSTR9");
  const [data, setData] = useState<Workpaper | null>(null);
  const [capture, setCapture] = useState<Capture | null>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [arn, setArn] = useState("");
  const [filedOn, setFiledOn] = useState(todayIso());
  const [files, setFiles] = useState<Evidence[]>([]);
  const [reason, setReason] = useState("");
  const locked = data?.status === "filed";
  const query = `returnType=${returnType}&fy=${fy}`;
  useEffect(() => {
    let current = true; setData(null); setCapture(null); setDirty(false); setError(""); setFiles([]); setArn(""); setReason("");
    api<Workpaper>(`/gst/work/annual-workpaper?${query}`).then(value => { if (current) { setData(value); setCapture(value.capture); } }).catch(() => { if (current) setError("Could not load annual workpaper."); });
    return () => { current = false; };
  }, [query]);
  const edit = (patch: Partial<Capture>) => { if (capture) { setCapture({ ...capture, ...patch }); setDirty(true); } };
  const run = async (review: boolean) => {
    setBusy(true); setError("");
    try {
      const value = await api<Workpaper>(`/gst/work/annual-workpaper${review ? "/review" : ""}?${query}`, { method: review ? "POST" : "PUT", body: review ? {} : capture });
      setData(value); setCapture(value.capture); setDirty(false);
    } catch (err) { setError(err instanceof Error ? err.message.replaceAll("_", " ") : "Could not save annual workpaper."); }
    finally { setBusy(false); }
  };
  const changeStatus = async (action: "filing" | "reopen") => {
    setBusy(true); setError("");
    try {
      const value = await api<Workpaper>(`/gst/work/annual-workpaper/${action}?${query}`, { body: action === "filing" ? { arn, filedOn, evidenceFileIds: files.map(file => file.id) } : { reason } });
      setData(value); setCapture(value.capture); setDirty(false); setArn(""); setFiles([]); setReason("");
    } catch (err) { setError(err instanceof Error ? err.message.replaceAll("_", " ") : "Could not update filing record."); }
    finally { setBusy(false); }
  };
  const attach = async (list: FileList | null) => {
    if (!list) return;
    setBusy(true); setError("");
    try {
      if (files.length + list.length > 20) throw Error("Attach at most 20 proof files.");
      for (const file of Array.from(list)) {
        if (file.size > 5 * 1024 * 1024) throw Error("Each proof file must be at most 5 MB.");
        const saved = await api<Evidence>("/gst/evidence", { body: { name: file.name, contentType: file.type === "image/jpg" ? "image/jpeg" : file.type, base64: await toBase64(file) } });
        setFiles(current => [...current, saved]);
      }
    } catch (err) { setError(err instanceof Error ? err.message.replaceAll("_", " ") : "Could not upload proof."); }
    finally { setBusy(false); }
  };
  return <Card className="space-y-4 p-4">
    <h2 className="font-medium">Annual supplemental schedules and independent review</h2>
    <p className="text-sm text-muted">Accountant-entered figures supplement the calculated reports. Record tables 10–19, HSN, amendments, demands/refunds, Table 8 reasons, 9C reconciliation adjustments, or GSTR-4/CMP-08 differences as separate schedule rows with source references. Review confirms this internal workpaper only.</p>
    <Field label="Annual return" htmlFor="annual-return"><Select id="annual-return" value={returnType} disabled={busy} onChange={e => setReturnType(e.target.value)}><option value="GSTR9">GSTR-9</option><option value="GSTR9C">GSTR-9C</option><option value="GSTR4">GSTR-4</option></Select></Field>
    {error ? <Alert>{error}</Alert> : null}
    {capture && data ? <>
      <p className="text-sm">Status: {data.status}{data.changedSinceReview ? " — figures changed since review" : ""}{dirty ? " — unsaved changes" : ""}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Registration type for this year" htmlFor="annual-taxpayer"><Select id="annual-taxpayer" value={capture.taxpayerType} disabled={!canSubmit || busy || locked} onChange={e => edit({ taxpayerType: e.target.value })}><option value="unconfirmed">Unconfirmed</option><option value="regular">Regular</option><option value="composition">Composition</option><option value="other">Other / exempt</option></Select></Field>
        <Field label="PAN-wide aggregate turnover (INR)" htmlFor="annual-turnover"><Input id="annual-turnover" value={capture.panTurnover ?? ""} disabled={!canSubmit || busy || locked} inputMode="decimal" onChange={e => edit({ panTurnover: e.target.value })} /></Field>
        <Field label="GSTR-9 comparison basis" htmlFor="annual-basis"><Select id="annual-basis" value={capture.basis} disabled={!canSubmit || busy || locked} onChange={e => edit({ basis: e.target.value })}><option value="2b">Imported 2B</option><option value="books">Books comparator</option></Select></Field>
        <Field label="Composition estimate rate (%)" htmlFor="annual-rate"><Select id="annual-rate" value={capture.rate} disabled={!canSubmit || busy || locked} onChange={e => edit({ rate: e.target.value })}>{["1", "5", "6"].map(rate => <option key={rate}>{rate}</option>)}</Select></Field>
      </div>
      <Field label="Applicability conclusion and notification / source reference" htmlFor="annual-applicability"><textarea id="annual-applicability" className="w-full rounded border border-border bg-surface p-2 text-sm" value={capture.applicabilityNote} disabled={!canSubmit || busy || locked} onChange={e => edit({ applicabilityNote: e.target.value })} /></Field>
      {capture.schedules.map((row, index) => <div key={index} className="grid gap-3 rounded border border-border p-3 sm:grid-cols-2">
        {([['schedule', 'Schedule / table / tax head'], ['description', 'Description'], ['amount', 'Signed amount (INR)'], ['sourceReference', 'Source document / reason']] as const).map(([key, label]) => <Field key={key} label={label} htmlFor={`annual-${index}-${key}`}><Input id={`annual-${index}-${key}`} value={row[key]} disabled={!canSubmit || busy || locked} onChange={e => edit({ schedules: capture.schedules.map((r, i) => i === index ? { ...r, [key]: e.target.value } : r) })} /></Field>)}
        {canSubmit && !locked ? <Button variant="outline" disabled={busy} onClick={() => edit({ schedules: capture.schedules.filter((_, i) => i !== index) })}>Remove schedule</Button> : null}
      </div>)}
      {canSubmit && !locked ? <Button variant="outline" disabled={busy} onClick={() => edit({ schedules: [...capture.schedules, { schedule: "", description: "", amount: "0.00", sourceReference: "" }] })}>Add supplemental schedule</Button> : null}
      <Field label="Portal payment / CMP-08 / filed-return evidence references" htmlFor="annual-evidence"><textarea id="annual-evidence" className="w-full rounded border border-border bg-surface p-2 text-sm" value={capture.paymentEvidence} disabled={!canSubmit || busy || locked} onChange={e => edit({ paymentEvidence: e.target.value })} /></Field>
      <div className="flex flex-wrap items-center gap-3">
        {canSubmit && !locked ? <Button disabled={busy || !dirty} onClick={() => run(false)}>Save annual workpaper</Button> : null}
        {canApprove && !locked ? <Button variant="outline" disabled={busy || dirty} onClick={() => run(true)}>Review as independent approver</Button> : null}
        {!dirty ? <a className="text-sm text-primary underline" href={`/api/gst/work/annual-workpaper?${query}&format=csv`} download>Export captured and calculated workpaper CSV</a> : <span className="text-sm text-muted">Save changes before export or review.</span>}
      </div>
      {data.status === "reviewed" && canApprove ? <fieldset className="space-y-3 border-t border-border pt-4">
        <legend className="font-medium">Record an annual return filed externally</legend>
        <p className="text-sm text-muted">File on the GST portal first. Record its acknowledgement and attach proof here. This action sends nothing to GSTN.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Portal ARN" htmlFor="annual-arn"><Input id="annual-arn" value={arn} maxLength={15} disabled={busy} onChange={e => setArn(e.target.value.toUpperCase())} /></Field>
          <Field label="Actual filing date" htmlFor="annual-filed-on"><Input id="annual-filed-on" type="date" min={`${Number(fy) + 1}-04-01`} max={todayIso()} value={filedOn} disabled={busy} onChange={e => setFiledOn(e.target.value)} /></Field>
        </div>
        <Field label="Filing acknowledgement / proof (PDF or image, up to 5 MB each)" htmlFor="annual-proof"><input id="annual-proof" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" multiple disabled={busy || dirty} onChange={e => { void attach(e.target.files); e.target.value = ""; }} className="max-w-full text-sm" /></Field>
        {files.map(file => <div key={file.id} className="flex flex-wrap items-center gap-3 text-sm"><span className="break-all">{file.name}</span><Button variant="outline" disabled={busy} onClick={() => setFiles(current => current.filter(f => f.id !== file.id))}>Remove attachment</Button></div>)}
        <Button disabled={busy || dirty || data.changedSinceReview || !/^[A-Z0-9]{15}$/.test(arn) || !filedOn || files.length === 0} onClick={() => changeStatus("filing")}>Record externally filed annual return</Button>
        {data.changedSinceReview ? <p className="text-sm text-danger">Figures changed since review. Obtain a fresh independent review before recording the filing.</p> : null}
      </fieldset> : null}
      {locked ? <div className="space-y-2 border-t border-border pt-4 text-sm"><p>Recorded as filed externally on {data.filedOn}. ARN: <span className="font-mono">{data.arn}</span>.</p>{data.evidence.map(file => <p key={file.id}><a className="break-all text-primary underline" href={`/api/gst/evidence/${file.id}`} target="_blank" rel="noreferrer">{file.name}</a></p>)}</div> : null}
      {canApprove && (locked || data.status === "reviewed") ? <div className="space-y-3 border-t border-border pt-4"><p className="text-sm text-muted">Reopening changes this local record only. It does not amend or cancel a return on the GST portal. A new independent review will be required.</p><Field label="Reason for reopening" htmlFor="annual-reopen-reason"><Input id="annual-reopen-reason" value={reason} maxLength={1000} disabled={busy} onChange={e => setReason(e.target.value)} /></Field><Button variant="outline" disabled={busy || dirty || reason.trim().length < 3} onClick={() => changeStatus("reopen")}>Reopen local annual workpaper</Button></div> : null}
    </> : null}
  </Card>;
}
