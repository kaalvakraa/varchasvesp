def patch(path, pairs):
    s = open(path, encoding="utf-8").read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, s.count(old), old[:70])
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)


patch("apps/api/src/services/poconfirm.ts", [
    ('await tx.insert(tables.purchaseOrderEtaChanges).values({ tenantId: actor.tenantId, orderId, kind, oldOn, newOn, reason: reason?.trim().slice(0, 200) || null, by: actor.userId });',
     'await tx.insert(tables.purchaseOrderEtaChanges).values({ tenantId: actor.tenantId, orderId, kind, oldOn, newOn, reason: reason?.trim().slice(0, 200) || null, by: actor.userId, at: new Date() });'),
    ('.where(eq(tables.purchaseOrderEtaChanges.orderId, orderId)).orderBy(asc(tables.purchaseOrderEtaChanges.at));',
     '.where(eq(tables.purchaseOrderEtaChanges.orderId, orderId)).orderBy(asc(tables.purchaseOrderEtaChanges.at), asc(tables.purchaseOrderEtaChanges.kind));'),
])

patch("apps/api/src/services/billmatch.ts", [
    ('''    const list = out.get(r.bill_id) ?? [];
    list.push({
      billId: r.bill_id, lineId: r.line_id, lineNo: r.line_no, flags: m.flags, status: m.status,''',
     '''    // Only what the bill itself says is held against it; goods still to come or still to bill are not the bill's fault.
    const flags = m.flags.filter((f) => BILL_FLAGS.includes(f));
    const list = out.get(r.bill_id) ?? [];
    list.push({
      billId: r.bill_id, lineId: r.line_id, lineNo: r.line_no, flags, status: flags.length ? "exception" : "matched",'''),
    ('export interface BillLineMatch {', 'const BILL_FLAGS: MatchFlag[] = ["billed_more_than_received", "rate_differs", "rate_differs_from_receipt", "tax_rate_differs"];\n\nexport interface BillLineMatch {'),
])

patch("apps/api/test/suppliercycle.test.ts", [
    ('''    const shortRcpt = await grn(buyer, id.sup, (await order(buyer, id.sup, id.shirt, "10", "2026-06-02")).id, [{ itemId: id.shirt, qty: "9", short: "1" }], "2026-06-06");''',
     '''    const so = await order(buyer, id.sup, id.shirt, "10", "2026-06-02");
    const shortRcpt = await grn(buyer, id.sup, so.id, [{ itemId: id.shirt, qty: "9", short: "1", orderLineId: so.lineId }], "2026-06-06");'''),
])
print("ok")
