import { Plus } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HeldJournals, type HeldJournal } from "@/components/accounts/HeldJournals";
import { DataTable, type Column, type Row } from "@/components/data/DataTable";
import { DateFilter } from "@/components/DateFilter";
import { PageHeader } from "@/components/ui";
import { fyStart, todayIso } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

interface VoucherRow { id: string; type: string; number: string; date: string; narration: string | null; total: string; status: string; accounts: string | null }

export async function generateMetadata() {
  return { title: (await getTranslations("vouchers"))("title") };
}

const TYPES = ["journal", "payment", "receipt", "contra"];

/**
 * The day book of vouchers: every posted voucher in the period, searchable, filterable by type and status, and exportable.
 * Journals that wait for a second person's approval are listed above it.
 */
export default async function VouchersPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const to = sp.to ?? todayIso();
  const from = sp.from ?? fyStart(to);
  // Any voucher type can be opened from a link (sales, purchase, depreciation and so on); the tabs offer the four keyed by hand.
  const type = /^[a-z_]{3,30}$/.test(sp.type ?? "") ? sp.type : undefined;
  const t = await getTranslations();
  const qs = new URLSearchParams({ from, to, limit: "500", ...(type ? { type } : {}) });
  const [rows, me, held] = await Promise.all([
    serverApi<VoucherRow[]>(`/vouchers?${qs}`),
    serverApi<Me>("/auth/me"),
    serverApi<HeldJournal[]>("/vouchers/held").catch(() => [] as HeldJournal[]),
  ]);
  const typeName = (x: string) => (t.has(`vouchers.types.${x}`) ? t(`vouchers.types.${x}`) : x);

  const tab = (value: string | undefined, label: string) => {
    const q = new URLSearchParams({ from, to, ...(value ? { type: value } : {}) });
    const active = value === type;
    return (
      <Link key={label} href={`?${q}`} aria-current={active ? "page" : undefined} className={`inline-flex min-h-9 items-center rounded-md border px-3 py-1.5 text-sm font-medium ${active ? "border-primary bg-primary-soft text-primary" : "border-border-input bg-surface text-text-secondary hover:bg-surface-2"}`}>{label}</Link>
    );
  };

  const columns: Column[] = [
    { key: "date", label: t("common.date"), type: "date" },
    { key: "number", label: t("vouchers.number"), type: "link" },
    { key: "type", label: t("vouchers.typeLabel") },
    { key: "accounts", label: t("vouchers.accounts") },
    { key: "narration", label: t("common.narration") },
    { key: "amount", label: t("vouchers.amount"), type: "money" },
    { key: "status", label: t("vouchers.status"), type: "status" },
  ];
  // A cancelled voucher stays in the list, but its amount is left out of the total, which then agrees with the books.
  const data: Row[] = rows.map((v) => ({
    id: v.id, href: `/accounts/vouchers/${v.id}`, date: v.date, number: v.number, type: typeName(v.type), accounts: v.accounts, narration: v.narration,
    amount: v.status === "cancelled" ? null : v.total,
    status: { label: v.status === "cancelled" ? t("vouchers.cancelled") : t("vouchers.posted"), tone: v.status === "cancelled" ? "danger" : "success" },
  }));

  return (
    <>
      <PageHeader
        title={t("vouchers.title")}
        subtitle={t("vouchers.subtitle")}
        actions={me.permissions.includes("accounts.create") ? (
          <Link href="/accounts/vouchers/new" data-new-record className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">
            <Plus className="size-4" aria-hidden />{t("vouchers.new")}
          </Link>
        ) : null}
      />
      <HeldJournals rows={held} canApprove={me.permissions.includes("accounts.approve")} meId={me.user.id} />
      <DataTable
        id="vouchers"
        title={t("vouchers.title")}
        note={`${from} - ${to}`}
        columns={columns}
        rows={data}
        empty={{ title: t("vouchers.empty") }}
        {...(rows.length >= 500 ? { limitNote: t("vouchers.limitNote") } : {})}
        filters={(
          <>
            <nav aria-label={t("vouchers.typeLabel")} className="flex flex-wrap gap-1.5">
              {[tab(undefined, t("common.all")), ...TYPES.map((x) => tab(x, typeName(x))), ...(type && !TYPES.includes(type) ? [tab(type, typeName(type))] : [])]}
            </nav>
            <div className="ml-auto flex flex-wrap items-end gap-3">
              <DateFilter from={from} to={to} extra={type ? { type } : undefined} />
              <Link href={`/print/vouchers?${new URLSearchParams({ from, to, ...(type ? { type } : {}) })}`} target="_blank" className="inline-flex h-9 items-center rounded-lg border border-border px-3.5 text-sm font-medium hover:bg-surface-2">{t("vouchers.printAll")}</Link>
            </div>
          </>
        )}
      />
    </>
  );
}
