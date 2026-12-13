import { getTranslations } from "next-intl/server";
import { ComplianceProfileForm, type ComplianceProfile } from "@/components/settings/ComplianceProfileForm";
import { Card, PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

interface Applicability {
  accounting: { framework: "AS" | "Ind AS"; scheduleIIIDivision: "I" | "II" | null; cashFlowStatement: boolean; caro2020: boolean };
  companySecretary: { applies: boolean; forms: string[] };
  notes: string[];
}

export async function generateMetadata() {
  return { title: (await getTranslations("complianceProfile"))("title") };
}

/** UX-3: the compliance profile, editable by whoever may edit settings; the derived result is shown read-only beside it. */
export default async function ComplianceProfilePage() {
  const t = await getTranslations("complianceProfile");
  const [{ profile, applicability: applies }, me] = await Promise.all([
    serverApi<{ profile: ComplianceProfile; applicability: Applicability }>("/compliance/applicability"),
    serverApi<Me>("/auth/me"),
  ]);
  const yesNo = (b: boolean) => (b ? t("yes") : t("no"));
  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <ComplianceProfileForm profile={profile} canEdit={me.permissions.includes("settings.edit")} />
        <Card>
          <h2 className="mb-2 text-sm font-semibold">{t("derived")}</h2>
          <table className="w-full border-collapse text-sm">
            <tbody>
              <tr className="border-b border-border"><th className="py-1.5 pr-3 text-left font-normal text-muted">{t("framework")}</th><td className="py-1.5">{applies.accounting.framework}</td></tr>
              <tr className="border-b border-border"><th className="py-1.5 pr-3 text-left font-normal text-muted">{t("scheduleIII")}</th><td className="py-1.5">{applies.accounting.scheduleIIIDivision ? t("division", { d: applies.accounting.scheduleIIIDivision }) : t("notCompany")}</td></tr>
              <tr className="border-b border-border"><th className="py-1.5 pr-3 text-left font-normal text-muted">{t("relatedParty")}</th><td className="py-1.5">{yesNo(profile.configured && applies.accounting.scheduleIIIDivision !== null)}</td></tr>
              <tr className="border-b border-border"><th className="py-1.5 pr-3 text-left font-normal text-muted">{t("caro")}</th><td className="py-1.5">{yesNo(applies.accounting.caro2020)}</td></tr>
            </tbody>
          </table>
          {applies.notes.length ? <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-muted">{applies.notes.map((n) => <li key={n}>{n}</li>)}</ul> : null}
        </Card>
      </div>
    </>
  );
}
