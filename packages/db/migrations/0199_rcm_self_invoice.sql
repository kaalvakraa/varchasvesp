-- Reverse-charge self-invoice (s.31(3)(f) r/w Rule 47A): a registered recipient buying from an
-- unregistered supplier must raise its own tax invoice (a self-invoice) from a dedicated series,
-- within 30 days of receipt. These columns hold that document's number and date on the bill.
ALTER TABLE purchase_bills ADD COLUMN IF NOT EXISTS self_invoice_no varchar(16);
ALTER TABLE purchase_bills ADD COLUMN IF NOT EXISTS self_invoice_date date;
