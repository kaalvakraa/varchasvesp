import { getTranslations } from "next-intl/server";
import type { Account, Group } from "@/components/accounts/ChartOfAccounts";
import { VoucherForm } from "@/components/accounts/VoucherForm";
import { FitScreen, PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("vouchers"))("new") };
}

export default async function NewVoucherPage({ searchParams }: { searchParams: Promise<{ type?: string; copyId?: string; n?: string }> }) {
  const { type, copyId, n } = await searchParams;
  const t = await getTranslations("vouchers");
  const [accounts, groups, me] = await Promise.all([serverApi<Account[]>("/accounts"), serverApi<Group[]>("/accounts/groups"), serverApi<Me>("/auth/me")]);
  // Which accounts count as cash/bank, so the form can apply the same voucher rules the API does.
  const cashBankGroupIds = new Set<string>();
  for (const g of groups) {
    const parent = groups.find((p) => p.id === g.parentId);
    if (["cash_in_hand", "bank_accounts", "bank_od"].includes(g.key ?? "") || ["cash_in_hand", "bank_accounts", "bank_od"].includes(parent?.key ?? "")) cashBankGroupIds.add(g.id);
  }
  const options = accounts.filter((a) => !a.archived).map((a) => ({ id: a.id, name: a.name, nameHi: a.nameHi, groupName: a.groupName ?? "", groupNameHi: a.groupNameHi ?? null, cashOrBank: cashBankGroupIds.has(a.groupId), balance: a.balance }));
  // Duplicate: the same lines and narration as an earlier voucher, today's date, a new number on save.
  const old = copyId ? await serverApi<{ type: string; narration: string | null; reference: string | null; lines: { accountId: string; debit: string; credit: string }[] }>(`/vouchers/${copyId}`) : null;
  const initial = old ? { narration: old.narration ?? "", reference: old.reference ?? "", lines: old.lines.map((l) => ({ accountId: l.accountId, debit: Number(l.debit) ? Number(l.debit).toFixed(2) : "", credit: Number(l.credit) ? Number(l.credit).toFixed(2) : "" })) } : undefined;
  return (
    <FitScreen>
      <PageHeader title={t("new")} />
      <VoucherForm key={n ?? copyId ?? "new"} accounts={options} {...(initial ? { initial } : {})} initialType={(["journal", "payment", "receipt", "contra"] as const).find((x) => x === type) ?? "payment"} canOverrideHold={me.permissions.includes("purchase.approve")} />
    </FitScreen>
  );
}
