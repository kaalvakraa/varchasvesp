import { sql } from "drizzle-orm";
import { boolean, date, index, integer, jsonb, numeric, pgTable, text, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { accounts, bankLines, companies, files, reconItems, reconRuns, tenants, users, vouchers } from "./schema.js";

/**
 * Part D accounting extensions. These tables live in their own file so that work on them does not collide with
 * the main schema file; they are re-exported from schema.ts and are part of `tables` like any other.
 * Every table carries tenant_id and has row-level security in its migration.
 */
const id = () => uuid("id").primaryKey().default(sql`gen_random_uuid()`);
const tenantId = () => uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" });
const companyId = () => uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" });

// ---- Bank reconciliation: exception queue and proposed vouchers ----------------------------------------------------

/** Who is chasing an unmatched bank line, and why it is still open. One row per line that someone has looked at. */
export const bankLineReviews = pgTable("bank_line_reviews", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  bankLineId: uuid("bank_line_id").notNull().references(() => bankLines.id, { onDelete: "cascade" }),
  reasonCode: varchar("reason_code", { length: 24 }),
  ownerId: uuid("owner_id").references(() => users.id, { onDelete: "set null" }),
  note: text("note"),
  dueOn: date("due_on", { mode: "string" }),
  updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("bank_line_reviews_line").on(t.bankLineId), index("bank_line_reviews_owner").on(t.companyId, t.ownerId), index("bank_line_reviews_tenant_idx").on(t.tenantId)]);

/** A voucher suggested for a bank line (from a rule, from how similar lines were posted before, or by a person). Nothing is posted until it is approved. */
export const bankProposals = pgTable("bank_proposals", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  bankLineId: uuid("bank_line_id").notNull().references(() => bankLines.id, { onDelete: "cascade" }),
  accountId: uuid("account_id").notNull().references(() => accounts.id),
  counterAccountId: uuid("counter_account_id").notNull().references(() => accounts.id),
  narration: varchar("narration", { length: 200 }),
  basis: varchar("basis", { length: 8 }).notNull(), // rule | history | manual
  basisDetail: text("basis_detail"),
  status: varchar("status", { length: 10 }).notNull().default("proposed"), // proposed | posted | rejected | superseded
  voucherId: uuid("voucher_id").references(() => vouchers.id, { onDelete: "set null" }),
  proposedBy: uuid("proposed_by").references(() => users.id, { onDelete: "set null" }),
  proposedAt: timestamp("proposed_at", { withTimezone: true }).notNull().defaultNow(),
  decidedBy: uuid("decided_by").references(() => users.id, { onDelete: "set null" }),
  decidedAt: timestamp("decided_at", { withTimezone: true }),
  decisionNote: text("decision_note"),
}, (t) => [
  uniqueIndex("bank_proposals_open_line").on(t.bankLineId).where(sql`status = 'proposed'`),
  index("bank_proposals_status").on(t.companyId, t.status), index("bank_proposals_tenant_idx").on(t.tenantId),
]);

// ---- Month-end close cockpit: tasks and workpapers -------------------------------------------------------------------

/** A step of the month-end close that a person does and ticks off (the books themselves are checked by the close checklist). */
export const closeTasks = pgTable("close_tasks", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  period: varchar("period", { length: 7 }).notNull(), // YYYY-MM
  key: varchar("key", { length: 48 }).notNull(), // a standard key, or custom:<uuid>
  title: varchar("title", { length: 120 }).notNull(),
  required: boolean("required").notNull().default(true),
  ownerId: uuid("owner_id").references(() => users.id, { onDelete: "set null" }),
  dueOn: date("due_on", { mode: "string" }),
  status: varchar("status", { length: 8 }).notNull().default("open"), // open | done | skipped
  note: varchar("note", { length: 300 }),
  completedBy: uuid("completed_by").references(() => users.id, { onDelete: "set null" }),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("close_tasks_key").on(t.companyId, t.period, t.key), index("close_tasks_tenant_idx").on(t.tenantId)]);

/** A schedule or working paper kept for the close: prepared by one person, reviewed by another. Replacing the file after review sends it back to prepared. */
export const closeWorkpapers = pgTable("close_workpapers", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  period: varchar("period", { length: 7 }).notNull(),
  taskId: uuid("task_id").references(() => closeTasks.id, { onDelete: "set null" }),
  title: varchar("title", { length: 120 }).notNull(),
  reference: varchar("reference", { length: 200 }),
  fileId: uuid("file_id").references(() => files.id, { onDelete: "set null" }),
  required: boolean("required").notNull().default(true),
  status: varchar("status", { length: 8 }).notNull().default("prepared"), // prepared | reviewed
  preparedBy: uuid("prepared_by").references(() => users.id, { onDelete: "set null" }),
  preparedAt: timestamp("prepared_at", { withTimezone: true }).notNull().defaultNow(),
  reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  reviewNote: varchar("review_note", { length: 300 }),
}, (t) => [index("close_workpapers_period").on(t.companyId, t.period), index("close_workpapers_tenant_idx").on(t.tenantId)]);

// ---- Accruals, prepayments and voucher templates --------------------------------------------------------------------

/** An expense accrued at a month end (and reversed on the first of the next month), or a prepayment spread over months. The postings are worked out when it is created. */
export const accrualSchedules = pgTable("accrual_schedules", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  kind: varchar("kind", { length: 8 }).notNull(), // accrual | prepaid
  name: varchar("name", { length: 80 }).notNull(),
  expenseAccountId: uuid("expense_account_id").notNull().references(() => accounts.id),
  balanceAccountId: uuid("balance_account_id").notNull().references(() => accounts.id), // accrued liability, or the prepaid asset
  total: numeric("total", { precision: 18, scale: 2 }).notNull(),
  startDate: date("start_date", { mode: "string" }).notNull(),
  months: integer("months").notNull().default(1),
  reverses: boolean("reverses").notNull().default(true),
  narration: varchar("narration", { length: 200 }),
  status: varchar("status", { length: 9 }).notNull().default("active"), // active | finished | cancelled
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("accrual_schedules_company").on(t.companyId, t.status), index("accrual_schedules_tenant_idx").on(t.tenantId)]);

export const accrualPostings = pgTable("accrual_postings", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  scheduleId: uuid("schedule_id").notNull().references(() => accrualSchedules.id, { onDelete: "cascade" }),
  seq: integer("seq").notNull(),
  role: varchar("role", { length: 8 }).notNull(), // accrue | reverse | amortise
  postOn: date("post_on", { mode: "string" }).notNull(),
  amount: numeric("amount", { precision: 18, scale: 2 }).notNull(),
  status: varchar("status", { length: 9 }).notNull().default("scheduled"), // scheduled | posted | cancelled
  voucherId: uuid("voucher_id").references(() => vouchers.id, { onDelete: "set null" }),
  postedAt: timestamp("posted_at", { withTimezone: true }),
}, (t) => [uniqueIndex("accrual_postings_seq").on(t.scheduleId, t.seq), index("accrual_postings_due").on(t.companyId, t.status, t.postOn), index("accrual_postings_tenant_idx").on(t.tenantId)]);

/** A voucher worked out once and reused: the ledgers and, where they never change, the amounts. */
export const voucherTemplates = pgTable("voucher_templates", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  name: varchar("name", { length: 80 }).notNull(),
  type: varchar("type", { length: 8 }).notNull(), // journal | payment | receipt | contra
  narration: varchar("narration", { length: 200 }),
  lines: jsonb("lines").$type<{ accountId: string; debit?: string; credit?: string }[]>().notNull(),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("voucher_templates_name").on(t.companyId, t.name), index("voucher_templates_tenant_idx").on(t.tenantId)]);

// ---- Loans and capital spending forecast ---------------------------------------------------------------------------------

/** A loan the business has taken. The repayment schedule is worked out from these terms; nothing here posts to the books. */
export const loanPlans = pgTable("loan_plans", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  name: varchar("name", { length: 80 }).notNull(),
  lenderAccountId: uuid("lender_account_id").references(() => accounts.id, { onDelete: "set null" }),
  principal: numeric("principal", { precision: 18, scale: 2 }).notNull(),
  annualRate: numeric("annual_rate", { precision: 7, scale: 4 }).notNull(), // percent a year, reducing balance
  firstEmiOn: date("first_emi_on", { mode: "string" }).notNull(),
  months: integer("months").notNull(),
  status: varchar("status", { length: 9 }).notNull().default("active"), // active | closed
  note: varchar("note", { length: 200 }),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("loan_plans_company").on(t.companyId, t.status), index("loan_plans_tenant_idx").on(t.tenantId)]);

/** Machinery, a vehicle, a fit-out: money the business means to spend on something it will keep, and when. */
export const capexPlans = pgTable("capex_plans", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  name: varchar("name", { length: 80 }).notNull(),
  plannedOn: date("planned_on", { mode: "string" }).notNull(),
  amount: numeric("amount", { precision: 18, scale: 2 }).notNull(),
  usefulLifeMonths: integer("useful_life_months"),
  fundedByLoanId: uuid("funded_by_loan_id").references(() => loanPlans.id, { onDelete: "set null" }),
  note: varchar("note", { length: 200 }),
  status: varchar("status", { length: 9 }).notNull().default("planned"), // planned | done | cancelled
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("capex_plans_company").on(t.companyId, t.status, t.plannedOn), index("capex_plans_tenant_idx").on(t.tenantId)]);

// ---- Document inbox -------------------------------------------------------------------------------------------------

/** Papers that have arrived and still need someone to deal with them: a bill to enter, a receipt to match, a notice to answer. */
export const documentInbox = pgTable("document_inbox", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  fileId: uuid("file_id").notNull().references(() => files.id),
  kind: varchar("kind", { length: 16 }).notNull(), // purchase_bill | receipt | bank_statement | notice | other
  status: varchar("status", { length: 9 }).notNull().default("new"), // new | assigned | filed | rejected
  ownerId: uuid("owner_id").references(() => users.id, { onDelete: "set null" }),
  note: varchar("note", { length: 300 }),
  filedAs: varchar("filed_as", { length: 120 }), // the voucher or bill number it was entered as
  reason: varchar("reason", { length: 300 }), // why it was rejected
  documentDate: date("document_date", { mode: "string" }),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  decidedBy: uuid("decided_by").references(() => users.id, { onDelete: "set null" }),
  decidedAt: timestamp("decided_at", { withTimezone: true }),
}, (t) => [uniqueIndex("document_inbox_file").on(t.companyId, t.fileId), index("document_inbox_status").on(t.companyId, t.status, t.createdAt), index("document_inbox_tenant_idx").on(t.tenantId)]);

// ---- Supplier statement reconciliation: proposed corrective entries ----------------------------------------------------

/**
 * A corrective entry suggested for a difference found when a supplier's statement was set against our ledger: a bill to enter, a payment
 * or credit note to record, a question to put to the supplier, or an amount to correct. Nothing here is ever posted by the system. A person
 * enters the voucher through its own screen and then marks the proposal accepted with the number it was entered as, or dismisses it with a reason.
 */
export const reconProposals = pgTable("recon_proposals", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  runId: uuid("run_id").notNull().references(() => reconRuns.id, { onDelete: "cascade" }),
  itemId: uuid("item_id").notNull().references(() => reconItems.id, { onDelete: "cascade" }),
  kind: varchar("kind", { length: 24 }).notNull(), // enter_bill | enter_payment | enter_credit_note | ask_supplier_bill | ask_supplier_payment | fix_amount
  voucherType: varchar("voucher_type", { length: 16 }),
  date: date("date", { mode: "string" }).notNull(),
  amount: numeric("amount", { precision: 18, scale: 2 }).notNull(),
  reference: varchar("reference", { length: 60 }).notNull().default(""),
  narration: varchar("narration", { length: 300 }).notNull(),
  status: varchar("status", { length: 9 }).notNull().default("draft"), // draft | accepted | dismissed
  filedAs: varchar("filed_as", { length: 60 }),
  reason: varchar("reason", { length: 300 }),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  decidedBy: uuid("decided_by").references(() => users.id, { onDelete: "set null" }),
  decidedAt: timestamp("decided_at", { withTimezone: true }),
}, (t) => [uniqueIndex("recon_proposals_item_kind").on(t.runId, t.itemId, t.kind), index("recon_proposals_status").on(t.companyId, t.status), index("recon_proposals_tenant_idx").on(t.tenantId)]);

// ---- Import studio: saved column mappings and the log of imports ---------------------------------------------------------

/** A column mapping saved under a name, by header text, so the next file from the same source is mapped in one click. */
export const importTemplates = pgTable("import_templates", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  name: varchar("name", { length: 80 }).notNull(),
  target: varchar("target", { length: 20 }).notNull(), // parties | items | opening_balances | opening_stock
  source: varchar("source", { length: 10 }).notNull().default("generic"), // generic | tally | gretail (which header names are tried first)
  mapping: jsonb("mapping").$type<Record<string, string>>().notNull(),
  defaultType: varchar("default_type", { length: 10 }),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("import_templates_name").on(t.companyId, t.target, t.name), index("import_templates_tenant_idx").on(t.tenantId)]);

/**
 * One committed import: who ran it, how many rows were created, updated, skipped or rejected (with the rejected rows kept for download), and what
 * is needed to take it back while it is still the latest of its kind.
 */
export const importBatches = pgTable("import_batches", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  target: varchar("target", { length: 20 }).notNull(),
  templateId: uuid("template_id").references(() => importTemplates.id, { onDelete: "set null" }),
  fileName: varchar("file_name", { length: 200 }),
  status: varchar("status", { length: 10 }).notNull().default("committed"), // committed | undone
  rowsTotal: integer("rows_total").notNull(),
  createdCount: integer("created_count").notNull().default(0),
  updatedCount: integer("updated_count").notNull().default(0),
  skippedCount: integer("skipped_count").notNull().default(0),
  rejectedCount: integer("rejected_count").notNull().default(0),
  warningsCount: integer("warnings_count").notNull().default(0),
  rejected: jsonb("rejected").$type<{ row: number; name: string; error: string; values?: Record<string, unknown> }[]>().notNull().default([]),
  snapshot: jsonb("snapshot").$type<Record<string, unknown>>().notNull().default({}),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  undoneBy: uuid("undone_by").references(() => users.id, { onDelete: "set null" }),
  undoneAt: timestamp("undone_at", { withTimezone: true }),
  undoReason: varchar("undo_reason", { length: 300 }),
}, (t) => [index("import_batches_company").on(t.companyId, t.target, t.createdAt), index("import_batches_tenant_idx").on(t.tenantId)]);

// ---- Thirteen week cash view: saved what-ifs ----------------------------------------------------------------------------

/**
 * A named set of assumptions for the thirteen week cash view (customers pay later, a new loan, planned equipment). Only the assumptions are kept:
 * the weeks are worked out from the books as they are when the scenario is opened, so a saved scenario always compares against today's position.
 */
export const cashScenarios = pgTable("cash_scenarios", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  name: varchar("name", { length: 80 }).notNull(),
  assumptions: jsonb("assumptions").$type<Record<string, unknown>>().notNull(),
  note: varchar("note", { length: 300 }),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("cash_scenarios_name").on(t.companyId, sql`lower(${t.name})`), index("cash_scenarios_tenant_idx").on(t.tenantId)]);
