"use client";
import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Alert, Button, Card, Field, Input, Select } from "@/components/ui";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { useDocumentFormShortcuts } from "../shortcuts/useDocumentFormShortcuts";

export interface ComplianceProfile {
  configured: boolean; constitution: string; sector?: string; gstRegime: string; stateCodes: string[]; turnoverLastFy: number; turnoverCurrentEst: number;
  employeeCount: number; networthClass: string; framework?: "AS" | "Ind AS" | null; foreign: boolean;
}

const CONSTITUTIONS = ["proprietorship", "partnership", "llp", "private_ltd", "public_ltd", "opc", "section_8", "trust", "society"] as const;
const REGIMES = ["unregistered", "regular", "composition", "qrmp", "sez", "exporter_lut"] as const;
const NETWORTH = ["smc", "non_smc", "listed"] as const;

/**
 * UX-3 (owner/CA answers, 9 Dec 2026): the compliance profile as a settings screen, for admins, saved with an audit entry by the API. The company type
 * decides whether the related-party register (Form MBP-4) applies, and the framework (AS or Ind AS) is used by the deferred-tax working.
 */
export function ComplianceProfileForm({ profile, canEdit }: { profile: ComplianceProfile; canEdit: boolean }) {
  const t = useTranslations("complianceProfile");
  const tRoot = useTranslations();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useDocumentFormShortcuts({ formRef }); // Ctrl+S saves, as on every other form

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const num = (k: string) => Number(String(f.get(k) ?? "0").replace(/[,\s₹]/g, "") || 0);
    const framework = String(f.get("framework") ?? "");
    const body = {
      constitution: String(f.get("constitution")), gstRegime: String(f.get("gstRegime")), networthClass: String(f.get("networthClass")),
      framework: framework === "AS" || framework === "Ind AS" ? framework : null,
      stateCodes: String(f.get("stateCodes") ?? "").split(/[\s,]+/).map((s) => s.trim()).filter(Boolean),
      turnoverLastFy: num("turnoverLastFy"), turnoverCurrentEst: num("turnoverCurrentEst"), employeeCount: Math.trunc(num("employeeCount")),
      sector: String(f.get("sector") ?? "").trim() || undefined, foreign: f.get("foreign") === "on",
    };
    if ([body.turnoverLastFy, body.turnoverCurrentEst, body.employeeCount].some((n) => !Number.isFinite(n) || n < 0)) { setError(t("errors.amount")); return; }
    if (body.stateCodes.some((s) => !/^\d{2}$/.test(s))) { setError(t("errors.state")); return; }
    setBusy(true); setError(null); setSaved(false);
    try { await api("/compliance/profile", { method: "PUT", body }); setSaved(true); router.refresh(); }
    catch (err) { setError(errorText(tRoot, err, ["complianceProfile.errors"])); }
    finally { setBusy(false); }
  }

  return (
    <Card>
      {!profile.configured ? <p className="mb-3 text-sm text-warning">{t("notConfigured")}</p> : null}
      <form ref={formRef} onSubmit={submit} className="grid gap-4 sm:grid-cols-2" aria-describedby="cp-note">
        <Field label={t("constitution")} htmlFor="cp-constitution" hint={t("constitutionHint")}>
          <Select id="cp-constitution" name="constitution" defaultValue={profile.constitution} disabled={!canEdit}>{CONSTITUTIONS.map((c) => <option key={c} value={c}>{t(`constitutions.${c}`)}</option>)}</Select>
        </Field>
        <Field label={t("framework")} htmlFor="cp-framework" hint={t("frameworkHint")}>
          <Select id="cp-framework" name="framework" defaultValue={profile.framework ?? ""} disabled={!canEdit}>
            <option value="">{t("frameworkDerived")}</option><option value="AS">AS</option><option value="Ind AS">Ind AS</option>
          </Select>
        </Field>
        <Field label={t("networthClass")} htmlFor="cp-networth">
          <Select id="cp-networth" name="networthClass" defaultValue={profile.networthClass} disabled={!canEdit}>{NETWORTH.map((c) => <option key={c} value={c}>{t(`networth.${c}`)}</option>)}</Select>
        </Field>
        <Field label={t("gstRegime")} htmlFor="cp-gst">
          <Select id="cp-gst" name="gstRegime" defaultValue={profile.gstRegime} disabled={!canEdit}>{REGIMES.map((c) => <option key={c} value={c}>{t(`regimes.${c}`)}</option>)}</Select>
        </Field>
        <Field label={t("stateCodes")} htmlFor="cp-states" hint={t("stateCodesHint")}>
          <Input id="cp-states" name="stateCodes" defaultValue={profile.stateCodes.join(", ")} disabled={!canEdit} />
        </Field>
        <Field label={t("sector")} htmlFor="cp-sector"><Input id="cp-sector" name="sector" maxLength={80} defaultValue={profile.sector ?? ""} disabled={!canEdit} /></Field>
        <Field label={t("turnoverLastFy")} htmlFor="cp-t1"><Input id="cp-t1" name="turnoverLastFy" inputMode="decimal" className="num text-right" defaultValue={profile.turnoverLastFy || ""} disabled={!canEdit} /></Field>
        <Field label={t("turnoverCurrentEst")} htmlFor="cp-t2"><Input id="cp-t2" name="turnoverCurrentEst" inputMode="decimal" className="num text-right" defaultValue={profile.turnoverCurrentEst || ""} disabled={!canEdit} /></Field>
        <Field label={t("employeeCount")} htmlFor="cp-emp"><Input id="cp-emp" name="employeeCount" inputMode="numeric" className="num text-right" defaultValue={profile.employeeCount || ""} disabled={!canEdit} /></Field>
        <label className="flex items-center gap-2 self-end pb-2 text-sm"><input type="checkbox" name="foreign" defaultChecked={profile.foreign} disabled={!canEdit} />{t("foreign")}</label>
        <p id="cp-note" className="text-xs text-muted sm:col-span-2">{t("note")}</p>
        {error ? <div className="sm:col-span-2"><Alert>{error}</Alert></div> : null}
        {saved ? <p role="status" className="text-sm text-success sm:col-span-2">{t("saved")}</p> : null}
        {canEdit ? <div className="sm:col-span-2"><Button type="submit" loading={busy} title="Ctrl+S">{t("save")}</Button></div> : <p className="text-sm text-muted sm:col-span-2">{t("readOnly")}</p>}
      </form>
    </Card>
  );
}
