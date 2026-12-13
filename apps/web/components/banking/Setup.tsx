"use client";

import { Plus, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { focusLastRow, useDocumentFormShortcuts } from "@/components/shortcuts/useDocumentFormShortcuts";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { localName } from "@/lib/format";
import { Alert, Button, Card, Field, Input, Select, cn, gridCellClass } from "../ui";
import { BANK_NS, type Ledger } from "./Reconcile";

export interface Rule { id: string; contains: string; direction: "in" | "out" | "any"; accountId: string; account: string; narration: string | null; priority: number; archived: boolean }

type RuleRow = Omit<Rule, "id" | "account"> & { id?: string; key: number };
const same = (a: RuleRow, b: Rule) => a.contains === b.contains && a.direction === b.direction && a.accountId === b.accountId && (a.narration ?? null) === (b.narration ?? null) && a.priority === b.priority && a.archived === b.archived;

/**
 * Bank rules as a flat ruled grid, one rule a row, like the other entry grids. F3 adds a row, Ctrl+S saves every row that changed
 * (each row's own Save still saves just that one), and a row cannot be saved until it has words to look for and a ledger.
 */
export function RulesEditor({ rules, ledgers, canEdit }: { rules: Rule[]; ledgers: Ledger[]; canEdit: boolean }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [rows, setRows] = useState<RuleRow[]>(() => rules.map((r, i) => ({ ...r, key: i + 1 })));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (key: number, patch: Partial<RuleRow>) => setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  const ready = (r: RuleRow) => r.contains.trim().length >= 2 && !!r.accountId;
  const changed = (r: RuleRow) => { const was = rules.find((x) => x.id === r.id); return !was || !same(r, was); };
  const addRow = () => { setRows((rs) => [...rs, { key: Math.max(0, ...rs.map((r) => r.key)) + 1, contains: "", direction: "out", accountId: "", narration: null, priority: 10, archived: false }]); focusLastRow(formRef.current); };
  useDocumentFormShortcuts({ formRef, onAddRow: canEdit ? addRow : undefined });
  const save = async (list: RuleRow[]) => {
    setError(null);
    setBusy(true);
    try {
      for (const { id, key: _key, ...body } of list) await api(id ? `/banking/rules/${id}` : "/banking/rules", { method: id ? "PUT" : "POST", body });
      router.refresh();
    } catch (err) { setError(errorText(t, err, BANK_NS)); } finally { setBusy(false); }
  };
  const pending = rows.filter((r) => changed(r) && ready(r));
  return (
    <Card className="flex flex-col gap-3 p-0">
      <form ref={formRef} onSubmit={(e) => { e.preventDefault(); if (canEdit && pending.length) void save(pending); }} className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-[0.9286rem]">
          <thead>
            <tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th]:px-2 [&>th]:py-1.5 [&>th:last-child]:border-r-0">
              <th className="w-10 text-right">#</th>
              <th>{t("banking.rules.contains")}</th>
              <th className="w-32">{t("banking.rules.direction")}</th>
              <th>{t("banking.rules.account")}</th>
              <th>{t("banking.rules.narration")}</th>
              <th className="w-20 text-right">{t("banking.rules.priority")}</th>
              <th className="w-24 text-center">{t("common.archived")}</th>
              {canEdit ? <th className="w-20" /> : null}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.key} data-key={r.key} className="border-b border-rule last:border-0 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                <td className="px-2 text-right text-xs text-muted num">{i + 1}</td>
                <td className="p-0"><Input value={r.contains} onChange={(e) => set(r.key, { contains: e.target.value })} maxLength={80} disabled={!canEdit} className={gridCellClass} aria-label={`${t("banking.rules.contains")} ${i + 1}`} /></td>
                <td className="p-0">
                  <Select value={r.direction} onChange={(e) => set(r.key, { direction: e.target.value as Rule["direction"] })} disabled={!canEdit} className={gridCellClass} aria-label={`${t("banking.rules.direction")} ${i + 1}`}>
                    {(["out", "in", "any"] as const).map((d) => <option key={d} value={d}>{t(`banking.rules.directions.${d}`)}</option>)}
                  </Select>
                </td>
                <td className="p-0">
                  <Select value={r.accountId} onChange={(e) => set(r.key, { accountId: e.target.value })} disabled={!canEdit} className={gridCellClass} aria-label={`${t("banking.rules.account")} ${i + 1}`}>
                    <option value="">-</option>
                    {ledgers.map((a) => <option key={a.id} value={a.id}>{localName(a, locale)}</option>)}
                  </Select>
                </td>
                <td className="p-0"><Input value={r.narration ?? ""} onChange={(e) => set(r.key, { narration: e.target.value || null })} maxLength={120} disabled={!canEdit} className={gridCellClass} aria-label={`${t("banking.rules.narration")} ${i + 1}`} /></td>
                <td className="p-0"><Input value={String(r.priority)} onChange={(e) => set(r.key, { priority: Math.min(1000, Number(e.target.value.replace(/\D/g, "") || 0)) })} inputMode="numeric" disabled={!canEdit} className={cn(gridCellClass, "num text-right")} aria-label={`${t("banking.rules.priority")} ${i + 1}`} /></td>
                <td className="text-center"><input type="checkbox" checked={r.archived} onChange={(e) => set(r.key, { archived: e.target.checked })} disabled={!canEdit || !r.id} className="size-4 align-middle accent-[var(--primary)]" aria-label={`${t("common.archived")} ${i + 1}`} /></td>
                {canEdit ? <td className="px-1 text-center"><button type="button" onClick={() => save([r])} disabled={busy || !ready(r) || !changed(r)} className="px-2 py-1 text-sm font-medium text-primary hover:underline disabled:cursor-not-allowed disabled:text-muted disabled:no-underline">{t("banking.rules.save")}</button></td> : null}
              </tr>
            ))}
            {!rows.length ? <tr><td colSpan={canEdit ? 8 : 7} className="px-5 py-8 text-center text-muted">{t("banking.rules.none")}</td></tr> : null}
          </tbody>
        </table>
      </form>
      {canEdit ? (
        <div className="flex flex-wrap items-center gap-3 px-3 pb-3">
          <Button type="button" variant="ghost" onClick={addRow}><Plus className="size-4" aria-hidden />{t("banking.rules.add")}</Button>
          <Button type="button" variant="outline" loading={busy} disabled={!pending.length} onClick={() => save(pending)}>{t("banking.rules.saveAll", { count: pending.length })}</Button>
          <span className="text-xs text-muted">{t("banking.rules.keys")}</span>
        </div>
      ) : null}
      {error ? <div className="px-3 pb-3"><Alert>{error}</Alert></div> : null}
    </Card>
  );
}

export function SettlementImport({ banks, clearing }: { banks: Ledger[]; clearing: Ledger[] }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [provider, setProvider] = useState("Razorpay");
  const [bankAccountId, setBank] = useState(banks[0]?.id ?? "");
  const [clearingAccountId, setClearing] = useState(clearing[0]?.id ?? "");
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setError(null);
    setMsg(null);
    try {
      const csv = await f.text();
      const r = await api<{ posted: unknown[]; skipped: number; matched: number }>("/banking/settlements", { body: { provider, csv, bankAccountId, clearingAccountId } });
      setMsg(t("banking.settlements.done", { posted: r.posted.length, skipped: r.skipped, matched: r.matched }));
      router.refresh();
    } catch (err) { setError(errorText(t, err, BANK_NS)); }
  }
  return (
    <Card className="grid gap-4 md:grid-cols-4">
      <Field label={t("banking.settlements.provider")} htmlFor="st-p">
        <Input id="st-p" value={provider} onChange={(e) => setProvider(e.target.value)} list="st-providers" maxLength={20} />
        <datalist id="st-providers">{["Razorpay", "PhonePe", "Paytm", "Cashfree", "PayU", "Pine Labs"].map((p) => <option key={p} value={p} />)}</datalist>
      </Field>
      <Field label={t("banking.settlements.bank")} htmlFor="st-b">
        <Select id="st-b" value={bankAccountId} onChange={(e) => setBank(e.target.value)}>{banks.map((a) => <option key={a.id} value={a.id}>{localName(a, locale)}</option>)}</Select>
      </Field>
      <Field label={t("banking.settlements.clearing")} htmlFor="st-c">
        <Select id="st-c" value={clearingAccountId} onChange={(e) => setClearing(e.target.value)}>{clearing.map((a) => <option key={a.id} value={a.id}>{localName(a, locale)}</option>)}</Select>
      </Field>
      <div className="flex items-end">
        <label className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover ${!bankAccountId || !clearingAccountId ? "pointer-events-none opacity-60" : ""}`}>
          <Upload className="size-4" aria-hidden />{t("banking.settlements.file")}
          <input type="file" accept=".csv,text/csv" className="sr-only" onChange={upload} />
        </label>
      </div>
      {msg ? <p className="text-sm text-success md:col-span-4">{msg}</p> : null}
      {error ? <div className="md:col-span-4"><Alert>{error}</Alert></div> : null}
    </Card>
  );
}
