import { assertDateRight } from "../lib/rights.js";
import { holdsBankChange, requestBankChange } from "../services/changes.js";
import { and, asc, desc, eq, gte, lte, sql } from "drizzle-orm";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { tables, withTenant, type Db, type Tx } from "@varchasv/db";
import { VOUCHER_TYPES, dec, isValidStateCode, money, validateGstin, businessDate, ledgerCsv } from "@varchasv/domain";
import { audit, diff } from "../lib/audit.js";
import { badRequest, conflict, forbidden, notFound } from "../lib/errors.js";
import { can, canAny, requireTenant } from "../plugins/auth.js";
import { parsePatch } from "../lib/patch.js";
import {
  accountBalances, assertManualEntry, assertOpeningOpen, balanceSheet, cancelManualVoucher, ensureChart, ledgerStatement, openFiscalYears, openingFrozen, postVoucher, profitAndLoss, resolveCompany, trialBalance,
} from "../services/accounting.js";
import { futureDatedPostings } from "../services/postingdate.js";
import { listLedgerParameters, saveLedgerParameters } from "../services/ledgerparameters.js";
import { assertPaymentNotHeld, supplierDebits } from "../services/paymenthold.js";
import { reconciliationOverview } from "../services/reconoverview.js";
import { decideHeldJournal, holdJournal, journalApprovalOn, listHeldJournals } from "../services/journalapproval.js";
import { createRecurring, listRecurring, runDueRecurring, setRecurringActive } from "../services/recurring.js";
import {approveStockPolicy, stockPolicyReview} from "../services/accounting-policy.js";
import { calendarDate, numberMatching } from "../lib/validation.js";

const IsoDate = calendarDate();
const Amount = z.union([z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_amount"), z.number().nonnegative().refine(numberMatching(/^\d+(\.\d{1,2})?$/), "invalid_amount")]).transform((v) => money(v));
const SignedAmount = z.union([z.string().regex(/^-?\d+(\.\d{1,2})?$/, "invalid_amount"), z.number().refine(numberMatching(/^-?\d+(\.\d{1,2})?$/), "invalid_amount")]).transform((v) => money(v));
const CompanyQuery = z.object({ companyId: z.uuid().optional() });
const today = () => businessDate();

const AccountBody = z.object({
  name: z.string().trim().min(1).max(120),
  nameHi: z.string().trim().max(120).nullish(),
  groupId: z.uuid(),
  // Blank is no code: an empty string would otherwise be stored and clash with every other blank.
  code: z.string().trim().max(20).nullish().transform((v) => (v === undefined ? undefined : v || null)),
  openingBalance: SignedAmount.optional(),
  gstin: z.string().trim().max(15).nullish().transform((v) => (v ? v.toUpperCase() : v === undefined ? undefined : null)),
  stateCode: z.string().refine(isValidStateCode, "invalid_state").nullish(),
  pan: z.string().trim().toUpperCase().regex(/^[A-Z]{5}[0-9]{4}[A-Z]$/, "invalid_pan").nullish(),
  udyamNumber: z.string().trim().toUpperCase().regex(/^UDYAM-[A-Z]{2}-\d{2}-\d{7}$/, "invalid_udyam").nullish(),
  msmeClass: z.enum(["micro", "small", "medium"]).nullish(),
  phone: z.string().trim().max(15).regex(/^\+?[0-9][0-9 -]{5,14}$/, "invalid_phone").or(z.literal("")).nullish().transform((v) => (v === "" ? null : v)),
  email: z.email({ error: "invalid_email" }).nullish(),
  bank: z.object({ accountNumber: z.string().max(30).optional(), ifsc: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "invalid_ifsc").optional(), branch: z.string().max(100).optional() }).nullish(),
  address: z.object({
    line1: z.string().trim().max(200).optional(), line2: z.string().trim().max(200).optional(), city: z.string().trim().max(100).optional(),
    pincode: z.string().regex(/^[1-9][0-9]{5}$/, "invalid_pincode").optional(),
  }).nullish(),
  creditLimit: z.union([z.string().regex(/^\d+(\.\d{1,2})?$/), z.number().nonnegative().refine(numberMatching(/^\d+(\.\d{1,2})?$/))]).transform(String).nullish(),
  creditDays: z.number().int().min(0).max(365).nullish(),
  creditControl: z.enum(["warn", "block"]).optional(),
  blockOverdueDays: z.number().int().min(1).max(3650).nullish(),
  interestRate: z.union([z.string().regex(/^\d{1,2}(\.\d{1,2})?$/, "invalid_percent"), z.number().min(0).max(99.99).refine(numberMatching(/^\d{1,2}(\.\d{1,2})?$/), "invalid_percent")]).transform(String).nullish(),
  priceListId: z.uuid().nullish(),
  isAgent: z.boolean().optional(),
  commissionPct: z.union([z.string().regex(/^\d{1,2}(\.\d{1,2})?$/, "invalid_percent"), z.number().min(0).max(99.99).refine(numberMatching(/^\d{1,2}(\.\d{1,2})?$/), "invalid_percent")]).transform(String).nullish(),
  agentId: z.uuid().nullish(),
  salesmanId: z.uuid().nullish(),
});

/** A customer's default agent must be one of this company's agents, and the salesman one of its employees. */
async function checkSalesPeople(tx: Tx, companyId: string, body: { agentId?: string | null | undefined; salesmanId?: string | null | undefined; priceListId?: string | null | undefined }) {
  // A price list from another business, or one that no longer exists, used to fail the save with a database error; an archived one
  // would keep pricing this party's bills. (Found during the Sales audit: the price list is a Sales master assigned on the party.)
  if (body.priceListId) {
    const [pl] = await tx.select({ companyId: tables.priceLists.companyId, archived: tables.priceLists.archived }).from(tables.priceLists).where(eq(tables.priceLists.id, body.priceListId));
    if (!pl || pl.companyId !== companyId) throw badRequest("unknown_price_list");
    if (pl.archived) throw badRequest("price_list_archived");
  }
  if (body.agentId) {
    const [a] = await tx.select({ companyId: tables.accounts.companyId, isAgent: tables.accounts.isAgent }).from(tables.accounts).where(eq(tables.accounts.id, body.agentId));
    if (!a || a.companyId !== companyId || !a.isAgent) throw badRequest("not_an_agent");
  }
  if (body.salesmanId) {
    const [e] = await tx.select({ companyId: tables.employees.companyId }).from(tables.employees).where(eq(tables.employees.id, body.salesmanId));
    if (!e || e.companyId !== companyId) throw badRequest("unknown_salesman");
  }
}

/**
 * A GSTIN carries the party's state (its first two digits) and PAN (characters 3 to 12), so the state and PAN saved with it must be
 * the same ones. `current` is the stored party on an edit: a change to only the state or only the PAN is checked against the GSTIN
 * already on file, which is otherwise left pointing at another state (and a wrong place of supply on every bill).
 */
function checkPartyGstin(
  body: { gstin?: string | null | undefined; stateCode?: string | null | undefined; pan?: string | null | undefined },
  current?: { gstin: string | null } | undefined,
) {
  const gstin = body.gstin !== undefined ? body.gstin : current?.gstin ?? null;
  if (!gstin) return {};
  const g = validateGstin(gstin);
  if (!g.valid) throw badRequest(`gstin_${g.error}`);
  if (body.stateCode && body.stateCode !== g.stateCode) throw badRequest("gstin_state_mismatch");
  if (body.pan && body.pan !== g.pan) throw badRequest("gstin_pan_mismatch");
  return body.gstin !== undefined ? { gstin: g.gstin, stateCode: g.stateCode, pan: g.pan } : {};
}

/** Which side of the books a group sits on: customers (Sundry Debtors, or a group under it), suppliers, or anything else. */
const SIDE = (groupAlias: string, parentAlias: string) => sql.raw(`case when ${groupAlias}.key = 'sundry_debtors' or ${parentAlias}.key = 'sundry_debtors' then 'debtors'
  when ${groupAlias}.key = 'sundry_creditors' or ${parentAlias}.key = 'sundry_creditors' then 'creditors' else 'other' end`);

/**
 * The party code identifies one ledger, so a second one is refused. A GSTIN usually does too, but a business may keep two ledgers for
 * one registration (say, goods and freight from the same supplier), so a second customer, or a second supplier, with the same GSTIN is
 * saved and the answer names the ledger that already has it, for the screen to say so. A customer and a supplier may always share one.
 */
async function checkPartyUnique(tx: Tx, companyId: string, groupId: string, values: { code?: string | null | undefined; gstin?: string | null | undefined }, selfId?: string) {
  const a = tables.accounts;
  if (values.code) {
    const [clash] = await tx.select({ id: a.id }).from(a)
      .where(and(eq(a.companyId, companyId), sql`lower(${a.code}) = lower(${values.code})`, selfId ? sql`${a.id} <> ${selfId}` : undefined)).limit(1);
    if (clash) throw badRequest("account_code_taken");
  }
  if (values.gstin) {
    const [clash] = await tx.execute<{ name: string }>(sql`
      with mine as (select ${SIDE("g", "p")} as side from account_groups g left join account_groups p on p.id = g.parent_id where g.id = ${groupId})
      select a.name from accounts a join account_groups g on g.id = a.group_id left join account_groups p on p.id = g.parent_id, mine
      where a.company_id = ${companyId} and a.gstin = ${values.gstin} and not a.archived and a.merged_into_id is null
        and mine.side <> 'other' and ${SIDE("g", "p")} = mine.side ${selfId ? sql`and a.id <> ${selfId}` : sql``}
      limit 1`);
    if (clash) return { gstinSharedWith: clash.name };
  }
  return {};
}

export async function accountingRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const actor = (auth: { tenantId: string; user: { id: string } }, ip: string) => ({ tenantId: auth.tenantId, userId: auth.user.id, ip });

  // ---- chart of accounts ---------------------------------------------------------------------

  app.get("/accounts/stock-reporting-policy", {preHandler: can("accounts.view")}, async req => {
    const q = z.object({companyId: z.uuid().optional(), effectiveFrom: IsoDate.optional()}).parse(req.query);
    return withTenant(db, requireTenant(req).tenantId, async tx => stockPolicyReview(tx, (await resolveCompany(tx, q.companyId)).id, q.effectiveFrom ?? today()));
  });
  app.post("/accounts/stock-reporting-policy", {preHandler: can("accounts.approve")}, async (req, reply) => {
    const b = z.object({companyId: z.uuid().optional(), effectiveFrom: IsoDate, reason: z.string().trim().min(10).max(500)}).parse(req.body);
    const auth = requireTenant(req);
    assertDateRight(auth, b.effectiveFrom);
    return reply.code(201).send(await withTenant(db, auth.tenantId, async tx => approveStockPolicy(tx, {tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip}, (await resolveCompany(tx, b.companyId)).id, b.effectiveFrom, b.reason)));
  });

  app.get("/accounts/groups", { preHandler: can("accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const { companyId } = CompanyQuery.parse(req.query);
    return withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, companyId);
      await ensureChart(tx, auth.tenantId, company.id);
      return tx.select().from(tables.accountGroups).where(eq(tables.accountGroups.companyId, company.id)).orderBy(asc(tables.accountGroups.name));
    });
  });

  app.get("/accounts", { preHandler: can("accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const q = CompanyQuery.extend({ asOf: IsoDate.optional() }).parse(req.query);
    return withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, q.companyId);
      await ensureChart(tx, auth.tenantId, company.id);
      const balances = await accountBalances(tx, company.id, null, q.asOf ?? "9999-12-31");
      const accts = await tx.select().from(tables.accounts).where(eq(tables.accounts.companyId, company.id));
      const byId = new Map(balances.map((b) => [b.accountId, b]));
      return accts
        .map((a) => ({ ...a, groupName: byId.get(a.id)?.groupName, groupNameHi: byId.get(a.id)?.groupNameHi, nature: byId.get(a.id)?.nature, balance: byId.get(a.id)?.closing ?? "0.00" }))
        .sort((x, y) => x.name.localeCompare(y.name));
    });
  });

  /**
   * Party pickers.
   *
   * Every purchase and sales screen needs the names of the parties it raises documents against, and the web
   * app used to build those lists itself from `/accounts` + `/accounts/groups`. Both of those need
   * `accounts.view`, which the purchase and sales roles do not hold and should not: the chart of accounts
   * carries every ledger balance in the business. The result was that a purchase user got a blank page on
   * New purchase order, New purchase bill, inward challan, RFQ, quote comparison and job work.
   *
   * These two endpoints answer only the narrow question each screen actually asks - "who may I raise this
   * against?" - and return no balance, no PAN and no group, so raising a purchase order no longer implies
   * the right to read the books.
   */
  const parties = (tx: Tx, companyId: string, groupKey: "sundry_creditors" | "sundry_debtors") =>
    tx.execute<{
      id: string; name: string; nameHi: string | null; gstin: string | null; stateCode: string | null;
      creditDays: number | null; priceListId: string | null; agentId: string | null; salesmanId: string | null;
      address: { line1?: string; line2?: string; city?: string; pincode?: string } | null;
    }>(sql`
      select a.id, a.name, a.name_hi as "nameHi", a.gstin, a.state_code as "stateCode",
             a.credit_days as "creditDays", a.price_list_id as "priceListId",
             a.agent_id as "agentId", a.salesman_id as "salesmanId", a.address
        from accounts a
        join account_groups g on g.id = a.group_id
        left join account_groups p on p.id = g.parent_id
       where a.company_id = ${companyId} and not a.archived
         and (g.key = ${groupKey} or p.key = ${groupKey})
       order by a.name`);

  app.get("/suppliers", { preHandler: canAny("purchase.view", "accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const { companyId } = CompanyQuery.parse(req.query);
    return withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, companyId);
      await ensureChart(tx, auth.tenantId, company.id);
      const rows = await parties(tx, company.id, "sundry_creditors");
      return [...rows].map(({ id, name, nameHi, gstin, stateCode }) => ({ id, name, nameHi, gstin, stateCode }));
    });
  });

  /**
   * Cash and bank ledgers, for whoever records a payment.
   *
   * Same story as the party pickers above, on the HR side: the hr role holds `payroll.submit`, so paying
   * salaries is its job, but the payroll run, statutory payments, stipends, loan requests and the employee
   * page all needed a payment account and the web app built that list out of the chart of accounts. Five
   * screens failed for the one role meant to use them. Names only, no balances: which account to pay from
   * is a payroll question, how much is in it is not.
   */
  app.get("/cash-bank-accounts", { preHandler: canAny("accounts.view", "payroll.view", "expenses.view") }, async (req) => {
    const auth = requireTenant(req);
    const { companyId } = CompanyQuery.parse(req.query);
    return withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, companyId);
      await ensureChart(tx, auth.tenantId, company.id);
      const rows = await tx.execute<{ id: string; name: string; nameHi: string | null }>(sql`
        select a.id, a.name, a.name_hi as "nameHi"
          from accounts a
          join account_groups g on g.id = a.group_id
          left join account_groups p on p.id = g.parent_id
         where a.company_id = ${company.id} and not a.archived
           and (g.key in ('cash_in_hand', 'bank_accounts', 'bank_od') or p.key in ('cash_in_hand', 'bank_accounts', 'bank_od'))
         order by a.name`);
      return [...rows].map(({ id, name, nameHi }) => ({ id, name, nameHi }));
    });
  });

  app.get("/customers", { preHandler: canAny("sales.view", "accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const { companyId } = CompanyQuery.parse(req.query);
    return withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, companyId);
      await ensureChart(tx, auth.tenantId, company.id);
      const rows = await parties(tx, company.id, "sundry_debtors");
      return [...rows].map(({ id, name, nameHi, gstin, stateCode, creditDays, priceListId, agentId, salesmanId, address }) =>
        ({ id, name, nameHi, gstin, stateCode, creditDays, priceListId, agentId, salesmanId, address: address ?? null }));
    });
  });

  app.get("/accounts/ledger-parameters", { preHandler: can("accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const { companyId } = CompanyQuery.parse(req.query);
    return withTenant(db, auth.tenantId, (tx) => listLedgerParameters(tx, companyId));
  });

  app.put("/accounts/ledger-parameters", { preHandler: can("accounts.edit") }, async (req) => {
    const auth = requireTenant(req);
    const { companyId } = CompanyQuery.parse(req.query);
    const body = z.object({ defaults: z.array(z.object({ key: z.string().trim().min(1).max(40), accountId: z.uuid() })).max(100) }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => saveLedgerParameters(tx, actor(auth, req.ip), companyId, body.defaults));
  });

  app.post("/accounts", { preHandler: can("accounts.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const { companyId } = CompanyQuery.parse(req.query);
    const body = AccountBody.parse(req.body);
    const party = checkPartyGstin(body);
    const account = await withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, companyId);
      await ensureChart(tx, auth.tenantId, company.id);
      const [group] = await tx.select().from(tables.accountGroups).where(and(eq(tables.accountGroups.id, body.groupId), eq(tables.accountGroups.companyId, company.id)));
      if (!group) throw badRequest("unknown_group");
      await checkSalesPeople(tx, company.id, body);
      const shared = await checkPartyUnique(tx, company.id, group.id, { code: body.code, gstin: party.gstin });
      if (body.openingBalance && !dec(body.openingBalance).isZero()) await assertOpeningOpen(tx, company.id);
      const [a] = await tx.insert(tables.accounts).values({
        tenantId: auth.tenantId, companyId: company.id, groupId: group.id, name: body.name, nameHi: body.nameHi ?? null, code: body.code ?? null,
        openingBalance: body.openingBalance ?? "0", stateCode: body.stateCode ?? null, phone: body.phone ?? null, email: body.email ?? null,
        bank: body.bank ?? null, gstin: body.gstin ?? null, pan: body.pan ?? null, udyamNumber: body.udyamNumber ?? null, msmeClass: body.msmeClass ?? null, address: body.address ?? null,
        creditLimit: body.creditLimit ?? null, creditDays: body.creditDays ?? null, creditControl: body.creditControl ?? "warn",
        blockOverdueDays: body.blockOverdueDays ?? null, interestRate: body.interestRate ?? null, priceListId: body.priceListId ?? null,
        isAgent: body.isAgent ?? false, commissionPct: body.commissionPct ?? null, agentId: body.agentId ?? null, salesmanId: body.salesmanId ?? null, ...party,
      }).returning().catch((e) => {
        if (e?.cause?.code === "23505") throw badRequest("account_name_taken");
        throw e;
      });
      await audit(tx, { tenantId: auth.tenantId, userId: auth.user.id, action: "create", entity: "account", entityId: a!.id, after: { name: a!.name, group: group.name, openingBalance: a!.openingBalance }, ip: req.ip });
      return { ...a!, ...shared };
    });
    return reply.code(201).send(account);
  });

  app.patch("/accounts/:id", { preHandler: can("accounts.edit") }, async (req) => {
    const auth = requireTenant(req);
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const body = parsePatch(AccountBody.partial().extend({ archived: z.boolean().optional() }), req.body);
    return withTenant(db, auth.tenantId, async (tx) => {
      let [current] = await tx.select().from(tables.accounts).where(eq(tables.accounts.id, id));
      if (!current) throw notFound();
      await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${current.companyId}:accounting-boundary`}, 0))`);
      [current] = await tx.select().from(tables.accounts).where(eq(tables.accounts.id, id)).for("update");
      if (!current) throw notFound();
      if (current.system && body.groupId && body.groupId !== current.groupId) throw badRequest("system_account_group");
      if (body.groupId) {
        const [group] = await tx.select().from(tables.accountGroups).where(and(eq(tables.accountGroups.id, body.groupId), eq(tables.accountGroups.companyId, current.companyId)));
        if (!group) throw badRequest("unknown_group");
        // Moving an account to a group of another nature, or into or out of the trading account, changes how every earlier statement reads it.
        if (body.groupId !== current.groupId && (await openingFrozen(tx, current.companyId))) {
          const [from] = await tx.select().from(tables.accountGroups).where(eq(tables.accountGroups.id, current.groupId));
          const parentPl = async (g: typeof group) => g.pl ?? (g.parentId ? (await tx.select().from(tables.accountGroups).where(eq(tables.accountGroups.id, g.parentId)))[0]?.pl ?? null : null);
          if (from!.nature !== group.nature || (await parentPl(from!)) !== (await parentPl(group))) throw conflict("account_group_frozen");
        }
      }
      if ("openingBalance" in body && body.openingBalance !== undefined && !dec(body.openingBalance).eq(current.openingBalance)) await assertOpeningOpen(tx, current.companyId);
      await checkSalesPeople(tx, current.companyId, body);
      if (body.agentId && body.agentId === id) throw badRequest("not_an_agent");
      const party = checkPartyGstin(body, current);
      const shared = await checkPartyUnique(tx, current.companyId, body.groupId ?? current.groupId, {
        code: body.code !== undefined ? body.code : null, gstin: party.gstin ?? (body.groupId && body.groupId !== current.groupId ? current.gstin : null),
      }, id);
      const patch: Record<string, unknown> = { ...body, ...party };
      // Bank details can be held for a second person's approval; the rest of the change goes through now.
      let held: { id: string } | null = null;
      if ("bank" in patch && !auth.permissions.has("special.approveBankChange") && (await holdsBankChange(tx, current.bank, patch.bank))) {
        held = await requestBankChange(tx, { tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip }, { id, name: current.name, bank: current.bank }, patch.bank);
        delete patch.bank;
      }
      const d = diff(current as Record<string, unknown>, patch);
      if (!d.changed) return held ? { ...current, pendingApproval: held.id } : current;
      const [updated] = await tx.update(tables.accounts).set({ ...patch, updatedAt: new Date() }).where(eq(tables.accounts.id, id)).returning();
      await audit(tx, { tenantId: auth.tenantId, userId: auth.user.id, action: "update", entity: "account", entityId: id, ...d, ip: req.ip });
      return held ? { ...updated, ...shared, pendingApproval: held.id } : { ...updated, ...shared };
    });
  });

  // ---- vouchers ------------------------------------------------------------------------------

  app.get("/vouchers", { preHandler: can("accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const q = CompanyQuery.extend({
      // The list shows every voucher (sales, purchase and the rest as well as the four keyed by hand), so any of their types filters it.
      type: z.string().regex(/^[a-z_]{3,30}$/, "invalid_type").optional(), from: IsoDate.optional(), to: IsoDate.optional(),
      limit: z.coerce.number().int().min(1).max(500).default(100),
    }).parse(req.query);
    return withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, q.companyId);
      return tx
        .select({
          voucher: tables.vouchers,
          accounts: sql<string>`(select string_agg(a.name, ', ' order by l.line_no) from voucher_lines l join accounts a on a.id = l.account_id where l.voucher_id = vouchers.id)`,
        })
        .from(tables.vouchers)
        .where(and(
          eq(tables.vouchers.companyId, company.id),
          q.type ? eq(tables.vouchers.type, q.type) : undefined,
          q.from ? gte(tables.vouchers.date, q.from) : undefined,
          q.to ? lte(tables.vouchers.date, q.to) : undefined,
        ))
        .orderBy(desc(tables.vouchers.date), desc(tables.vouchers.createdAt))
        .limit(q.limit)
        .then((rows) => rows.map((r) => ({ ...r.voucher, accounts: r.accounts })));
    });
  });

  app.get("/vouchers/:id", { preHandler: can("accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    return withTenant(db, auth.tenantId, async (tx) => {
      const [v] = await tx.select().from(tables.vouchers).where(eq(tables.vouchers.id, id));
      if (!v) throw notFound();
      const lines = await tx
        .select({ line: tables.voucherLines, accountName: tables.accounts.name, accountNameHi: tables.accounts.nameHi })
        .from(tables.voucherLines)
        .innerJoin(tables.accounts, eq(tables.accounts.id, tables.voucherLines.accountId))
        .where(eq(tables.voucherLines.voucherId, id))
        .orderBy(asc(tables.voucherLines.lineNo));
      return { ...v, lines: lines.map((l) => ({ ...l.line, accountName: l.accountName, accountNameHi: l.accountNameHi })) };
    });
  });

  app.post("/vouchers", { preHandler: can("accounts.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const body = z.object({
      companyId: z.uuid().optional(),
      type: z.enum(VOUCHER_TYPES),
      date: IsoDate,
      // Blank is no narration or reference, not an empty string kept on the voucher.
      narration: z.string().trim().max(500).optional().transform((v) => v || undefined),
      reference: z.string().trim().max(60).optional().transform((v) => v || undefined),
      clientId: z.uuid().optional(),
      lines: z.array(z.object({
        accountId: z.uuid(), debit: Amount.optional(), credit: Amount.optional(), narration: z.string().trim().max(200).optional().transform((v) => v || undefined),
      })).min(2).max(200),
      /** Pays a supplier whose bill is on hold, with a reason; needs the approve right. */
      overrideHold: z.object({ reason: z.string().trim().min(3).max(200) }).optional(),
    }).parse(req.body);
    assertDateRight(auth, body.date);
    const { overrideHold, ...voucher } = body;
    const result = await withTenant(db, auth.tenantId, async (tx) => {
      const replay = voucher.clientId ? (await tx.select({ id: tables.vouchers.id }).from(tables.vouchers).where(eq(tables.vouchers.clientId, voucher.clientId))).length > 0 : false;
      // A payment, or a journal that debits a supplier (which settles what is owed to them just as a payment does), cannot pay a bill that is on hold.
      if ((voucher.type === "payment" || voucher.type === "journal") && !replay) {
        const company = await resolveCompany(tx, voucher.companyId);
        for (const d of await supplierDebits(tx, company.id, voucher.lines)) {
          await assertPaymentNotHeld(tx, actor(auth, req.ip), { partyId: d.partyId, amount: d.amount, date: voucher.date, override: overrideHold ? { reason: overrideHold.reason, allowed: auth.permissions.has("purchase.approve") } : undefined, doc: voucher.reference ?? "payment_voucher" });
        }
      }
      if (!replay) {
        const company = await resolveCompany(tx, voucher.companyId);
        await assertManualEntry(tx, company.id, voucher.type, voucher.lines, voucher.date);
        // SEC-7: with journal approval on, a journal from someone who cannot approve accounts waits for a second person.
        if (voucher.type === "journal" && !auth.permissions.has("accounts.approve") && (await journalApprovalOn(tx, company.id))) {
          const held = await holdJournal(tx, actor(auth, req.ip), { ...voucher, companyId: company.id });
          return { held };
        }
      }
      return postVoucher(tx, actor(auth, req.ip), voucher);
    });
    if ("held" in result) return reply.code(202).send({ pendingApproval: result.held.id, status: result.held.status });
    return reply.code(result.replayed ? 200 : 201).send(result.voucher);
  });

  /** Journals held for approval (SEC-7). Approvers see the lines in full; the person who keyed one cannot approve it. */
  app.get("/vouchers/held", { preHandler: can("accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const { status } = z.object({ status: z.enum(["pending", "approved", "rejected"]).default("pending") }).parse(req.query);
    return withTenant(db, auth.tenantId, (tx) => listHeldJournals(tx, status));
  });
  app.post("/vouchers/held/:id/decide", { preHandler: can("accounts.approve") }, async (req) => {
    const auth = requireTenant(req);
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const body = z.object({ decision: z.enum(["approve", "reject"]), note: z.string().trim().max(300).optional().transform((v) => v || undefined) })
      .refine((b) => b.decision === "approve" || !!b.note, { message: "reason_required", path: ["note"] }).parse(req.body);
    return withTenant(db, auth.tenantId, (tx) => decideHeldJournal(tx, actor(auth, req.ip), id, body));
  });

  app.post("/vouchers/:id/cancel", { preHandler: can("accounts.cancel") }, async (req) => {
    const auth = requireTenant(req);
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const { reason } = z.object({ reason: z.string().trim().min(3).max(300) }).parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => cancelManualVoucher(tx, actor(auth, req.ip), id, reason));
    return { ok: true };
  });

  // ---- period locks --------------------------------------------------------------------------

  /** Documents dated beyond the posting window or outside the supported range, for review. Read only; history is not changed. */
  app.get("/reports/future-dated-postings", { preHandler: can("accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, async (tx) => futureDatedPostings(tx, (await resolveCompany(tx)).id));
  });

  /**
   * Opens financial years on purpose: from the year starting in fromYear to the one starting in toYear (default the same one), skipping years that exist.
   * Posting never creates a year; a document dated in a year that is not open is refused until this is done. Audited with the years opened.
   */
  app.post("/fiscal-years", { preHandler: can("accounts.approve") }, async (req, reply) => {
    const auth = requireTenant(req);
    const body = z.object({ fromYear: z.number().int().min(2000).max(2098), toYear: z.number().int().min(2000).max(2098).optional() }).parse(req.body);
    const toYear = body.toYear ?? body.fromYear;
    if (toYear < body.fromYear || toYear - body.fromYear > 30) throw badRequest("invalid_year_range");
    const opened = await withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx);
      await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${company.id}:accounting-boundary`}, 0))`);
      const labels = await openFiscalYears(tx, auth.tenantId, company, body.fromYear, toYear);
      await audit(tx, { tenantId: auth.tenantId, userId: auth.user.id, action: "create", entity: "fiscal_year", entityId: company.id, after: { opened: labels, requested: { fromYear: body.fromYear, toYear } }, ip: req.ip });
      return labels;
    });
    return reply.code(201).send({ opened });
  });

  app.patch("/fiscal-years/:id", { preHandler: can("accounts.approve") }, async (req) => {
    const auth = requireTenant(req);
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const body = z.object({ lockedUpTo: IsoDate.nullable() }).parse(req.body);
    return withTenant(db, auth.tenantId, async (tx) => {
      const [fy] = await tx.select().from(tables.fiscalYears).where(eq(tables.fiscalYears.id, id)).for("update");
      if (!fy) throw notFound();
      if (body.lockedUpTo && (body.lockedUpTo < fy.startsOn || body.lockedUpTo > fy.endsOn)) throw badRequest("lock_outside_year");
      const [updated] = await tx.update(tables.fiscalYears).set({ lockedUpTo: body.lockedUpTo }).where(eq(tables.fiscalYears.id, id)).returning();
      await audit(tx, { tenantId: auth.tenantId, userId: auth.user.id, action: "update", entity: "fiscal_year", entityId: id, before: { lockedUpTo: fy.lockedUpTo }, after: body, ip: req.ip });
      return updated;
    });
  });

  // ---- reports -------------------------------------------------------------------------------

  app.get("/reports/trial-balance", { preHandler: can("reports.view") }, async (req) => {
    const auth = requireTenant(req);
    const q = CompanyQuery.extend({ asOf: IsoDate.default(today) }).parse(req.query);
    return withTenant(db, auth.tenantId, async (tx) => trialBalance(tx, (await resolveCompany(tx, q.companyId)).id, q.asOf));
  });

  app.get("/reports/profit-loss", { preHandler: can("reports.view") }, async (req) => {
    const auth = requireTenant(req);
    const q = CompanyQuery.extend({ from: IsoDate.optional(), to: IsoDate.default(today) }).parse(req.query);
    return withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, q.companyId);
      const from = q.from ?? (q.to >= company.booksBeginOn ? `${q.to.slice(5) >= "04-01" ? q.to.slice(0, 4) : Number(q.to.slice(0, 4)) - 1}-04-01` : company.booksBeginOn);
      if (from > q.to) throw badRequest("invalid_period");
      return profitAndLoss(tx, company.id, from, q.to);
    });
  });

  app.get("/reports/balance-sheet", { preHandler: can("reports.view") }, async (req) => {
    const auth = requireTenant(req);
    const q = CompanyQuery.extend({ asOf: IsoDate.default(today) }).parse(req.query);
    return withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, q.companyId);
      return balanceSheet(tx, company.id, company.booksBeginOn, q.asOf);
    });
  });

  app.get("/reports/ledger/:accountId", { preHandler: can("reports.view") }, async (req, reply) => {
    const auth = requireTenant(req);
    const { accountId } = z.object({ accountId: z.uuid() }).parse(req.params);
    const q = z.object({ from: IsoDate, to: IsoDate, format: z.literal("csv").optional(), q: z.string().max(160).optional(), type: z.string().max(40).optional(), side: z.enum(["all", "debit", "credit"]).optional() }).parse(req.query);
    if (q.from > q.to) throw badRequest("invalid_period");
    const statement = await withTenant(db, auth.tenantId, (tx) => ledgerStatement(tx, accountId, q.from, q.to));
    if (q.format === "csv") return reply.header("content-disposition", `attachment; filename="ledger-${accountId}-${q.from}-${q.to}.csv"`).type("text/csv; charset=utf-8").send(`\uFEFF${ledgerCsv(statement, q)}`);
    return statement;
  });

  /** Where the books must agree with something else, each area with its two figures and the difference. */
  app.get("/accounts/reconciliation-overview", { preHandler: can("accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const q = CompanyQuery.extend({ asOf: IsoDate.default(today) }).parse(req.query);
    return withTenant(db, auth.tenantId, (tx) => reconciliationOverview(tx, q.asOf, q.companyId));
  });

  // ---- recurring entries ---------------------------------------------------------------------

  app.get("/recurring-vouchers", { preHandler: can("accounts.view") }, async (req) => {
    const auth = requireTenant(req);
    const { companyId } = CompanyQuery.parse(req.query);
    return withTenant(db, auth.tenantId, (tx) => listRecurring(tx, companyId));
  });
  app.post("/recurring-vouchers", { preHandler: can("accounts.create") }, async (req, reply) => {
    const auth = requireTenant(req);
    const b = z.object({
      name: z.string().trim().min(2).max(80), type: z.enum(["journal", "payment", "receipt", "contra"]), narration: z.string().max(200).optional(),
      frequency: z.enum(["monthly", "quarterly", "yearly"]), dayOfMonth: z.number().int().min(1).max(31), startOn: IsoDate, endsOn: IsoDate.optional(),
      lines: z.array(z.object({ accountId: z.uuid(), debit: Amount.optional(), credit: Amount.optional() })).min(2).max(20), companyId: z.uuid().optional(),
    }).parse(req.body);
    // The template posts on every due date from its start, so a start in the past posts back-dated vouchers: the same right as keying one.
    assertDateRight(auth, b.startOn);
    return reply.code(201).send(await withTenant(db, auth.tenantId, async (tx) => {
      const company = await resolveCompany(tx, b.companyId);
      // Every due date before the books begin would fail on each run.
      if (b.startOn < company.booksBeginOn) throw badRequest("before_books_begin");
      await assertManualEntry(tx, company.id, b.type, b.lines, b.startOn);
      // A recurring journal posts without anyone keying it, so with journal approval on only an approver may set one up.
      if (b.type === "journal" && !auth.permissions.has("accounts.approve") && (await journalApprovalOn(tx, company.id))) throw forbidden("journal_needs_approver");
      return createRecurring(tx, actor(auth, req.ip), { ...b, companyId: company.id });
    }));
  });
  app.post("/recurring-vouchers/:id/active", { preHandler: can("accounts.edit") }, async (req) => {
    const auth = requireTenant(req);
    const { id } = z.object({ id: z.uuid() }).parse(req.params);
    const { active } = z.object({ active: z.boolean() }).parse(req.body);
    await withTenant(db, auth.tenantId, (tx) => setRecurringActive(tx, actor(auth, req.ip), id, active));
    return { ok: true };
  });
  app.post("/recurring-vouchers/run", { preHandler: can("accounts.create") }, async (req) => {
    const auth = requireTenant(req);
    const { companyId } = CompanyQuery.parse(req.body ?? {});
    return withTenant(db, auth.tenantId, (tx) => runDueRecurring(tx, actor(auth, req.ip), today(), companyId));
  });
}
