"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Button, Card, Field, Input } from "../ui";

/** The form for one contract or arrangement with a related party (Form MBP-4). Saving goes back to the register. */
export function RelatedPartyForm() {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim();
    const optional = (k: string) => text(k) || null;
    setBusy(true);
    setError(null);
    try {
      await api("/related-party-contracts", { body: {
        partyName: text("partyName"), relationship: text("relationship"), contractDetails: text("contractDetails"), contractDate: text("contractDate"),
        approvalDate: optional("approvalDate"), boardMeetingRef: optional("boardMeetingRef"), amount: optional("amount"),
      } });
      router.push("/settings/related-parties");
      router.refresh();
    } catch (err) {
      setError(errorText(t, err, ["relatedParties.errors"]));
      setBusy(false);
    }
  }

  return (
    <Card>
      <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
        {error ? <div className="md:col-span-2"><Alert>{error}</Alert></div> : null}
        <Field label={t("relatedParties.party")} htmlFor="rp-party" required><Input id="rp-party" name="partyName" required minLength={2} maxLength={200} /></Field>
        <Field label={t("relatedParties.relationship")} htmlFor="rp-rel" required><Input id="rp-rel" name="relationship" required minLength={2} maxLength={200} /></Field>
        <div className="md:col-span-2">
          <Field label={t("relatedParties.details")} htmlFor="rp-details" required><Input id="rp-details" name="contractDetails" required minLength={3} maxLength={4000} /></Field>
        </div>
        <Field label={t("relatedParties.contractDate")} htmlFor="rp-date" required><Input id="rp-date" name="contractDate" type="date" required /></Field>
        <Field label={t("relatedParties.approvalDate")} htmlFor="rp-approval"><Input id="rp-approval" name="approvalDate" type="date" /></Field>
        <Field label={t("relatedParties.boardRef")} htmlFor="rp-board"><Input id="rp-board" name="boardMeetingRef" maxLength={100} /></Field>
        <Field label={t("relatedParties.amount")} htmlFor="rp-amount"><Input id="rp-amount" name="amount" inputMode="decimal" pattern="\d{1,14}(\.\d{1,2})?" /></Field>
        <div className="md:col-span-2"><Button type="submit" loading={busy} disabled={busy}>{t("relatedParties.save")}</Button></div>
      </form>
    </Card>
  );
}
