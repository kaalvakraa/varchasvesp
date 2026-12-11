import { sql } from "drizzle-orm";
import { boolean, date, integer, jsonb, numeric, pgTable, smallint, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { companies, tenants } from "./schema.js";

/**
 * Statutory registers and calendars (owner decisions of 8 Dec 2026: CS-008, CS-011, CS-018). Kept apart from the main schema file so work on them
 * does not collide with it; re-exported from schema.ts and part of `tables` like any other. Tenant tables have row-level security in their migration.
 */
const id = () => uuid("id").primaryKey().default(sql`gen_random_uuid()`);
const tenantId = () => uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" });
const companyId = () => uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" });

/** DPDP Act 2023: a personal-data breach the business found, and when the Board and the people affected were told (0229). Never deleted. */
export const personalDataBreaches = pgTable("personal_data_breaches", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  detectedAt: timestamp("detected_at", { withTimezone: true }).notNull(),
  description: text("description").notNull(),
  affectedCategories: text("affected_categories").array().notNull().default(sql`'{}'::text[]`),
  affectedCount: integer("affected_count"),
  reportedToBoardAt: timestamp("reported_to_board_at", { withTimezone: true }),
  principalsNotifiedAt: timestamp("principals_notified_at", { withTimezone: true }),
  recordedBy: uuid("recorded_by"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Statutory due dates as data (0230): global, read-only for the app; the CA confirms each row. See statutoryDueDate in @varchasv/domain. */
export const statutoryDueRules = pgTable("statutory_due_rules", {
  kind: varchar("kind", { length: 20 }).primaryKey(),
  label: text("label").notNull(),
  frequency: varchar("frequency", { length: 10 }).notNull(),
  monthsAfter: smallint("months_after").notNull(),
  dueDay: smallint("due_day").notNull(),
  overrides: jsonb("overrides").$type<Record<string, { monthsAfter?: number; dueDay?: number }>>().notNull().default({}),
  remindDays: smallint("remind_days").notNull().default(7),
  sourceNote: text("source_note").notNull(),
  verified: boolean("verified").notNull().default(false),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Companies Act 2013 s.189 (Form MBP-4): contracts or arrangements with related parties (0231). Archived, never deleted. */
export const relatedPartyContracts = pgTable("related_party_contracts", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  partyName: varchar("party_name", { length: 200 }).notNull(),
  relationship: varchar("relationship", { length: 200 }).notNull(),
  contractDetails: text("contract_details").notNull(),
  contractDate: date("contract_date").notNull(),
  approvalDate: date("approval_date"),
  boardMeetingRef: varchar("board_meeting_ref", { length: 100 }),
  amount: numeric("amount", { precision: 16, scale: 2 }),
  archived: boolean("archived").notNull().default(false),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
