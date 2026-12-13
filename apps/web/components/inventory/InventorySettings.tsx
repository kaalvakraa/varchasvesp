"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import type { WarehouseOption } from "@/lib/masters";
import { Alert, Button, Card, Field, Input, Select } from "../ui";

export function InventorySettings({ setup, canChangeMethod, canAddWarehouse, canEditWarehouse = canAddWarehouse, branches = [] }: { setup: { warehouses: WarehouseOption[]; valuationMethod: string; valuationMethodLocked: boolean }; canChangeMethod: boolean; canAddWarehouse: boolean; canEditWarehouse?: boolean; branches?: { id: string; name: string }[] }) {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [branchId, setBranchId] = useState("");
  // A branch picker only means something when the business has more than one branch.
  const pickBranch = branches.length > 1;
  const [reason, setReason] = useState("");
  const [renaming, setRenaming] = useState<{ id: string; name: string } | null>(null);

  const run = async (fn: () => Promise<unknown>) => {
    setError(null);
    try {
      await fn();
      router.refresh();
    } catch (err) {
      setError(errorText(t, err, ["inventorySettings.errors"]));
    }
  };

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      {error ? <Alert>{error}</Alert> : null}
      <Card>
        <h2 className="font-semibold">{t("inventorySettings.valuation")}</h2>
        <p className="mt-1 text-sm text-muted">{setup.valuationMethodLocked ? t("inventorySettings.valuationLocked") : t("inventorySettings.valuationHint")}</p>
        {canChangeMethod && !setup.valuationMethodLocked ? <div className="mt-3 max-w-md"><Field label={t("inventorySettings.reason")} htmlFor="valuation-reason"><Input id="valuation-reason" value={reason} onChange={(e) => setReason(e.target.value)} maxLength={300} placeholder={t("inventorySettings.reasonPlaceholder")} /></Field></div> : null}
        <div role="radiogroup" className="mt-4 flex flex-wrap gap-3">
          {(["average", "fifo"] as const).map((m) => (
            <label key={m} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm ${setup.valuationMethod === m ? "border-primary bg-primary-soft" : "border-border"}`}>
              <input type="radio" name="method" checked={setup.valuationMethod === m} disabled={!canChangeMethod || setup.valuationMethodLocked}
                onChange={() => run(() => api("/inventory/valuation-method", { method: "PATCH", body: { method: m, reason } }))} className="accent-[var(--primary)]" />
              <span className="first-letter:uppercase">{m === "fifo" ? t("stock.methodFifo") : t("stock.methodAverage")}</span>
            </label>
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="font-semibold">{t("inventorySettings.warehouses")}</h2>
        <ul className="mt-3 divide-y divide-border text-sm">
          {setup.warehouses.map((w) => (
            <li key={w.id} className="flex flex-wrap items-center gap-2 py-2">
              {renaming?.id === w.id ? (
                <form className="flex flex-1 items-center gap-2" onSubmit={(e) => { e.preventDefault(); run(async () => { await api(`/warehouses/${w.id}`, { method: "PATCH", body: { name: renaming.name } }); setRenaming(null); }); }}>
                  <Input value={renaming.name} onChange={(e) => setRenaming({ id: w.id, name: e.target.value })} onKeyDown={(e) => { if (e.key === "Escape") setRenaming(null); }} required maxLength={80} autoFocus aria-label={t("inventorySettings.warehouseName")} className="h-8 flex-1" />
                  <Button type="submit" className="h-8">{t("common.save")}</Button>
                  <Button type="button" variant="ghost" className="h-8" onClick={() => setRenaming(null)}>{t("common.cancel")}</Button>
                </form>
              ) : (
                <span className={w.archived ? "flex-1 text-muted line-through" : "flex-1"}>{w.name}</span>
              )}
              {pickBranch ? (
                <Select value={w.branchId ?? ""} disabled={!canEditWarehouse || w.archived} aria-label={t("inventorySettings.branchOf", { name: w.name })} className="h-8 w-48"
                  onChange={(e) => run(() => api(`/warehouses/${w.id}`, { method: "PATCH", body: { branchId: e.target.value || null } }))}>
                  <option value="">{t("inventorySettings.noBranch")}</option>
                  {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </Select>
              ) : null}
              {w.isDefault ? <span className="rounded bg-primary-soft px-2 py-0.5 text-xs text-primary">{t("inventorySettings.default")}</span> : null}
              {w.archived ? <span className="text-xs text-muted">{t("common.archived")}</span> : null}
              {canEditWarehouse && renaming?.id !== w.id ? (
                <>
                  <Button type="button" variant="ghost" className="h-8 px-2" onClick={() => setRenaming({ id: w.id, name: w.name })}>{t("inventorySettings.rename")}</Button>
                  {!w.isDefault && !w.inTransit && !w.qualityHold ? (
                    <Button type="button" variant="ghost" className="h-8 px-2" onClick={() => run(() => api(`/warehouses/${w.id}`, { method: "PATCH", body: { archived: !w.archived } }))}>
                      {w.archived ? t("inventorySettings.restore") : t("inventorySettings.archive")}
                    </Button>
                  ) : null}
                </>
              ) : null}
            </li>
          ))}
        </ul>
        {canAddWarehouse ? (
          <form className="mt-4 flex items-end gap-3" onSubmit={(e) => { e.preventDefault(); run(async () => { await api("/warehouses", { body: { name, ...(branchId ? { branchId } : {}) } }); setName(""); setBranchId(""); }); }}>
            <div className="flex-1"><Field label={t("inventorySettings.warehouseName")} htmlFor="wh-name"><Input id="wh-name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} /></Field></div>
            {pickBranch ? (
              <Field label={t("inventorySettings.branch")} htmlFor="wh-branch">
                <Select id="wh-branch" value={branchId} onChange={(e) => setBranchId(e.target.value)} className="w-48">
                  <option value="">{t("inventorySettings.noBranch")}</option>
                  {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </Select>
              </Field>
            ) : null}
            <Button type="submit" variant="outline">{t("inventorySettings.addWarehouse")}</Button>
          </form>
        ) : null}
      </Card>
    </div>
  );
}
