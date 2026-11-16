import { LedgerStatementView } from "@/components/accounts/LedgerStatement";
import type { LedgerStatementData, LedgerViewFilters } from "@varchasv/domain";
import { SupplierProfilePanel, type SupplierProfile } from "@/components/purchase/SupplierProfilePanel";
import { fyStart, todayIso } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

/** GET filters keep the report shareable and usable without client JavaScript. */
export default async function LedgerPage({ params, searchParams }: {
  params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const value = (key: string) => typeof sp[key] === "string" ? sp[key] : "";
  const to = value("to") || todayIso(), from = value("from") || fyStart(to);
  const filters: LedgerViewFilters = { q: value("q").slice(0, 160), type: value("type").slice(0, 40), side: value("side") === "debit" ? "debit" : value("side") === "credit" ? "credit" : "all" };
  const validDate = (date: string) => /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(`${date}T00:00:00Z`)) && new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;
  const valid = validDate(from) && validDate(to) && from <= to;
  const query = new URLSearchParams({ from, to });
  const statement = valid ? await serverApi<LedgerStatementData>(`/reports/ledger/${id}?${query}`) : null;
  // A supplier's ledger also shows what has been agreed with them; any other account has no profile.
  const profile = await serverApi<SupplierProfile>(`/suppliers/${id}/profile`).catch(() => null);
  const me = profile ? await serverApi<Me>("/auth/me") : null;
  return (
    <>
      {profile && me ? <SupplierProfilePanel profile={profile} canEdit={me.permissions.includes("purchase.edit")} /> : null}
      <LedgerStatementView statement={statement} from={from} to={to} filters={filters} invalidPeriod={!valid} />
    </>
  );
}
