// Capacity harness (isolated DB varchasv_capacity). Boots the API in-process, creates one business, bulk-seeds the high-volume tables, then times the report
// endpoints and EXPLAIN-ANALYZEs the heavy queries. Measurement only; the seeded rows are for performance/plan evidence, not reconciliation.
import { createDb, withTenant } from "@varchasv/db";
import { sql } from "drizzle-orm";
import { buildApp } from "./src/app.js";
import { LogMailer } from "./src/lib/mailer.js";
import { writeFileSync } from "node:fs";

const OWNER = "postgres://varchasv_owner:varchasv_owner_dev@localhost:5433/varchasv_capacity";
const APP = "postgres://varchasv_app:varchasv_app_dev@localhost:5433/varchasv_capacity";
process.env.DATABASE_URL = APP; process.env.DATABASE_OWNER_URL = OWNER; process.env.SECRETS_KEY ??= "0".repeat(64);

const N_ITEMS = Number(process.env.N_ITEMS ?? 50000);
const N_VOUCHERS = Number(process.env.N_VOUCHERS ?? 200000);   // x2 gl_entries
const N_STOCK = Number(process.env.N_STOCK ?? 300000);
const N_INV = Number(process.env.N_INV ?? 40000);
const N_INVLINE = Number(process.env.N_INVLINE ?? 120000);

const appDb = createDb(APP, { max: 4 });
const ownerDb = createDb(OWNER, { max: 2 });
const mailer = new LogMailer(() => {});
const app = await buildApp({ db: appDb.db, logger: false, rateLimits: false, mailer });
const tag = "cap" + Date.now().toString(36);
const call = async (cookie, method, url, payload) => {
  const r = await app.inject({ method, url, headers: cookie ? { cookie } : {}, payload });
  const set = (r.cookies || []).find((x) => x.name === "vsid");
  return { status: r.statusCode, body: r.body ? (/json/.test(String(r.headers["content-type"] ?? "")) ? r.json() : r.body) : undefined, cookie: set ? `vsid=${set.value}` : "" };
};
await call("", "POST", "/auth/signup", { name: "Cap Owner", email: `${tag}@test.varchasv.in`, password: "correct horse battery", businessName: `${tag} Traders`, stateCode: "27", gstin: "27AAPFU0939F1ZV" });
// DEV-019: sign-up finishes from the link mailed to the address.
const link = [...mailer.sent].reverse().find((m) => m.to === `${tag}@test.varchasv.in`)?.text.match(/\/signup\/confirm\/([\w-]+)/)?.[1];
const su = await call("", "POST", "/auth/signup/confirm", { token: link });
const cookie = su.cookie;
const tenantId = su.body.tenantId;
const accounts = (await call(cookie, "GET", "/accounts")).body;
const setup = (await call(cookie, "GET", "/inventory/setup")).body;
const warehouseId = setup.warehouses[0].id;
const uomId = setup.uoms.find((u) => u.code === "PCS").id;
const companyId = (await call(cookie, "GET", "/companies")).body[0].id;
const branchId = (await ownerDb.db.execute(sql`select id from branches where company_id=${companyId}::uuid limit 1`))[0].id;
const fy = (await call(cookie, "GET", "/fiscal-years")).body.find((f) => f.label === "2026-27");
const fiscalYearId = fy.id;
const custId = (await call(cookie, "POST", "/accounts", { name: "Cap Customer", groupId: accounts.find((a)=>a.key==="sundry_debtors")?.id ?? (await call(cookie,"GET","/accounts/groups")).body.find((g)=>g.key==="sundry_debtors").id, stateCode: "27" })).body.id;
const acctIds = accounts.filter((a) => a.id).slice(0, 50).map((a) => a.id);
console.log("masters ready: accounts", acctIds.length, "fy", fy.label);

const timed = async (label, fn) => { const t = Date.now(); const r = await fn(); return { label, ms: Date.now() - t, ...r }; };
const seed = [];

// ---- items ----
seed.push(await timed(`seed items ${N_ITEMS}`, async () => {
  await ownerDb.db.execute(sql`insert into items (tenant_id, company_id, name, kind, uom_id, hsn, gst_rate, sale_rate, purchase_rate)
    select ${tenantId}::uuid, ${companyId}::uuid, 'Item '||g, 'goods', ${uomId}::uuid, '6205', '5', (100 + (g % 900))::numeric, (50 + (g % 400))::numeric
    from generate_series(1, ${N_ITEMS}) g`);
  const [c] = await ownerDb.db.execute(sql`select count(*)::int n from items where company_id=${companyId}::uuid`); return { rows: c.n };
}));
const itemIds = (await ownerDb.db.execute(sql`select id from items where company_id=${companyId}::uuid order by created_at limit 1000`)).map((r) => r.id);

// ---- vouchers + balanced gl_entries ----
seed.push(await timed(`seed vouchers ${N_VOUCHERS} + gl ${N_VOUCHERS*2}`, async () => {
  await ownerDb.db.execute(sql`insert into vouchers (tenant_id, company_id, fiscal_year_id, type, number, date, total, status)
    select ${tenantId}::uuid, ${companyId}::uuid, ${fiscalYearId}::uuid, 'journal', 'CAP'||g, date '2026-04-01' + ((g % 360)), (100 + (g % 5000))::numeric, 'posted'
    from generate_series(1, ${N_VOUCHERS}) g`);
  // two gl rows per voucher: Dr acct[g%50], Cr acct[(g+1)%50], same amount
  await ownerDb.db.execute(sql`insert into gl_entries (tenant_id, company_id, voucher_id, account_id, date, debit, credit)
    select v.tenant_id, v.company_id, v.id, a.id, v.date,
      case when s.side=0 then v.total else 0 end, case when s.side=1 then v.total else 0 end
    from vouchers v
    cross join lateral (values (0),(1)) s(side)
    join lateral (select id from accounts where company_id=${companyId}::uuid order by id offset ((abs(hashtext(v.number)) + s.side) % ${acctIds.length}) limit 1) a on true
    where v.company_id=${companyId}::uuid and v.number like 'CAP%'`);
  const [c] = await ownerDb.db.execute(sql`select count(*)::int n from gl_entries where company_id=${companyId}::uuid`); return { rows: c.n };
}));

// ---- stock_ledger ----
seed.push(await timed(`seed stock_ledger ${N_STOCK}`, async () => {
  await ownerDb.db.execute(sql`insert into stock_ledger (tenant_id, company_id, item_id, warehouse_id, date, qty_in, qty_out, rate, source_type, source_id)
    select ${tenantId}::uuid, ${companyId}::uuid, it.id, ${warehouseId}::uuid, date '2026-04-01' + ((g % 360)),
      case when g%3=0 then 0 else 10 end, case when g%3=0 then 5 else 0 end, (50 + (g%400))::numeric, 'stock_journal', gen_random_uuid()
    from generate_series(1, ${N_STOCK}) g
    join lateral (select id from items where company_id=${companyId}::uuid order by id offset (g % ${Math.min(itemIds.length, 1000)}) limit 1) it on true`);
  const [c] = await ownerDb.db.execute(sql`select count(*)::int n from stock_ledger where company_id=${companyId}::uuid`); return { rows: c.n };
}));

// ---- sales_invoices + lines ----
seed.push(await timed(`seed sales_invoices ${N_INV} + lines ${N_INVLINE}`, async () => {
  await ownerDb.db.execute(sql`insert into sales_invoices (tenant_id, company_id, branch_id, customer_id, customer_name, number, date, status, place_of_supply, supply_kind, taxable, cgst, sgst, utgst, igst, cess, round_off, total)
    select ${tenantId}::uuid, ${companyId}::uuid, ${branchId}::uuid, ${custId}::uuid, 'Cap Customer', 'SINV'||g, date '2026-04-01' + ((g % 360)), 'posted', '27', 'intra', 1000, 25, 25, 0, 0, 0, 0, 1050
    from generate_series(1, ${N_INV}) g`);
  await ownerDb.db.execute(sql`insert into sales_invoice_lines (tenant_id, invoice_id, line_no, item_id, qty, rate, discount, gst_rate, cess_rate, taxable, cgst, sgst, utgst, igst, cess, total)
    select ${tenantId}::uuid, si.id, 1, it.id, 1, 1000, 0, 5, 0, 1000, 25, 25, 0, 0, 0, 1050
    from (select id, row_number() over () rn from sales_invoices where company_id=${companyId}::uuid and number like 'SINV%' limit ${N_INVLINE}) si
    join lateral (select id from items where company_id=${companyId}::uuid order by id offset (si.rn % ${Math.min(itemIds.length,1000)}) limit 1) it on true`);
  const [c] = await ownerDb.db.execute(sql`select count(*)::int n from sales_invoice_lines l join sales_invoices s on s.id=l.invoice_id where s.company_id=${companyId}::uuid`); return { rows: c.n };
}));

await ownerDb.db.execute(sql`analyze`);
console.log("SEED", JSON.stringify(seed, null, 1));

// ---- measure report endpoints ----
const t = "2027-03-31", f = "2026-04-01";
const reports = [
  ["trial-balance", "GET", `/reports/trial-balance?asOf=${t}`],
  ["profit-loss", "GET", `/reports/profit-loss?from=${f}&to=${t}`],
  ["balance-sheet", "GET", `/reports/balance-sheet?asOf=${t}`],
  ["stock-summary", "GET", `/reports/stock-summary?asOf=${t}`],
  ["sales-register", "GET", `/reports/sales-register?from=${f}&to=${t}`],
  ["gstr3b", "GET", `/gst/gstr3b?period=032027`],
  ["items-list", "GET", `/items`],
  ["ledger", "GET", `/reports/ledger/${acctIds[0]}?from=${f}&to=${t}`],
];
const measured = [];
for (const [label, method, url] of reports) {
  const r = await timed(label, () => call(cookie, method, url));
  measured.push({ label, ms: r.ms, status: r.status, size: JSON.stringify(r.body ?? "").length });
}
const builder = await timed("report-builder sales by item", () => call(cookie, "POST", "/reports/builder/run", { dataset: "sales", groupBy: ["item"], measures: ["taxable","total","documents"], period: { preset: "custom", from: f, to: t } }));
measured.push({ label: "report-builder sales by item", ms: builder.ms, status: builder.status });
console.log("MEASURE", JSON.stringify(measured, null, 1));

// ---- EXPLAIN on the heaviest raw queries ----
const explains = {};
for (const [k, q] of [
  ["gl_by_account", sql`explain (analyze, buffers, format text) select account_id, sum(debit-credit) from gl_entries where company_id=${companyId}::uuid and date <= ${t}::date group by account_id`],
  ["stock_positions", sql`explain (analyze, buffers, format text) select item_id, warehouse_id, sum(qty_in-qty_out) from stock_ledger where company_id=${companyId}::uuid and date <= ${t}::date group by item_id, warehouse_id`],
]) {
  const rows = await ownerDb.db.execute(q);
  explains[k] = rows.map((r) => r["QUERY PLAN"]).join("\n");
}
const totals = await ownerDb.db.execute(sql`select
  (select count(*) from gl_entries where company_id=${companyId}::uuid)::int gl,
  (select count(*) from stock_ledger where company_id=${companyId}::uuid)::int stock,
  (select count(*) from items where company_id=${companyId}::uuid)::int items,
  (select count(*) from sales_invoice_lines l join sales_invoices s on s.id=l.invoice_id where s.company_id=${companyId}::uuid)::int invlines`);
const out = { at: new Date().toISOString(), db: "varchasv_capacity", counts: totals[0], seed, measure: measured, explains };
writeFileSync("E:/varchasverp/.cache/capacity-result.json", JSON.stringify(out, null, 1));
console.log("COUNTS", JSON.stringify(totals[0]));
console.log("SLOWEST", measured.slice().sort((a,b)=>b.ms-a.ms).slice(0,5).map(m=>`${m.label}:${m.ms}ms`).join(", "));
await app.close(); await appDb.close(); await ownerDb.close();
console.log("done");
