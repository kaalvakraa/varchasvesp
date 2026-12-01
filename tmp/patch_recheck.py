def patch(path, pairs):
    s = open(path, encoding="utf-8").read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, s.count(old), old[:70])
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)


patch("apps/api/src/services/purchasing.ts", [
    ('''  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "purchase_return", entityId: ret!.id, after: { number, bill: bill.number, total: tax.grandTotal }, ip: actor.ip });
  return { purchaseReturn: ret!, warnings };''',
     '''  // A debit note changes what is billed net of returns, so the bill is checked again: a short or damaged line that is now debited stops being an exception.
  await checkBill(tx, bill.id);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "purchase_return", entityId: ret!.id, after: { number, bill: bill.number, total: tax.grandTotal }, ip: actor.ip });
  return { purchaseReturn: ret!, warnings };'''),
    ('''  await tx.update(tables.purchaseReturns).set({ status: "cancelled" }).where(eq(tables.purchaseReturns.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "purchase_return",''',
     '''  await tx.update(tables.purchaseReturns).set({ status: "cancelled" }).where(eq(tables.purchaseReturns.id, id));
  await checkBill(tx, r.billId);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "purchase_return",'''),
])
print("ok")
