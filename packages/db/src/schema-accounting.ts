import { sql } from "drizzle-orm";
import { date, index, pgTable, text, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { accounts, bankLines, companies, tenants, users, vouchers } from "./schema.js";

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

export const PART_D_TABLES = ["bank_line_reviews", "bank_proposals"] as const;

