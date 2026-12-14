"use client";

import { Check, EyeOff, Search, Undo2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Fragment, useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { localName, rupees } from "@/lib/format";
import { sheetToCsv } from "@/lib/sheet-to-csv";
import { Alert, Button, Card, Field, Input, Select } from "../ui";

export const BANK_NS = ["banking.errors", "vouchers.errors", "accounts.errors"];
export type Ledger = { id: string; name: string; nameHi: string | null };
interface Entry { id: string; date: string; number: string; amount: string; direction: "in" | "out"; party: string | null; reference: string | null }
export interface BankLine {
  id: string; date: string; description: string; reference: string | null; debit: string; credit: string; balance: string | null; status: string; matchedBy: string | null;
  suggestion: (Entry & { score: number; reasons: string[] }) | null;
  rule: { id: string; accountId: string; account: string } | null;
  vouchers: { id: string; number: string; date: string; type: string; amount: string }[];
}

interface Imported {
  added: number; duplicates: number; matched: number;
  check: { checkable: boolean; opening: string | null; closing: string | null; breaks: { date: string; description: string; expected: string; found: string; difference: string }[] };
  continuity: { previousDate: string; previousBalance: string; opening: string; agrees: boolean } | null;
}
/** What the statement says about itself: whether it adds up line by line, and whether it starts where the last one ended. */
function statementNotes(r: Imported, t: ReturnType<typeof useTranslations>): { tone: "ok" | "bad" | "info"; text: string }[] {
  const out: { tone: "ok" | "bad" | "info"; text: string }[] = [];
  if (!r.check.checkable) out.push({ tone: "info", text: t("banking.check.none") });
  else if (!r.check.breaks.length) out.push({ tone: "ok", text: t("banking.check.adds", { opening: rupees(r.check.opening!), closing: rupees(r.check.closing!) }) });
  else for (const b of r.check.breaks.slice(0, 5)) out.push({ tone: "bad", text: t("banking.check.break", { date: b.date, description: b.description, expected: rupees(b.expected), found: rupees(b.found) }) });
  if (r.continuity) out.push(r.continuity.agrees ? { tone: "ok", text: t("banking.check.continues", { date: r.continuity.previousDate }) } : { tone: "bad", text: t("banking.check.gap", { date: r.continuity.previousDate, previous: rupees(r.continuity.previousBalance), opening: rupees(r.continuity.opening) }) });
  return out;
}

const readText = (f: File) => new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = rej; r.readAsText(f); });

export function ImportStatement({ accountId }: { accountId: string }) {
  const t = useTranslations();
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [checks, setChecks] = useState<{ tone: "ok" | "bad" | "info"; text: string }[]>([]);
  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setBusy(true);
    setError(null);
    setMsg(null);
    setChecks([]);
    try {
      const csv = /\.xlsx$/i.test(f.name) ? await sheetToCsv(f) : await readText(f);
      const r = await api<Imported>(`/banking/accounts/${accountId}/statements`, { body: { fileName: f.name, csv } });
      setMsg(t("banking.import.done", { added: r.added, duplicates: r.duplicates, matched: r.matched }));
      setChecks(statementNotes(r, t));
      router.refresh();
    } catch (err) { setError(errorText(t, err, BANK_NS)); } finally { setBusy(false); }
  }
  return (
    <Card className="flex flex-col gap-3">
      <h2 className="font-semibold">{t("banking.import.title")}</h2>
      <p className="text-sm text-muted">{t("banking.import.hint")}</p>
      <label className={`inline-flex h-10 w-fit cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover ${busy ? "pointer-events-none opacity-60" : ""}`}>
        <Upload className="size-4" aria-hidden />{t("banking.import.file")}
        <input type="file" accept=".csv,text/csv,.xlsx" className="sr-only" onChange={upload} />
      </label>
      {msg ? <p className="text-sm text-success">{msg}</p> : null}
      {checks.map((c, i) => <p key={i} className={`text-sm ${c.tone === "ok" ? "text-success" : c.tone === "bad" ? "text-danger" : "text-muted"}`}>{c.text}</p>)}
      {error ? <Alert>{error}</Alert> : null}
    </Card>
  );
}

export function FeedPanel({ accountId, status, fetchedTo, canEdit }: { accountId: string; status: string | null; fetchedTo: string | null; canEdit: boolean }) {
  const t = useTranslations();
  const format = useFormatter();
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const call = async (what: "connect" | "fetch" | "disconnect") => {
    setError(null);
    setMsg(null);
    try {
      const r = await api<{ added?: number; matched?: number }>(`/banking/accounts/${accountId}/feed/${what}`, { body: {} });
      if (what === "fetch") setMsg(t("banking.feed.done", { added: r.added ?? 0, matched: r.matched ?? 0 }));
      router.refresh();
    } catch (err) { setError(errorText(t, err, BANK_NS)); }
  };
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-semibold">{t("banking.feed.title")}</h2>
        {status ? <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${status === "active" ? "bg-primary-soft text-primary" : "bg-surface-2 text-muted"}`}>{t(`banking.feed.statuses.${status}`)}</span> : null}
      </div>
      <p className="text-sm text-muted">{t("banking.feed.hint")}</p>
      {fetchedTo ? <p className="text-sm">{t("banking.feed.fetched", { date: format.dateTime(new Date(`${fetchedTo}T00:00:00`), { dateStyle: "medium" }) })}</p> : null}
      {canEdit ? (
        <div className="flex flex-wrap gap-2">
          {status === "active" ? (
            <>
              <Button onClick={() => call("fetch")}>{t("banking.feed.fetch")}</Button>
              <Button variant="outline" onClick={() => call("disconnect")}>{t("banking.feed.disconnect")}</Button>
            </>
          ) : <Button variant="outline" onClick={() => call("connect")}>{t("banking.feed.connect")}</Button>}
        </div>
      ) : null}
      {msg ? <p className="text-sm text-success">{msg}</p> : null}
      {error ? <Alert>{error}</Alert> : null}
    </Card>
  );
}

/** Statement lines with what to do for each: accept the suggested entry, post one, find one by hand, or ignore. */
export function LinesTable({ accountId, lines, ledgers, tab, canEdit, canCreate, canDirect }: { accountId: string; lines: BankLine[]; ledgers: Ledger[]; tab: string; canEdit: boolean; canCreate: boolean; canDirect: boolean }) {
  const t = useTranslations();
  const locale = useLocale();
  const format = useFormatter();
  const router = useRouter();
  const [open, setOpen] = useState<{ id: string; mode: "create" | "find" | "ignore" } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const day = (iso: string) => format.dateTime(new Date(`${iso}T00:00:00`), { dateStyle: "medium" });
  const act = async (path: string, body: unknown = {}) => {
    setError(null);
    try { await api(path, { body }); setOpen(null); router.refresh(); } catch (err) { setError(errorText(t, err, BANK_NS)); }
  };
  const anyRule = lines.some((l) => l.rule);
  return (
    <div className="flex flex-col gap-3">
      {tab === "open" && anyRule && canCreate ? (
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={async () => {
            setError(null);
            try { const r = await api<{ posted?: number; proposed?: number }>(`/banking/accounts/${accountId}/${canDirect ? "apply-rules" : "proposals/generate"}`, { body: {} }); setMsg(canDirect ? t("banking.lines.rulesDone", { count: r.posted ?? 0 }) : t("banking.lines.proposed", { count: r.proposed ?? 0 })); router.refresh(); } catch (err) { setError(errorText(t, err, BANK_NS)); }
          }}>{t("banking.lines.applyRules")}</Button>
          {msg ? <span className="text-sm text-success">{msg}</span> : null}
        </div>
      ) : null}
      {error ? <Alert>{error}</Alert> : null}
      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th]:px-3 [&>th]:py-1.5 [&>th:last-child]:border-r-0">
              <th className="w-28">{t("banking.lines.date")}</th>
              <th>{t("banking.lines.description")}</th>
              <th className="w-32 text-right">{t("banking.lines.withdrawal")}</th>
              <th className="w-32 text-right">{t("banking.lines.deposit")}</th>
              <th className="w-[34%]">{tab === "open" ? t("banking.lines.action") : t("banking.lines.matchedTo")}</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <Fragment key={l.id}>
                <tr data-key={l.id} className="border-b border-rule align-top [&>td]:border-r [&>td]:border-rule [&>td]:px-3 [&>td]:py-2 [&>td:last-child]:border-r-0">
                  <td className="whitespace-nowrap text-muted">{day(l.date)}</td>
                  <td className="break-words">{l.description}{l.reference ? <div className="font-mono text-xs text-muted">{l.reference}</div> : null}</td>
                  <td className="num text-right">{Number(l.debit) > 0 ? rupees(l.debit) : ""}</td>
                  <td className="num text-right text-success">{Number(l.credit) > 0 ? rupees(l.credit) : ""}</td>
                  <td>
                    {tab === "open" ? (
                      <div className="flex flex-col gap-1">
                        {l.suggestion ? (
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="text-muted">{t("banking.lines.suggestion")}</span>
                            <span className="font-mono">{l.suggestion.number}</span>
                            <span>{day(l.suggestion.date)}</span>
                            {l.suggestion.party ? <span>{l.suggestion.party}</span> : null}
                            <span className="text-xs text-muted">({l.suggestion.reasons.map((r) => t(`banking.lines.reasons.${r}`)).join(", ")})</span>
                            {canEdit ? <Button className="h-7 px-2 text-xs" onClick={() => act(`/banking/lines/${l.id}/match`, { voucherIds: [l.suggestion!.id] })}><Check className="size-3.5" aria-hidden />{t("banking.lines.accept")}</Button> : null}
                          </div>
                        ) : null}
                        {l.rule ? <div className="text-accent">{t("banking.lines.rule", { account: l.rule.account })}</div> : null}
                        {canEdit ? (
                          <div className="flex flex-wrap items-center gap-1">
                            {canCreate ? <Button variant="outline" className="h-7 px-2 text-xs" aria-expanded={open?.id === l.id && open.mode === "create"} onClick={() => setOpen(open?.id === l.id && open.mode === "create" ? null : { id: l.id, mode: "create" })}>{canDirect ? t("banking.lines.create") : t("banking.lines.propose")}</Button> : null}
                            <Button variant="outline" className="h-7 px-2 text-xs" aria-expanded={open?.id === l.id && open.mode === "find"} onClick={() => setOpen(open?.id === l.id && open.mode === "find" ? null : { id: l.id, mode: "find" })}><Search className="size-3.5" aria-hidden />{t("banking.lines.byHand")}</Button>
                            <Button variant="outline" className="h-7 px-2 text-xs text-muted" aria-expanded={open?.id === l.id && open.mode === "ignore"} onClick={() => setOpen(open?.id === l.id && open.mode === "ignore" ? null : { id: l.id, mode: "ignore" })}><EyeOff className="size-3.5" aria-hidden />{t("banking.lines.ignore")}</Button>
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        {l.vouchers.map((v) => <a key={v.id} href={`/accounts/vouchers/${v.id}`} className="font-mono text-primary hover:underline">{v.number}</a>)}
                        {canEdit ? <Button variant="outline" className="h-7 px-2 text-xs" onClick={() => act(`/banking/lines/${l.id}/unmatch`)}><Undo2 className="size-3.5" aria-hidden />{tab === "ignored" ? t("banking.lines.restore") : t("banking.lines.unmatch")}</Button> : null}
                      </div>
                    )}
                  </td>
                </tr>
                {open?.id === l.id ? (
                  <tr className="border-b border-rule bg-surface-2">
                    <td colSpan={5} className="px-3 py-3">
                      {open.mode === "create" ? <CreateEntry canDirect={canDirect} line={l} ledgers={ledgers.filter((x) => x.id !== accountId)} locale={locale} onDone={() => { setOpen(null); router.refresh(); }} /> : null}
                      {open.mode === "ignore" ? <IgnoreEntry line={l} onDone={() => { setOpen(null); router.refresh(); }} onCancel={() => setOpen(null)} /> : null}
                      {open.mode === "find" ? <FindEntries accountId={accountId} line={l} onDone={() => { setOpen(null); router.refresh(); }} /> : null}
                    </td>
                  </tr>
                ) : null}
              </Fragment>
            ))}
            {!lines.length ? <tr><td colSpan={5} className="px-5 py-10 text-center text-muted">{t("banking.lines.none")}</td></tr> : null}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/** Setting a line aside needs a reason, which is kept with who did it; the line stays a difference in the reconciliation until it is accounted for. */
function IgnoreEntry({ line, onDone, onCancel }: { line: BankLine; onDone: () => void; onCancel: () => void }) {
  const t = useTranslations();
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  return (
    <form className="grid gap-3 md:grid-cols-[1fr_auto]" onSubmit={async (e) => {
      e.preventDefault();
      setError(null);
      try { await api(`/banking/lines/${line.id}/ignore`, { body: { reason: reason.trim() } }); onDone(); } catch (err) { setError(errorText(t, err, BANK_NS)); }
    }}>
      <Field label={t("banking.lines.ignoreReason")} htmlFor={`ig-r-${line.id}`} hint={t("banking.lines.ignoreHint")}><Input id={`ig-r-${line.id}`} value={reason} onChange={(e) => setReason(e.target.value)} maxLength={300} required minLength={3} /></Field>
      <div className="flex items-end gap-2"><Button type="submit" disabled={reason.trim().length < 3}>{t("banking.lines.ignoreSubmit")}</Button><Button type="button" variant="outline" onClick={onCancel}>{t("common.cancel")}</Button></div>
      {error ? <div className="md:col-span-2"><Alert>{error}</Alert></div> : null}
    </form>
  );
}

function CreateEntry({ line, ledgers, locale, onDone, canDirect }: { line: BankLine; ledgers: Ledger[]; locale: string; onDone: () => void; canDirect: boolean }) {
  const t = useTranslations();
  const [accountId, setAccountId] = useState(line.rule?.accountId ?? "");
  const [narration, setNarration] = useState(line.description.slice(0, 200));
  const [error, setError] = useState<string | null>(null);
  return (
    <form className="grid gap-3 md:grid-cols-[1fr_1fr_auto]" onSubmit={async (e) => {
      e.preventDefault();
      setError(null);
      try { await api(`/banking/lines/${line.id}/${canDirect ? "create" : "propose"}`, { body: { accountId, narration } }); onDone(); } catch (err) { setError(errorText(t, err, BANK_NS)); }
    }}>
      <Field label={t("banking.lines.account")} htmlFor={`ce-a-${line.id}`}>
        <Select id={`ce-a-${line.id}`} value={accountId} onChange={(e) => setAccountId(e.target.value)} required>
          <option value="">-</option>
          {ledgers.map((a) => <option key={a.id} value={a.id}>{localName(a, locale)}</option>)}
        </Select>
      </Field>
      <Field label={t("banking.lines.narration")} htmlFor={`ce-n-${line.id}`}><Input id={`ce-n-${line.id}`} value={narration} onChange={(e) => setNarration(e.target.value)} maxLength={200} /></Field>
      <div className="flex items-end"><Button type="submit" disabled={!accountId}>{canDirect ? t("banking.lines.create") : t("banking.lines.propose")}</Button></div>
      {error ? <div className="md:col-span-3"><Alert>{error}</Alert></div> : null}
    </form>
  );
}

const shift = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

function FindEntries({ accountId, line, onDone }: { accountId: string; line: BankLine; onDone: () => void }) {
  const t = useTranslations();
  const format = useFormatter();
  const inflow = Number(line.credit) > 0;
  const amount = inflow ? line.credit : line.debit;
  const [from, to] = [shift(line.date, -60), shift(line.date, 15)];
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    api<Entry[]>(`/banking/accounts/${accountId}/open-entries?from=${from}&to=${to}`)
      .then((r) => setEntries(r.filter((e) => e.direction === (inflow ? "in" : "out"))))
      .catch((err) => { setEntries([]); setError(errorText(t, err, BANK_NS)); });
  }, [accountId, from, to, inflow]); // eslint-disable-line react-hooks/exhaustive-deps
  if (entries === null) return null;
  // In paise, so ten receipts of 0.10 add up to exactly 1.00 and the total turns green only when the match will be accepted.
  const paise = (v: string) => Math.round(Number(v) * 100);
  const totalPaise = entries.filter((e) => picked.includes(e.id)).reduce((s, e) => s + paise(e.amount), 0);
  const total = (totalPaise / 100).toFixed(2);
  const day = (iso: string) => format.dateTime(new Date(`${iso}T00:00:00`), { dateStyle: "medium" });
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs text-muted">{t("banking.lines.entries", { from: day(from), to: day(to) })}</p>
      <div className="max-h-64 overflow-y-auto border border-rule bg-surface">
        <table className="w-full text-sm">
          <tbody>
            {entries.map((e) => (
              <tr key={e.id} className="border-b border-rule last:border-0 [&>td]:border-r [&>td]:border-rule [&>td]:px-2 [&>td]:py-1 [&>td:last-child]:border-r-0">
                <td className="w-8 text-center"><input type="checkbox" checked={picked.includes(e.id)} onChange={(x) => setPicked(x.target.checked ? [...picked, e.id] : picked.filter((p) => p !== e.id))} className="size-4 align-middle accent-[var(--primary)]" aria-label={e.number} /></td>
                <td className="w-28 whitespace-nowrap text-muted">{day(e.date)}</td>
                <td className="w-32 font-mono">{e.number}</td>
                <td className="truncate">{e.party}</td>
                <td className="w-32 num text-right">{rupees(e.amount)}</td>
              </tr>
            ))}
            {!entries.length ? <tr><td className="px-2 py-2 text-muted">{t("banking.lines.none")}</td></tr> : null}
          </tbody>
        </table>
      </div>
      <div className="flex items-center gap-3">
        <span className={`text-sm ${totalPaise === paise(amount) ? "text-success" : "text-muted"}`}>{t("banking.lines.selectedTotal", { total: rupees(total), amount: rupees(amount) })}</span>
        <Button disabled={!picked.length || totalPaise !== paise(amount)} onClick={async () => {
          setError(null);
          try { await api(`/banking/lines/${line.id}/match`, { body: { voucherIds: picked } }); onDone(); } catch (err) { setError(errorText(t, err, BANK_NS)); }
        }}>{t("banking.lines.matchSelected")}</Button>
      </div>
      {error ? <Alert>{error}</Alert> : null}
    </div>
  );
}

export function BankProfileForm({ accountId, profile, canEdit }: { accountId: string; profile: { bankName: string | null; accountLast4: string | null; ifsc: string | null } | null; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  return (
    <Card>
      <form className="grid gap-3 md:grid-cols-4" onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const s = (k: string) => String(f.get(k) ?? "").trim() || null;
        setError(null);
        try { await api(`/banking/accounts/${accountId}/profile`, { method: "PUT", body: { bankName: s("bankName"), accountLast4: s("last4"), ifsc: s("ifsc") } }); setSaved(true); router.refresh(); } catch (err) { setError(errorText(t, err, BANK_NS)); }
      }}>
        <Field label={t("banking.profile.bankName")} htmlFor="bp-name"><Input id="bp-name" name="bankName" defaultValue={profile?.bankName ?? ""} maxLength={80} disabled={!canEdit} /></Field>
        <Field label={t("banking.profile.last4")} htmlFor="bp-l4"><Input id="bp-l4" name="last4" defaultValue={profile?.accountLast4 ?? ""} inputMode="numeric" pattern="\d{4}" maxLength={4} className="num" disabled={!canEdit} /></Field>
        <Field label={t("banking.profile.ifsc")} htmlFor="bp-ifsc"><Input id="bp-ifsc" name="ifsc" defaultValue={profile?.ifsc ?? ""} maxLength={11} className="font-mono uppercase" disabled={!canEdit} /></Field>
        {canEdit ? <div className="flex items-end gap-3"><Button type="submit" variant="outline">{t("banking.profile.save")}</Button>{saved ? <span className="text-sm text-success">{t("common.saved")}</span> : null}</div> : null}
        {error ? <div className="md:col-span-4"><Alert>{error}</Alert></div> : null}
      </form>
    </Card>
  );
}
