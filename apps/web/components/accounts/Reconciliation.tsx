"use client";

import { useRouter } from "next/navigation";
import { useFormatter, useTranslations } from "next-intl";
import { parseSupplierStatement } from "@varchasv/domain";
import { useCallback, useMemo, useState } from "react";
import { createActionQueue } from "@/lib/action-queue";
import { ApiError, api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { fyStart, todayIso } from "@/lib/format";
import { sheetToCsv } from "@/lib/sheet-to-csv";
import { Alert, Badge, Button, Card, Field, Input, Select } from "../ui";
import { SupplierDifferences, SupplierHistory } from "./SupplierStatementTools";

export interface RunRow { id: string; kind: string; party: string | null; from: string; to: string; status: "open" | "closed"; exceptions: number }
interface Item { id: string; side: "ours" | "theirs"; ref: string; date: string; amount: string; description: string | null; status: "unmatched" | "matched" | "written_off"; groupId: string | null; rule: string | null; matchedBy: string | null; reasonCode: string | null; ownerId: string | null; owner: string | null; note: string | null; ageDays: number }
interface Detail {
  id: string; kind: string; party: string | null; from: string; to: string; status: "open" | "closed";
  totals: { ours: string; theirs: string; difference: string; unmatchedOurs: string; unmatchedTheirs: string; exceptions: number };
  ageing: { d0_30: number; d31_60: number; d61_90: number; over90: number };
  balance: ReturnType<typeof import("@varchasv/domain").reconciliationBalance> | null;
  preparedBy: string | null; preparedById: string | null; preparedAt: string | null; reviewedBy: string | null; reviewedAt: string | null;
  items: Item[]; events: { id: number; action: string; detail: Record<string, unknown>; by: string | null; at: string }[];
  writeoffs: { id: string; itemIds: string[]; amount: string; reasonCode: string; note: string | null; status: "pending" | "approved" | "rejected"; requestedBy: string | null }[];
}

const REASONS = ["timing", "missing_document", "wrong_amount", "duplicate", "disputed", "bank_charge", "other"] as const;
const NS = ["recon.errors", "hr.errors"];

/** Statements against the ledger: start a run, see what matched, work the exceptions, and write off differences with a second person's approval. */
export function Reconciliation({ runs, customers, suppliers, people, userId, canCreate, canApprove, canExport = false }: { runs: RunRow[]; customers: { id: string; name: string }[]; suppliers: { id: string; name: string }[]; people: { id: string; name: string }[]; userId: string; canCreate: boolean; canApprove: boolean; canExport?: boolean }) {
  const t = useTranslations();
  const format = useFormatter();
  const router = useRouter();
  const [kind, setKind] = useState<"customer_statement" | "supplier_statement">("customer_statement");
  const [partyId, setPartyId] = useState("");
  const [from, setFrom] = useState(() => fyStart(todayIso()));
  const [to, setTo] = useState(() => todayIso());
  const [text, setText] = useState("");
  const [perspective, setPerspective] = useState<"supplier" | "ours">("supplier");
  const [fileError, setFileError] = useState(false);
  const [diffKey, setDiffKey] = useState(0);
  const [theirOpening, setTheirOpening] = useState("");
  const [theirClosing, setTheirClosing] = useState("");
  const [dateWindowDays, setDateWindowDays] = useState(7);
  const [tolerance, setTolerance] = useState("0.50");
  const [detail, setDetail] = useState<Detail | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [bulkReason, setBulkReason] = useState("");
  const [bulkOwnerId, setBulkOwnerId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const enqueue = useMemo(() => createActionQueue(setBusy), []);
  const money = (v: string) => format.number(Number(v), { style: "currency", currency: "INR" });
  const fail = useCallback((err: unknown) => setError(errorText(t, err, NS)), [t]);
  const open = async (id: string) => { setError(null); setPicked([]); setDiffKey((k) => k + 1); try { setDetail(await api<Detail>(`/recon/runs/${id}`)); } catch (err) { fail(err); } };
  const act = (fn: () => Promise<unknown>) => enqueue(async () => { setError(null); try { await fn(); if (detail) await open(detail.id); router.refresh(); } catch (err) {
    if (err instanceof ApiError && err.code === "exceptions_need_owner" && detail) {
      const fresh = await api<Detail>(`/recon/runs/${detail.id}`).catch(() => detail);
      setDetail(fresh);
      const openItems = fresh.items.filter((i) => i.status === "unmatched");
      setError(t("recon.errors.exceptionsNeedOwnerCount", { missing: openItems.filter((i) => !i.reasonCode || !i.ownerId).length, total: openItems.length }));
    } else fail(err);
  } });
  const parsed = useMemo(() => parseSupplierStatement(text, { perspective: kind === "supplier_statement" ? perspective : "supplier" }), [text, kind, perspective]);
  const rows = parsed.rows.map((r) => ({ date: r.date, ref: r.ref, amount: r.amount, ...(r.description ? { description: r.description } : {}) }));
  const opening = theirOpening || parsed.opening || "";
  const closing = theirClosing || parsed.closing || "";
  const parties = kind === "customer_statement" ? customers : suppliers;
  const exceptions = detail?.items.filter((i) => i.status === "unmatched") ?? [];
  const groups = new Map<string, Item[]>();
  for (const i of detail?.items ?? []) if (i.groupId) groups.set(i.groupId, [...(groups.get(i.groupId) ?? []), i]);

  return (
    <div className="flex flex-col gap-4">
      {error ? <Alert>{error}</Alert> : null}
      {!detail ? (
        <>
          {canCreate ? (
            <Card>
              <p className="mb-3 text-sm text-muted">{t("recon.help")}</p>
              <form method="post" className="flex flex-col gap-3" onSubmit={async (e) => { e.preventDefault(); setBusy(true); setError(null); try { const r = await api<Detail>("/recon/runs", { body: { kind, partyId, from, to, theirOpening: opening, theirClosing: closing, theirs: rows, rules: { tolerance, dateWindowDays } } }); setDetail(r); setText(""); router.refresh(); } catch (err) { fail(err); } finally { setBusy(false); } }}>
                <div className="flex flex-wrap items-end gap-3">
                  <Field label={t("recon.kind")} htmlFor="rc-kind"><Select id="rc-kind" value={kind} onChange={(e) => { setKind(e.target.value as typeof kind); setPartyId(""); }} className="w-48"><option value="customer_statement">{t("recon.customer")}</option><option value="supplier_statement">{t("recon.supplier")}</option></Select></Field>
                  <Field label={t("recon.party")} htmlFor="rc-party"><Select id="rc-party" value={partyId} onChange={(e) => setPartyId(e.target.value)} required className="w-64"><option value="" />{parties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</Select></Field>
                  <Field label={t("recon.from")} htmlFor="rc-from"><Input id="rc-from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} required /></Field>
                  <Field label={t("recon.to")} htmlFor="rc-to"><Input id="rc-to" type="date" value={to} onChange={(e) => setTo(e.target.value)} required /></Field>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <Field label={t("recon.balance.statementOpening")} htmlFor="rc-opening"><Input id="rc-opening" type="number" step="0.01" value={opening} onChange={(e) => setTheirOpening(e.target.value)} required disabled={busy} /></Field>
                  <Field label={t("recon.balance.statementClosing")} htmlFor="rc-closing"><Input id="rc-closing" type="number" step="0.01" value={closing} onChange={(e) => setTheirClosing(e.target.value)} required disabled={busy} /></Field>
                  <Field label={t("recon.balance.dateWindow")} htmlFor="rc-window"><Input id="rc-window" type="number" min={0} max={60} step={1} value={dateWindowDays} onChange={(e) => setDateWindowDays(Number(e.target.value))} required disabled={busy} /></Field>
                  <Field label={t("recon.balance.tolerance")} htmlFor="rc-tolerance"><Input id="rc-tolerance" type="number" min={0} step="0.01" value={tolerance} onChange={(e) => setTolerance(e.target.value)} required disabled={busy} /></Field>
                </div>
                <p className="text-xs text-muted">{t("recon.balance.inputHint")}</p>
                <div className="flex flex-wrap items-end gap-3">
                  <Field label={t("supplierStatement.import.file")} htmlFor="rc-file"><input id="rc-file" type="file" accept=".csv,.tsv,.txt,.xlsx" disabled={busy} className="block w-full text-sm" onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; setFileError(false); try { setText(/\.xlsx$/i.test(f.name) ? await sheetToCsv(f) : await f.text()); } catch { setFileError(true); } }} /></Field>
                  {kind === "supplier_statement" ? <Field label={t("supplierStatement.import.perspective")} htmlFor="rc-perspective"><Select id="rc-perspective" value={perspective} onChange={(e) => setPerspective(e.target.value as typeof perspective)} className="w-full sm:w-96"><option value="supplier">{t("supplierStatement.import.supplier")}</option><option value="ours">{t("supplierStatement.import.ours")}</option></Select></Field> : null}
                </div>
                {fileError ? <Alert>{t("supplierStatement.import.unreadable")}</Alert> : null}
                <Field label={t("recon.paste")} htmlFor="rc-text" hint={t("recon.pasteHint")}><textarea id="rc-text" value={text} onChange={(e) => setText(e.target.value)} rows={6} className="w-full rounded-md border border-border bg-surface p-2 font-mono text-xs" placeholder="2026-10-02, INV-101, 5000, Goods" /></Field>
                <div className="flex items-center gap-3"><Button type="submit" disabled={busy || !partyId || !opening || !closing}>{t("recon.start")}</Button><span className="text-xs text-muted">{t("recon.rows", { n: rows.length })}</span></div>
                {text.trim() ? <div className="flex flex-col gap-1 text-xs text-muted" role="status">
                  {parsed.errors.length ? <span>{t("supplierStatement.import.skipped", { count: parsed.errors.length })}</span> : null}
                  {parsed.errors.slice(0, 5).map((er) => <span key={`${er.rowNo}-${er.code}`} className="text-warning">{t(`supplierStatement.import.codes.${er.code}`, { row: er.rowNo })}</span>)}
                  {parsed.warnings.some((w) => w.code === "balance_chain_break") ? <span className="text-warning">{t("supplierStatement.import.chain", { count: parsed.warnings.filter((w) => w.code === "balance_chain_break").length })}</span> : null}
                  {parsed.opening !== null || parsed.closing !== null ? <span>{t("supplierStatement.import.balances")}</span> : null}
                </div> : null}
              </form>
            </Card>
          ) : null}
          <Card className="p-0">
            <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("recon.runs")}</h2>
            {runs.length ? <ul>{runs.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-x-4 border-b border-rule px-4 py-2.5 text-sm last:border-0"><span className="font-medium">{r.party}</span><span className="text-muted">{t(`recon.${r.kind === "customer_statement" ? "customer" : "supplier"}`)}</span><span className="text-muted">{r.from} – {r.to}</span>
                <Badge tone={r.status === "closed" ? "success" : r.exceptions ? "warning" : "neutral"}>{r.status === "closed" ? t("recon.closed") : t("recon.exceptionsCount", { n: r.exceptions })}</Badge>
                <button type="button" className="ml-auto text-primary hover:underline" onClick={() => void open(r.id)}>{t("recon.open")}</button></li>
            ))}</ul> : <p className="px-4 py-6 text-center text-muted">{t("recon.none")}</p>}
          </Card>
          <SupplierHistory onOpen={(id) => void open(id)} />
        </>
      ) : (
        <>
          <Card>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" disabled={busy} className="text-primary hover:underline print:hidden" onClick={() => { setDetail(null); router.refresh(); }}>{t("recon.back")}</button>
              <Button variant="outline" disabled={busy} className="print:hidden" onClick={() => window.print()}>{t("common.print")}</Button>
              <h2 className="font-semibold">{detail.party}</h2><span className="text-muted">{detail.from} – {detail.to}</span>
              <Badge tone={detail.status === "closed" ? "success" : "warning"}>{detail.status === "closed" ? t("recon.closed") : t("recon.openStatus")}</Badge>
              {canApprove && detail.status === "open" ? <Button className="ml-auto" disabled={busy || (detail.balance?.status !== "transaction_only" && Boolean(detail.balance) && (detail.preparedById === userId || ["needs_review", "books_changed"].includes(detail.balance!.status)))} onClick={() => act(() => api(`/recon/runs/${detail.id}/close`, { body: {} }))}>{t("recon.close")}</Button> : null}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-4">
              <div><p className="text-xs text-muted">{t("recon.balance.ledgerMovement")}</p><p className="num font-semibold">{money(detail.totals.ours)}</p></div>
              <div><p className="text-xs text-muted">{t("recon.balance.statementMovement")}</p><p className="num font-semibold">{money(detail.totals.theirs)}</p></div>
              <div><p className="text-xs text-muted">{t("recon.balance.movementDifference")}</p><p className={`num font-semibold ${Number(detail.totals.difference) ? "text-warning" : "text-success"}`}>{money(detail.totals.difference)}</p></div>
              <div><p className="text-xs text-muted">{t("recon.ageing")}</p><p className="text-sm">{detail.ageing.d0_30} / {detail.ageing.d31_60} / {detail.ageing.d61_90} / {detail.ageing.over90}</p></div>
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h2 className="font-semibold">{t("recon.balance.title")}</h2><Badge tone={detail.balance?.status === "agreed" ? "success" : "warning"}>{t(`recon.balance.status.${detail.balance?.status ?? "transaction_only"}`)}</Badge></div>
            {detail.balance ? <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">{(["ledgerOpening", "ledgerClosing", "statementOpening", "statementClosing", "openingDifference", "balanceDifference", "timingAdjustment", "proposedAdjustment", "approvedAdjustment", "matchingDifference", "explainedClosing", "unexplained"] as const).map((key) => <div key={key} className={`flex min-w-0 items-baseline justify-between gap-3 border-b border-rule py-2 ${key === "unexplained" ? "font-semibold" : "text-sm"}`}><dt>{t(`recon.balance.${key}`)}</dt><dd className="num shrink-0">{detail.balance![key] == null ? t("recon.balance.notProvided") : money(detail.balance![key]!)}</dd></div>)}</dl> : null}
            <p className="mt-3 text-sm text-muted">{t("recon.balance.reviewHint")}</p>
            {detail.balance?.status === "books_changed" ? <p role="alert" className="mt-2 text-sm text-danger">{t("recon.errors.recon_books_changed")}</p> : null}
            {detail.balance && detail.balance.status !== "transaction_only" && detail.preparedById === userId && detail.status === "open" ? <p className="mt-2 text-sm text-muted">{t("recon.errors.cannot_review_own_reconciliation")}</p> : null}
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted"><span>{t("recon.balance.preparedBy")}: {detail.preparedBy ?? t("recon.balance.notProvided")}{detail.preparedAt ? `, ${format.dateTime(new Date(detail.preparedAt), { dateStyle: "medium", timeStyle: "short" })}` : ""}</span><span>{t("recon.balance.reviewedBy")}: {detail.reviewedBy ?? t("recon.balance.notProvided")}{detail.reviewedAt ? `, ${format.dateTime(new Date(detail.reviewedAt), { dateStyle: "medium", timeStyle: "short" })}` : ""}</span></div>
          </Card>

          <Card className="p-0">
            <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-2"><h2 className="text-sm font-semibold">{t("recon.exceptions", { n: exceptions.length })}</h2>
              {canCreate && detail.status === "open" ? <>
                <Select value={bulkReason} onChange={(e) => setBulkReason(e.target.value)} disabled={busy || !exceptions.length} className="w-full sm:w-44" aria-label={t("recon.bulkReason")}><option value="">{t("recon.reason")}</option>{REASONS.map((r) => <option key={r} value={r}>{t(`recon.reasons.${r}`)}</option>)}</Select>
                <Select value={bulkOwnerId} onChange={(e) => setBulkOwnerId(e.target.value)} disabled={busy || !exceptions.length} className="w-full sm:w-40" aria-label={t("recon.bulkOwner")}><option value="">{t("recon.owner")}</option>{people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</Select>
                <Button variant="outline" disabled={busy || !exceptions.length || !bulkReason || !bulkOwnerId} onClick={() => act(() => api(`/recon/runs/${detail.id}/assign`, { body: { reasonCode: bulkReason, ownerId: bulkOwnerId } }))}>{t("recon.applyAllOpen")}</Button>
                <Button variant="outline" disabled={busy || picked.length < 2} onClick={() => act(() => api(`/recon/runs/${detail.id}/match`, { body: { itemIds: picked } }))}>{t("recon.matchPicked")}</Button>
                <Button variant="outline" disabled={busy || !picked.length} onClick={() => { const reasonCode = window.prompt(t("recon.reasonPrompt"), "other"); const note = reasonCode ? window.prompt(t("recon.writeoffNote")) : null; if (reasonCode && note && note.trim().length >= 3) void act(() => api(`/recon/runs/${detail.id}/writeoffs`, { body: { itemIds: picked, reasonCode, note: note.trim() } })); }}>{t("recon.requestWriteoff")}</Button>
              </> : null}
            </div>
            {exceptions.length ? <ul>{exceptions.map((i) => (
              <li key={i.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule px-4 py-2 text-sm last:border-0">
                {canCreate && detail.status === "open" ? <input type="checkbox" disabled={busy} checked={picked.includes(i.id)} onChange={(e) => setPicked(e.target.checked ? [...picked, i.id] : picked.filter((x) => x !== i.id))} aria-label={i.ref} /> : null}
                <Badge tone={i.side === "ours" ? "neutral" : "warning"}>{t(`recon.side.${i.side}`)}</Badge><span className="whitespace-nowrap text-muted">{i.date}</span><span className="font-mono text-xs">{i.ref}</span><span className="num font-medium">{money(i.amount)}</span><span className="text-xs text-muted">{t("recon.age", { n: i.ageDays })}</span>
                {canCreate && detail.status === "open" ? <>
                  <Select disabled={busy} value={i.reasonCode ?? ""} onChange={(e) => { const value = e.target.value || null; void act(() => api(`/recon/items/${i.id}`, { method: "PATCH", body: { reasonCode: value } })); }} className="w-full sm:w-44" aria-label={t("recon.reason")}><option value="">{t("recon.reason")}</option>{REASONS.map((r) => <option key={r} value={r}>{t(`recon.reasons.${r}`)}</option>)}</Select>
                  <Select disabled={busy} value={i.ownerId ?? ""} onChange={(e) => { const value = e.target.value || null; void act(() => api(`/recon/items/${i.id}`, { method: "PATCH", body: { ownerId: value } })); }} className="w-full sm:w-40" aria-label={t("recon.owner")}><option value="">{t("recon.owner")}</option>{people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</Select>
                </> : <span className="text-xs text-muted">{i.reasonCode ? t(`recon.reasons.${i.reasonCode}`) : ""} {i.owner ?? ""}</span>}
                {canCreate && detail.status === "open" ? <Input key={`${i.id}-${i.note ?? ""}`} disabled={busy} className="w-full" defaultValue={i.note ?? ""} maxLength={200} aria-label={t("recon.balance.note")} placeholder={t("recon.balance.note")} onBlur={(e) => { const note = e.target.value.trim() || null; if (note !== i.note) void act(() => api(`/recon/items/${i.id}`, { method: "PATCH", body: { note } })); }} /> : i.note ? <span className="text-xs text-muted">{i.note}</span> : null}
              </li>
            ))}</ul> : <p className="px-4 py-6 text-center text-muted">{t("recon.noExceptions")}</p>}
          </Card>

          {detail.kind === "supplier_statement" ? <SupplierDifferences runId={detail.id} canCreate={canCreate} canExport={canExport} refreshKey={diffKey} onChanged={() => setDiffKey((k) => k + 1)} /> : null}

          {detail.writeoffs.length ? (
            <Card className="p-0">
              <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("recon.writeoffs")}</h2>
              <ul>{detail.writeoffs.map((w) => (
                <li key={w.id} className="flex flex-wrap items-center gap-x-4 border-b border-rule px-4 py-2 text-sm last:border-0"><span className="num font-medium">{money(w.amount)}</span><span>{t(`recon.reasons.${w.reasonCode}`)}</span><span className="text-muted">{w.note}</span><Badge tone={w.status === "pending" ? "warning" : w.status === "approved" ? "success" : "neutral"}>{t(`recon.wstatus.${w.status}`)}</Badge>
                  {w.status === "pending" && canApprove ? (w.requestedBy === userId ? <span className="ml-auto text-xs text-muted">{t("recon.ownRequest")}</span> : <span className="ml-auto flex gap-2"><Button disabled={busy} onClick={() => act(() => api(`/recon/writeoffs/${w.id}/decide`, { body: { decision: "approve" } }))}>{t("recon.approve")}</Button><Button variant="outline" disabled={busy} onClick={() => act(() => api(`/recon/writeoffs/${w.id}/decide`, { body: { decision: "reject" } }))}>{t("recon.reject")}</Button></span>) : null}</li>
              ))}</ul>
            </Card>
          ) : null}

          <Card className="p-0">
            <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("recon.matched")}</h2>
            <ul className="max-h-80 overflow-y-auto">{[...groups.entries()].map(([g, list]) => (
              <li key={g} className="flex flex-wrap items-center gap-x-3 border-b border-rule px-4 py-1.5 text-xs last:border-0">
                <Badge tone="success">{t(`recon.rules.${list[0]?.rule ?? "manual"}`)}</Badge>
                {list.map((i) => <span key={i.id} className="whitespace-nowrap">{t(`recon.side.${i.side}`)} {i.ref || i.date} {money(i.amount)}</span>)}
                {canCreate && detail.status === "open" ? <button type="button" disabled={busy} className="ml-auto text-primary hover:underline" onClick={() => act(() => api(`/recon/runs/${detail.id}/unmatch`, { body: { groupId: g } }))}>{t("recon.unmatch")}</button> : null}
              </li>
            ))}</ul>
          </Card>

          <Card className="p-0">
            <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("recon.history")}</h2>
            <ul className="max-h-60 overflow-y-auto">{detail.events.map((e) => <li key={e.id} className="border-b border-rule px-4 py-1.5 text-xs last:border-0">{format.dateTime(new Date(e.at), { dateStyle: "medium", timeStyle: "short" })} · {e.by} · {t(`recon.events.${e.action}`)}</li>)}</ul>
          </Card>
        </>
      )}
    </div>
  );
}
