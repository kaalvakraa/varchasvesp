import { eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, money, valueStock, type ValuationMethod } from "@varchasv/domain";
import { effectiveLedger } from "./inventory.js";
import { invoiceFreightSql } from "./freightcost.js";
import { lotUnitCosts } from "./lots.js";
import { badRequest } from "../lib/errors.js";
import { profitAndLoss, resolveCompany } from "./accounting.js";

export const DIMENSIONS = ["style", "brand", "item", "size", "customer", "store", "channel"] as const;
export type Dimension = (typeof DIMENSIONS)[number];

/** How each figure was arrived at, so nobody mistakes an estimate for a booked number. */
export const BASIS = {
  grossSales: "direct", discounts: "direct", returns: "direct", netSales: "direct",
  costOfGoods: "estimated", grossMargin: "estimated", commission: "estimated", contribution: "estimated", overhead: "allocated", operatingProfit: "allocated",
} as const;

const GROUP: Record<Dimension, string> = {
  style: "coalesce(st.code || ' ' || st.name, i.name)", brand: "coalesce(st.brand, '-')", item: "i.name", size: "coalesce(i.size, '-')",
  customer: "coalesce(x.party, 'Counter customers')", store: "coalesce(x.store, '-')", channel: "x.channel",
};

const COSTED_SOURCES = new Set(["sales_invoice", "delivery_note", "credit_note", "pos_bill"]);

/** The cost per piece of each sale (and each return) for each item, from replaying the stock ledger. */
export async function actualUnitCosts(tx: Tx, company: { id: string; valuationMethod: string }) {
  const ledger = await effectiveLedger(tx, company.id);
  const groups = new Map<string, typeof ledger>();
  for (const r of ledger) {
    const k = `${r.itemId}|${r.warehouseId}`;
    const g = groups.get(k);
    if (g) g.push(r); else groups.set(k, [r]);
  }
  const per = new Map<string, { source_type: string; source_id: string; item_id: string; cost: ReturnType<typeof dec>; qty: ReturnType<typeof dec> }>();
  for (const g of groups.values()) {
    const v = valueStock(g.map((r) => ({ qtyIn: r.qtyIn, qtyOut: r.qtyOut, rate: r.rate })), company.valuationMethod as ValuationMethod);
    g.forEach((r, i) => {
      if (!COSTED_SOURCES.has(r.sourceType)) return;
      const q = dec(r.qtyOut).gt(0) ? dec(r.qtyOut) : dec(r.qtyIn);
      const key = `${r.sourceType}|${r.sourceId}|${r.itemId}`;
      const cur = per.get(key) ?? { source_type: r.sourceType, source_id: r.sourceId, item_id: r.itemId, cost: dec(0), qty: dec(0) };
      cur.cost = cur.cost.plus(dec(v.moves[i]!.valueChange).abs());
      cur.qty = cur.qty.plus(q);
      per.set(key, cur);
    });
  }
  // A sale that the ledger shows at no cost is not counted as costed: a zero is more often a missing rate than a free gift.
  return [...per.values()].filter((x) => x.qty.gt(0) && x.cost.gt(0)).map((x) => ({ source_type: x.source_type, source_id: x.source_id, item_id: x.item_id, unit: x.cost.div(x.qty).toFixed(6) }));
}

/**
 * From gross sales to operating profit, in one column per figure. Sales, discounts and returns are read straight from the documents. Cost of goods uses each
 * item's standard cost (its purchase or making rate), commission uses the agent's rate on the invoice, and overhead is the period's operating expenses
 * spread by each row's share of net sales: those three are marked estimated or allocated. Freight we paid is deducted from the invoices its lorry receipts name; channel fees are not captured per sale yet.
 */
export type Costing = "standard" | "actual" | "lot";

export async function profitability(tx: Tx, from: string, to: string, by: Dimension = "style", costing: Costing = "standard") {
  if (!(DIMENSIONS as readonly string[]).includes(by)) throw badRequest("invalid_dimension");
  const company = await resolveCompany(tx);
  const cid = company.id;
  // Stock values are not stored: the ledger is replayed with the company's valuation method, and each outgoing row's cost is read off the replay.
  const costJson = JSON.stringify(costing === "actual" ? await actualUnitCosts(tx, company) : costing === "lot" ? await lotUnitCosts(tx, { id: company.id, tenantId: company.tenantId }) : []);
  const rows = await tx.execute<{ name: string; qty: string; gross: string; discount: string; returns: string; net: string; cogs: string; cogs_actual: string; cogs_est: string; commission: string; costed: string; freight: string }>(sql`
    with cost as (
      select source_type, source_id, item_id, unit from jsonb_to_recordset(${costJson}::jsonb) as c(source_type text, source_id uuid, item_id uuid, unit numeric)
    ), x as (
      select s.date, l.item_id, l.qty, l.taxable + l.discount as gross, l.discount, 0::numeric as ret, l.taxable as net, 'wholesale' as channel, br.name as store, s.customer_name as party, coalesce(s.agent_pct, 0) as agent_pct,
        case when l.delivery_line_id is not null then 'delivery_note' else 'sales_invoice' end as st,
        case when l.delivery_line_id is not null then (select dl.note_id from delivery_note_lines dl where dl.id = l.delivery_line_id) else s.id end as sid,
        coalesce(ifr.freight, 0) * l.taxable / nullif(sum(l.taxable) over (partition by l.invoice_id), 0) as freight
      from sales_invoice_lines l join sales_invoices s on s.id = l.invoice_id left join branches br on br.id = s.branch_id
        left join ${invoiceFreightSql(cid)} ifr on ifr.invoice_id = s.id
      where s.company_id = ${cid} and s.status <> 'cancelled' and s.date between ${from}::date and ${to}::date
      union all
      select n.date, l.item_id, -l.qty, 0, 0, l.taxable, -l.taxable, 'wholesale', br.name, s.customer_name, coalesce(s.agent_pct, 0), 'credit_note', n.id, 0::numeric
      from credit_note_lines l join credit_notes n on n.id = l.note_id left join sales_invoices s on s.id = n.invoice_id left join branches br on br.id = s.branch_id
      where n.company_id = ${cid} and n.status <> 'cancelled' and n.date between ${from}::date and ${to}::date
      union all
      select b.date, l.item_id, l.qty, l.taxable + l.discount, l.discount, 0, l.taxable, case when b.source = 'device' then 'counterDevice' else 'counterWeb' end, w.name, null, 0, 'pos_bill', b.id, 0::numeric
      from pos_bill_lines l join pos_bills b on b.id = l.bill_id join pos_terminals t on t.id = b.terminal_id join warehouses w on w.id = t.warehouse_id
      where b.company_id = ${cid} and b.status = 'paid' and b.date between ${from}::date and ${to}::date
      union all
      select b.date, l.item_id, -l.returned_qty, 0, 0, case when l.qty > 0 then l.taxable * l.returned_qty / l.qty else 0 end, -(case when l.qty > 0 then l.taxable * l.returned_qty / l.qty else 0 end),
        case when b.source = 'device' then 'counterDevice' else 'counterWeb' end, w.name, null, 0, null::text, null::uuid, 0::numeric
      from pos_bill_lines l join pos_bills b on b.id = l.bill_id join pos_terminals t on t.id = b.terminal_id join warehouses w on w.id = t.warehouse_id
      where b.company_id = ${cid} and b.status = 'paid' and l.returned_qty > 0 and b.date between ${from}::date and ${to}::date
    )
    select ${sql.raw(GROUP[by])} as name,
      coalesce(sum(case when i.kind = 'goods' then x.qty else 0 end), 0)::text as qty,
      coalesce(sum(x.gross), 0)::text as gross, coalesce(sum(x.discount), 0)::text as discount, coalesce(sum(x.ret), 0)::text as returns, coalesce(sum(x.net), 0)::text as net,
      coalesce(sum(case when i.kind = 'goods' then x.qty * ${sql.raw(costing !== "standard" ? "coalesce(c.unit, i.purchase_rate)" : "i.purchase_rate")} else 0 end), 0)::text as cogs,
      coalesce(sum(case when i.kind = 'goods' and c.unit is not null then x.qty * c.unit else 0 end), 0)::text as cogs_actual,
      coalesce(sum(case when i.kind = 'goods' and c.unit is null then x.qty * i.purchase_rate else 0 end), 0)::text as cogs_est,
      coalesce(sum(x.net * x.agent_pct / 100), 0)::text as commission, coalesce(sum(x.freight), 0)::text as freight,
      coalesce(sum(case when i.kind = 'goods' and c.unit is not null then x.net else 0 end), 0)::text as costed
    from x join items i on i.id = x.item_id left join styles st on st.id = i.style_id
      left join cost c on c.source_type = x.st and c.source_id = x.sid and c.item_id = x.item_id
    group by 1 order by sum(x.net) desc`);
  // Of the discounts, what customers paid for with loyalty points: the points redeemed on counter bills in the period at the current value of a point.
  const [pts] = await tx.execute<{ points: string }>(sql`select coalesce(sum(loyalty_redeemed), 0)::text as points from pos_bills where company_id = ${cid} and status = 'paid' and date between ${from}::date and ${to}::date`);
  const [setting] = await tx.select({ value: tables.posSettings.loyaltyPointValue }).from(tables.posSettings).where(eq(tables.posSettings.companyId, cid));
  const loyaltyFunded = money(dec(pts?.points ?? 0).times(setting?.value ?? "1"));
  const pl = await profitAndLoss(tx, cid, from, to);
  const overhead = pl.otherExpense.reduce((t, r) => t.plus(r.amount), dec(0));
  const list = [...rows];
  const totalNet = list.reduce((t, r) => t.plus(r.net), dec(0));
  const line = (r: { gross: string; discount: string; returns: string; net: string; cogs: string; cogs_actual: string; cogs_est: string; commission: string; freight: string }, oh: ReturnType<typeof dec>) => {
    const margin = dec(r.net).minus(r.cogs);
    const contribution = margin.minus(r.commission).minus(r.freight);
    return {
      grossSales: money(r.gross), discounts: money(r.discount), returns: money(r.returns), netSales: money(r.net), costOfGoods: money(r.cogs), cogsActual: money(r.cogs_actual), cogsEstimated: money(r.cogs_est),
      grossMargin: money(margin), freight: money(r.freight), commission: money(r.commission), contribution: money(contribution), overhead: money(oh), operatingProfit: money(contribution.minus(oh)),
      marginPct: dec(r.net).gt(0) ? margin.div(r.net).times(100).toFixed(1) : null,
    };
  };
  const sum = (k: "gross" | "discount" | "returns" | "net" | "cogs" | "cogs_actual" | "cogs_est" | "commission" | "freight") => list.reduce((t, r) => t.plus(r[k]), dec(0)).toString();
  const costedAll = list.reduce((t, r) => t.plus(r.costed), dec(0));
  const coverage = (costed: string, net: string) => (dec(net).gt(0) ? Math.min(100, Number(dec(costed).div(net).times(100).toFixed(1))) : null);
  const coverageAll = coverage(costedAll.toString(), sum("net"));
  // Actual cost is read from the stock ledger or the lots (what the goods really cost when they left). It counts as booked only when all of the sales have it.
  const costBasis = (cov: number | null) => (costing !== "standard" && cov !== null && cov >= 99.9 ? "direct" : "estimated");
  const basis: Record<string, string> = { ...BASIS, costOfGoods: costBasis(coverageAll) };
  const total = line({ gross: sum("gross"), discount: sum("discount"), returns: sum("returns"), net: sum("net"), cogs: sum("cogs"), cogs_actual: sum("cogs_actual"), cogs_est: sum("cogs_est"), commission: sum("commission"), freight: sum("freight") }, overhead);
  // Outward freight we paid is on the lorry receipts. It is deducted above (shared over each invoice's lines); this says how much of the period's sales has a freight record, so a quiet period is not read as free freight.
  const [fr] = await tx.execute<{ net: string; covered: string; freight: string }>(sql`
    with inv as (
      select s.id, coalesce(sum(l.taxable), 0) as net, coalesce(max(ifr.freight), 0) as freight
      from sales_invoices s join sales_invoice_lines l on l.invoice_id = s.id left join ${invoiceFreightSql(cid)} ifr on ifr.invoice_id = s.id
      where s.company_id = ${cid} and s.status <> 'cancelled' and s.date between ${from}::date and ${to}::date group by s.id
    )
    select coalesce(sum(net), 0)::text as net, coalesce(sum(case when freight > 0 then net else 0 end), 0)::text as covered, coalesce(sum(freight), 0)::text as freight from inv`);
  const freightCoveragePct = dec(fr?.net ?? 0).gt(0) ? Number(dec(fr?.covered ?? 0).div(fr!.net).times(100).toFixed(1)) : null;
  const bridge = [
    { key: "grossSales", amount: total.grossSales, basis: basis.grossSales },
    { key: "discounts", amount: total.discounts, basis: basis.discounts },
    { key: "returns", amount: total.returns, basis: basis.returns },
    { key: "netSales", amount: total.netSales, basis: basis.netSales },
    { key: "cogsActual", amount: total.cogsActual, basis: "direct" },
    { key: "cogsEstimated", amount: total.cogsEstimated, basis: "estimated" },
    { key: "grossMargin", amount: total.grossMargin, basis: basis.grossMargin },
    { key: "freight", amount: total.freight, basis: "direct" },
    { key: "commission", amount: total.commission, basis: basis.commission },
    { key: "contribution", amount: total.contribution, basis: basis.contribution },
    { key: "overhead", amount: total.overhead, basis: basis.overhead },
    { key: "operatingProfit", amount: total.operatingProfit, basis: basis.operatingProfit },
  ];
  return {
    from, to, by, costing, costCoverage: costing !== "standard" ? coverageAll : null, basis, total, bridge, loyaltyFunded, notCaptured: ["channelFees", "wastage"],
    freight: { recorded: money(fr?.freight ?? 0), coveragePct: freightCoveragePct, deducted: true },
    rows: list.slice(0, 200).map((r) => ({
      name: r.name, qty: dec(r.qty).toFixed(0), costCoverage: costing !== "standard" ? coverage(r.costed, r.net) : null,
      basis: { ...basis, costOfGoods: costBasis(coverage(r.costed, r.net)) },
      ...line(r, totalNet.gt(0) ? overhead.times(r.net).div(totalNet) : dec(0)),
    })),
  };
}
