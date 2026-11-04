import clsx from "clsx";
import { ArrowDownRight, ArrowUpRight, BarChart3 } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { businessDate } from "@varchasv/domain";
import type { InsightsData } from "@/components/insights/Insights";
import { Badge, Card, PageHeader } from "@/components/ui";
import { BI_SECTIONS } from "@/lib/bi-catalogue";
import { labelOf } from "@/lib/modules-nav";
import { compactRupees } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("bi"))("title") };
}

/** Change against the same days last year, with an arrow and the figure, never colour alone. */
function Change({ now, before, points = false }: { now: number; before: number; points?: boolean }) {
  if (!before && !points) return null;
  const change = points ? now - before : ((now - before) / Math.abs(before)) * 100;
  if (!Number.isFinite(change)) return null;
  const up = change >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={clsx("inline-flex items-center gap-0.5 text-xs font-medium", up ? "text-success" : "text-danger")}>
      <Icon className="size-3.5" aria-hidden />{up ? "+" : "-"}{Math.abs(change).toFixed(1)}{points ? " pts" : "%"}
    </span>
  );
}

/**
 * The Business Intelligence home: a strip of the headline figures from the live books for the month so far
 * (each one linked to its definition), then the fifteen sections of the workspace with an honest statement of
 * how much of each exists. Nothing on this page is typed in; every number comes from the insights service.
 */
export default async function BiHome() {
  const t = await getTranslations("bi");
  const root = await getTranslations();
  const today = businessDate();
  const from = `${today.slice(0, 7)}-01`;
  const d = await serverApi<InsightsData>(`/analytics/insights?from=${from}&to=${today}`);
  const k = d.kpis, p = d.previous, n = Number;
  const tiles = [
    { id: "sales", value: compactRupees(k.sales), change: <Change now={n(k.sales)} before={n(p.sales)} /> },
    { id: "profitPct", value: k.profitPct === null ? "-" : `${k.profitPct}%`, change: k.profitPct !== null && p.profitPct !== null ? <Change now={n(k.profitPct)} before={n(p.profitPct)} points /> : null },
    { id: "bills", value: n(k.bills).toLocaleString("en-IN"), change: <Change now={n(k.bills)} before={n(p.bills)} /> },
    { id: "avgBill", value: compactRupees(k.avgBill), change: <Change now={n(k.avgBill)} before={n(p.avgBill)} /> },
    { id: "purchases", value: compactRupees(k.purchases), change: <Change now={n(k.purchases)} before={n(p.purchases)} /> },
    { id: "stockValue", value: compactRupees(k.stockValue), change: null },
    { id: "receivable", value: compactRupees(k.receivable), change: null },
    { id: "payable", value: compactRupees(k.payable), change: null },
  ];
  const tone = { live: "success", partial: "warning", planned: "neutral" } as const;

  return (
    <>
      <PageHeader icon={BarChart3} title={t("title")} subtitle={t("subtitle")} actions={
        <Link href="/insights" className="inline-flex h-9 items-center rounded-md bg-primary px-3 text-[0.9286rem] font-semibold text-on-primary hover:bg-primary-hover">{t("openInsights")}</Link>
      } />
      <section aria-labelledby="bi-headline" className="mb-6">
        <h2 id="bi-headline" className="text-[0.9286rem] font-semibold">{t("headline")}</h2>
        <p className="mb-3 text-xs text-muted">{t("headlineNote")} <Link href="/bi/kpis" className="text-primary hover:underline">{t("definitions")}</Link></p>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {tiles.map((x) => (
            <Card key={x.id} className="flex flex-col gap-1">
              <Link href={`/bi/kpis#${x.id}`} className="text-sm text-muted hover:text-primary hover:underline">{t(`kpi.${x.id}.name`)}</Link>
              <span className="num text-2xl font-semibold">{x.value}</span>
              {x.change}
            </Card>
          ))}
        </div>
      </section>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {BI_SECTIONS.map((s) => (
          <Card key={s.id} className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-semibold">{t(`sections.${s.id}.name`)}</h2>
              <Badge tone={tone[s.status]}>{t(`status.${s.status}`)}</Badge>
            </div>
            <p className="text-sm text-muted">{t(`sections.${s.id}.desc`)}</p>
            {s.links.length ? (
              <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-1 text-sm">
                {s.links.map((h) => {
                  const key = labelOf(h);
                  return <li key={h}><Link href={h} className="text-primary hover:underline">{key ? root(key) : h}</Link></li>;
                })}
              </ul>
            ) : <p className="mt-auto pt-1 text-xs text-faint">{t("nothingYet")}</p>}
          </Card>
        ))}
      </div>
    </>
  );
}
