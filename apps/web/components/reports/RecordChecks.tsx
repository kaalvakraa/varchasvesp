import { CheckCircle2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { Badge, Card } from "@/components/ui";
import { rupees } from "@/lib/format";
import { RunChecksButton } from "./RunChecksButton";

export interface CheckResult { key: string; severity: "error" | "warn"; group: string; ok: boolean; count: number; difference: string | null; items: { ref: string; detail: string; amount?: string }[] }
export interface CheckRun { id: string; ranAt: string; asOf: string; source: string; checks: number; failing: number; errors: number }

const GROUPS = ["books", "documents", "reconcile", "cutoff", "supply"] as const;
const SHOW = 5;

/** Where each check is dealt with, so a line that fails leads to the screen that fixes it. */
const FIX: Record<string, string> = {
  doublePromises: "/sales/backorders", staleAvailability: "/sales/backorders", pickPackVariance: "/inventory/pick-lists", freightMismatch: "/sales/lr",
  unbilledDispatchQty: "/sales/deliveries", billedNotDispatched: "/sales/orders", threeWayBreaks: "/purchase/match-exceptions", billsOnHold: "/purchase/match-exceptions",
  latePurchaseOrders: "/purchase/late-orders", supplierClaimsOverdue: "/purchase/claims", stockPosting: "/reports/stock-posting-check", stockVsLedger: "/reports/stock-ledger-reconciliation",
  unmatchedBank: "/banking", negativeStock: "/inventory/stock", goodsInTransit: "/inventory/transfers",
  duplicatePayments: "/reports/day-book", backdatedEntries: "/reports/day-book", numberGaps: "/reports/day-book", amountOutliers: "/reports/day-book", negativeCash: "/reports/books", supplierDifferencesOpen: "/accounts/reconciliation",
};

/** Every record check, the ones that need a look first, and the recent runs kept for comparing one day with another. */
export async function RecordChecks({ checks, runs }: { checks: CheckResult[]; runs: CheckRun[] }) {
  const t = await getTranslations("checks.record");
  const format = await getFormatter();
  const failing = checks.filter((c) => !c.ok);
  const passing = checks.filter((c) => c.ok);
  const label = (key: string) => t(`keys.${key}` as never);
  return (
    <>
      <Card className="p-0">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div className="flex min-w-0 items-start gap-3">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div className="min-w-0">
              <h2 className="font-semibold">{t("title")}</h2>
              <p className="max-w-[70ch] text-sm text-muted">{t("subtitle")}</p>
            </div>
          </div>
          <RunChecksButton />
        </div>
        <p className="flex items-center gap-2 px-5 py-3 text-sm font-medium">
          {failing.length ? <Badge tone={failing.some((c) => c.severity === "error") ? "danger" : "warning"}>{t("failing", { count: failing.length })}</Badge> : <CheckCircle2 className="size-4 text-success" aria-hidden />}
          {failing.length ? <span className="text-muted">{t("passing", { count: passing.length })}</span> : <span className="text-success">{t("allClear")}</span>}
        </p>
        {GROUPS.map((g) => {
          const rows = failing.filter((c) => c.group === g);
          if (!rows.length) return null;
          return (
            <section key={g} className="border-t border-border">
              <h3 className="px-5 pt-3 text-sm font-semibold text-muted">{t(`groups.${g}`)}</h3>
              <ul className="divide-y divide-border">
                {rows.map((c) => {
                  const href = FIX[c.key];
                  return (
                    <li key={c.key} className="px-5 py-3 text-sm">
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge tone={c.severity === "error" ? "danger" : "warning"}>{t(c.severity)}</Badge>
                        {href ? <Link href={href} className="font-medium hover:underline">{label(c.key)}</Link> : <span className="font-medium">{label(c.key)}</span>}
                        <span className="num text-muted">{c.count}</span>
                        {c.difference && Number.isFinite(Number(c.difference)) && c.difference !== String(c.count) ? <span className="num text-muted">{t("difference", { value: rupees(c.difference) })}</span> : null}
                      </div>
                      <ul className="mt-2 flex flex-col gap-1 pl-1 text-[13px] text-muted">
                        {c.items.slice(0, SHOW).map((i, n) => (
                          <li key={n} className="flex flex-wrap gap-x-3"><span className="font-mono text-xs">{i.ref}</span><span>{i.detail}</span>{i.amount ? <span className="num">{i.amount}</span> : null}</li>
                        ))}
                        {c.count > SHOW ? <li>{t("more", { count: c.count - SHOW })}</li> : null}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        {passing.length ? (
          <details className="border-t border-border px-5 py-3 text-sm">
            <summary className="cursor-pointer text-muted">{t("passing", { count: passing.length })}</summary>
            <ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {passing.map((c) => <li key={c.key} className="flex items-center gap-2"><CheckCircle2 className="size-3.5 shrink-0 text-success" aria-hidden />{label(c.key)}</li>)}
            </ul>
          </details>
        ) : null}
      </Card>

      <Card className="p-0">
        <h2 className="border-b border-border px-5 py-3 font-semibold">{t("trend")}</h2>
        {runs.length ? (
          <ul className="divide-y divide-border">
            {runs.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-2.5 text-sm">
                <span className="w-44 shrink-0 text-muted">{format.dateTime(new Date(r.ranAt), { dateStyle: "medium", timeStyle: "short" })}</span>
                <Badge tone={r.errors ? "danger" : r.failing ? "warning" : "success"}>{t("trendRow", { failing: r.failing })}</Badge>
                {r.errors ? <span className="text-muted">{t("trendErrors", { count: r.errors })}</span> : null}
                <span className="ml-auto text-muted">{t(`source.${r.source === "manual" ? "manual" : "nightly"}`)}</span>
              </li>
            ))}
          </ul>
        ) : <p className="px-5 py-6 text-center text-sm text-muted">{t("trendEmpty")}</p>}
      </Card>
    </>
  );
}
