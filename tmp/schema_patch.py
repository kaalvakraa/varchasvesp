p = "packages/db/src/schema.ts"
s = open(p, encoding="utf-8").read()


def rep(old, new):
    global s
    assert s.count(old) >= 1, old
    s = s.replace(old, new, 1)


rep('''  confirmedOn: date("confirmed_on"),
''', '''  confirmedOn: date("confirmed_on"),
  /** The supplier's own reference for the order (their order or proforma number) and the date they promised, as given when they confirmed. */
  supplierRef: varchar("supplier_ref", { length: 40 }),
  promisedOn: date("promised_on"),
  confirmedBy: uuid("confirmed_by").references(() => users.id, { onDelete: "set null" }),
  confirmedAt: timestamp("confirmed_at", { withTimezone: true }),
  /** The supplier quote this order was raised from, when it was. */
  quoteId: uuid("quote_id").references((): AnyPgColumn => supplierQuotes.id, { onDelete: "set null" }),
''')

rep('''  status: varchar("status", { length: 12 }).notNull().default("posted"), // posted | cancelled
  narration: text("narration"),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: createdAt(),
}, (t) => [
  uniqueIndex("purchase_bills_number")''', '''  status: varchar("status", { length: 12 }).notNull().default("posted"), // posted | cancelled
  /** Ordered, received and billed checked for this bill: unchecked (not linked to an order or receipt), matched, or exception. */
  matchStatus: varchar("match_status", { length: 10 }).notNull().default("unchecked"),
  /** A bill that does not match is flagged for payment. Releasing it needs the purchase approve right and a reason. */
  paymentHold: boolean("payment_hold").notNull().default(false),
  holdReason: varchar("hold_reason", { length: 200 }),
  holdReleasedBy: uuid("hold_released_by").references(() => users.id, { onDelete: "set null" }),
  holdReleasedAt: timestamp("hold_released_at", { withTimezone: true }),
  holdOverrideReason: varchar("hold_override_reason", { length: 200 }),
  narration: text("narration"),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: createdAt(),
}, (t) => [
  uniqueIndex("purchase_bills_number")''')

rep('''  landedTotal: moneyCol("landed_total").notNull().default("0"),
});''', '''  landedTotal: moneyCol("landed_total").notNull().default("0"),
  /** When a different item came in place of the one ordered (an approved substitute): the item that was ordered, and why it was accepted. */
  orderedItemId: uuid("ordered_item_id").references(() => items.id),
  substituteNote: varchar("substitute_note", { length: 200 }),
});''')

rep('''// ---- Sales --------------------------------------------------------------------------------------''', '''/** What a business has agreed with a supplier: lead time, minimum order, payment terms, freight, and the store goods usually go to. */
export const supplierProfiles = pgTable("supplier_profiles", {
  id: id(),
  tenantId: tenantId(),
  companyId: uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  supplierId: uuid("supplier_id").notNull().references(() => accounts.id, { onDelete: "cascade" }),
  leadDays: integer("lead_days"),
  minOrderValue: moneyCol("min_order_value"),
  moq: qtyCol("moq"),
  paymentTermsDays: integer("payment_terms_days"),
  freightTerms: varchar("freight_terms", { length: 10 }), // paid | to_pay | included
  /** What the freight is expected to cost per piece, before GST; used to estimate the landed cost of a quote that does not say. */
  freightPerUnit: numeric("freight_per_unit", { precision: 18, scale: 4 }),
  defaultWarehouseId: uuid("default_warehouse_id").references(() => warehouses.id, { onDelete: "set null" }),
  notes: text("notes"),
  updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: updatedAt(),
}, (t) => [uniqueIndex("supplier_profiles_supplier").on(t.companyId, t.supplierId), index("supplier_profiles_tenant_idx").on(t.tenantId)]);

/** Each time the date an order is expected, confirmed or promised changes, and why. */
export const purchaseOrderEtaChanges = pgTable("purchase_order_eta_changes", {
  id: id(),
  tenantId: tenantId(),
  orderId: uuid("order_id").notNull().references(() => purchaseOrders.id, { onDelete: "cascade" }),
  kind: varchar("kind", { length: 10 }).notNull(), // expected | confirmed | promised
  oldOn: date("old_on", { mode: "string" }),
  newOn: date("new_on", { mode: "string" }),
  reason: varchar("reason", { length: 200 }),
  by: uuid("by").references(() => users.id, { onDelete: "set null" }),
  at: timestamp("at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("purchase_order_eta_changes_order").on(t.orderId), index("purchase_order_eta_changes_tenant_idx").on(t.tenantId)]);

/** The most a person in a role may approve on one purchase order, on top of the company limit. A role with no row has no limit of its own. */
export const purchaseApprovalLimits = pgTable("purchase_approval_limits", {
  id: id(),
  tenantId: tenantId(),
  companyId: uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  roleKey: varchar("role_key", { length: 40 }).notNull(),
  limitAmount: moneyCol("limit_amount").notNull(),
  updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: updatedAt(),
}, (t) => [uniqueIndex("purchase_approval_limits_role").on(t.companyId, t.roleKey), index("purchase_approval_limits_tenant_idx").on(t.tenantId)]);

/** What was wrong at the gate: goods over the order, not on it, substituted, short or damaged. */
export const goodsReceiptExceptions = pgTable("goods_receipt_exceptions", {
  id: id(),
  tenantId: tenantId(),
  receiptId: uuid("receipt_id").notNull().references(() => goodsReceipts.id, { onDelete: "cascade" }),
  lineId: uuid("line_id").references(() => goodsReceiptLines.id, { onDelete: "cascade" }),
  kind: varchar("kind", { length: 12 }).notNull(), // over | substitute | not_on_order | damaged | short
  itemId: uuid("item_id").references(() => items.id),
  qty: qtyCol("qty").notNull(),
  note: text("note"),
  by: uuid("by").references(() => users.id, { onDelete: "set null" }),
  at: timestamp("at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("goods_receipt_exceptions_receipt").on(t.receiptId), index("goods_receipt_exceptions_tenant_idx").on(t.tenantId)]);

/** What a supplier owes us for goods that came short, damaged or went back: who is chasing it, by when, and how it ended. */
export const supplierClaims = pgTable("supplier_claims", {
  id: id(),
  tenantId: tenantId(),
  companyId: uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  receiptId: uuid("receipt_id").notNull().references(() => goodsReceipts.id, { onDelete: "cascade" }),
  receiptLineId: uuid("receipt_line_id").notNull().references(() => goodsReceiptLines.id, { onDelete: "cascade" }),
  supplierId: uuid("supplier_id").notNull().references(() => accounts.id),
  kind: varchar("kind", { length: 8 }).notNull(), // short | damaged | returned
  qty: qtyCol("qty").notNull(),
  /** The amount claimed: the quantity at the receipt rate, with GST. */
  value: moneyCol("value").notNull(),
  status: varchar("status", { length: 8 }).notNull().default("open"), // open | settled | waived
  ownerId: uuid("owner_id").references(() => users.id, { onDelete: "set null" }),
  deadline: date("deadline", { mode: "string" }).notNull(),
  debitNoteId: uuid("debit_note_id").references((): AnyPgColumn => purchaseReturns.id, { onDelete: "set null" }),
  settledOn: date("settled_on", { mode: "string" }),
  note: text("note"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [uniqueIndex("supplier_claims_line_kind").on(t.receiptLineId, t.kind), index("supplier_claims_supplier").on(t.companyId, t.supplierId, t.status), index("supplier_claims_tenant_idx").on(t.tenantId)]);

// ---- Sales --------------------------------------------------------------------------------------''')

open(p, "w", encoding="utf-8").write(s)
print("ok")
