"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Badge, Button, Card, Field, Input, Select } from "../ui";

export interface Change { id: string; entity: "item" | "account"; entityId: string; entityName: string; field: string; value: string | null; previous: string | null; effectiveFrom: string; status: "pending" | "applied" | "cancelled" | "failed"; note: string | null; error: string | null }
interface Option { id: string; name: string }

const NS = ["dated.errors"];
const TONE = { pending: "warning", applied: "success", cancelled: "neutral", failed: "danger" } as const;

/** Set a rate or term to change on a date, and see what is waiting and what already changed. */
export function DatedChanges({ changes, fields, items, parties, canItem, canParty }: { changes: Change[]; fields: Record<"item" | "account", string[]>; items: Option[]; parties: Option[]; canItem: boolean; canParty: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const kinds = [...(canItem ? (["item"] as const) : []), ...(canParty ? (["account"] as const) : [])];
  const [entity, setEntity] = useState<"item" | "account">(kinds[0] ?? "item");
  const [entityId, setEntityId] = useState("");
  const [field, setField] = useState(fields[entity][0] ?? "");
  const [value, setValue] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const records = entity === "item" ? items : parties;
  const label = (f: string) => t(`dated.fields.${f}`);
  const pending = changes.filter((c) => c.status === "pending");
  const past = changes.filter((c) => c.status !== "pending");

  async function call(fn: () => Promise<unknown>, done?: () => void) {
    setBusy(true);
    setError(null);
    try { await fn(); done?.(); router.refresh(); } catch (err) { setError(errorText(t, err, NS)); } finally { setBusy(false); }
  }
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    void call(() => api("/config/changes", { body: { entity, entityId, field, value: value.trim() === "" ? null : value.trim(), effectiveFrom: date, note: note.trim() || null } }), () => { setValue(""); setNote(""); });
  };
  const row = (c: Change) => (
    <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule px-4 py-2 text-sm last:border-0">
      <span className="whitespace-nowrap">{c.effectiveFrom}</span>
      <span className="font-medium">{c.entityName}</span>
      <span>{label(c.field)}: <span className="num font-medium">{c.value ?? "-"}</span>{c.previous !== null && c.status === "applied" ? <span className="ml-1 text-muted">({t("dated.from", { previous: c.previous })})</span> : null}</span>
      <Badge tone={TONE[c.status]}>{t(`dated.status.${c.status}`)}</Badge>
      {c.note ? <span className="text-muted">{c.note}</span> : null}
      {c.error ? <span className="text-danger">{c.error}</span> : null}
      {c.status === "pending" ? <button type="button" disabled={busy} onClick={() => call(() => api(`/config/changes/${c.id}/cancel`, { body: {} }))} className="ml-auto text-primary hover:underline">{t("dated.cancel")}</button> : null}
    </li>
  );

  return (
    <div className="flex flex-col gap-4">
      {error ? <Alert>{error}</Alert> : null}
      {kinds.length ? (
        <Card>
          <form onSubmit={submit} method="post" className="flex flex-wrap items-end gap-4">
            <Field label={t("dated.kind")} htmlFor="dc-kind">
              <Select id="dc-kind" value={entity} onChange={(e) => { const k = e.target.value as "item" | "account"; setEntity(k); setEntityId(""); setField(fields[k][0] ?? ""); }} className="w-56">
                {kinds.map((k) => <option key={k} value={k}>{t(`dated.${k}`)}</option>)}
              </Select>
            </Field>
            <Field label={t("dated.record")} htmlFor="dc-rec"><Select id="dc-rec" value={entityId} onChange={(e) => setEntityId(e.target.value)} required className="w-64"><option value="" />{records.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</Select></Field>
            <Field label={t("dated.field")} htmlFor="dc-field"><Select id="dc-field" value={field} onChange={(e) => setField(e.target.value)} className="w-48">{fields[entity].map((f) => <option key={f} value={f}>{label(f)}</option>)}</Select></Field>
            <Field label={t("dated.value")} htmlFor="dc-value" hint={t("dated.valueEmpty")}><Input id="dc-value" value={value} onChange={(e) => setValue(e.target.value)} inputMode="decimal" className="num w-32" /></Field>
            <Field label={t("dated.date")} htmlFor="dc-date"><Input id="dc-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
            <Field label={t("dated.note")} htmlFor="dc-note"><Input id="dc-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={200} className="w-56" /></Field>
            <Button type="submit" disabled={busy || !entityId || !date}>{t("dated.schedule")}</Button>
          </form>
        </Card>
      ) : null}
      <Card className="p-0">
        <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("dated.pending")}</h2>
        {pending.length ? <ul>{pending.map(row)}</ul> : <p className="px-4 py-6 text-center text-muted">{t("dated.none")}</p>}
      </Card>
      {past.length ? (
        <Card className="p-0">
          <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("dated.history")}</h2>
          <ul>{past.map(row)}</ul>
        </Card>
      ) : null}
    </div>
  );
}
