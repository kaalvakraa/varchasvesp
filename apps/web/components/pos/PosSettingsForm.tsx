"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Button, Card, Field, Input, Select } from "../ui";
import type { Terminal } from "./Billing";
import type { PosSettings } from "./Checkout";
import { POS_NS } from "./Checkout";

type Opt = { id: string; name: string };
const NS = [...POS_NS, "settings.errors"];

export function PosSettingsForm({ settings, canEdit }: { settings: PosSettings; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [loyalty, setLoyalty] = useState(settings.loyaltyEnabled);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    setError(null);
    setSaved(false);
    try {
      await api("/pos/settings", {
        method: "PUT",
        body: {
          pricesIncludeTax: f.get("pricesIncludeTax") === "on", restaurant: f.get("restaurant") === "on",
          serviceChargePct: s("serviceChargePct") || "0", serviceChargeGstRate: s("serviceChargeGstRate") || "5",
          loyaltyEnabled: loyalty, ...(loyalty ? { loyaltyPointsPer100: Number(s("loyaltyPointsPer100") || 1), loyaltyPointValue: s("loyaltyPointValue") || "1", loyaltyMaxRedeemPct: s("loyaltyMaxRedeemPct") || "20", referralPoints: Number(s("referralPoints") || 0) } : {}),
          receiptFooter: s("receiptFooter") || null,
        },
      });
      setSaved(true);
      router.refresh();
    } catch (err) { setError(errorText(t, err, NS)); }
  }
  const check = (name: string, label: string, on: boolean) => (
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" name={name} defaultChecked={on} disabled={!canEdit} className="size-4 accent-[var(--primary)]" />{label}</label>
  );
  return (
    <Card>
      <form onSubmit={save} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="flex flex-col gap-3 md:col-span-2 xl:col-span-4">
          {check("pricesIncludeTax", t("pos.settings.pricesIncludeTax"), settings.pricesIncludeTax)}
          {check("restaurant", t("pos.settings.restaurant"), settings.restaurant)}
        </div>
        <Field label={t("pos.settings.serviceChargePct")} htmlFor="ps-sc" hint={t("pos.settings.serviceChargeHint")}><Input id="ps-sc" name="serviceChargePct" defaultValue={Number(settings.serviceChargePct) || ""} inputMode="decimal" className="num" disabled={!canEdit} /></Field>
        <Field label={t("pos.settings.serviceChargeGst")} htmlFor="ps-scg"><Input id="ps-scg" name="serviceChargeGstRate" defaultValue={Number(settings.serviceChargeGstRate)} inputMode="decimal" className="num" disabled={!canEdit} /></Field>
        <div className="md:col-span-2 xl:col-span-4">
          <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={loyalty} onChange={(e) => setLoyalty(e.target.checked)} disabled={!canEdit} className="size-4 accent-[var(--primary)]" />{t("pos.settings.loyaltyEnabled")}</label>
        </div>
        {loyalty ? (
          <>
            <Field label={t("pos.settings.pointsPer100")} htmlFor="ps-pp"><Input id="ps-pp" name="loyaltyPointsPer100" defaultValue={settings.loyaltyPointsPer100} inputMode="numeric" className="num" disabled={!canEdit} /></Field>
            <Field label={t("pos.settings.pointValue")} htmlFor="ps-pv"><Input id="ps-pv" name="loyaltyPointValue" defaultValue={Number(settings.loyaltyPointValue)} inputMode="decimal" className="num" disabled={!canEdit} /></Field>
            <Field label={t("pos.settings.maxRedeem")} htmlFor="ps-mr"><Input id="ps-mr" name="loyaltyMaxRedeemPct" defaultValue={Number(settings.loyaltyMaxRedeemPct)} inputMode="decimal" className="num" disabled={!canEdit} /></Field>
            <Field label={t("pos.promo.referralPoints")} htmlFor="ps-ref" hint={t("pos.promo.referralPointsHint")}><Input id="ps-ref" name="referralPoints" defaultValue={settings.referralPoints ?? 0} inputMode="numeric" className="num" disabled={!canEdit} /></Field>
          </>
        ) : null}
        <div className="md:col-span-2 xl:col-span-4">
          <Field label={t("pos.settings.footer")} htmlFor="ps-footer"><Input id="ps-footer" name="receiptFooter" defaultValue={settings.receiptFooter ?? ""} maxLength={300} disabled={!canEdit} /></Field>
        </div>
        {error ? <div className="md:col-span-2 xl:col-span-4"><Alert>{error}</Alert></div> : null}
        {canEdit ? <div className="flex items-center gap-3 md:col-span-2 xl:col-span-4"><Button type="submit">{t("pos.settings.save")}</Button>{saved ? <span className="text-sm text-success">{t("common.saved")}</span> : null}</div> : null}
      </form>
    </Card>
  );
}

export function TerminalsEditor({ terminals, warehouses, devices, canEdit }: { terminals: Terminal[]; warehouses: Opt[]; devices: Opt[] | null; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [rows, setRows] = useState(terminals.map((x) => ({ id: x.id as string | undefined, code: x.code, name: x.name, warehouseId: x.warehouseId, deviceId: x.deviceId ?? "", archived: x.archived })));
  const [error, setError] = useState<string | null>(null);
  const set = (i: number, patch: Partial<(typeof rows)[number]>) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  async function save(i: number) {
    const r = rows[i]!;
    setError(null);
    try {
      const body = { name: r.name, ...(r.warehouseId ? { warehouseId: r.warehouseId } : {}), ...(devices ? { deviceId: r.deviceId || null } : {}), archived: r.archived };
      await api(r.id ? `/pos/terminals/${r.id}` : "/pos/terminals", { method: r.id ? "PUT" : "POST", body });
      router.refresh();
    } catch (err) { setError(errorText(t, err, NS)); }
  }
  return (
    <Card>
      <h2 className="mb-3 font-semibold">{t("pos.settings.terminals")}</h2>
      <div className="flex flex-col gap-3">
        {rows.map((r, i) => (
          <div key={r.id ?? `new-${i}`} className="grid items-end gap-3 md:grid-cols-[60px_1fr_1fr_1fr_auto_auto]">
            <span className="pb-2 font-mono text-sm text-muted">{r.code || "-"}</span>
            <Field label={t("pos.settings.terminalName")} htmlFor={`pt-n-${i}`}><Input id={`pt-n-${i}`} value={r.name} onChange={(e) => set(i, { name: e.target.value })} maxLength={60} disabled={!canEdit} /></Field>
            <Field label={t("pos.settings.warehouse")} htmlFor={`pt-w-${i}`}>
              <Select id={`pt-w-${i}`} value={r.warehouseId} onChange={(e) => set(i, { warehouseId: e.target.value })} disabled={!canEdit}>
                {!r.warehouseId ? <option value="">-</option> : null}
                {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
              </Select>
            </Field>
            <Field label={t("pos.settings.device")} htmlFor={`pt-d-${i}`}>
              <Select id={`pt-d-${i}`} value={r.deviceId} onChange={(e) => set(i, { deviceId: e.target.value })} disabled={!canEdit || !devices}>
                <option value="">{t("pos.settings.noDevice")}</option>
                {(devices ?? []).map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </Select>
            </Field>
            <label className="flex items-center gap-2 pb-2 text-sm"><input type="checkbox" checked={r.archived} onChange={(e) => set(i, { archived: e.target.checked })} disabled={!canEdit || !r.id} className="size-4 accent-[var(--primary)]" />{t("common.archived")}</label>
            {canEdit ? <Button variant="outline" onClick={() => save(i)} disabled={r.name.trim().length < 2}>{t("pos.settings.save")}</Button> : <span />}
          </div>
        ))}
      </div>
      {canEdit ? <Button variant="ghost" className="-ml-3 mt-2" onClick={() => setRows([...rows, { id: undefined, code: "", name: "", warehouseId: warehouses[0]?.id ?? "", deviceId: "", archived: false }])}><Plus className="size-4" aria-hidden />{t("pos.settings.addTerminal")}</Button> : null}
      {error ? <div className="mt-3"><Alert>{error}</Alert></div> : null}
    </Card>
  );
}

export function TablesEditor({ tables, canEdit }: { tables: { id: string; name: string; area: string | null; seats: number }[]; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [rows, setRows] = useState(tables.map((x) => ({ id: x.id as string | undefined, name: x.name, area: x.area ?? "", seats: String(x.seats), archived: false })));
  const [error, setError] = useState<string | null>(null);
  const set = (i: number, patch: Partial<(typeof rows)[number]>) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  async function save(i: number) {
    const r = rows[i]!;
    setError(null);
    try {
      await api(r.id ? `/pos/tables/${r.id}` : "/pos/tables", { method: r.id ? "PUT" : "POST", body: { name: r.name, ...(r.area ? { area: r.area } : {}), seats: Number(r.seats) || 4, archived: r.archived } });
      router.refresh();
    } catch (err) { setError(errorText(t, err, NS)); }
  }
  return (
    <Card>
      <h2 className="mb-3 font-semibold">{t("pos.settings.tables")}</h2>
      <div className="flex flex-col gap-3">
        {rows.map((r, i) => (
          <div key={r.id ?? `new-${i}`} className="grid items-end gap-3 md:grid-cols-[1fr_1fr_100px_auto_auto]">
            <Field label={t("pos.settings.tableName")} htmlFor={`tt-n-${i}`}><Input id={`tt-n-${i}`} value={r.name} onChange={(e) => set(i, { name: e.target.value })} maxLength={20} disabled={!canEdit} /></Field>
            <Field label={t("pos.settings.area")} htmlFor={`tt-a-${i}`}><Input id={`tt-a-${i}`} value={r.area} onChange={(e) => set(i, { area: e.target.value })} maxLength={30} disabled={!canEdit} /></Field>
            <Field label={t("pos.settings.seats")} htmlFor={`tt-s-${i}`}><Input id={`tt-s-${i}`} value={r.seats} onChange={(e) => set(i, { seats: e.target.value.replace(/\D/g, "") })} inputMode="numeric" className="num" disabled={!canEdit} /></Field>
            <label className="flex items-center gap-2 pb-2 text-sm"><input type="checkbox" checked={r.archived} onChange={(e) => set(i, { archived: e.target.checked })} disabled={!canEdit || !r.id} className="size-4 accent-[var(--primary)]" />{t("common.archived")}</label>
            {canEdit ? <Button variant="outline" onClick={() => save(i)} disabled={!r.name.trim()}>{t("pos.settings.save")}</Button> : <span />}
          </div>
        ))}
      </div>
      {canEdit ? <Button variant="ghost" className="-ml-3 mt-2" onClick={() => setRows([...rows, { id: undefined, name: "", area: rows.at(-1)?.area ?? "", seats: "4", archived: false }])}><Plus className="size-4" aria-hidden />{t("pos.settings.addTable")}</Button> : null}
      {error ? <div className="mt-3"><Alert>{error}</Alert></div> : null}
    </Card>
  );
}
