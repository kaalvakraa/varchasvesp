import { Scale } from "lucide-react";
import Link from "next/link";
import { dec } from "@varchasv/domain";
import { getLocale, getTranslations } from "next-intl/server";
import { DateFilter } from "@/components/DateFilter";
import { Card, PageHeader } from "@/components/ui";
import { fyStart, localName, rupees, todayIso } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

interface TB {
  rows: { accountId: string; name: string; nameHi: string | null; groupName: string; groupNameHi: string | null; dr: string; cr: string }[];
  openingStock: string; totalDebit: string; totalCredit: string; openingDifference: string;
}

export async function generateMetadata() {
  return { title: (await getTranslations("nav"))("trialBalance") };
}

export default async function TrialBalancePage({ searchParams }: { searchParams: Promise<{ asOf?: string }> }) {
  const asOf = (await searchParams).asOf ?? todayIso();
  const t = await getTranslations();
  const locale = await getLocale();
  const tb = await serverApi<TB>(`/reports/trial-balance?asOf=${asOf}`);

  // Grouped by account group, as accountants read it.
  const groups = new Map<string, TB["rows"]>();
  for (const r of tb.rows) groups.set(r.groupName, [...(groups.get(r.groupName) ?? []), r]);
  const money = (v: string) => (Number(v) ? rupees(v) : "");
  // The opening difference sits on the short side, so both totals agree (as in Tally).
  const diff = dec(tb.openingDifference);
  const shownDebit = diff.isNegative() ? dec(tb.totalDebit).minus(diff) : dec(tb.totalDebit);
  const shownCredit = diff.isPositive() && !diff.isZero() ? dec(tb.totalCredit).plus(diff) : dec(tb.totalCredit);

  return (
    <>
      <PageHeader icon={Scale} print title={t("nav.trialBalance")} actions={<DateFilter asOf={asOf} />} />
      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="px-5 py-3 font-medium">{t("reports.particulars")}</th>
                <th className="px-5 py-3 text-right font-medium">{t("common.debit")}</th>
                <th className="px-5 py-3 text-right font-medium">{t("common.credit")}</th>
              </tr>
            </thead>
            {Number(tb.openingStock) ? (
              <tbody>
                <tr className="border-b border-border">
                  <td className="px-5 py-2"><Link href="/inventory/stock" className="font-medium hover:text-primary hover:underline">{t("reports.openingStock")}</Link></td>
                  <td className="num px-5 py-2 text-right">{rupees(tb.openingStock)}</td>
                  <td />
                </tr>
              </tbody>
            ) : null}
            {[...groups.entries()].map(([group, rows]) => (
              <tbody key={group}>
                <tr className="bg-surface-2/60"><td colSpan={3} className="px-5 py-2 text-xs font-semibold tracking-wide text-muted uppercase">{localName({ name: group, nameHi: rows[0]!.groupNameHi }, locale)}</td></tr>
                {rows.map((r) => (
                  <tr key={r.accountId} className="border-b border-border">
                    <td className="px-5 py-2"><Link href={`/reports/ledger/${r.accountId}?from=${fyStart(asOf)}&to=${asOf}`} className="hover:text-primary hover:underline">{localName(r, locale)}</Link></td>
                    <td className="num px-5 py-2 text-right">{money(r.dr)}</td>
                    <td className="num px-5 py-2 text-right">{money(r.cr)}</td>
                  </tr>
                ))}
              </tbody>
            ))}
            <tfoot>
              {Number(tb.openingDifference) ? (
                <tr className="text-danger">
                  <td className="px-5 py-2">{t("reports.openingDifference")}</td>
                  <td className="num px-5 py-2 text-right">{Number(tb.openingDifference) < 0 ? rupees(String(-Number(tb.openingDifference))) : ""}</td>
                  <td className="num px-5 py-2 text-right">{Number(tb.openingDifference) > 0 ? rupees(tb.openingDifference) : ""}</td>
                </tr>
              ) : null}
              <tr className="border-t-2 border-border font-semibold">
                <td className="px-5 py-3">{t("common.total")}</td>
                <td className="num px-5 py-3 text-right">{rupees(shownDebit.toFixed(2))}</td>
                <td className="num px-5 py-3 text-right">{rupees(shownCredit.toFixed(2))}</td>
              </tr>
            </tfoot>
          </table>
          {!tb.rows.length ? <p className="px-5 py-10 text-center text-muted">{t("reports.noData")}</p> : null}
        </div>
      </Card>
    </>
  );
}
