-- Current item masters cannot establish historical classification. Legacy facts require review.
ALTER TABLE sales_invoice_lines ADD COLUMN statutory_facts jsonb;
ALTER TABLE credit_note_lines ADD COLUMN statutory_facts jsonb;
