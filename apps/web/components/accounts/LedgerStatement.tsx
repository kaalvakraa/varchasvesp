import Link from "next/link";
import type { ReactNode } from "react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { buildLedgerView, type LedgerEntry, type LedgerStatementData, type LedgerViewFilters } from "@varchasv/domain";
import { drCr, localName, rupees } from "@/lib/format";
import { Alert, Card, PageHeader } from "../ui";

/** A book statement: search narrows entries, not the original running balance. */
export async function LedgerStatementView({ statement, from, to, filters, invalidPeriod = false }: {
  statement: LedgerStatementData | null; from: string; to: string; filters: LedgerViewFilters; invalidPeriod?: boolean;
}) {
  const [t, format, locale] = await Promise.all([getTranslations(), getFormatter(), getLocale()]);
  const labels = { dr: t("common.dr"), cr: t("common.cr") };
  const view = statement ? buildLedgerView(statement, filters) : null;
  const range = new URLSearchParams({ from, to });
  const clearHref = `?${range}`;
  const download = new URLSearchParams({ from, to, format: "csv", q: filters.q ?? "", type: filters.type ?? "", side: filters.side ?? "all" });
  const exportHref = statement ? `/api/reports/ledger/${statement.account.id}?${download}` : "";
  const date = (value: string) => format.dateTime(new Date(`${value}T00:00:00Z`), { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
  const monthName = (value: string) => format.dateTime(new Date(`${value}-01T00:00:00Z`), { month: "long", year: "numeric", timeZone: "UTC" });
  const kind = (value: string) => t.has(`vouchers.types.${value}`) ? t(`vouchers.types.${value}`) : value.replace(/_/g, " ");
  const fieldClass = "h-10 w-full min-w-0 rounded-md border border-border-input bg-surface px-3 text-sm text-text focus-visible:outline-2 focus-visible:outline-primary";
  const actionClass = "inline-flex min-h-10 items-center justify-center rounded-md border border-border-input bg-surface px-3 text-sm font-semibold text-text hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-primary";
  const summary = view ? [
    [t("reports.opening"), drCr(view.period.opening, labels)], [t("common.debit"), rupees(view.period.debit)],
    [t("common.credit"), rupees(view.period.credit)], [t("reports.closing"), drCr(view.period.closing, labels)],
  ] : [];
  const moneyCells = (row: LedgerEntry) => <>
    <td className="num border-b border-l border-rule px-4 py-2.5 text-right align-top">{rupees(row.debit)}</td>
    <td className="num border-b border-l border-rule px-4 py-2.5 text-right align-top">{rupees(row.credit)}</td>
    <td className="num border-b border-l border-rule px-4 py-2.5 text-right align-top whitespace-nowrap">{drCr(row.balance, labels)}</td>
  </>;

  return <div className="flex min-w-0 flex-col gap-4">
    <style>{`@media (min-width:768px){.ledger-phone-entries{display:none!important}}@media print{.ledger-phone-entries{display:none!important}}`}</style>
    <PageHeader title={statement ? t("reports.ledgerTitle", { account: localName(statement.account, locale) }) : t("ledger.view.title")} subtitle={t("ledger.view.subtitle")} print={Boolean(statement)}
      actions={statement ? <a className={actionClass} href={exportHref}>{t("ledger.view.exportCsv")}</a> : undefined} />
    <form method="get" className="grid items-end gap-3 rounded-xl border border-border bg-surface p-4 print:hidden sm:grid-cols-2 xl:grid-cols-[minmax(9rem,1fr)_minmax(9rem,1fr)_minmax(13rem,2fr)_minmax(9rem,1fr)_minmax(8rem,1fr)_auto]">
      <label className="flex min-w-0 flex-col gap-1 text-sm"><span className="text-muted">{t("common.from")}</span><input name="from" type="date" required defaultValue={from} className={fieldClass} /></label>
      <label className="flex min-w-0 flex-col gap-1 text-sm"><span className="text-muted">{t("common.to")}</span><input name="to" type="date" required defaultValue={to} className={fieldClass} /></label>
      <label className="flex min-w-0 flex-col gap-1 text-sm"><span className="text-muted">{t("common.search")}</span><input name="q" type="search" maxLength={160} defaultValue={filters.q ?? ""} placeholder={t("ledger.view.searchHint")} className={fieldClass} /></label>
      <label className="flex min-w-0 flex-col gap-1 text-sm"><span className="text-muted">{t("ledger.view.voucherType")}</span><select name="type" defaultValue={filters.type ?? ""} className={fieldClass}><option value="">{t("ledger.view.allTypes")}</option>{filters.type && !view?.types.includes(filters.type) ? <option value={filters.type}>{kind(filters.type)}</option> : null}{view?.types.map((value) => <option key={value} value={value}>{kind(value)}</option>)}</select></label>
      <label className="flex min-w-0 flex-col gap-1 text-sm"><span className="text-muted">{t("ledger.view.entrySide")}</span><select name="side" defaultValue={filters.side ?? "all"} className={fieldClass}><option value="all">{t("ledger.view.bothSides")}</option><option value="debit">{t("common.debit")}</option><option value="credit">{t("common.credit")}</option></select></label>
      <button type="submit" className={actionClass}>{t("common.apply")}</button>
    </form>
    {invalidPeriod ? <Alert>{t("ledger.view.invalidPeriod")}</Alert> : null}
    {view && statement ? <>
      {!view.period.consistent ? <Alert>{t("ledger.view.balanceMismatch")}</Alert> : null}
      <section aria-label={t("ledger.view.periodSummary")} className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex flex-wrap justify-between gap-2 border-b border-rule px-4 py-2.5 text-sm text-muted"><span>{date(from)} – {date(to)}</span><span>{t("ledger.view.periodEntries", { count: view.period.count })}</span></div>
        <dl className="grid grid-cols-2 lg:grid-cols-4">{summary.map(([label, value], index) => <div key={label} className={`min-w-0 border-b border-r border-rule px-4 py-4 last:border-r-0 ${index === 3 ? "bg-surface-2/50" : ""}`}><dt className="text-sm text-muted">{label}</dt><dd className={`num mt-1 break-words font-semibold ${index === 3 ? "text-2xl" : "text-lg"}`}>{value}</dd></div>)}</dl>
        <p className="px-4 py-2.5 text-xs text-muted">{t("ledger.view.balanceEquation")}</p>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm"><p>{t("ledger.view.showing", { shown: view.filtered.count, total: view.period.count })}</p>{view.isFiltered ? <a className="text-primary underline-offset-4 hover:underline print:hidden" href={clearHref}>{t("ledger.view.clearFilters")}</a> : null}</div>
      {view.isFiltered ? <p role="status" className="text-sm text-muted">{t("ledger.view.filteredNote")}</p> : null}

      <Card className="hidden overflow-hidden border border-border p-0 !shadow-none md:block print:block">
        <div className="overflow-x-auto print:overflow-visible"><table data-no-stack className="w-full min-w-[760px] text-sm print:min-w-0">
          <caption className="sr-only">{t("ledger.view.tableCaption", { account: localName(statement.account, locale) })}</caption>
          <thead><tr>{[t("common.date"), t("reports.particulars"), t("ledger.voucher"), t("common.debit"), t("common.credit"), t("common.balance")].map((label, i) => <th key={label} scope="col" className={`sticky top-0 border-b border-border-strong bg-surface px-4 py-3 text-sm font-semibold text-muted ${i >= 3 ? "border-l text-right" : "text-left"}`}>{label}</th>)}</tr></thead>
          <tbody>
            {!view.isFiltered ? <tr className="bg-surface-2/40 font-medium"><td className="px-4 py-2.5">{date(from)}</td><td colSpan={4} className="px-4 py-2.5">{t("reports.opening")}</td><td className="num border-l border-rule px-4 py-2.5 text-right">{drCr(view.period.opening, labels)}</td></tr> : null}
            {view.months.map((month) => <LedgerMonth key={month.key} month={month} date={date} monthTitle={monthName(month.key)} kind={kind} moneyCells={moneyCells} labels={labels} filtered={view.isFiltered}
              subtotal={t(view.isFiltered ? "ledger.view.shownSubtotal" : "ledger.monthTotal")} reversal={t("ledger.view.reversal")} />)}
            {!view.rows.length ? <tr><td colSpan={6} className="px-4 py-10 text-center text-muted">{t(view.period.count ? "ledger.view.noMatches" : "ledger.none")}</td></tr> : null}
          </tbody>
          <tfoot><tr className="font-semibold"><td colSpan={3} className="border-t-2 border-border-strong px-4 py-3">{t(view.isFiltered ? "ledger.view.filteredTotal" : "ledger.periodTotal")}</td><td className="num border-t-2 border-l border-border-strong px-4 py-3 text-right">{rupees(view.filtered.debit)}</td><td className="num border-t-2 border-l border-border-strong px-4 py-3 text-right">{rupees(view.filtered.credit)}</td><td className="num border-t-2 border-l border-border-strong px-4 py-3 text-right">{view.isFiltered ? t("ledger.view.fullClosingAbove") : drCr(view.period.closing, labels)}</td></tr></tfoot>
        </table></div>
      </Card>

      <div className="ledger-phone-entries flex flex-col gap-4 md:hidden print:hidden">
        {view.months.map((month) => <section key={month.key} aria-label={monthName(month.key)}><h2 className="mb-2 text-sm font-semibold text-muted">{monthName(month.key)}</h2><ol className="flex flex-col gap-2">{month.rows.map((row) => <li key={row.id} className="rounded-xl border border-border bg-surface p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm"><time dateTime={row.date}>{date(row.date)}</time><span className="text-muted">{kind(row.type)}</span></div>
          <Link href={`/accounts/vouchers/${row.voucherId}`} className="mt-1 inline-block break-all font-mono text-sm text-primary underline-offset-4 hover:underline">{row.number}</Link>
          {row.isReversal ? <p className="mt-1 text-xs font-medium text-muted">{t("ledger.view.reversal")}</p> : null}
          <p className="mt-2 break-words text-sm">{row.counterparts ?? t("ledger.view.noParticulars")}</p>{row.narration ? <p className="mt-1 break-words text-sm text-muted">{row.narration}</p> : null}
          <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-rule pt-3"><div><dt className="text-xs text-muted">{t("common.debit")}</dt><dd className="num mt-1 break-words text-sm">{rupees(row.debit)}</dd></div><div className="text-right"><dt className="text-xs text-muted">{t("common.credit")}</dt><dd className="num mt-1 break-words text-sm">{rupees(row.credit)}</dd></div><div className="col-span-2 flex items-baseline justify-between gap-2 border-t border-rule pt-2"><dt className="text-sm text-muted">{t("common.balance")}</dt><dd className="num break-words font-semibold">{drCr(row.balance, labels)}</dd></div></dl>
        </li>)}</ol><div className="mt-2 flex flex-wrap justify-between gap-2 px-1 text-xs text-muted"><span>{t(view.isFiltered ? "ledger.view.shownSubtotal" : "ledger.monthTotal")}</span><span className="num">{t("common.debit")} {rupees(month.debit)} · {t("common.credit")} {rupees(month.credit)}</span></div></section>)}
        {!view.rows.length ? <p className="rounded-xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted">{t(view.period.count ? "ledger.view.noMatches" : "ledger.none")}</p> : null}
      </div>
    </> : null}
    <Link href="/accounts/chart" className="self-start text-sm text-primary underline-offset-4 hover:underline print:hidden">{t("ledger.view.backToLedgers")}</Link>
  </div>;
}

function LedgerMonth({ month, date, monthTitle, kind, moneyCells, labels, filtered, subtotal, reversal }: {
  month: ReturnType<typeof buildLedgerView>["months"][number]; date: (v: string) => string; monthTitle: string; kind: (v: string) => string;
  moneyCells: (row: LedgerEntry) => ReactNode; labels: { dr: string; cr: string }; filtered: boolean; subtotal: string; reversal: string;
}) {
  return <>
    <tr><th scope="rowgroup" colSpan={6} className="border-y border-rule bg-surface-2/40 px-4 py-2 text-left text-sm font-semibold">{monthTitle}</th></tr>
    {month.rows.map((row) => <tr key={row.id} className="hover:bg-surface-2/40"><td className="border-b border-rule px-4 py-2.5 align-top whitespace-nowrap">{date(row.date)}</td><td className="min-w-48 border-b border-rule px-4 py-2.5 align-top"><span>{row.counterparts}</span>{row.narration ? <span className="mt-0.5 block text-xs text-muted">{row.narration}</span> : null}{row.isReversal ? <span className="mt-1 block text-xs font-medium text-muted">{reversal}</span> : null}</td><td className="border-b border-rule px-4 py-2.5 align-top"><span className="block text-xs text-muted">{kind(row.type)}</span><Link href={`/accounts/vouchers/${row.voucherId}`} className="font-mono text-primary underline-offset-4 hover:underline">{row.number}</Link></td>{moneyCells(row)}</tr>)}
    <tr className="text-sm font-medium"><td colSpan={3} className="border-b border-border px-4 py-2">{subtotal}</td><td className="num border-b border-l border-border px-4 py-2 text-right">{rupees(month.debit)}</td><td className="num border-b border-l border-border px-4 py-2 text-right">{rupees(month.credit)}</td><td className="num border-b border-l border-border px-4 py-2 text-right">{filtered ? "" : drCr(month.lastVisibleBalance, labels)}</td></tr>
  </>;
}
