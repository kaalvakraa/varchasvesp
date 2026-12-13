"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { useDocumentFormShortcuts } from "@/components/shortcuts/useDocumentFormShortcuts";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Button, Card, Field, Input } from "../ui";

const NS = ["benefits.errors"];

/** Posts the journal that brings the gratuity and leave encashment provisions to the required figures at the date. */
export function PostProvision({ asOf, change }: { asOf: string; change: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  async function post() {
    setBusy(true); setError(null);
    try {
      const r = await api<{ voucherId: string | null }>("/employee-benefits/provision", { body: { asOf } });
      setDone(r.voucherId ? t("benefits.posted") : t("benefits.nothingToPost"));
      router.refresh();
    } catch (err) {
      setError(errorText(t, err, NS));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={post} loading={busy} disabled={!change}>{t("benefits.post")}</Button>
      {!change ? <span className="text-sm text-muted">{t("benefits.inStep")}</span> : null}
      {done ? <span className="text-sm text-success">{done}</span> : null}
      {error ? <Alert>{error}</Alert> : null}
    </div>
  );
}

/** Records the actuary's year-end figures for a financial year; a figure left blank keeps that benefit on the formula. */
export function ValuationForm({ fy }: { fy: string }) {
  const t = useTranslations();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  useDocumentFormShortcuts({ formRef });
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null); setSaved(false);
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      await api("/employee-benefits/valuations", { method: "PUT", body: { fy: f.fy, gratuity: f.gratuity || null, leaveEncashment: f.leave || null, note: f.note } });
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError(errorText(t, err, NS));
    }
  }
  return (
    <Card>
      <h2 className="font-semibold">{t("benefits.valuation.title")}</h2>
      <p className="text-sm text-muted">{t("benefits.valuation.hint")}</p>
      <form ref={formRef} onSubmit={save} className="mt-3 grid gap-4 md:grid-cols-4">
        <Field label={t("benefits.valuation.fy")} htmlFor="bv-fy"><Input id="bv-fy" name="fy" defaultValue={fy} pattern="\d{4}-\d{2}" required className="num" /></Field>
        <Field label={t("benefits.gratuity")} htmlFor="bv-g"><Input id="bv-g" name="gratuity" inputMode="decimal" pattern="\d+(\.\d{1,2})?" className="num text-right" /></Field>
        <Field label={t("benefits.leave")} htmlFor="bv-l"><Input id="bv-l" name="leave" inputMode="decimal" pattern="\d+(\.\d{1,2})?" className="num text-right" /></Field>
        <Field label={t("benefits.valuation.note")} htmlFor="bv-n"><Input id="bv-n" name="note" minLength={3} maxLength={500} required /></Field>
        <div className="flex items-center gap-3 md:col-span-4">
          <Button type="submit">{t("benefits.valuation.save")}</Button>
          {saved ? <span className="text-sm text-success">{t("common.saved")}</span> : null}
        </div>
        {error ? <div className="md:col-span-4"><Alert>{error}</Alert></div> : null}
      </form>
    </Card>
  );
}
