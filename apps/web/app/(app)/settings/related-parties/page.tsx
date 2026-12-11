import { Handshake } from "lucide-react";
import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { Card, PageHeader } from "@/components/ui";
import { rupees } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

export interface RelatedPartyContract {
  id: string; partyName: string; relationship: string; contractDetails: string; contractDate: string;
  approvalDate: string | null; boardMeetingRef: string | null; amount: string | null; archived: boolean;
}

export async function generateMetadata() {
  return { title: (await getTranslations("relatedParties"))("title") };
}

/** The register of contracts or arrangements with related parties (Companies Act s.189, Form MBP-4): companies only (CS-018). */
export default async function RelatedPartiesPage() {
  const t = await getTranslations("relatedParties");
  const format = await getFormatter();
  const [me, reg] = await Promise.all([
    serverApi<Me>("/auth/me"),
    serverApi<{ applies: boolean; rows: RelatedPartyContract[] }>("/related-party-contracts"),
  ]);
  const canAdd = reg.applies && me.permissions.includes("company.edit");
  const day = (d: string | null) => (d ? format.dateTime(new Date(`${d}T00:00:00`), { dateStyle: "medium" }) : "-");
  return (
    <>
      <PageHeader icon={Handshake} title={t("title")} subtitle={t("subtitle")} print
        actions={canAdd ? <Link href="/settings/related-parties/new" className="inline-flex h-9 items-center rounded-md bg-primary px-3 text-sm font-semibold text-on-primary hover:bg-primary-hover">{t("add")}</Link> : undefined} />
      {!reg.applies ? (
        <Card><p className="text-sm text-muted">{t("notCompany")}</p></Card>
      ) : (
        <Card className="p-0">
          {reg.rows.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-[0.9286rem]">
                <thead>
                  <tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted">
                    <th className="px-3 py-1.5">{t("party")}</th><th className="px-3 py-1.5">{t("relationship")}</th><th className="px-3 py-1.5">{t("details")}</th>
                    <th className="px-3 py-1.5">{t("contractDate")}</th><th className="px-3 py-1.5">{t("approvalDate")}</th><th className="px-3 py-1.5">{t("boardRef")}</th>
                    <th className="px-3 py-1.5 text-right">{t("amount")}</th>
                  </tr>
                </thead>
                <tbody>
                  {reg.rows.map((r) => (
                    <tr key={r.id} className="border-b border-rule align-top last:border-0">
                      <td className="px-3 py-2 font-medium">{r.partyName}</td>
                      <td className="px-3 py-2">{r.relationship}</td>
                      <td className="px-3 py-2 text-muted">{r.contractDetails}</td>
                      <td className="px-3 py-2 whitespace-nowrap">{day(r.contractDate)}</td>
                      <td className="px-3 py-2 whitespace-nowrap">{day(r.approvalDate)}</td>
                      <td className="px-3 py-2">{r.boardMeetingRef ?? "-"}</td>
                      <td className="num px-3 py-2 text-right whitespace-nowrap">{r.amount ? rupees(r.amount) : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="px-4 py-8 text-center text-muted">{t("empty")}</p>}
        </Card>
      )}
    </>
  );
}
