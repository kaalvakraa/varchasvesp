def patch(path, pairs):
    s = open(path, encoding="utf-8").read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, s.count(old), old[:70])
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)


patch("apps/api/src/services/purchasing.ts", [
    ('''      // A supplier bills what its challan said, so goods that were short on arrival can still be billed (and then debited as a shortage).
      if (dec(l.qty).gt(dec(rl.line.qty).plus(rl.line.shortQty).minus(rl.line.billedQty))) throw badRequest("over_billing");''',
     '''      // A supplier bills what its challan said, so goods that were short or broken on arrival can still be billed (and then debited as a shortage or damage).
      if (dec(l.qty).gt(dec(rl.line.qty).plus(rl.line.shortQty).plus(rl.line.damagedQty).minus(rl.line.billedQty))) throw badRequest("over_billing");'''),
])

patch("apps/api/src/routes/purchasing.ts", [
    ('''    return { ...receipt, landedCharges };
  });''',
     '''    const exceptions = await withTenant(db, tenantId, (tx) => tx.select().from(tables.goodsReceiptExceptions).where(eq(tables.goodsReceiptExceptions.receiptId, id)).orderBy(asc(tables.goodsReceiptExceptions.at)));
    return { ...receipt, landedCharges, exceptions };
  });'''),
])
print("ok")
