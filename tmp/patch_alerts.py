def patch(path, pairs):
    s = open(path, encoding="utf-8").read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, s.count(old), old[:70])
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)


patch("packages/i18n/messages/en.json", [
    ('    "lowStock": "{count, plural, one {{count} item is} other {{count} items are}} below reorder level",\n    "unmatchedBank"',
     '''    "lowStock": "{count, plural, one {{count} item is} other {{count} items are}} below reorder level",
    "latePurchaseOrders": "{count, plural, one {{count} purchase order is} other {{count} purchase orders are}} past the date the goods were due",
    "supplierClaimsOverdue": "{count, plural, one {{count} supplier claim is} other {{count} supplier claims are}} past the deadline",
    "billsOnHold": "{count, plural, one {{count} supplier bill is} other {{count} supplier bills are}} on hold for payment because they do not match the order",
    "unmatchedBank"'''),
    ('      "dispatchedNotBilled": "Goods sent but not invoiced",\n',
     '''      "dispatchedNotBilled": "Goods sent but not invoiced",
      "latePurchaseOrders": "Purchase orders past their due date with goods still to come",
      "supplierClaimsOverdue": "Supplier claims past their deadline",
      "billsOnHold": "Supplier bills on hold because they do not match",
'''),
])

patch("apps/api/src/services/analytics.ts", [
    ('  if (can("sales.view")) {\n    // Sale on approval:',
     '''  if (can("purchase.view")) {
    const late = await lateOrderCount(tx, company.id, today);
    if (late) out.push({ key: "latePurchaseOrders", level: "warning", params: { count: late }, href: "/purchase/late-orders" });
    const claims = await overdueClaimCount(tx, company.id, today);
    if (claims) out.push({ key: "supplierClaimsOverdue", level: "warning", params: { count: claims }, href: "/purchase/claims" });
    const [held] = await tx.execute<{ n: number }>(sql`select count(*)::int as n from purchase_bills where company_id = ${company.id} and status = 'posted' and payment_hold`);
    if (held!.n) out.push({ key: "billsOnHold", level: "warning", params: { count: held!.n }, href: "/purchase/match-exceptions" });
  }
  if (can("sales.view")) {
    // Sale on approval:'''),
    ('import { attendanceAlerts } from "./attendancealerts.js";',
     'import { attendanceAlerts } from "./attendancealerts.js";\nimport { lateOrderCount } from "./poconfirm.js";\nimport { overdueClaimCount } from "./supplierclaims.js";'),
])

patch("apps/api/src/services/close.ts", [
    ('  add("dispatchedNotBilled", "warn", "cutoff", dispatched.map((r) => ({ ref: r.number, detail: r.date })));',
     '''  add("dispatchedNotBilled", "warn", "cutoff", dispatched.map((r) => ({ ref: r.number, detail: r.date })));
  const lateOrders = await rowsOf<{ number: string; eta: string }>(sql`
    select o.number, coalesce(o.confirmed_on, o.expected_on)::text as eta from purchase_orders o
    where o.company_id = ${cid} and o.status in ('open', 'partial') and o.approval_status = 'approved' and coalesce(o.confirmed_on, o.expected_on) < ${end}::date
      and exists (select 1 from purchase_order_lines l where l.order_id = o.id and l.qty > l.received_qty) order by 2 limit 200`);
  add("latePurchaseOrders", "warn", "cutoff", lateOrders.map((r) => ({ ref: r.number, detail: `due ${r.eta}` })));
  const claimsLate = await rowsOf<{ number: string; deadline: string }>(sql`
    select r.number, c.deadline::text from supplier_claims c join goods_receipts r on r.id = c.receipt_id where c.company_id = ${cid} and c.status = 'open' and c.deadline < ${end}::date order by c.deadline limit 200`);
  add("supplierClaimsOverdue", "warn", "cutoff", claimsLate.map((r) => ({ ref: r.number, detail: `claim due ${r.deadline}` })));
  const onHold = await rowsOf<{ number: string; reason: string | null }>(sql`
    select number, hold_reason as reason from purchase_bills where company_id = ${cid} and status = 'posted' and payment_hold and date <= ${end}::date order by date limit 200`);
  add("billsOnHold", "warn", "cutoff", onHold.map((r) => ({ ref: r.number, detail: r.reason ?? "does not match" })));'''),
])
print("ok")
