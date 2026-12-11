import { sql } from "drizzle-orm";
import { char, index, jsonb, pgTable, primaryKey, text, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { companies, devices, tenants } from "./schema.js";

/**
 * V-11 / DEV-001: what a device applied under each id it chose (the "sync id"), the hash of the content it was applied
 * with, and the answer it was given. A replay with the same content gets that answer back; a different content is
 * refused (409) and quarantined. Written with the document, never changed (migration 0224).
 */
export const syncApplied = pgTable("sync_applied", {
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  kind: varchar("kind", { length: 40 }).notNull(),
  syncId: uuid("sync_id").notNull(),
  companyId: uuid("company_id").references(() => companies.id, { onDelete: "cascade" }),
  deviceId: uuid("device_id").references(() => devices.id, { onDelete: "set null" }),
  opId: varchar("op_id", { length: 64 }),
  payloadHash: char("payload_hash", { length: 64 }).notNull(),
  result: jsonb("result"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [primaryKey({ name: "sync_applied_pk", columns: [t.tenantId, t.kind, t.syncId] })]);

/** A replay whose content differs from what was applied under its sync id: kept once per content for an admin to review. */
export const syncQuarantine = pgTable("sync_quarantine", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  companyId: uuid("company_id").references(() => companies.id, { onDelete: "cascade" }),
  deviceId: uuid("device_id").notNull().references(() => devices.id, { onDelete: "cascade" }),
  opId: varchar("op_id", { length: 64 }),
  kind: varchar("kind", { length: 40 }).notNull(),
  syncId: uuid("sync_id").notNull(),
  originalHash: char("original_hash", { length: 64 }).notNull(),
  replayHash: char("replay_hash", { length: 64 }).notNull(),
  payload: jsonb("payload").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("sync_quarantine_once").on(t.tenantId, t.kind, t.syncId, t.replayHash), index("sync_quarantine_recent").on(t.tenantId, t.createdAt)]);

/**
 * DEV-019: a sign-up waiting for its email address to be confirmed. Nothing is created (no user, no business) until the
 * link mailed to that address is opened, so the sign-up answer is the same whether or not the address already has an
 * account. Belongs to no business: row-level security hides it inside one (migration 0227).
 */
export const signupRequests = pgTable("signup_requests", {
  tokenHash: char("token_hash", { length: 64 }).primaryKey(),
  email: text("email").notNull(),
  passwordHash: text("password_hash").notNull(),
  details: jsonb("details").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("signup_requests_email").on(t.email)]);
