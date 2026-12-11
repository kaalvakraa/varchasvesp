import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { VerifyAudit } from "@/components/settings/VerifyAudit";
import { Card, PageHeader } from "@/components/ui";
import { auditChanges } from "@/lib/audit-changes";
import { serverApi } from "@/lib/server-api";

interface Entry { id: number; action: string; entity: string; entityId: string | null; before: unknown; after: Record<string, unknown> | null; at: string; userName: string | null }
type Props = { searchParams: Promise<{ before?: string }> };

const PAGE = 100;

export async function generateMetadata() {
  return { title: (await getTranslations("audit"))("title") };
}

export default async function AuditLogPage({ searchParams }: Props) {
  const t = await getTranslations("audit");
  const format = await getFormatter();
  // CS-004: older entries are reached page by page through the API's `before` cursor (entries below this number).
  const { before } = await searchParams;
  const cursor = before && /^\d{1,18}$/.test(before) ? before : null;
  const entries = await serverApi<Entry[]>(`/audit-log?limit=${PAGE}${cursor ? `&before=${cursor}` : ""}`);
  const oldest = entries.at(-1);
  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <VerifyAudit />
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="py-2 pr-4 font-medium">{t("when")}</th>
                <th className="py-2 pr-4 font-medium">{t("who")}</th>
                <th className="py-2 pr-4 font-medium">{t("what")}</th>
                <th className="py-2 font-medium">{t("details")}</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.id} className="border-b border-border align-top last:border-0">
                  <td className="py-2.5 pr-4 whitespace-nowrap">{format.dateTime(new Date(e.at), { dateStyle: "medium", timeStyle: "short" })}</td>
                  <td className="py-2.5 pr-4">{e.userName ?? "-"}</td>
                  <td className="py-2.5 pr-4">{t.has(`actions.${e.action}`) ? t(`actions.${e.action}`) : e.action} · {e.entity}</td>
                  <td className="py-2.5 font-mono text-xs break-all text-muted">
                    {/* Each field as old → new: the old value is what the edit log exists to keep. */}
                    {auditChanges(e.before, e.after).map((c) => (
                      <div key={c.field}>
                        <span className="text-text">{c.field}</span>:{" "}
                        {c.from !== undefined ? <del className="decoration-danger/60">{c.from}</del> : null}
                        {c.from !== undefined && c.to !== undefined ? " → " : null}
                        {c.to !== undefined ? <ins className="text-text no-underline">{c.to}</ins> : null}
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {entries.length === PAGE && oldest ? (
          <div className="mt-4">
            <Link href={`/settings/audit-log?before=${oldest.id}`} className="text-sm text-primary hover:underline">{t("loadMore")}</Link>
          </div>
        ) : null}
      </Card>
    </>
  );
}
