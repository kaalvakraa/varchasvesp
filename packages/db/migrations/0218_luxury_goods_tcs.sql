-- CA-003: TCS under 206C(1F) on notified luxury goods (CBDT Notification 36/2025, 22 April 2025), collected on the sales invoice.
-- Coded to the owner/CA decision sheet of 8 December 2026, pending the CA's sign-off.
--
-- items.luxury_goods: which of the ten notified goods an item is (a key of LUXURY_GOODS in packages/domain/src/tds.ts), or null.
-- tcs_collections.invoice_id: the sales invoice a collection was made on, so cancelling the invoice cancels it.
-- Both are nullable with no default, so adding them rewrites nothing and holds the lock only for the catalogue change.
ALTER TABLE items ADD COLUMN IF NOT EXISTS luxury_goods varchar(30);
--> statement-breakpoint
ALTER TABLE tcs_collections ADD COLUMN IF NOT EXISTS invoice_id uuid;
