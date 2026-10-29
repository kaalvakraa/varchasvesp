import { BookOpen } from "lucide-react";
import Link from "next/link";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { DateFilter } from "@/components/DateFilter";
import { Card, PageHeader } from "@/components/ui";
import { drCr, fyStart, localName, rupees, todayIso } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

interface Ledger {
  account: { id: string; name: string; nameHi: string | null };
  opening: string; closing: string;
  rows: { id: number; date: string; debit: string; credit: string; isReversal: boolean; voucherId: string; number: string; type: string; narration: string | null; counterparts: string | null; balance: string }[];
}

export default async function LedgerPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ from?: string; to?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const to = sp.to ?? todayIso();
  const from = sp.from ?? fyStart(to);
  const t = await getTranslations();
  const locale = await getLocale();
  const format = await getFormatter();
  const l = await serverApi<Ledger>(`/reports/ledger/${id}?from=${from}&to=${to}`);
  const labels = { dr: t("common.dr"), cr: t("common.cr") };
  const date = (d: string) => format.dateTime(new Date(`${d}T00:00:00`), { dateStyle: "medium" });

  return (
    <>
      <PageHeader icon={BookOpen} print title={t("reports.ledgerTitle", { account: localName(l.account, locale) })} actions={<DateFilter from={from} to={to} />} />
      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="px-5 py-3 font-medium">{t("common.date")}</th>
                <th className="px-5 py-3 font-medium">{t("reports.particulars")}</th>
                <th className="px-5 py-3 font-medium">{t("vouchers.number")}</th>
                <th className="px-5 py-3 text-right font-medium">{t("common.debit")}</th>
                <th className="px-5 py-3 text-right font-medium">{t("common.credit")}</th>
                <th className="px-5 py-3 text-right font-medium">{t("common.balance")}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border bg-surface-2/60 font-medium">
                <td className="px-5 py-2">{date(from)}</td>
                <td className="px-5 py-2" colSpan={4}>{t("reports.opening")}</td>
                <td className="num px-5 py-2 text-right">{drCr(l.opening, labels)}</td>
              </tr>
              {l.rows.map((r) => (
                <tr key={r.id} className={`border-b border-border ${r.isReversal ? "text-muted italic" : ""}`}>
                  <td className="px-5 py-2 whitespace-nowrap">{date(r.date)}</td>
                  <td className="px-5 py-2">
                    {r.counterparts}
                    {r.narration ? <span className="block text-xs text-muted">{r.narration}</span> : null}
                  </td>
                  <td className="px-5 py-2 whitespace-nowrap">
                    <Link href={`/accounts/vouchers/${r.voucherId}`} className="font-mono text-primary hover:underline">{r.number}</Link>
                  </td>
                  <td className="num px-5 py-2 text-right">{Number(r.debit) ? rupees(r.debit) : ""}</td>
                  <td className="num px-5 py-2 text-right">{Number(r.credit) ? rupees(r.credit) : ""}</td>
                  <td className="num px-5 py-2 text-right">{drCr(r.balance, labels)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-border font-semibold">
                <td className="px-5 py-3">{date(to)}</td>
                <td className="px-5 py-3" colSpan={4}>{t("reports.closing")}</td>
                <td className="num px-5 py-3 text-right">{drCr(l.closing, labels)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </>
  );
}
