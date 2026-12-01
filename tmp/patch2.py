import re


def patch(path, pairs):
    s = open(path, encoding="utf-8").read()
    for old, new in pairs:
        assert s.count(old) >= 1, (path, old[:60])
        s = s.replace(old, new, 1)
    open(path, "w", encoding="utf-8").write(s)


patch("packages/domain/src/preferences.ts", [(
    '  bool("security.passcodeOnCancel", "transaction", "security", false),\n',
    '''  bool("security.passcodeOnCancel", "transaction", "security", false),
  // How far a supplier bill may differ from the order and the goods received before it is flagged, and whether a flagged bill is held for payment.
  { key: "txn.matchQtyTolerancePct", tab: "transaction", section: "purchase", type: "number", default: "0", min: 0, max: 50 },
  { key: "txn.matchRateTolerancePct", tab: "transaction", section: "purchase", type: "number", default: "0", min: 0, max: 50 },
  { key: "txn.matchAmountTolerance", tab: "transaction", section: "purchase", type: "number", default: "0", min: 0, max: 100000 },
  bool("txn.holdMismatchedBills", "transaction", "purchase", true),
''')])

patch("packages/domain/src/index.ts", [(
    'export * from "./quotes.js";\n',
    'export * from "./quotes.js";\nexport * from "./supplierclaims.js";\n')])

patch("packages/i18n/messages/en.json", [
    ('      "security": "Security",\n      "amounts": "Amounts",',
     '      "security": "Security",\n      "purchase": "Supplier bill checks",\n      "amounts": "Amounts",'),
    ('      "passcodeOnCancel": "Passcode to cancel documents",\n      "amountDecimals": "Decimal places for amounts",',
     '''      "passcodeOnCancel": "Passcode to cancel documents",
      "matchQtyTolerancePct": "Quantity billed above received, allowed (%)",
      "matchRateTolerancePct": "Rate difference allowed (%)",
      "matchAmountTolerance": "Rate difference allowed, in rupees on the bill line",
      "holdMismatchedBills": "Hold a supplier bill that does not match for payment",
      "amountDecimals": "Decimal places for amounts",'''),
    ('      "passcodeOnCancel": "Cancelling a sale, purchase, stock or accounts document asks for the business passcode. Set the passcode below first.",',
     '''      "passcodeOnCancel": "Cancelling a sale, purchase, stock or accounts document asks for the business passcode. Set the passcode below first.",
      "matchQtyTolerancePct": "A bill is flagged when it charges for more than was received. Allow this much over, as a percent of the quantity received. Zero means exact.",
      "matchRateTolerancePct": "A bill is flagged when its rate differs from the order or the receipt. Allow this much, as a percent of that rate. Zero means exact, to the half paisa.",
      "matchAmountTolerance": "A rate difference is let through when it adds up to no more than this on the bill line.",
      "holdMismatchedBills": "A bill that does not match the order and receipt is marked on hold for payment until someone with the approve right releases it with a reason.",'''),
])
print("ok")
