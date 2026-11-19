"use client";

import clsx from "clsx";
import { Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  IMPORT_FIELDS, IMPORT_SOURCES, IMPORT_TARGETS, autoMap, detectHeader, mapFromNames, mapRows, mapToNames, missingRequired, readSheet, toImporterRows,
  type ColumnMap, type ImportSource, type ImportTarget,
} from "@varchasv/domain";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { sheetToCsv } from "@/lib/sheet-to-csv";
import { Alert, Badge, Button, Card, Field, Input, Select } from "../ui";

const NS = ["importStudio.errors", "import", "auth.errors", "items.errors", "accounts.errors"];
interface PreviewRow { line: number; name: string; status: "create" | "update" | "exists" | "error"; error: string | null; warnings: string[] }
interface Preview { rows: PreviewRow[]; summary: { total: number; create: number; update: number; exists: number; error: number; warnings: number }; totals: { debit: string; credit: string; difference: string } | null }
interface Template { id: string; name: string; target: string; source: ImportSource; mapping: Record<string, string>; defaultType: string | null }
interface Batch { id: string; target: string; fileName: string | null; status: string; created: number; updated: number; rejected: number; warnings: number; by: string | null; at: string; undoReason: string | null; canUndo: boolean }

/**
 * A guided import: choose what is coming, upload the file, match its columns (or apply a saved mapping), check every row, then import. The checking is
 * the importers' own, run as a dry run; advice is shown beside it and never blocks. Nothing is written until the last button.
 */
export function ImportStudio() {
  const t = useTranslations();
  const [target, setTarget] = useState<ImportTarget>("parties");
  const [source, setSource] = useState<ImportSource>("generic");
  const [defaultType, setDefaultType] = useState<"customer" | "supplier">("customer");
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState("");
  const [map, setMap] = useState<ColumnMap>({});
  const [templates, setTemplates] = useState<Template[]>([]);
  const [templateId, setTemplateId] = useState("");
  const [mappingName, setMappingName] = useState("");
  const [preview, setPreview] = useState<Preview | null>(null);
  const [done, setDone] = useState<{ id: string; created: number; updated: number; skipped: number; rejected: number } | null>(null);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const table = useMemo(() => readSheet(text), [text]);
  const header = useMemo(() => (text ? detectHeader(target, table, source) : null), [text, table, target, source]);
  const missing = missingRequired(target, map);
  const mapped = useMemo(() => (header ? mapRows(table, header.headerIndex, map) : []), [header, table, map]);
  const rows = useMemo(() => toImporterRows(target, mapped, { defaultType }), [target, mapped, defaultType]);
  const sample = (col: number | null) => (col === null || !header ? "" : (table[header.headerIndex + 1]?.[col] ?? "").trim());
  const fail = useCallback((err: unknown) => setError(errorText(t, err, NS)), [t]);

  const loadBatches = useCallback(() => api<Batch[]>("/import/studio/batches").then(setBatches).catch(() => setBatches([])), []);
  const loadTemplates = useCallback(() => api<Template[]>(`/import/studio/templates?target=${target}`).then(setTemplates).catch(() => setTemplates([])), [target]);
  useEffect(() => { void loadBatches(); }, [loadBatches]);
  useEffect(() => { void loadTemplates(); }, [loadTemplates]);

  // A new file, target or header vocabulary starts the matching again from the names it recognises.
  useEffect(() => { setMap(header ? autoMap(target, header.headers, source) : {}); setTemplateId(""); setPreview(null); }, [header?.headerIndex, header?.headers.join("|"), target, source]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setPreview(null); }, [map, defaultType]);

  const reset = (next: ImportTarget) => { setTarget(next); setText(""); setFileName(""); setError(null); setNotice(null); setDone(null); };
  async function onFile(file: File) {
    setError(null); setNotice(null); setDone(null);
    try { setText(/\.xlsx$/i.test(file.name) ? await sheetToCsv(file) : await file.text()); setFileName(file.name); } catch { setError(t("importStudio.unreadable")); }
  }
  const payload = () => rows.map((r) => ({ line: r.rowNo, row: Object.fromEntries(Object.entries(r.row).map(([k, v]) => [k, String(v)])), ...(r.extraWarnings?.length ? { extraWarnings: r.extraWarnings } : {}) }));
  const run = async (fn: () => Promise<void>) => { setBusy(true); setError(null); try { await fn(); } catch (err) { fail(err); } finally { setBusy(false); } };

  const check = () => run(async () => { setDone(null); setPreview(await api<Preview>("/import/studio/preview", { body: { target, rows: payload() } })); });
  const commit = (skipErrors: boolean) => run(async () => {
    const r = await api<{ id: string; summary: { create: number; update: number; exists: number; rejected: number } }>("/import/studio/commit", { body: { target, rows: payload(), skipErrors, fileName, ...(templateId ? { templateId } : {}) } });
    setDone({ id: r.id, created: r.summary.create, updated: r.summary.update, skipped: r.summary.exists, rejected: r.summary.rejected });
    setPreview(null); setText(""); setFileName(""); await loadBatches();
  });
  const saveMapping = () => run(async () => {
    if (!header || !mappingName.trim()) return;
    await api("/import/studio/templates", { body: { name: mappingName.trim(), target, source, mapping: mapToNames(map, header.headers), defaultType: target === "parties" ? defaultType : null } });
    setNotice(t("importStudio.mappingSaved")); setMappingName(""); await loadTemplates();
  });
  const applyTemplate = (id: string) => {
    setTemplateId(id);
    const tpl = templates.find((x) => x.id === id);
    if (tpl && header) { setMap(mapFromNames(tpl.mapping, header.headers, target)); if (tpl.defaultType === "customer" || tpl.defaultType === "supplier") setDefaultType(tpl.defaultType); }
  };
  const undo = (b: Batch) => run(async () => {
    setNotice(null); setDone(null);
    const r = await api<{ archived?: number }>(`/import/studio/batches/${b.id}/undo`, { body: { reason: (reasons[b.id] ?? "").trim() } });
    if (r.archived) setNotice(t("importStudio.history.archivedNote", { count: r.archived }));
    await loadBatches();
  });

  const rowError = (code: string | null) => (code ? [`importStudio.errors.${code}`, `auth.errors.${code}`, `items.errors.${code}`, `accounts.errors.${code}`].find((k) => t.has(k)) : null);
  const hasErrors = (preview?.summary.error ?? 0) > 0;
  const importable = (preview?.summary.create ?? 0) + (preview?.summary.update ?? 0);

  return (
    <div className="flex max-w-4xl flex-col gap-6">
      <p className="text-sm text-muted">{t("importStudio.help")}</p>
      <div role="tablist" className="flex flex-wrap gap-2">
        {IMPORT_TARGETS.map((k) => (
          <button key={k} type="button" role="tab" aria-selected={target === k} onClick={() => reset(k)}
            className={clsx("rounded-lg border px-4 py-2 text-sm font-medium", target === k ? "border-primary bg-primary-soft text-primary" : "border-border bg-surface hover:bg-surface-2")}>{t(`importStudio.targets.${k}`)}</button>
        ))}
      </div>
      <Card>
        <p className="mb-3 text-sm text-muted">{t(`importStudio.targetHint.${target}`)}</p>
        <div className="flex flex-wrap items-end gap-3">
          <Field label={t("importStudio.source")} htmlFor="is-source"><Select id="is-source" value={source} onChange={(e) => setSource(e.target.value as ImportSource)} className="w-full sm:w-56">{IMPORT_SOURCES.map((s) => <option key={s} value={s}>{t(`importStudio.sources.${s}`)}</option>)}</Select></Field>
          {target === "parties" ? <Field label={t("importStudio.defaultType")} htmlFor="is-type"><Select id="is-type" value={defaultType} onChange={(e) => setDefaultType(e.target.value as typeof defaultType)} className="w-full sm:w-44"><option value="customer">{t("importStudio.customer")}</option><option value="supplier">{t("importStudio.supplier")}</option></Select></Field> : null}
        </div>
        <p className="mt-2 text-xs text-muted">{t("importStudio.sourceHint")}</p>
        <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border px-4 py-8 text-sm text-muted hover:bg-surface-2">
          <Upload className="size-5" aria-hidden />{t("importStudio.choose")}
          <input type="file" accept=".csv,.tsv,.txt,.xlsx" className="sr-only" disabled={busy} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void onFile(f); }} />
        </label>
        {text && header ? <p className="mt-2 text-sm text-muted">{t("importStudio.fileRead", { count: mapped.length, name: fileName })}</p> : null}
        {text && !header ? <div className="mt-3"><Alert>{t("importStudio.noHeader")}</Alert></div> : null}
      </Card>

      {error ? <Alert>{error}</Alert> : null}
      {notice ? <p role="status" className="text-sm text-success">{notice}</p> : null}
      {done ? (
        <Card>
          <p role="status" className="text-sm text-success">{t("importStudio.done", done)}</p>
          {done.rejected ? <a href={`/api/import/studio/batches/${done.id}/rejected`} className="mt-2 inline-block text-sm font-medium text-primary hover:underline">{t("importStudio.rejectedFile")}</a> : null}
        </Card>
      ) : null}

      {header ? (
        <Card>
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-sm font-semibold">{t("importStudio.matchColumns")}</h2>
            {templates.length ? <Field label={t("importStudio.template")} htmlFor="is-template"><Select id="is-template" value={templateId} onChange={(e) => applyTemplate(e.target.value)} className="w-full sm:w-64"><option value="">{t("importStudio.templateNone")}</option>{templates.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select></Field> : null}
          </div>
          <ul className="flex flex-col gap-2">{IMPORT_FIELDS[target].map((f) => (
            <li key={f.key} className="grid items-center gap-2 sm:grid-cols-[12rem_1fr_1fr]">
              <label htmlFor={`is-col-${f.key}`} className="text-sm font-medium">{t(`importStudio.fields.${target}.${f.key}`)}{f.required ? <span className="ml-1 text-xs text-muted">({t("importStudio.required")})</span> : null}</label>
              <Select id={`is-col-${f.key}`} value={map[f.key] ?? ""} onChange={(e) => setMap({ ...map, [f.key]: e.target.value === "" ? null : Number(e.target.value) })}>
                <option value="">{t("importStudio.notInFile")}</option>{header.headers.map((h, i) => <option key={i} value={i}>{h || `#${i + 1}`}</option>)}
              </Select>
              <span className="truncate text-xs text-muted">{map[f.key] != null ? `${t("importStudio.example")}: ${sample(map[f.key] ?? null)}` : ""}</span>
            </li>
          ))}</ul>
          {missing.length ? <p className="mt-3 text-sm text-warning">{t("importStudio.missingRequired", { fields: missing.map((k) => t(`importStudio.fields.${target}.${k}`)).join(", ") })}</p> : null}
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <Button disabled={busy || missing.length > 0 || !rows.length} onClick={check}>{t("importStudio.check")}</Button>
            <Field label={t("importStudio.mappingName")} htmlFor="is-map-name"><Input id="is-map-name" value={mappingName} maxLength={80} onChange={(e) => setMappingName(e.target.value)} className="w-full sm:w-56" /></Field>
            <Button variant="outline" disabled={busy || !mappingName.trim()} onClick={saveMapping}>{t("importStudio.saveMapping")}</Button>
          </div>
        </Card>
      ) : null}

      {preview ? (
        <Card className="p-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
            <span className="text-sm">{t("importStudio.summary", preview.summary)}</span>
            <span className="ml-auto flex flex-wrap gap-2">
              {!hasErrors ? <Button disabled={busy || !importable} onClick={() => commit(false)}>{t("importStudio.commit", { count: importable })}</Button> : <Button disabled={busy || !importable} onClick={() => commit(true)}>{t("importStudio.commitGood", { count: preview.summary.error })}</Button>}
            </span>
          </div>
          {preview.totals ? <p className={clsx("border-b border-border px-4 py-2 text-sm", Number(preview.totals.difference) === 0 ? "text-success" : "text-danger")}>{t("importStudio.controlTotals", preview.totals)}</p> : null}
          <div className="max-h-[480px] overflow-y-auto">
            <table className="w-full text-sm" data-no-stack>
              <thead className="sticky top-0 bg-surface text-left text-muted"><tr className="border-b border-border"><th className="px-4 py-2 font-medium">{t("importStudio.line")}</th><th className="px-4 py-2 font-medium">{t("accounts.name")}</th><th className="px-4 py-2 font-medium">{t("import.status")}</th></tr></thead>
              <tbody>{preview.rows.map((r) => (
                <tr key={r.line} className="border-b border-border align-top last:border-0">
                  <td className="num px-4 py-1.5">{r.line}</td>
                  <td className="px-4 py-1.5">{r.name}</td>
                  <td className="min-w-0 px-4 py-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 break-words">
                      {r.status === "error" ? <span className="text-danger">{(rowError(r.error) ? t(rowError(r.error)!) : r.error)}</span> : <span className={clsx(r.status === "exists" ? "text-muted" : "text-success")}>{t(`import.${r.status}`)}</span>}
                      {r.warnings.map((w) => <Badge key={w} tone="warning" className="whitespace-normal text-left">{t(`importStudio.warnings.${w}`)}</Badge>)}
                    </div>
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </Card>
      ) : null}

      <Card className="p-0">
        <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("importStudio.history.title")}</h2>
        {batches.length ? <ul>{batches.map((b) => (
          <li key={b.id} className="flex flex-col gap-1 border-b border-rule px-4 py-2 text-sm last:border-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-medium">{t(`importStudio.targets.${b.target}`)}</span><span className="text-muted">{b.fileName ?? ""}</span><span className="text-muted">{new Date(b.at).toLocaleString()}</span><span className="text-muted">{b.by}</span>
              <Badge tone={b.status === "undone" ? "neutral" : "success"}>{t("importStudio.history.counts", { created: b.created, updated: b.updated, rejected: b.rejected })}</Badge>
              {b.rejected ? <a href={`/api/import/studio/batches/${b.id}/rejected`} className="text-primary hover:underline">{t("importStudio.rejectedFile")}</a> : null}
            </div>
            {b.status === "undone" ? <p className="text-xs text-muted">{t("importStudio.history.undone", { reason: b.undoReason ?? "" })}</p> : null}
            {b.canUndo ? <div className="flex flex-wrap items-center gap-2"><Input value={reasons[b.id] ?? ""} onChange={(e) => setReasons({ ...reasons, [b.id]: e.target.value })} maxLength={300} placeholder={t("importStudio.history.undoReason")} aria-label={t("importStudio.history.undoReason")} className="w-full sm:w-72" disabled={busy} /><Button variant="outline" disabled={busy || (reasons[b.id] ?? "").trim().length < 3} onClick={() => undo(b)}>{t("importStudio.history.undo")}</Button></div> : null}
          </li>
        ))}</ul> : <p className="px-4 py-6 text-center text-muted">{t("importStudio.history.empty")}</p>}
        <p className="border-t border-rule px-4 py-2 text-xs text-muted">{t("importStudio.history.latestOnly")}</p>
      </Card>
    </div>
  );
}
