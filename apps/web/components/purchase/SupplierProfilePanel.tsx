"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Button, Card, Field, Input, Select } from "../ui";

export interface SupplierProfile {
  supplierId: string; supplier: string; leadDays: number | null; minOrderValue: string | null; moq: string | null; paymentTermsDays: number | null;
  freightTerms: "paid" | "to_pay" | "included" | null; freightPerUnit: string | null; defaultWarehouseId: string | null; notes: string | null;
}

/** What has been agreed with this supplier. New orders take their expected date from the lead time, and new bills their due date from the payment terms. */
export function SupplierProfilePanel({ profile, canEdit }: { profile: SupplierProfile; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [warehouses, setWarehouses] = useState<{ id: string; name: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (open && !warehouses.length) api<{ warehouses: { id: string; name: string; qualityHold?: boolean; archived?: boolean }[] }>("/inventory/setup").then((s) => setWarehouses(s.warehouses.filter((w) => !w.qualityHold && !w.archived))).catch(() => {});
  }, [open, warehouses.length]);

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    const num = (k: string) => (s(k) === "" ? null : Number(s(k)));
    setBusy(true); setError(null);
    try {
      await api(`/suppliers/${profile.supplierId}/profile`, { method: "PUT", body: {
        leadDays: num("leadDays"), paymentTermsDays: num("paymentTermsDays"), minOrderValue: s("minOrderValue") || null, moq: s("moq") || null,
        freightTerms: s("freightTerms") || null, freightPerUnit: s("freightPerUnit") || null, defaultWarehouseId: s("defaultWarehouseId") || null, notes: s("notes") || null,
      } });
      setOpen(false); router.refresh();
    } catch (err) { setError(errorText(t, err, ["supplierCycle.errors", "purchase.errors"])); } finally { setBusy(false); }
  }

  const dash = (v: string | number | null) => (v === null || v === "" ? "-" : String(v));
  const freight = profile.freightTerms ? t(`supplierCycle.profile.freight.${profile.freightTerms}`) : "-";
  return (
    <Card className="mb-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">{t("supplierCycle.profile.title")}</h2>
        {canEdit ? <Button variant="outline" onClick={() => setOpen((v) => !v)}>{open ? t("common.cancel") : t("supplierCycle.profile.edit")}</Button> : null}
      </div>
      {!open ? (
        <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div><dt className="text-muted">{t("supplierCycle.profile.leadDays")}</dt><dd className="num">{dash(profile.leadDays)}</dd></div>
          <div><dt className="text-muted">{t("supplierCycle.profile.paymentTermsDays")}</dt><dd className="num">{dash(profile.paymentTermsDays)}</dd></div>
          <div><dt className="text-muted">{t("supplierCycle.profile.minOrderValue")}</dt><dd className="num">{dash(profile.minOrderValue)}</dd></div>
          <div><dt className="text-muted">{t("supplierCycle.profile.moq")}</dt><dd className="num">{profile.moq === null ? "-" : Number(profile.moq)}</dd></div>
          <div><dt className="text-muted">{t("supplierCycle.profile.freightTerms")}</dt><dd>{freight}</dd></div>
          <div><dt className="text-muted">{t("supplierCycle.profile.freightPerUnit")}</dt><dd className="num">{dash(profile.freightPerUnit === null ? null : Number(profile.freightPerUnit))}</dd></div>
          <div className="sm:col-span-2"><dt className="text-muted">{t("supplierCycle.profile.notes")}</dt><dd>{dash(profile.notes)}</dd></div>
        </dl>
      ) : (
        <form onSubmit={save} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Field label={t("supplierCycle.profile.leadDays")} htmlFor="sp-lead" hint={t("supplierCycle.profile.leadHint")}><Input id="sp-lead" name="leadDays" inputMode="numeric" defaultValue={profile.leadDays ?? ""} className="num" /></Field>
          <Field label={t("supplierCycle.profile.paymentTermsDays")} htmlFor="sp-terms" hint={t("supplierCycle.profile.termsHint")}><Input id="sp-terms" name="paymentTermsDays" inputMode="numeric" defaultValue={profile.paymentTermsDays ?? ""} className="num" /></Field>
          <Field label={t("supplierCycle.profile.minOrderValue")} htmlFor="sp-minval"><Input id="sp-minval" name="minOrderValue" inputMode="decimal" defaultValue={profile.minOrderValue ?? ""} className="num" /></Field>
          <Field label={t("supplierCycle.profile.moq")} htmlFor="sp-moq"><Input id="sp-moq" name="moq" inputMode="decimal" defaultValue={profile.moq === null ? "" : Number(profile.moq)} className="num" /></Field>
          <Field label={t("supplierCycle.profile.freightTerms")} htmlFor="sp-ft">
            <Select id="sp-ft" name="freightTerms" defaultValue={profile.freightTerms ?? ""}><option value="">-</option>
              {(["paid", "to_pay", "included"] as const).map((k) => <option key={k} value={k}>{t(`supplierCycle.profile.freight.${k}`)}</option>)}</Select>
          </Field>
          <Field label={t("supplierCycle.profile.freightPerUnit")} htmlFor="sp-fpu" hint={t("supplierCycle.profile.freightHint")}><Input id="sp-fpu" name="freightPerUnit" inputMode="decimal" defaultValue={profile.freightPerUnit === null ? "" : Number(profile.freightPerUnit)} className="num" /></Field>
          <Field label={t("supplierCycle.profile.defaultWarehouse")} htmlFor="sp-wh">
            <Select id="sp-wh" name="defaultWarehouseId" defaultValue={profile.defaultWarehouseId ?? ""}><option value="">-</option>{warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}</Select>
          </Field>
          <Field label={t("supplierCycle.profile.notes")} htmlFor="sp-notes"><Input id="sp-notes" name="notes" maxLength={500} defaultValue={profile.notes ?? ""} /></Field>
          <div className="flex items-end"><Button type="submit" disabled={busy}>{t("common.save")}</Button></div>
        </form>
      )}
      {error ? <div className="mt-3"><Alert>{error}</Alert></div> : null}
    </Card>
  );
}
