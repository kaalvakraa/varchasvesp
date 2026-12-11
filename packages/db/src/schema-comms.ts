import { sql } from "drizzle-orm";
import { char, index, integer, jsonb, pgTable, text, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { accounts, commOutbox, companies, files, promises, purchaseBills, purchaseOrders, salesOrders, sessions, tenants, users } from "./schema.js";

/**
 * Messages people send the business. Kept apart from the main schema file so work on them does not collide with it; re-exported from schema.ts and part
 * of `tables` like any other. Every table carries tenant_id and has row-level security in its migration.
 */
const id = () => uuid("id").primaryKey().default(sql`gen_random_uuid()`);
const tenantId = () => uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" });
const companyId = () => uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" });

/**
 * A message a customer sent on WhatsApp. The text is read by rules (what is asked, which items, how many) and the reading is kept with the message, so a
 * person sees both. A voice note or a photo is kept as received and marked for a person; nothing is transcribed or interpreted. The provider's message
 * id is unique per business, so a message the provider sends twice is stored once.
 */
export const commInbound = pgTable("comm_inbound", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  channel: varchar("channel", { length: 10 }).notNull().default("whatsapp"),
  providerId: varchar("provider_id", { length: 120 }).notNull(),
  fromContact: varchar("from_contact", { length: 120 }).notNull(),
  accountId: uuid("account_id").references(() => accounts.id, { onDelete: "set null" }),
  kind: varchar("kind", { length: 10 }).notNull().default("text"), // text | audio | image | document | other
  body: text("body"),
  mediaId: varchar("media_id", { length: 200 }),
  providerSentAt: timestamp("provider_sent_at", { withTimezone: true }),
  intent: varchar("intent", { length: 12 }).notNull().default("other"), // availability | order | balance | greeting | other
  parsed: jsonb("parsed").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
  status: varchar("status", { length: 8 }).notNull().default("new"), // new | replied | ordered | ignored
  receivedAt: timestamp("received_at", { withTimezone: true }).notNull().defaultNow(),
  handledBy: uuid("handled_by").references(() => users.id, { onDelete: "set null" }),
  handledAt: timestamp("handled_at", { withTimezone: true }),
  replyOutboxId: uuid("reply_outbox_id").references(() => commOutbox.id, { onDelete: "set null" }),
  orderId: uuid("order_id").references(() => salesOrders.id, { onDelete: "set null" }),
  fileId: uuid("file_id").references(() => files.id, { onDelete: "set null" }),
  paymentPromiseId: uuid("payment_promise_id").references(() => promises.id, { onDelete: "set null" }),
  note: varchar("note", { length: 300 }),
}, (t) => [uniqueIndex("comm_inbound_provider").on(t.companyId, t.providerId), index("comm_inbound_status").on(t.companyId, t.status, t.receivedAt), index("comm_inbound_tenant_idx").on(t.tenantId)]);

export const commWhatsAppPartyConsents = pgTable("comm_whatsapp_party_consents", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  accountId: uuid("account_id").notNull().references(() => accounts.id, { onDelete: "cascade" }),
  contact: varchar("contact", { length: 120 }).notNull(),
  optInCategories: text("opt_in_categories").array().notNull().default(sql`'{}'::text[]`),
  source: varchar("source", { length: 30 }),
  noticeVersion: varchar("notice_version", { length: 40 }),
  consentedAt: timestamp("consented_at", { withTimezone: true }),
  capturedBy: uuid("captured_by"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("comm_whatsapp_party_consent_key").on(t.companyId, t.contact, t.accountId), index("comm_whatsapp_party_consent_tenant_idx").on(t.tenantId)]);

export const purchaseBillDrafts = pgTable("purchase_bill_drafts", {
  id: id(),
  tenantId: tenantId(),
  companyId: companyId(),
  source: text("source").$type<"whatsapp" | "android">().notNull(),
  inboundId: uuid("inbound_id").unique().references(() => commInbound.id, { onDelete: "cascade" }),
  clientId: uuid("client_id"),
  phoneId: varchar("phone_id", { length: 40 }),
  reading: jsonb("reading"),
  state: text("state").$type<"queued" | "review" | "posted" | "failed">().notNull(),
  attempts: integer("attempts").notNull().default(0),
  dueAt: timestamp("due_at", { withTimezone: true }).notNull().defaultNow(),
  leaseId: uuid("lease_id"),
  fault: text("fault"),
  billId: uuid("bill_id").references(() => purchaseBills.id, { onDelete: "restrict" }),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  uniqueIndex("purchase_bill_drafts_company_id_client_id_key").on(t.companyId, t.clientId),
  index("purchase_bill_drafts_due").on(t.tenantId, t.state, t.dueAt),
]);

export const commPurchaseApprovals = pgTable("comm_purchase_approvals", {
  tokenHash: char("token_hash", { length: 64 }).primaryKey(),
  tenantId: tenantId(),
  companyId: companyId(),
  orderId: uuid("order_id").notNull().references(() => purchaseOrders.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  sessionHash: char("session_hash", { length: 64 }).notNull().references(() => sessions.tokenHash, { onDelete: "cascade" }),
  sender: varchar("sender", { length: 12 }).notNull(),
  fingerprint: char("fingerprint", { length: 64 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
}, (t) => [index("comm_purchase_approvals_order_idx").on(t.tenantId, t.orderId, t.userId)]);
