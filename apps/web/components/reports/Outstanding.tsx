import { getFormatter, getTranslations } from "next-intl/server";
import { DateFilter } from "../DateFilter";
import { Card, PageHeader } from "../ui";
import { rupees, todayIso } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

interface Row {
  partyId: string; name: string; phone: string | null; balance: string; advance: string;
  buckets: Record<"notDue" | "d0_30" | "d31_60" | "d61_90" | "d90plus", string>;
  openItems: { number: string; date: string; dueOn: string; amount: string; daysOverdue: number }[];
}

const BUCKETS = ["notDue", "d0_30", "d31_60", "d61_90", "d90plus"] as const;

/** Receivables or payables with ageing buckets; each party expands to its open bills. */
export async function Outstanding({ kind, asOf }: { kind: "receivables" | "payables"; asOf?: string }) {
  const date = asOf ?? todayIso();
  const t = await getTranslations();
  const format = await getFormatter();
  const data = await serverApi<{ rows: Row[]; total: string }>(`/reports/${kind}?asOf=${date}`);
  const totals = Object.fromEntries(BUCKETS.map((b) => [b, data.rows.reduce((s, r) => s + Number(r.buckets[b]), 0)]));
  const cell = (v: string | number, danger = false, key?: string) => (
    <td key={key} className={`num px-4 py-2.5 text-right ${danger && Number(v) > 0 ? "text-danger" : ""}`}>{Number(v) ? rupees(String(v)) : ""}</td>
  );

  return (
    <>
      <PageHeader title={t(`outstanding.${kind}Title`)} subtitle={t(`outstanding.${kind}Subtitle`)} actions={<DateFilter asOf={date} />} />
      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="px-4 py-3 font-medium">{t("outstanding.party")}</th>
                {BUCKETS.map((b) => <th key={b} className="px-4 py-3 text-right font-medium">{t(`outstanding.${b}`)}</th>)}
                <th className="px-4 py-3 text-right font-medium">{t("outstanding.balance")}</th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r.partyId} className="border-b border-border align-top last:border-0">
                  <td className="px-4 py-2.5">
                    <details>
                      <summary className="cursor-pointer font-medium">{r.name}</summary>
                      <ul className="mt-2 space-y-1 text-xs text-muted">
                        {r.openItems.map((o) => (
                          <li key={`${o.number}${o.date}`} className="flex gap-3">
                            <span className="font-mono">{o.number}</span>
                            <span>{format.dateTime(new Date(`${o.date}T00:00:00`), { dateStyle: "medium" })}</span>
                            <span className={o.daysOverdue ? "text-danger" : ""}>{t("outstanding.overdue", { days: o.daysOverdue })}</span>
                            <span className="num ml-auto">{rupees(o.amount)}</span>
                          </li>
                        ))}
                        {Number(r.advance) ? <li>{t("outstanding.advance")}: {rupees(r.advance)}</li> : null}
                      </ul>
                    </details>
                    {r.phone ? <span className="block text-xs text-muted">{r.phone}</span> : null}
                  </td>
                  {cell(r.buckets.notDue)}{cell(r.buckets.d0_30, true)}{cell(r.buckets.d31_60, true)}{cell(r.buckets.d61_90, true)}{cell(r.buckets.d90plus, true)}
                  <td className="num px-4 py-2.5 text-right font-semibold">{rupees(r.balance)}</td>
                </tr>
              ))}
              {!data.rows.length ? <tr><td colSpan={7} className="px-4 py-10 text-center text-muted">{t("outstanding.none")}</td></tr> : null}
            </tbody>
            {data.rows.length ? (
              <tfoot>
                <tr className="border-t-2 border-border font-semibold">
                  <td className="px-4 py-3">{t("common.total")}</td>
                  {BUCKETS.map((b) => cell(totals[b]!, false, b))}
                  <td className="num px-4 py-3 text-right">{rupees(data.total)}</td>
                </tr>
              </tfoot>
            ) : null}
          </table>
        </div>
      </Card>
    </>
  );
}
