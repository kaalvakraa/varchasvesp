import { and, asc, desc, eq, inArray, lte, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import {
  ASSET_CLASS_PRESETS, DepreciationError, addDaysIso, capitalGoodsSupplyFloor, bookDepreciation, computeLineTax, dec, disposalResult, fiscalYearOf, itBlockDepreciation, money, validateGstin,
} from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { cancelVoucher, postVoucher, resolveCompany } from "./accounting.js";
import { resolvePostingAccountIds } from "./ledgerparameters.js";
import { documentNumber } from "./inventory.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }
type Company = Awaited<ReturnType<typeof resolveCompany>>;
type AssetClass = typeof tables.assetClasses.$inferSelect;

const ASSET_ACCOUNTS = ["depreciation", "profit_on_sale_of_assets", "loss_on_sale_of_assets", "input_cgst", "input_sgst", "input_utgst", "input_igst", "output_cgst", "output_sgst", "output_utgst", "output_igst"];
const DEP_SERIES = { docType: "depreciation", name: "Depreciation", pattern: "DEP/{FY}/{SEQ:5}" };
const PURCHASE_SERIES = { docType: "asset_purchase", name: "Asset purchases", pattern: "FAP/{FY}/{SEQ:5}" };
const DISPOSAL_SERIES = { docType: "asset_disposal", name: "Asset disposals", pattern: "FAD/{FY}/{SEQ:5}" };
const depErr = (e: unknown): never => { throw badRequest(e instanceof DepreciationError ? e.code : "invalid_depreciation"); };

async function keyAccounts(tx: Tx, company: Company) {
  return resolvePostingAccountIds(tx, company.id, ASSET_ACCOUNTS);
}

async function homeState(tx: Tx, companyId: string) {
  const [b] = await tx.select({ stateCode: tables.branches.stateCode }).from(tables.branches).where(and(eq(tables.branches.companyId, companyId), eq(tables.branches.isHeadOffice, true)));
  return b?.stateCode ?? null;
}

/** A ledger under Fixed Assets, created if missing (asset cost, and its accumulated depreciation). */
async function fixedAssetLedger(tx: Tx, company: Company, name: string) {
  const [existing] = await tx.select().from(tables.accounts).where(and(eq(tables.accounts.companyId, company.id), eq(tables.accounts.name, name)));
  if (existing) return existing.id;
  const [group] = await tx.select().from(tables.accountGroups).where(and(eq(tables.accountGroups.companyId, company.id), eq(tables.accountGroups.key, "fixed_assets")));
  const [row] = await tx.insert(tables.accounts).values({ tenantId: company.tenantId, companyId: company.id, groupId: group!.id, name }).returning();
  return row!.id;
}

// ---- classes ------------------------------------------------------------------------------------------

export async function listClasses(tx: Tx) {
  const company = await resolveCompany(tx);
  return tx.select().from(tables.assetClasses).where(eq(tables.assetClasses.companyId, company.id)).orderBy(asc(tables.assetClasses.name));
}

export interface ClassInput {
  preset?: string | undefined; name?: string | undefined; nameHi?: string | null | undefined; method?: "slm" | "wdv" | undefined;
  lifeYears?: string | undefined; residualPct?: string | undefined; itBlock?: string | undefined; itRate?: string | undefined;
}

export async function createClass(tx: Tx, actor: Actor, input: ClassInput) {
  const company = await resolveCompany(tx);
  const p = input.preset ? ASSET_CLASS_PRESETS.find((x) => x.key === input.preset) : undefined;
  if (input.preset && !p) throw badRequest("unknown_preset");
  const name = input.name?.trim() || p?.name;
  const lifeYears = input.lifeYears ?? (p ? String(p.lifeYears) : undefined);
  const itBlock = input.itBlock ?? p?.itBlock;
  const itRate = input.itRate ?? (p ? String(p.itRate) : undefined);
  if (!name || !lifeYears || !itBlock || !itRate) throw badRequest("class_incomplete");
  if (!dec(lifeYears).gt(0)) throw badRequest("invalid_life");
  const residualPct = input.residualPct ?? "5";
  if (input.method === "wdv" && !dec(residualPct).gt(0)) throw badRequest("invalid_residual");
  const [dup] = await tx.select().from(tables.assetClasses).where(and(eq(tables.assetClasses.companyId, company.id), eq(tables.assetClasses.name, name)));
  if (dup) throw conflict("class_exists");
  const assetAccountId = await fixedAssetLedger(tx, company, name);
  const accumulatedAccountId = await fixedAssetLedger(tx, company, `Accumulated Depreciation - ${name}`.slice(0, 120));
  const [row] = await tx.insert(tables.assetClasses).values({
    tenantId: actor.tenantId, companyId: company.id, name, nameHi: input.nameHi ?? p?.nameHi ?? null, method: input.method ?? "slm",
    lifeYears, residualPct, itBlock, itRate, assetAccountId, accumulatedAccountId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "asset_class", entityId: row!.id, after: { name, lifeYears, itRate }, ip: actor.ip });
  return row!;
}

export async function updateClass(tx: Tx, actor: Actor, id: string, input: { method?: "slm" | "wdv" | undefined; lifeYears?: string | undefined; residualPct?: string | undefined; itRate?: string | undefined; archived?: boolean | undefined }) {
  const [c] = await tx.select().from(tables.assetClasses).where(eq(tables.assetClasses.id, id));
  if (!c) throw notFound();
  // The income-tax block an asset sits in is its class's (itBlock, itRate). Changing the rate once a basis exists would move the class's assets and disposals to a
  // different block while entered openings keep their recorded rate, splitting the historical basis and restating closed periods. Refuse it; a reviewed restatement
  // is a separate, policy-gated action. Other fields (life, method, residual, archive) stay editable, and the rate may still change while the class has no basis.
  if (input.itRate !== undefined && !dec(input.itRate).eq(c.itRate)) {
    const [assetRow] = await tx.execute<{ n: number }>(sql`select count(*)::int as n from assets where class_id = ${id}`);
    const [openingRow] = await tx.execute<{ n: number }>(sql`
      select count(*)::int as n from it_block_openings where company_id = ${c.companyId} and block = ${c.itBlock} and rate = ${c.itRate}::numeric`);
    if ((assetRow?.n ?? 0) > 0 || (openingRow?.n ?? 0) > 0) throw conflict("it_rate_locked");
  }
  const [row] = await tx.update(tables.assetClasses).set({
    ...(input.method ? { method: input.method } : {}), ...(input.lifeYears ? { lifeYears: input.lifeYears } : {}),
    ...(input.residualPct ? { residualPct: input.residualPct } : {}), ...(input.itRate ? { itRate: input.itRate } : {}),
    ...(input.archived !== undefined ? { archived: input.archived } : {}),
  }).where(eq(tables.assetClasses.id, id)).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "asset_class", entityId: id, before: c, after: row, ip: actor.ip });
  return row!;
}

// ---- assets --------------------------------------------------------------------------------------------

export interface AssetInput {
  classId: string; name: string; purchaseDate: string; putToUseOn?: string | undefined; cost: string;
  /** How it came in: bought on credit from a supplier, paid from cash/bank, or already in the books before Varchasv. */
  acquisition: "supplier" | "paid" | "opening";
  accountId?: string | undefined; gstRate?: string | undefined; supplierGstin?: string | undefined;
  itcTreatment?: "eligible" | "capitalise" | undefined; itcReason?: string | undefined; itcEvidence?: string | undefined;
  openingAccumulated?: string | undefined; location?: string | undefined; serialNo?: string | undefined; custodianId?: string | undefined;
  invoiceRef?: string | undefined; notes?: string | undefined;
}

async function nextCode(tx: Tx, companyId: string) {
  const [r] = await tx.execute<{ n: number }>(sql`select coalesce(max(nullif(regexp_replace(code, '\\D', '', 'g'), '')::int), 0)::int + 1 as n from assets where company_id = ${companyId}`);
  return `FA-${String(r!.n).padStart(5, "0")}`;
}

/**
 * Adds an asset to the register. Bought now, it posts Dr the class's asset ledger (and input GST if
 * the credit is taken; it then isn't part of the depreciable cost), Cr the supplier or the cash/bank
 * ledger. Brought forward, it is only registered: the ledgers already carry it.
 */
export async function addAsset(tx: Tx, actor: Actor, input: AssetInput) {
  const company = await resolveCompany(tx);
  const [cls] = await tx.select().from(tables.assetClasses).where(eq(tables.assetClasses.id, input.classId));
  if (!cls || cls.companyId !== company.id) throw badRequest("unknown_class");
  if (cls.archived) throw badRequest("class_archived");
  if (!dec(input.cost).gt(0)) throw badRequest("invalid_cost");
  const putToUseOn = input.putToUseOn ?? input.purchaseDate;
  if (putToUseOn < input.purchaseDate) throw badRequest("used_before_bought");
  let voucherId: string | null = null;
  let supplierId: string | null = null;
  let assetCost = money(input.cost);
  let purchaseTax: typeof tables.assets.$inferInsert.purchaseTax = null;
  if (input.acquisition !== "opening") {
    if (!input.accountId) throw badRequest("account_required");
    const [acct] = await tx.select({ a: tables.accounts, key: tables.accountGroups.key, parentKey: sql<string | null>`(select g2.key from account_groups g2 where g2.id = ${tables.accountGroups.parentId})` })
      .from(tables.accounts).innerJoin(tables.accountGroups, eq(tables.accountGroups.id, tables.accounts.groupId)).where(eq(tables.accounts.id, input.accountId));
    if (!acct || acct.a.companyId !== company.id) throw badRequest("unknown_account");
    const k = [acct.key, acct.parentKey];
    if (input.acquisition === "supplier" && !k.includes("sundry_creditors")) throw badRequest("not_a_supplier");
    if (input.acquisition === "paid" && !k.some((x) => ["cash_in_hand", "bank_accounts", "bank_od"].includes(x ?? ""))) throw badRequest("not_cash_or_bank");
    if (input.acquisition === "supplier") supplierId = acct.a.id;
    const keys = await keyAccounts(tx, company);
    const rate = dec(input.gstRate ?? 0);
    if (rate.lt(0) || rate.gt(100)) throw badRequest("invalid_pct");
    if (rate.gt(0) && (!input.itcTreatment || !input.itcReason?.trim() || !input.itcEvidence?.trim())) throw badRequest("asset_itc_review_required");
    const gstin = input.supplierGstin ?? acct.a.gstin ?? null;
    if (rate.gt(0) && (!gstin || !validateGstin(gstin).valid)) throw badRequest("supplier_gstin_required");
    const taxLines: { accountId: string; debit: string }[] = [];
    let tax = dec(0);
    let state: string | null = null;
    const taxFacts = {cgst:"0.00",sgst:"0.00",utgst:"0.00",igst:"0.00",cess:"0.00"};
    if (rate.gt(0)) {
      const [registration] = await tx.select({stateCode:tables.branches.stateCode,gstin:tables.branches.gstin}).from(tables.branches).where(and(eq(tables.branches.companyId,company.id),eq(tables.branches.isHeadOffice,true)));
      state = registration?.stateCode ?? null;
      if (!state) throw badRequest("branch_state_required");
      if (input.itcTreatment === "eligible" && (!registration?.gstin || !validateGstin(registration.gstin).valid || !input.invoiceRef?.trim())) throw badRequest("asset_itc_eligibility_evidence_required");
      const computed = computeLineTax({qty: "1", rate: input.cost, gstRate: rate.toString()}, {supplierState: gstin!.slice(0, 2), placeOfSupply: state});
      for (const head of ["cgst", "sgst", "utgst", "igst"] as const) {
        taxFacts[head] = computed[head];
        if (input.itcTreatment === "eligible" && dec(computed[head]).gt(0)) taxLines.push({accountId: keys[`input_${head}`]!, debit: computed[head]});
        tax = tax.plus(computed[head]);
      }
    }
    if (input.itcTreatment === "capitalise") assetCost = money(dec(input.cost).plus(tax));
    const number = await documentNumber(tx, actor, company, input.purchaseDate, PURCHASE_SERIES);
    const { voucher } = await postVoucher(tx, actor, {
      companyId: company.id, type: "asset_purchase", documentNumber: number, date: input.purchaseDate, reference: input.invoiceRef,
      narration: `Asset bought: ${input.name}`,
      lines: [{ accountId: cls.assetAccountId, debit: assetCost }, ...taxLines, { accountId: input.accountId, credit: money(dec(input.cost).plus(tax)) }],
    });
    voucherId = voucher.id;
    purchaseTax = {version:1,date:input.purchaseDate,voucherId:voucher.id,acquisition:input.acquisition,accountId:input.accountId,supplierGstin:gstin,invoiceRef:input.invoiceRef?.trim()??null,placeOfSupply:state,gstRate:rate.toFixed(2),taxable:money(input.cost),...taxFacts,total:money(dec(input.cost).plus(tax)),itcTreatment:rate.gt(0)?input.itcTreatment!:"not_applicable",itcReason:rate.gt(0)?input.itcReason!.trim():null,itcEvidence:rate.gt(0)?input.itcEvidence!.trim():null,reviewedBy:rate.gt(0)?actor.userId:null,reviewedAt:rate.gt(0)?new Date().toISOString():null,reconciliationStatus:rate.gt(0)&&input.itcTreatment==="eligible"?"pending":"not_applicable"};
  }
  const [row] = await tx.insert(tables.assets).values({
    tenantId: actor.tenantId, companyId: company.id, code: await nextCode(tx, company.id), name: input.name.trim(), classId: cls.id,
    purchaseDate: input.purchaseDate, putToUseOn, cost: assetCost, purchaseTax, openingAccumulated: money(input.acquisition === "opening" ? input.openingAccumulated ?? 0 : 0),
    location: input.location ?? null, serialNo: input.serialNo ?? null, custodianId: input.custodianId ?? null, supplierId, invoiceRef: input.invoiceRef ?? null,
    voucherId, notes: input.notes ?? null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "asset", entityId: row!.id, after: { code: row!.code, name: row!.name, cost: row!.cost }, ip: actor.ip });
  return row!;
}

/** Depreciation posted so far per asset (in runs not cancelled), and the last day it covers. */
async function charged(tx: Tx, assetIds: string[], before?: string) {
  if (!assetIds.length) return new Map<string, { total: string; to: string | null }>();
  const rows = await tx.execute<{ asset_id: string; total: string; to: string | null }>(sql`
    select e.asset_id, sum(e.amount)::text as total, max(r.to_date)::text as "to" from depreciation_entries e join depreciation_runs r on r.id = e.run_id
    where r.status = 'posted' and e.asset_id in (${sql.join(assetIds.map((id) => sql`${id}::uuid`), sql`, `)}) ${before ? sql`and r.to_date < ${before}::date` : sql``}
    group by e.asset_id`);
  return new Map([...rows].map((r) => [r.asset_id, { total: r.total, to: r.to }]));
}

export async function listAssets(tx: Tx) {
  const company = await resolveCompany(tx);
  const rows = await tx.select({ a: tables.assets, className: tables.assetClasses.name, custodian: tables.employees.name }).from(tables.assets)
    .innerJoin(tables.assetClasses, eq(tables.assetClasses.id, tables.assets.classId)).leftJoin(tables.employees, eq(tables.employees.id, tables.assets.custodianId))
    .where(eq(tables.assets.companyId, company.id)).orderBy(asc(tables.assets.code));
  const dep = await charged(tx, rows.map((r) => r.a.id));
  const seen = await assetsSeenInStatement(tx, company.id);
  return rows.map((r) => {
    const accumulated = dec(r.a.openingAccumulated).plus(dep.get(r.a.id)?.total ?? 0);
    return { ...r.a, ...purchaseTaxReview(r.a, seen.get(r.a.id)), className: r.className, custodian: r.custodian, accumulated: money(accumulated), bookValue: r.a.status === "disposed" ? "0.00" : money(dec(r.a.cost).minus(accumulated)), depreciatedTo: dep.get(r.a.id)?.to ?? null };
  });
}

// ---- the asset invoice against GSTR-2B ----------------------------------------------------------------------
// Section 16(2)(aa) CGST Act and Rule 36(4): credit on an invoice is available only once it shows in GSTR-2B. A
// capital-goods invoice is recorded on the asset, not as a purchase bill, so the statement's bill matching never
// saw it: under the 2B basis its credit was silently left out of GSTR-3B, and the asset said "pending" forever.
// The asset is matched the way bills are (gstwork.ts): the supplier GSTIN and the invoice number, ignoring
// punctuation and leading zeros. Trigger 0191 keeps the purchase facts fixed, so the match is worked out when
// read rather than written back to the asset.

type Heads = { igst: string; cgst: string; sgst: string; cess: string };
const normDoc = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^0+/, "");
const ASSET_TOL = dec("1");

/** Every asset whose purchase GST was taken as eligible credit, with the heads the ledger debited (SGST and UTGST together, as the returns show them). */
export async function eligibleAssetCredits(tx: Tx, companyId: string) {
  const rows = await tx.select({ id: tables.assets.id, code: tables.assets.code, purchaseTax: tables.assets.purchaseTax }).from(tables.assets)
    .where(and(eq(tables.assets.companyId, companyId), sql`${tables.assets.purchaseTax}->>'itcTreatment' = 'eligible'`));
  return rows.flatMap((r) => r.purchaseTax ? [{
    id: r.id, code: r.code, date: r.purchaseTax.date, gstin: r.purchaseTax.supplierGstin, invoiceRef: r.purchaseTax.invoiceRef,
    heads: { igst: money(r.purchaseTax.igst), cgst: money(r.purchaseTax.cgst), sgst: money(dec(r.purchaseTax.sgst).plus(r.purchaseTax.utgst)), cess: money(r.purchaseTax.cess) } as Heads,
  }] : []);
}
export type EligibleAssetCredit = Awaited<ReturnType<typeof eligibleAssetCredits>>[number];

/**
 * Statement rows that are an eligible asset's invoice, keyed by row id. Only rows no purchase bill claimed are looked at, and
 * ISD rows never match (they are not a supplier's invoice). `diff` lists the heads where the statement and the asset differ by
 * more than a rupee, the same tolerance the bill matching uses.
 */
export function matchAssetsToStatement(assets: EligibleAssetCredit[], rows: { id: string; ctin: string; docNo: string; billId: string | null; metadata: Record<string, unknown> | null; igst: string; cgst: string; sgst: string; cess: string }[]) {
  const byKey = new Map(assets.filter((a) => a.gstin && a.invoiceRef).map((a) => [`${a.gstin}|${normDoc(a.invoiceRef!)}`, a]));
  const out = new Map<string, { asset: EligibleAssetCredit; diff: Record<string, string> | null }>();
  for (const r of rows) {
    if (r.billId || ["isd", "isda"].includes(String(r.metadata?.section ?? ""))) continue;
    const original = typeof r.metadata?.originalDocNo === "string" && r.metadata.originalDocNo ? r.metadata.originalDocNo : r.docNo;
    const asset = byKey.get(`${r.ctin}|${normDoc(original)}`);
    if (!asset) continue;
    const d: Record<string, string> = {};
    for (const k of ["igst", "cgst", "sgst", "cess"] as const) { const delta = dec(r[k]).minus(asset.heads[k]); if (delta.abs().gt(ASSET_TOL)) d[k] = money(delta); }
    out.set(r.id, { asset, diff: Object.keys(d).length ? d : null });
  }
  return out;
}

/** For each eligible asset, the GSTR-2B periods whose statement shows its invoice. */
async function assetsSeenInStatement(tx: Tx, companyId: string, ids?: string[]) {
  const assets = (await eligibleAssetCredits(tx, companyId)).filter((a) => !ids || ids.includes(a.id));
  const seen = new Map<string, string[]>();
  const gstins = [...new Set(assets.map((a) => a.gstin).filter((g): g is string => !!g))];
  if (!gstins.length) return seen;
  const rows = await tx.select({ r: tables.gstr2bRows, period: tables.gstr2bImports.period }).from(tables.gstr2bRows)
    .innerJoin(tables.gstr2bImports, eq(tables.gstr2bImports.id, tables.gstr2bRows.importId))
    .where(and(eq(tables.gstr2bImports.companyId, companyId), eq(tables.gstr2bImports.source, "2b"), inArray(tables.gstr2bRows.ctin, gstins)));
  const matches = matchAssetsToStatement(assets, rows.map((x) => x.r));
  for (const x of rows) { const m = matches.get(x.r.id); if (m) seen.set(m.asset.id, [...(seen.get(m.asset.id) ?? []), x.period]); }
  return seen;
}

function purchaseTaxReview(asset: Pick<typeof tables.assets.$inferSelect, "purchaseTax" | "voucherId">, statementPeriods?: string[]) {
  const pending = asset.purchaseTax?.reconciliationStatus === "pending";
  const inStatement = pending && !!statementPeriods?.length;
  const legacyPurchase = !asset.purchaseTax && !!asset.voucherId;
  return {
    purchaseTaxReviewRequired: (pending && !inStatement) || legacyPurchase,
    purchaseTaxReviewReason: inStatement ? null : pending ? "statement_reconciliation_pending" : legacyPurchase ? "legacy_purchase_evidence_missing" : !asset.purchaseTax ? "opening_balance_no_current_itc_claim" : null,
    statementPeriods: inStatement ? statementPeriods! : [],
  };
}

export async function getAsset(tx: Tx, id: string) {
  const [row] = await tx.select({ a: tables.assets, cls: tables.assetClasses }).from(tables.assets).innerJoin(tables.assetClasses, eq(tables.assetClasses.id, tables.assets.classId)).where(eq(tables.assets.id, id));
  if (!row) throw notFound();
  const history = await tx.select({ e: tables.depreciationEntries, r: tables.depreciationRuns, number: tables.vouchers.number }).from(tables.depreciationEntries)
    .innerJoin(tables.depreciationRuns, eq(tables.depreciationRuns.id, tables.depreciationEntries.runId)).leftJoin(tables.vouchers, eq(tables.vouchers.id, tables.depreciationRuns.voucherId))
    .where(and(eq(tables.depreciationEntries.assetId, id), eq(tables.depreciationRuns.status, "posted"))).orderBy(asc(tables.depreciationRuns.fromDate));
  const accumulated = history.reduce((s, h) => s.plus(h.e.amount), dec(row.a.openingAccumulated));
  const vouchers = await tx.select({ id: tables.vouchers.id, number: tables.vouchers.number }).from(tables.vouchers)
    .where(inArray(tables.vouchers.id, [row.a.voucherId, row.a.disposalVoucherId].filter((x): x is string => !!x).concat(["00000000-0000-0000-0000-000000000000"])));
  const seen = await assetsSeenInStatement(tx, row.a.companyId, [row.a.id]);
  return {
    ...row.a, ...purchaseTaxReview(row.a, seen.get(row.a.id)), class: row.cls, accumulated: money(accumulated), bookValue: row.a.status === "disposed" ? "0.00" : money(dec(row.a.cost).minus(accumulated)),
    history: history.map((h) => ({ from: h.r.fromDate, to: h.r.toDate, amount: h.e.amount, days: h.e.days, voucher: h.number })),
    purchaseVoucher: vouchers.find((v) => v.id === row.a.voucherId)?.number ?? null, disposalVoucher: vouchers.find((v) => v.id === row.a.disposalVoucherId)?.number ?? null,
  };
}

// ---- depreciation runs ----------------------------------------------------------------------------------

/** Book depreciation for a period within one financial year, per asset, from where each asset was last depreciated. */
export async function previewDepreciation(tx: Tx, from: string, to: string, only?: { assetIds: string[]; disposalDate?: string }) {
  const company = await resolveCompany(tx);
  const fy = fiscalYearOf(from);
  if (to < from || to > fy.end) throw badRequest("period_crosses_year");
  const rows = await tx.select({ a: tables.assets, cls: tables.assetClasses }).from(tables.assets).innerJoin(tables.assetClasses, eq(tables.assetClasses.id, tables.assets.classId))
    .where(and(eq(tables.assets.companyId, company.id), only ? inArray(tables.assets.id, only.assetIds) : eq(tables.assets.status, "active"), lte(tables.assets.putToUseOn, to)));
  const all = await charged(tx, rows.map((r) => r.a.id));
  const beforeYear = await charged(tx, rows.map((r) => r.a.id), fy.start);
  const lines = [];
  for (const { a, cls } of rows) {
    const done = all.get(a.id);
    const start = done?.to && done.to >= from ? addDaysIso(done.to, 1) : from;
    if (start > to) continue;
    let d;
    try {
      d = bookDepreciation(
        { cost: a.cost, method: cls.method as "slm" | "wdv", lifeYears: cls.lifeYears, residualPct: cls.residualPct, putToUseOn: a.putToUseOn, disposedOn: only?.disposalDate ?? a.disposedOn },
        { fyStart: fy.start, fyEnd: fy.end, from: start, to },
        dec(a.openingAccumulated).plus(beforeYear.get(a.id)?.total ?? 0), dec(a.openingAccumulated).plus(done?.total ?? 0),
      );
    } catch (e) { depErr(e); }
    if (dec(d!.amount).gt(0)) lines.push({ assetId: a.id, code: a.code, name: a.name, classId: cls.id, className: cls.name, accumulatedAccountId: cls.accumulatedAccountId, from: start, amount: d!.amount, days: d!.days });
  }
  return { from, to, lines, total: money(lines.reduce((s, l) => s.plus(l.amount), dec(0))) };
}

/** Posts depreciation: Dr Depreciation, Cr each class's accumulated depreciation. */
export async function postDepreciation(tx: Tx, actor: Actor, from: string, to: string, only?: { assetIds: string[]; disposalDate?: string }) {
  const company = await resolveCompany(tx);
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${company.id}:asset-lifecycle`}, 0))`);
  const p = await previewDepreciation(tx, from, to, only);
  if (!p.lines.length) {
    if (only) return null;
    throw badRequest("nothing_to_depreciate");
  }
  const keys = await keyAccounts(tx, company);
  const byClass = new Map<string, ReturnType<typeof dec>>();
  for (const l of p.lines) byClass.set(l.accumulatedAccountId, (byClass.get(l.accumulatedAccountId) ?? dec(0)).plus(l.amount));
  const number = await documentNumber(tx, actor, company, to, DEP_SERIES);
  const { voucher } = await postVoucher(tx, actor, {
    companyId: company.id, type: "depreciation", documentNumber: number, date: to, narration: `Depreciation ${from} to ${to}`,
    lines: [{ accountId: keys.depreciation!, debit: p.total }, ...[...byClass.entries()].map(([accountId, v]) => ({ accountId, credit: money(v) }))],
  });
  const [run] = await tx.insert(tables.depreciationRuns).values({ tenantId: actor.tenantId, companyId: company.id, fromDate: from, toDate: to, total: p.total, voucherId: voucher.id, createdBy: actor.userId }).returning();
  await tx.insert(tables.depreciationEntries).values(p.lines.map((l) => ({ tenantId: actor.tenantId, runId: run!.id, assetId: l.assetId, amount: l.amount, days: l.days })));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "depreciation_run", entityId: run!.id, after: { from, to, total: p.total, assets: p.lines.length }, ip: actor.ip });
  return { ...run!, number };
}

export async function listRuns(tx: Tx) {
  const company = await resolveCompany(tx);
  return tx.select({ r: tables.depreciationRuns, number: tables.vouchers.number, assets: sql<number>`(select count(*)::int from depreciation_entries e where e.run_id = ${tables.depreciationRuns.id})` })
    .from(tables.depreciationRuns).leftJoin(tables.vouchers, eq(tables.vouchers.id, tables.depreciationRuns.voucherId))
    .where(eq(tables.depreciationRuns.companyId, company.id)).orderBy(desc(tables.depreciationRuns.toDate), desc(tables.depreciationRuns.createdAt));
}

/** Cancels a run; only the latest run of each of its assets can go (later ones build on it). */
export async function cancelRun(tx: Tx, actor: Actor, id: string, reason: string) {
  const company = await resolveCompany(tx);
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${company.id}:asset-lifecycle`}, 0))`);
  const [run] = await tx.select().from(tables.depreciationRuns).where(eq(tables.depreciationRuns.id, id)).for("update");
  if (!run) throw notFound();
  if (run.status !== "posted") throw conflict("already_cancelled");
  const [later] = await tx.execute<{ n: number }>(sql`
    select count(*)::int as n from depreciation_entries e join depreciation_runs r on r.id = e.run_id
    where r.status = 'posted' and r.id <> ${id} and r.to_date > ${run.toDate}::date and e.asset_id in (select asset_id from depreciation_entries where run_id = ${id})`);
  if (later!.n > 0) throw conflict("later_run_exists");
  const [disposed] = await tx.execute<{ n: number }>(sql`select count(*)::int as n from assets where status = 'disposed' and id in (select asset_id from depreciation_entries where run_id = ${id})`);
  if (disposed!.n > 0) throw conflict("asset_disposed");
  if (run.voucherId) await cancelVoucher(tx, actor, run.voucherId, reason);
  await tx.update(tables.depreciationRuns).set({ status: "cancelled" }).where(eq(tables.depreciationRuns.id, id));
}

// ---- disposal --------------------------------------------------------------------------------------------

/**
 * Sells or scraps an asset: depreciation is first charged up to the sale date, then Dr what was
 * received (cash, bank or the buyer) and accumulated depreciation, Cr the asset at cost and output GST
 * on the sale, with the difference to profit or loss on sale of assets.
 */
export async function disposeAsset(tx: Tx, actor: Actor, id: string, input: { date: string; saleValue: string; accountId?: string | undefined; gstRate?: string | undefined; buyerStateCode?: string | undefined; buyerGstin?: string | undefined; hsn?: string | undefined; notes?: string | undefined }) {
  const company = await resolveCompany(tx);
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${company.id}:asset-lifecycle`}, 0))`);
  const [a] = await tx.select().from(tables.assets).where(eq(tables.assets.id, id)).for("update");
  if (!a) throw notFound();
  if (a.status === "disposed") throw conflict("already_disposed");
  if (input.date < a.putToUseOn) throw badRequest("sold_before_use");
  const [cls] = await tx.select().from(tables.assetClasses).where(eq(tables.assetClasses.id, a.classId)) as AssetClass[];
  const sale = dec(input.saleValue);
  if (sale.gt(0) && !input.accountId) throw badRequest("account_required");
  const fy = fiscalYearOf(input.date);
  const before = (await charged(tx, [a.id])).get(a.id)?.to;
  if (before && before > input.date) throw conflict("depreciated_past_sale");
  // Depreciation up to the day of sale.
  await postDepreciation(tx, actor, fy.start, input.date, { assetIds: [a.id], disposalDate: input.date });
  const dep = await charged(tx, [a.id]);
  const accumulated = dec(a.openingAccumulated).plus(dep.get(a.id)?.total ?? 0);
  const result = disposalResult(a.cost, accumulated, sale);
  const keys = await keyAccounts(tx, company);
  const rate = dec(input.gstRate ?? 0);
  const home = await homeState(tx, company.id);
  const buyer = input.buyerGstin ? validateGstin(input.buyerGstin) : null;
  if (buyer && !buyer.valid) throw badRequest("invalid_buyer_gstin");
  if (buyer?.valid && input.buyerStateCode && buyer.stateCode !== input.buyerStateCode) throw badRequest("buyer_state_mismatch");
  const placeOfSupply = buyer?.valid ? buyer.stateCode : input.buyerStateCode ?? home;
  if (!placeOfSupply) throw badRequest("buyer_state_required");
  if (!home) throw badRequest("branch_state_required");
  const fiscal = computeLineTax({qty: "1", rate: money(sale), gstRate: rate.toFixed(2)}, {supplierState: home, placeOfSupply});
  const tax = dec(fiscal.total).minus(fiscal.taxableValue);
  // Section 18(6) with Rule 40(2): capital goods sold after credit was taken on them pay at least the credit taken less
  // 5 percentage points per quarter (or part) since the invoice. The tax on the sale value stays on the invoice and in
  // GSTR-1; what the reduced credit exceeds it by is added to the output tax ledgers and to GSTR-3B 3.1(a), and is a cost
  // of the sale (it comes off the profit, or adds to the loss). Cess is left out of the comparison: see the CA questions.
  const pt = a.purchaseTax;
  const heads = ["cgst", "sgst", "utgst", "igst"] as const;
  let s186: NonNullable<typeof a.disposalTax>["s186"] = null;
  const extra = { cgst: dec(0), sgst: dec(0), utgst: dec(0), igst: dec(0) };
  if (pt?.itcTreatment === "eligible" && sale.gt(0)) {
    if (!rate.gt(0)) throw badRequest("gst_rate_required");
    const itc = heads.reduce((t, k) => t.plus(pt[k]), dec(0));
    const onValue = heads.reduce((t, k) => t.plus(fiscal[k]), dec(0));
    let floor;
    try { floor = capitalGoodsSupplyFloor({ invoiceDate: pt.date, supplyDate: input.date, itcTaken: itc, taxOnValue: onValue }); } catch (e) { depErr(e); }
    const more = dec(floor!.additional);
    if (more.gt(0)) {
      if (dec(fiscal.igst).gt(0)) extra.igst = more;
      else { extra.cgst = dec(money(more.div(2))); const other = dec(fiscal.utgst).gt(0) ? "utgst" : "sgst"; extra[other] = more.minus(extra.cgst); }
    }
    s186 = { invoiceDate: pt.date, ...floor!, additionalHeads: { cgst: money(extra.cgst), sgst: money(extra.sgst), utgst: money(extra.utgst), igst: money(extra.igst) } };
  }
  const taxLines = heads.map(k => ({k, amt: dec(fiscal[k]).plus(extra[k])})).filter(x => x.amt.gt(0)).map(x => ({accountId: keys[`output_${x.k}`]!, credit: money(x.amt)}));
  const profit = dec(result.profit).minus(s186?.additional ?? 0);
  const lines = [
    ...(sale.gt(0) ? [{ accountId: input.accountId!, debit: money(sale.plus(tax)) }] : []),
    ...(accumulated.gt(0) ? [{ accountId: cls!.accumulatedAccountId, debit: money(accumulated) }] : []),
    { accountId: cls!.assetAccountId, credit: money(a.cost) },
    ...taxLines,
    ...(profit.gt(0) ? [{ accountId: keys.profit_on_sale_of_assets!, credit: money(profit) }] : profit.lt(0) ? [{ accountId: keys.loss_on_sale_of_assets!, debit: money(profit.neg()) }] : []),
  ];
  const number = await documentNumber(tx, actor, company, input.date, DISPOSAL_SERIES);
  const { voucher } = await postVoucher(tx, actor, {
    companyId: company.id, type: "asset_disposal", documentNumber: number, date: input.date, narration: input.notes ?? `${sale.gt(0) ? "Sale" : "Scrapping"} of ${a.code} ${a.name}`, lines,
  });
  const intra = placeOfSupply === home;
  const disposalTax = {number, date: input.date, voucherId: voucher.id, buyerGstin: buyer?.valid ? buyer.gstin : null, placeOfSupply, supplyKind: intra ? "intra" : "inter", gstRate: rate.toFixed(2), taxable: fiscal.taxableValue, cgst: fiscal.cgst, sgst: fiscal.sgst, utgst: fiscal.utgst, igst: fiscal.igst, cess: fiscal.cess, total: fiscal.total, hsn: input.hsn ?? null, s186};
  await tx.update(tables.assets).set({ status: "disposed", disposedOn: input.date, saleValue: money(sale), disposalVoucherId: voucher.id, disposalTax }).where(eq(tables.assets.id, a.id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "asset", entityId: a.id, after: { disposedOn: input.date, saleValue: money(sale), profit: money(profit) }, ip: actor.ip });
  return { number, accumulated: money(accumulated), ...result, profit: money(profit), s186 };
}

// ---- income-tax schedule -----------------------------------------------------------------------------------

export async function saveBlockOpening(tx: Tx, actor: Actor, input: { fy: string; block: string; rate: string; openingWdv: string }) {
  const company = await resolveCompany(tx);
  await tx.insert(tables.itBlockOpenings).values({ tenantId: actor.tenantId, companyId: company.id, ...input, openingWdv: money(input.openingWdv) })
    .onConflictDoUpdate({ target: [tables.itBlockOpenings.companyId, tables.itBlockOpenings.fy, tables.itBlockOpenings.block], set: { rate: input.rate, openingWdv: money(input.openingWdv) } });
}

/**
 * Depreciation as per the Income-tax Act for a year, block by block (tax audit report, clause 18).
 * A block's opening WDV is the one entered for that year, else last year's closing (worked out back
 * to the year the books began).
 */
export async function itSchedule(tx: Tx, fyLabel: string) {
  const company = await resolveCompany(tx);
  const startYear = Number(fyLabel.slice(0, 4));
  const firstYear = fiscalYearOf(company.booksBeginOn).startYear;
  const [classes, assetRows, openings] = await Promise.all([
    tx.select().from(tables.assetClasses).where(eq(tables.assetClasses.companyId, company.id)),
    tx.select().from(tables.assets).where(eq(tables.assets.companyId, company.id)),
    tx.select().from(tables.itBlockOpenings).where(eq(tables.itBlockOpenings.companyId, company.id)),
  ]);
  const classKey = (c: AssetClass) => `${c.itBlock}|${dec(c.itRate).toFixed(2)}`;
  const blocks = new Set<string>();
  for (const c of classes) blocks.add(classKey(c));
  for (const o of openings) blocks.add(`${o.block}|${dec(o.rate).toFixed(2)}`);
  const yearOf = (y: number) => ({ start: `${y}-04-01`, end: `${y + 1}-03-31`, label: `${y}-${String((y + 1) % 100).padStart(2, "0")}` });
  const compute = (key: string, y: number): ReturnType<typeof itBlockDepreciation> & { block: string; rate: string } => {
    const [block, rate] = key.split("|") as [string, string];
    const fy = yearOf(y);
    const inBlock = assetRows.filter((a) => { const c = classes.find((x) => x.id === a.classId); return c && classKey(c) === key; });
    const entered = openings.find((o) => o.fy === fy.label && o.block === block && dec(o.rate).eq(rate));
    const opening = entered ? entered.openingWdv : y > firstYear ? compute(key, y - 1).closingWdv : "0";
    // An asset enters its block in the year it is first put to use, not the year it was bought: a December purchase first used next April is next year's addition.
    const additions = inBlock.filter((a) => a.putToUseOn >= fy.start && a.putToUseOn <= fy.end && dec(a.openingAccumulated).isZero()).map((a) => ({ cost: a.cost, putToUseOn: a.putToUseOn }));
    const sales = inBlock.filter((a) => a.disposedOn && a.disposedOn >= fy.start && a.disposedOn <= fy.end).map((a) => a.saleValue ?? "0");
    const left = inBlock.filter((a) => a.purchaseDate <= fy.end && !(a.disposedOn && a.disposedOn <= fy.end));
    const r = itBlockDepreciation({ rate, openingWdv: opening, additions, sales, blockCeases: inBlock.length > 0 && left.length === 0 && sales.length > 0 }, fy.end);
    return { ...r, block, rate };
  };
  const rows = [...blocks].sort().map((k) => compute(k, startYear)).filter((r) => !(dec(r.openingWdv).isZero() && dec(r.additionsFullRate).isZero() && dec(r.additionsHalfRate).isZero() && dec(r.sales).isZero()));
  const t = (k: "openingWdv" | "additionsFullRate" | "additionsHalfRate" | "sales" | "depreciation" | "closingWdv" | "shortTermGain" | "shortTermLoss") => money(rows.reduce((s, r) => s.plus(r[k]), dec(0)));
  return {
    fy: fyLabel, rows,
    totals: { openingWdv: t("openingWdv"), additionsFullRate: t("additionsFullRate"), additionsHalfRate: t("additionsHalfRate"), sales: t("sales"), depreciation: t("depreciation"), closingWdv: t("closingWdv"), shortTermGain: t("shortTermGain"), shortTermLoss: t("shortTermLoss") },
  };
}
