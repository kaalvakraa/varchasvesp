import { sql } from "drizzle-orm";
import { index, jsonb, pgTable, text, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { accounts, commOutbox, companies, tenants, users } from "./schema.js";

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
  intent: varchar("intent", { length: 12 }).notNull().default("other"), // availability | order | balance | greeting | other
  parsed: jsonb("parsed").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
  status: varchar("status", { length: 8 }).notNull().default("new"), // new | replied | ordered | ignored
  receivedAt: timestamp("received_at", { withTimezone: true }).notNull().defaultNow(),
  handledBy: uuid("handled_by").references(() => users.id, { onDelete: "set null" }),
  handledAt: timestamp("handled_at", { withTimezone: true }),
  replyOutboxId: uuid("reply_outbox_id").references(() => commOutbox.id, { onDelete: "set null" }),
  note: varchar("note", { length: 300 }),
}, (t) => [uniqueIndex("comm_inbound_provider").on(t.companyId, t.providerId), index("comm_inbound_status").on(t.companyId, t.status, t.receivedAt), index("comm_inbound_tenant_idx").on(t.tenantId)]);
