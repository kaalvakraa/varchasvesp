"use client";

import clsx from "clsx";
import { Plus, Trash2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { focusLastRow, useDocumentFormShortcuts } from "@/components/shortcuts/useDocumentFormShortcuts";
import { dec, formatIndian, sum, validateVoucher, voucherHasNoEffect, type VoucherType } from "@varchasv/domain";
import { ApiError, api } from "@/lib/client-api";
import { HoldOverride } from "./HoldOverride";
import { localName, todayIso } from "@/lib/format";
import { Alert, Button, Card, Field, Input, Select, cn, gridCellClass } from "../ui";
import { useWorkDate } from "@/components/WorkingDate";
import { useWorkspaceDirty } from "@/lib/workspace-dirty";

export interface AccountOption { id: string; name: string; nameHi: string | null; groupName: string; groupNameHi: string | null; cashOrBank: boolean; balance: string }
interface Line { key: number; accountId: string; debit: string; credit: string }

const TYPES: VoucherType[] = ["payment", "receipt", "contra", "journal"];
const AMOUNT = /^\d+(\.\d{1,2})?$/;
/** The app-wide voucher keys (Shell.tsx): F4 contra, F5 payment, F6 receipt, F7 journal. */
const KEY: Record<string, string> = { contra: "F4", payment: "F5", receipt: "F6", journal: "F7" };
let nextKey = 1;
// Flat, ruled rows (Tally-style), the same as every other particulars grid.
const HEAD = "border-b border-border [&>th]:border-r [&>th]:border-rule [&>th]:px-2 [&>th]:py-1 [&>th]:font-medium [&>th:last-child]:border-r-0";
const ROW = "border-b border-rule [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0";
const blank = (): Line => ({ key: nextKey++, accountId: "", debit: "", credit: "" });

export function VoucherForm({ accounts, initialType, initial, canOverrideHold = false }: { accounts: AccountOption[]; initialType: VoucherType; initial?: { narration: string; reference: string; date?: string; lines: { accountId: string; debit: string; credit: string }[] }; canOverrideHold?: boolean }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [type, setType] = useState<VoucherType>(initialType);
  // F4 to F7 open this screen with ?type=..., and the screen stays mounted when only the query changes: follow it.
  const params = useSearchParams();
  const queryType = params.get("type");
  useEffect(() => {
    if (queryType && (TYPES as string[]).includes(queryType)) setType(queryType as VoucherType);
  }, [queryType]);
  /** Picking a type keeps the address in step, so the type's key (F4 to F7) on this screen is recognised as the screen already open. */
  function chooseType(x: VoucherType) {
    setType(x);
    const q = new URLSearchParams(window.location.search);
    q.set("type", x);
    window.history.replaceState(null, "", `${window.location.pathname}?${q}`);
  }
  const [sent, setSent] = useState(false);
  const workDate = useWorkDate();
  const [date, setDate] = useState(initial?.date ?? workDate);
  const [narration, setNarration] = useState(initial?.narration ?? "");
  const [reference, setReference] = useState(initial?.reference ?? "");
  const [lines, setLines] = useState<Line[]>(() => (initial?.lines.length ? initial.lines.map((l) => ({ ...l, key: nextKey++ })) : [blank(), blank()]));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [held, setHeld] = useState(false);
  // Generated once per form, so a double-click or a retry never posts the voucher twice.
  const [clientId] = useState(() => crypto.randomUUID());

  const byId = useMemo(() => new Map(accounts.map((a) => [a.id, a])), [accounts]);
  const sorted = useMemo(() => [...accounts].sort((a, b) => localName(a, locale).localeCompare(localName(b, locale))), [accounts, locale]);
  const amount = (v: string) => (AMOUNT.test(v) ? v : "0");
  const totalDr = sum(lines.map((l) => amount(l.debit)));
  const totalCr = sum(lines.map((l) => amount(l.credit)));
  const difference = totalDr.minus(totalCr);

  const filled = lines.filter((l) => l.accountId && (dec(amount(l.debit)).gt(0) || dec(amount(l.credit)).gt(0)));
  // A line with an amount but no account, an account but no amount, or an amount that is not a number of rupees and paise would
  // otherwise be left out without a word, and the voucher posted without it.
  const incomplete = lines.some((l) => {
    const typed = l.debit.trim() !== "" || l.credit.trim() !== "";
    const bad = (l.debit.trim() !== "" && !AMOUNT.test(l.debit.trim())) || (l.credit.trim() !== "" && !AMOUNT.test(l.credit.trim()));
    return bad || (typed && !l.accountId) || (!!l.accountId && !filled.includes(l));
  });
  // A voucher with anything typed in it is unsaved work: the workspace tab shows a dot and asks before closing.
  useWorkspaceDirty(filled.length > 0 || narration.trim() !== "" || reference.trim() !== "");
  const problems = validateVoucher(type, filled.map((l) => ({
    accountId: l.accountId, debit: amount(l.debit), credit: amount(l.credit), cashOrBank: byId.get(l.accountId)?.cashOrBank ?? false,
  })));
  // Tally-style warning (not a block): cash or bank that would go negative after this voucher.
  const negatives = [...new Set(filled.map((l) => l.accountId))]
    .map((id) => byId.get(id)!)
    .filter((a) => a.cashOrBank)
    .map((a) => {
      const after = filled.filter((l) => l.accountId === a.id).reduce((b, l) => b.plus(amount(l.debit)).minus(amount(l.credit)), dec(a.balance));
      return { a, after };
    })
    .filter((x) => x.after.isNegative());
  const errorText = (code: string) => (t.has(`vouchers.errors.${code}`) ? t(`vouchers.errors.${code}`) : t("auth.errors.generic"));

  const update = (key: number, patch: Partial<Line>) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, ...patch } : l)));

  /** Typing on one side clears the other, and the next empty line is pre-filled with the balancing amount. */
  function setAmount(key: number, side: "debit" | "credit", value: string) {
    update(key, side === "debit" ? { debit: value, credit: "" } : { credit: value, debit: "" });
  }
  function addLine() {
    const diff = difference;
    const line = blank();
    if (!diff.isZero()) {
      if (diff.gt(0)) line.credit = diff.toFixed(2);
      else line.debit = diff.neg().toFixed(2);
    }
    setLines((ls) => [...ls, line]);
  }

  const formRef = useRef<HTMLFormElement>(null);
  const { takeIntent, finish } = useDocumentFormShortcuts({
    formRef, onSaveNew: true,
    onAddRow: () => { addLine(); focusLastRow(formRef.current); },
    rows: { lines, setLines },
  });
  async function submit(e: React.FormEvent, overrideReason?: string) {
    e.preventDefault();
    const intent = takeIntent();
    setHeld(false);
    if (incomplete) {
      setError(t("vouchers.errors.incomplete_line"));
      return;
    }
    if (problems.length) {
      setError(errorText(problems[0]!.code));
      return;
    }
    if (voucherHasNoEffect(filled)) {
      setError(errorText("no_net_effect"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const v = await api<{ id?: string; pendingApproval?: string }>("/vouchers", {
        body: {
          type, date, clientId, narration: narration || undefined, reference: reference || undefined,
          lines: filled.map((l) => ({ accountId: l.accountId, debit: AMOUNT.test(l.debit) ? l.debit : undefined, credit: AMOUNT.test(l.credit) ? l.credit : undefined })),
          ...(overrideReason ? { overrideHold: { reason: overrideReason } } : {}),
        },
      });
      // With journal approval on, the journal waits for an approver instead of posting: say so, and leave the form.
      if (v.pendingApproval) {
        setSent(true);
        setBusy(false);
        router.push("/accounts/vouchers#held");
        return;
      }
      finish(intent, { detail: `/accounts/vouchers/${v.id}`, fresh: `/accounts/vouchers/new?type=${type}`, doc: t(`vouchers.types.${type}`) });
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError && err.code === "payment_on_hold") setHeld(true);
      setError(errorText(err instanceof ApiError ? err.code : "generic"));
      setBusy(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={(e) => void submit(e)} data-density="compact" className="flex flex-col gap-3 lg:min-h-0 lg:flex-1">
      <div role="tablist" aria-label={t("vouchers.typeLabel")} className="grid grid-cols-2 border border-border md:grid-cols-4">
        {TYPES.map((x) => (
          <button key={x} type="button" role="tab" aria-selected={type === x} onClick={() => chooseType(x)}
            title={KEY[x]}
            className={clsx("border-b-2 border-r border-r-rule px-3 py-2 text-left transition-colors last:border-r-0 max-md:[&:nth-child(2)]:border-r-0", type === x ? "border-b-primary bg-primary-soft" : "border-b-transparent bg-surface hover:bg-surface-2")}>
            <span className={clsx("flex items-baseline justify-between text-sm font-semibold", type === x && "text-primary")}>{t(`vouchers.types.${x}`)}<kbd className="text-xs font-normal text-muted">{KEY[x]}</kbd></span>
            <span className="block text-xs text-muted">{t(`vouchers.typeHints.${x}`)}</span>
          </button>
        ))}
      </div>

      <Card className="p-3 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
        <div className="grid gap-4 md:grid-cols-[180px_1fr_200px]">
          <Field label={t("common.date")} htmlFor="v-date"><Input id="v-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
          <Field label={t("common.narration")} htmlFor="v-narr"><Input id="v-narr" value={narration} onChange={(e) => setNarration(e.target.value)} maxLength={500} /></Field>
          <Field label={t("vouchers.reference")} htmlFor="v-ref"><Input id="v-ref" value={reference} onChange={(e) => setReference(e.target.value)} maxLength={60} /></Field>
        </div>

        <div className="mt-4 grid gap-2 border-y border-rule bg-surface-2/70 px-2 py-2 sm:grid-cols-3">
          <div><p className="text-xs font-medium text-muted">{t("common.debit")}</p><p className="num mt-0.5 text-lg font-semibold">₹ {formatIndian(totalDr)}</p></div>
          <div><p className="text-xs font-medium text-muted">{t("common.credit")}</p><p className="num mt-0.5 text-lg font-semibold">₹ {formatIndian(totalCr)}</p></div>
          <div><p className="text-xs font-medium text-muted">{difference.isZero() ? t("vouchers.balanced") : t("vouchers.difference")}</p><p className={clsx("num mt-0.5 text-lg font-semibold", !difference.isZero() && "text-danger")}>₹ {formatIndian(difference.abs())}</p></div>
        </div>

        <div className="relative mt-2 min-h-0 overflow-auto lg:flex-1">
          <table className="w-full min-w-[680px] text-sm">
            <thead className="sticky top-0 z-10 bg-surface-2 text-left text-muted">
              <tr className={HEAD}>
                <th>{t("vouchers.account")}</th>
                <th className="w-44 text-right">{t("common.debit")}</th>
                <th className="w-44 text-right">{t("common.credit")}</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {lines.map((l, i) => (
                <tr key={l.key} data-key={l.key} className={ROW}>
                  <td className="p-0">
                    <Select value={l.accountId} onChange={(e) => update(l.key, { accountId: e.target.value })} aria-label={`${t("vouchers.account")} ${i + 1}`} className={gridCellClass}>
                      <option value="">{t("vouchers.chooseAccount")}</option>
                      {sorted.map((a) => <option key={a.id} value={a.id}>{localName(a, locale)} - {localName({ name: a.groupName, nameHi: a.groupNameHi }, locale)}</option>)}
                    </Select>
                  </td>
                  <td className="p-0">
                    <Input value={l.debit} onChange={(e) => setAmount(l.key, "debit", e.target.value)} inputMode="decimal" className={cn(gridCellClass, "num text-right")} aria-label={`${t("common.debit")} ${i + 1}`} aria-invalid={!!l.debit && !AMOUNT.test(l.debit)} />
                  </td>
                  <td className="p-0">
                    <Input value={l.credit} onChange={(e) => setAmount(l.key, "credit", e.target.value)} inputMode="decimal" className={cn(gridCellClass, "num text-right")} aria-label={`${t("common.credit")} ${i + 1}`} aria-invalid={!!l.credit && !AMOUNT.test(l.credit)} />
                  </td>
                  <td className="p-0 text-center">
                    {lines.length > 2 ? (
                      <button type="button" onClick={() => setLines((ls) => ls.filter((x) => x.key !== l.key))} className="rounded-md border border-border-input bg-surface p-1.5 text-muted hover:text-danger" title={t("common.remove")}>
                        <Trash2 className="size-4" aria-hidden /><span className="sr-only">{t("common.remove")}</span>
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-border font-semibold [&>td]:px-2 [&>td]:py-1.5">
                <td>
                  <Button type="button" variant="outline" size="sm" onClick={addLine} title="F3"><Plus className="size-4" aria-hidden />{t("vouchers.addLine")}</Button>
                </td>
                <td className="num text-right">₹ {formatIndian(totalDr)}</td>
                <td className="num text-right">₹ {formatIndian(totalCr)}</td>
                <td />
              </tr>
              {!difference.isZero() ? (
                <tr><td colSpan={4} className="px-2 pb-2 text-right text-sm text-danger">{t("vouchers.difference")}: ₹ {formatIndian(difference.abs())}</td></tr>
              ) : null}
            </tfoot>
          </table>
        </div>
      </Card>

      {negatives.map(({ a, after }) => (
        <p key={a.id} role="status" className="rounded-lg bg-accent-soft px-3 py-2 text-sm text-text">
          ⚠ {t("vouchers.negativeWarning", { account: localName(a, locale), amount: `−₹ ${formatIndian(after.abs())}` })}
        </p>
      ))}
      {error && !held ? <Alert>{error}</Alert> : null}
      {held ? <HoldOverride canOverride={canOverrideHold} busy={busy} onOverride={(reason) => void submit({ preventDefault() {} } as React.FormEvent, reason)} /> : null}
      <div className="sticky bottom-2 z-10 -mx-1 flex flex-wrap gap-3 rounded-xl border border-border bg-surface/95 p-2 shadow-overlay backdrop-blur-xl print:hidden">
        <Button type="submit" disabled={busy || sent || filled.length < 2} title="Ctrl+S">{t("vouchers.post")}</Button>
        <Button type="button" variant="outline" data-cancel onClick={() => router.back()}>{t("common.cancel")}</Button>
      </div>
    </form>
  );
}
