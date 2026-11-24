import { desc, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { businessDate, dec, money, type Permission } from "@varchasv/domain";
import { resolveCompany } from "./accounting.js";
import { deliveryExceptions } from "./deliveryproof.js";
import { openSupplierDifferences } from "./reconext.js";
import { outstanding } from "./returns.js";
import { latestThreeB } from "./gst-obligations.js";

/**
 * What each kind of person has waiting. A queue is the work that already exists in other screens (orders to pick, a held bill, a claim
 * running out of time) put in one list for the person who would do it. Nothing is stored; every figure is worked out when asked, and an
 * item appears only to someone who has the right to open the screen it links to.
 */
export const QUEUE_PROFILES = ["counter", "godown", "coordinator", "sales", "purchase", "storekeeper", "accountant", "owner"] as const;
export type QueueProfile = (typeof QUEUE_PROFILES)[number];

/** The queue a role gets by default. Administrators see the owner's; a role with no queue of its own sees every item its rights allow. */
export const profileFor = (roleKey: string | null): QueueProfile => ((QUEUE_PROFILES as readonly string[]).includes(roleKey ?? "") ? (roleKey as QueueProfile) : "owner");

export interface QueueItem { key: string; count: number; amount: string | null; severity: "info" | "warn" | "error"; href: string }
interface Ctx { tx: Tx; companyId: string; today: string; userId: string | null }
interface Source {
  key: string;
  permission: Permission;
  /** Belongs to the person, not to a kind of person: shown in every queue to whoever it is owed to (a claim they own), and only to them. */
  personal?: boolean;
  /** The queues this item belongs to; the owner's queue has every item, so an item only the owner and administrators can act on lists none. */
  profiles: readonly QueueProfile[];
  href: string;
  /** What is waiting, or null when nothing is. */
  find(c: Ctx): Promise<{ count: number; amount?: string | null; severity?: QueueItem["severity"] } | null>;
}

const one = async <T extends Record<string, unknown>>(c: Ctx, q: ReturnType<typeof sql>) => [...(await c.tx.execute<T>(q))][0];

const SOURCES: readonly Source[] = [
  {
    key: "ordersToPick", permission: "inventory.view", profiles: ["godown", "storekeeper", "coordinator"], href: "/inventory/pick-lists",
    async find(c) {
      const r = await one<{ n: number }>(c, sql`
        select count(distinct o.id)::int as n from stock_reservations r join sales_order_lines l on l.id = r.order_line_id join sales_orders o on o.id = l.order_id
        where o.company_id = ${c.companyId} and not r.released and o.status in ('open', 'partial') and not o.credit_hold
          and least(r.qty, greatest(l.qty - greatest(l.delivered_qty, l.invoiced_qty), 0)) > 0
          and not exists (select 1 from pick_lists p where p.order_id = o.id and p.status in ('open', 'done'))`);
      return r?.n ? { count: r.n, severity: "info" } : null;
    },
  },
  {
    key: "ordersShort", permission: "sales.view", profiles: ["coordinator", "sales", "purchase"], href: "/sales/backorders",
    async find(c) {
      const r = await one<{ n: number }>(c, sql`
        select count(distinct o.id)::int as n from sales_orders o join sales_order_lines l on l.order_id = o.id left join stock_reservations r on r.order_line_id = l.id and not r.released
        where o.company_id = ${c.companyId} and o.status in ('open', 'partial') and not o.credit_hold
          and greatest(l.qty - greatest(l.delivered_qty, l.invoiced_qty), 0) > 0 and greatest(l.qty - greatest(l.delivered_qty, l.invoiced_qty), 0) > coalesce(r.qty, 0)`);
      return r?.n ? { count: r.n, severity: "warn" } : null;
    },
  },
  {
    key: "creditHeldOrders", permission: "sales.approve", profiles: [], href: "/sales/orders",
    async find(c) {
      const r = await one<{ n: number; total: string }>(c, sql`select count(*)::int as n, coalesce(sum(total), 0)::text as total from sales_orders where company_id = ${c.companyId} and credit_hold and status in ('open', 'partial')`);
      return r?.n ? { count: r.n, amount: money(r.total), severity: "warn" } : null;
    },
  },
  {
    key: "openPickLists", permission: "inventory.view", profiles: ["godown", "storekeeper"], href: "/inventory/pick-lists",
    async find(c) {
      const r = await one<{ n: number }>(c, sql`select count(*)::int as n from pick_lists where company_id = ${c.companyId} and status = 'open'`);
      return r?.n ? { count: r.n, severity: "info" } : null;
    },
  },
  {
    key: "pickedNotPacked", permission: "inventory.view", profiles: ["godown", "storekeeper"], href: "/inventory/pick-lists",
    async find(c) {
      const r = await one<{ n: number }>(c, sql`select count(*)::int as n from pick_lists p where p.company_id = ${c.companyId} and p.status = 'done' and not exists (select 1 from packing_boxes b where b.pick_list_id = p.id)`);
      return r?.n ? { count: r.n, severity: "warn" } : null;
    },
  },
  {
    key: "challansNoProof", permission: "sales.view", profiles: ["godown", "coordinator", "sales"], href: "/sales/delivery-proofs",
    async find(c) {
      const e = await deliveryExceptions(c.tx, c.companyId);
      return e.awaitingProof.length ? { count: e.awaitingProof.length, severity: "info" } : null;
    },
  },
  {
    key: "claimsDue", permission: "sales.view", profiles: ["coordinator", "sales", "accountant"], href: "/sales/delivery-proofs",
    async find(c) {
      const e = await deliveryExceptions(c.tx, c.companyId);
      const late = e.claims.filter((x) => x.state === "overdue").length;
      return e.claims.length ? { count: e.claims.length, severity: late ? "error" : "warn" } : null;
    },
  },
  {
    key: "latePurchaseOrders", permission: "purchase.view", profiles: ["purchase", "storekeeper"], href: "/purchase/late-orders",
    async find(c) {
      const r = await one<{ n: number }>(c, sql`
        select count(*)::int as n from purchase_orders o where o.company_id = ${c.companyId} and o.status in ('open', 'partial') and o.approval_status = 'approved'
          and coalesce(o.confirmed_on, o.expected_on) < ${c.today}::date and exists (select 1 from purchase_order_lines l where l.order_id = o.id and l.qty > l.received_qty)`);
      return r?.n ? { count: r.n, severity: "warn" } : null;
    },
  },
  {
    key: "supplierClaimsOpen", permission: "purchase.view", profiles: ["purchase", "accountant"], href: "/purchase/claims",
    async find(c) {
      const r = await one<{ n: number; value: string; late: number }>(c, sql`
        select count(*)::int as n, coalesce(sum(value), 0)::text as value, count(*) filter (where deadline < ${c.today}::date)::int as late
        from supplier_claims where company_id = ${c.companyId} and status = 'open'`);
      return r?.n ? { count: r.n, amount: money(r.value), severity: r.late ? "error" : "warn" } : null;
    },
  },
  {
    // A reminder to the person who owns a claim: theirs that fall due within three days, or are late. No message goes out; it is waiting in their own queue.
    key: "myDeliveryClaims", permission: "sales.view", personal: true, profiles: [], href: "/sales/delivery-proofs",
    async find(c) {
      if (!c.userId) return null;
      const r = await one<{ n: number; late: number }>(c, sql`
        select count(*)::int as n, count(*) filter (where p.claim_deadline < ${c.today}::date)::int as late
        from delivery_proofs p where p.company_id = ${c.companyId} and p.discrepancy and p.claim_status = 'open' and p.claim_owner_id = ${c.userId}
          and p.claim_deadline <= (${c.today}::date + 3)`);
      return r?.n ? { count: r.n, severity: r.late ? "error" : "warn" } : null;
    },
  },
  {
    key: "mySupplierClaims", permission: "purchase.view", personal: true, profiles: [], href: "/purchase/claims",
    async find(c) {
      if (!c.userId) return null;
      const r = await one<{ n: number; value: string; late: number }>(c, sql`
        select count(*)::int as n, coalesce(sum(value), 0)::text as value, count(*) filter (where deadline < ${c.today}::date)::int as late
        from supplier_claims where company_id = ${c.companyId} and status = 'open' and owner_id = ${c.userId} and deadline <= (${c.today}::date + 3)`);
      return r?.n ? { count: r.n, amount: money(r.value), severity: r.late ? "error" : "warn" } : null;
    },
  },
  {
    key: "billsOnHold", permission: "purchase.view", profiles: ["purchase", "accountant"], href: "/purchase/match-exceptions",
    async find(c) {
      const r = await one<{ n: number; total: string }>(c, sql`select count(*)::int as n, coalesce(sum(total), 0)::text as total from purchase_bills where company_id = ${c.companyId} and status = 'posted' and payment_hold`);
      return r?.n ? { count: r.n, amount: money(r.total), severity: "warn" } : null;
    },
  },
  {
    key: "receivablesOverdue", permission: "accounts.view", profiles: ["accountant", "sales", "coordinator"], href: "/reports/receivables",
    async find(c) {
      const rec = await outstanding(c.tx, c.companyId, "receivable", c.today);
      let total = dec(0), parties = 0;
      for (const row of rec.rows) {
        const b = row.buckets as Record<string, string>;
        const over = dec(b.d0_30 ?? 0).plus(b.d31_60 ?? 0).plus(b.d61_90 ?? 0).plus(b.d91_180 ?? 0).plus(b.d180plus ?? 0);
        if (over.gt(0)) { total = total.plus(over); parties += 1; }
      }
      return parties ? { count: parties, amount: money(total), severity: "warn" } : null;
    },
  },
  {
    key: "checkFailures", permission: "reports.view", profiles: ["accountant"], href: "/reports/checks",
    async find(c) {
      const [run] = await c.tx.select({ failing: tables.checkRuns.failing, errors: tables.checkRuns.errors }).from(tables.checkRuns).orderBy(desc(tables.checkRuns.ranAt)).limit(1);
      return run && run.failing > 0 ? { count: run.failing, severity: run.errors > 0 ? "error" : "warn" } : null;
    },
  },
  {
    key: "unmatchedBank", permission: "banking.view", profiles: ["accountant"], href: "/banking",
    async find(c) {
      const r = await one<{ n: number }>(c, sql`select count(*)::int as n from bank_lines where company_id = ${c.companyId} and status = 'unmatched' and date <= ${c.today}::date`);
      return r?.n ? { count: r.n, severity: "warn" } : null;
    },
  },
  {
    key: "supplierStatementDiffs", permission: "accounts.view", profiles: ["accountant", "purchase"], href: "/accounts/reconciliation",
    async find(c) {
      const rows = await openSupplierDifferences(c.tx, c.companyId, c.today, 0);
      if (!rows.length) return null;
      const stale = (await openSupplierDifferences(c.tx, c.companyId, c.today, 30)).length > 0;
      return { count: rows.reduce((s, r) => s + r.count, 0), amount: money(rows.reduce((s, r) => s.plus(r.amount), dec(0))), severity: stale ? "warn" : "info" };
    },
  },
  {
    key: "gstNotFiled", permission: "gst.view", profiles: ["accountant"], href: "/gst/returns",
    async find(c) {
      const registration = await one<{gstin: string | null; state_code: string; qrmp: boolean; books_begin_on: string}>(c, sql`select b.gstin,b.state_code,coalesce(s.qrmp,false) as qrmp,co.books_begin_on::text from companies co join branches b on b.company_id=co.id and b.is_head_office left join gst_settings s on s.company_id=co.id where co.id=${c.companyId}`);
      if (!registration?.gstin) return null;
      const period = latestThreeB(c.today, registration.qrmp, registration.state_code, registration.books_begin_on);
      if (!period) return null;
      const r = await one<{ n: number }>(c, sql`select count(*)::int as n from gst_workpapers where company_id = ${c.companyId} and return_type = 'GSTR3B' and period = ${period} and status = 'filed'`);
      return r?.n ? null : { count: 1, severity: "warn" };
    },
  },
];

/**
 * The work waiting for a queue, filtered by what the caller may open. `granted` is the caller's permissions; an item the caller cannot open is
 * left out even if the queue asked for would include it, so asking for another role's queue shows only what you are allowed to see.
 */
export async function workQueue(tx: Tx, profile: QueueProfile, granted: ReadonlySet<string>, today = businessDate(), userId: string | null = null) {
  const company = await resolveCompany(tx);
  const ctx: Ctx = { tx, companyId: company.id, today, userId };
  const items: QueueItem[] = [];
  for (const s of SOURCES) {
    if (!granted.has(s.permission)) continue;
    // A person's own items (claims they own) are in whatever queue they open, whoever they are, so a role with no queue of its own still gets its reminders.
    if (!s.personal && profile !== "owner" && !s.profiles.includes(profile)) continue;
    const found = await s.find(ctx);
    if (found) items.push({ key: s.key, count: found.count, amount: found.amount ?? null, severity: found.severity ?? "info", href: s.href });
  }
  const rank = { error: 0, warn: 1, info: 2 } as const;
  items.sort((a, b) => rank[a.severity] - rank[b.severity]);
  return { profile, asOf: today, items };
}

export const queueKeys = SOURCES.map((s) => s.key);
