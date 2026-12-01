def patch(path, pairs):
    s = open(path, encoding="utf-8").read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, s.count(old), old[:70])
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)


W = "apps/web/"

# ---- scan receive page: the approve right decides whether over-delivery can be accepted
patch(W + "app/(app)/purchase/orders/[id]/receive/page.tsx", [
    ('import { serverApi } from "@/lib/server-api";', 'import { serverApi, type Me } from "@/lib/server-api";'),
    ('  const order = await serverApi<{ number: string }>(`/purchase-orders/${id}`);',
     '  const [order, me] = await Promise.all([serverApi<{ number: string }>(`/purchase-orders/${id}`), serverApi<Me>("/auth/me")]);'),
    ('<ScanReceive orderId={id} />', '<ScanReceive orderId={id} canApprove={me.permissions.includes("purchase.approve")} />'),
])

# ---- receiving desk: the claims board is its own screen now
s = open(W + "components/purchase/ReceivingDesk.tsx", encoding="utf-8").read()
a = s.index('      <div className="flex flex-wrap items-end gap-3">\n        <Field label={t("receiving.from")}>')
b = s.index("    </div>\n  );\n}", a)
s = s[:a] + '''      <Card className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">{t("receiving.claimsMoved")}</p>
        <Link href="/purchase/claims" className="text-sm font-medium text-primary hover:underline">{t("receiving.claimsOpen")}</Link>
      </Card>
''' + s[b:]
for old, new in [
    ('import { useFormatter, useTranslations } from "next-intl";', 'import Link from "next/link";\nimport { useTranslations } from "next-intl";'),
    ('interface Claims { total: string; suppliers: { supplierId: string; supplier: string; value: string; lines: { receipt: string; date: string; item: string; short: string; damaged: string; defectCode: string | null; returned: string; value: string }[] }[] }\n', ''),
    ('  const format = useFormatter();\n', ''),
    ('  const [claims, setClaims] = useState<Claims | null>(null);\n', ''),
    ('  const [from, setFrom] = useState("");\n  const [to, setTo] = useState("");\n', ''),
    ('  const money = (v: string) => format.number(Number(v), { style: "currency", currency: "INR" });\n  useEffect(() => { const d = todayIso(); setTo(d); setFrom(`${d.slice(0, 4)}-01-01`); }, []);\n', ''),
    ('    if (from && to) api<Claims>(`/reports/supplier-claims?from=${from}&to=${to}`).then(setClaims).catch(fail);\n', ''),
    ('  }, [from, to, fail]);', '  }, [fail]);'),
    ('import { Alert, Button, Card, Field, Input } from "../ui";', 'import { Alert, Button, Card, Input } from "../ui";'),
]:
    assert s.count(old) == 1, old[:60]
    s = s.replace(old, new)
open(W + "components/purchase/ReceivingDesk.tsx", "w", encoding="utf-8").write(s)

# ---- order page: dates and confirmation
patch(W + "app/(app)/purchase/orders/[id]/page.tsx", [
    ('import { OrderApproval } from "@/components/purchase/OrderApproval";', 'import { OrderApproval } from "@/components/purchase/OrderApproval";\nimport { OrderDates, type OrderDatesDoc } from "@/components/purchase/OrderDates";'),
    ('serverApi<Doc & { approvalStatus: string; approvalNote: string | null }>(`/purchase-orders/${id}`)', 'serverApi<Doc & OrderDatesDoc & { approvalStatus: string; approvalNote: string | null }>(`/purchase-orders/${id}`)'),
    ('      <OrderMatch orderId={doc.id} />', '      {open || doc.expectedOn || doc.confirmedOn ? <OrderDates doc={doc} canEdit={open && me.permissions.includes("purchase.edit")} /> : null}\n      <OrderMatch orderId={doc.id} />'),
])

# ---- bill page: match status and hold
patch(W + "app/(app)/purchase/bills/[id]/page.tsx", [
    ('import { DocDetail, type Doc } from "@/components/purchase/DocDetail";', 'import { BillMatchStatus } from "@/components/purchase/BillMatchStatus";\nimport { DocDetail, type Doc } from "@/components/purchase/DocDetail";'),
    ('type Bill = Doc & { supplierInvoiceNo: string; supplierInvoiceDate: string; reverseCharge: boolean; voucherId: string | null };',
     'type Bill = Doc & { supplierInvoiceNo: string; supplierInvoiceDate: string; reverseCharge: boolean; voucherId: string | null; matchStatus: "unchecked" | "matched" | "exception"; paymentHold: boolean; holdReason: string | null; holdOverrideReason: string | null };'),
    ('      {posted && payHref && me.permissions.includes("accounts.create") ? (',
     '      {posted ? <BillMatchStatus bill={{ id: bill.id, matchStatus: bill.matchStatus, paymentHold: bill.paymentHold, holdReason: bill.holdReason, holdOverrideReason: bill.holdOverrideReason }} canRelease={me.permissions.includes("purchase.approve")} /> : null}\n      {posted && payHref && me.permissions.includes("accounts.create") ? ('),
])

# ---- supplier ledger: the profile
patch(W + "app/(app)/reports/ledger/[id]/page.tsx", [
    ('import { fyStart, todayIso } from "@/lib/format";\nimport { serverApi } from "@/lib/server-api";',
     'import { SupplierProfilePanel, type SupplierProfile } from "@/components/purchase/SupplierProfilePanel";\nimport { fyStart, todayIso } from "@/lib/format";\nimport { serverApi, type Me } from "@/lib/server-api";'),
    ('  return <LedgerStatementView statement={statement} from={from} to={to} filters={filters} invalidPeriod={!valid} />;',
     '''  // A supplier's ledger also shows what has been agreed with them; any other account has no profile.
  const profile = await serverApi<SupplierProfile>(`/suppliers/${id}/profile`).catch(() => null);
  const me = profile ? await serverApi<Me>("/auth/me") : null;
  return (
    <>
      {profile && me ? <SupplierProfilePanel profile={profile} canEdit={me.permissions.includes("purchase.edit")} /> : null}
      <LedgerStatementView statement={statement} from={from} to={to} filters={filters} invalidPeriod={!valid} />
    </>
  );'''),
])

# ---- quotes
patch(W + "app/(app)/purchase/quotes/page.tsx", [
    ('searchParams: Promise<{ itemId?: string }>', 'searchParams: Promise<{ itemId?: string; qty?: string }>'),
    ('  const data = itemId ? await serverApi<QuoteData>(`/purchase/quotes?itemId=${itemId}`) : null;',
     '  const qty = /^\\d+(\\.\\d{1,4})?$/.test(sp.qty ?? "") ? sp.qty : undefined;\n  const data = itemId ? await serverApi<QuoteData>(`/purchase/quotes?itemId=${itemId}${qty ? `&qty=${qty}` : ""}`) : null;'),
    ('        <Button type="submit" variant="outline">{t("show")}</Button>',
     '        <label className="flex flex-col gap-1 text-sm"><span className="text-muted">{t("wantedQty")}</span><Input name="qty" inputMode="decimal" defaultValue={qty ?? ""} className="num w-28" /></label>\n        <Button type="submit" variant="outline">{t("show")}</Button>'),
    ('import { Button, PageHeader, Select } from "@/components/ui";', 'import { Button, Input, PageHeader, Select } from "@/components/ui";'),
])
patch(W + "components/purchase/QuoteBoard.tsx", [
    ('validUntil: string | null; quotedOn: string; note: string | null; expired: boolean; cheapest: boolean;',
     'validUntil: string | null; quotedOn: string; note: string | null; expired: boolean; belowMoq: boolean; freightEstimated: boolean; cheapest: boolean;'),
    ('export interface QuoteData { itemId: string; lastPaid', 'export interface QuoteData { itemId: string; wantedQty: string | null; lastPaid'),
    ('import Link from "next/link";\n', ''),
    ('''  async function archive(id: string) {''', '''  async function order(q: RankedQuote) {
    setBusy(true); setError(null);
    try {
      const qty = data.wantedQty ?? q.minQty ?? "1";
      const o = await api<{ id: string }>(`/purchase/quotes/${q.id}/order`, { body: { qty: String(Number(qty)), date: todayIso() } });
      router.push(`/purchase/orders/${o.id}`);
    } catch (err) { setError(errorText(t, err, ["quotes.errors", "purchase.errors", "supplierCycle.errors"])); setBusy(false); }
  }
  async function archive(id: string) {'''),
    ('''{q.expired ? <span className="ml-2 rounded bg-surface-2 px-1.5 text-xs font-normal text-muted">{t("quotes.expired")}</span> : null}''',
     '''{q.expired ? <span className="ml-2 rounded bg-surface-2 px-1.5 text-xs font-normal text-muted">{t("quotes.expired")}</span> : null}
                      {q.belowMoq ? <span className="ml-2 rounded bg-accent-soft px-1.5 text-xs font-normal text-accent">{t("quotes.belowMoq", { n: Number(q.minQty) })}</span> : null}'''),
    ('''<td className="num px-3 py-2 text-right font-semibold">{rupees(q.landed)}</td>''',
     '''<td className="num px-3 py-2 text-right font-semibold">{rupees(q.landed)}{q.freightEstimated ? <span className="block text-xs font-normal text-muted">{t("quotes.freightEstimated")}</span> : null}</td>'''),
    ('''{canEdit && !q.expired ? <Link href={`/purchase/orders/new?supplierId=${q.supplierId}&itemId=${data.itemId}&rate=${q.rate}${q.minQty ? `&qty=${q.minQty}` : ""}`} className="mr-2 rounded px-2 py-1 text-xs font-medium text-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-primary">{t("quotes.order")}</Link> : null}''',
     '''{canEdit && !q.expired ? <button type="button" onClick={() => void order(q)} disabled={busy || q.belowMoq} className="mr-2 rounded px-2 py-1 text-xs font-medium text-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50">{t("quotes.order")}</button> : null}'''),
])

# ---- scorecard
patch(W + "app/(app)/purchase/supplier-scorecard/page.tsx", [
    ('claimValue: string; leadDaysAvg: string | null; leadDaysMax: number | null; billedRateGapPct: string | null }[];',
     'claimValue: string; leadDaysAvg: string | null; leadDaysMax: number | null; leadDaysSpread: string | null; firstLeadDaysAvg: string | null; billedRateGapPct: string | null; damagedPct: string | null; openClaims: number; openClaimValue: string; oldestClaimDays: number | null; landedVsQuotePct: string | null; targetLeadDays: number | null; leadVsTargetDays: string | null }[];'),
    ('''    { key: "lead", label: t("scorecard.lead"), type: "count" },
    { key: "rate", label: t("scorecard.rateGap"), type: "count" },''',
     '''    { key: "damaged", label: t("scorecard.damaged"), type: "count" },
    { key: "lead", label: t("scorecard.lead"), type: "count" },
    { key: "spread", label: t("scorecard.leadSpread"), type: "count" },
    { key: "first", label: t("scorecard.firstLead"), type: "count" },
    { key: "target", label: t("scorecard.leadVsTarget"), type: "count" },
    { key: "rate", label: t("scorecard.rateGap"), type: "count" },
    { key: "quote", label: t("scorecard.landedVsQuote"), type: "count" },
    { key: "claims", label: t("scorecard.openClaims"), type: "count" },
    { key: "claimAge", label: t("scorecard.oldestClaim"), type: "count" },'''),
    ('claim: n(s.claimValue), lead: n(s.leadDaysAvg), rate: n(s.billedRateGapPct),',
     'claim: n(s.claimValue), damaged: n(s.damagedPct), lead: n(s.leadDaysAvg), spread: n(s.leadDaysSpread), first: n(s.firstLeadDaysAvg), target: n(s.leadVsTargetDays), rate: n(s.billedRateGapPct), quote: n(s.landedVsQuotePct), claims: s.openClaims, claimAge: s.oldestClaimDays,'),
])

# ---- navigation
patch(W + "lib/modules-nav.ts", [
    ('  ["procurement", "suppliers", ["/purchase/quotes", "/purchase/supplier-scorecard"]],',
     '  ["procurement", "suppliers", ["/purchase/quotes", "/purchase/supplier-scorecard", "/purchase/late-orders", "/purchase/claims", "/purchase/match-exceptions"]],'),
    ('  "/purchase/quotes": { label: "en:Quote comparison", icon: Library, permission: "purchase.view" },',
     '''  "/purchase/quotes": { label: "en:Quote comparison", icon: Library, permission: "purchase.view" },
  "/purchase/late-orders": { label: "en:Late purchase orders", icon: Truck, permission: "purchase.view" },
  "/purchase/claims": { label: "en:Supplier claims", icon: Truck, permission: "purchase.view" },
  "/purchase/match-exceptions": { label: "en:Bills that do not match", icon: Library, permission: "purchase.view" },'''),
])
print("ok")
