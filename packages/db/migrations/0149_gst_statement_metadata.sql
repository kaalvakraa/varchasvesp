-- Nullable for existing statement imports. Tenant isolation remains on the existing tables.
ALTER TABLE gstr2b_imports ADD COLUMN IF NOT EXISTS metadata jsonb;
ALTER TABLE gstr2b_rows ADD COLUMN IF NOT EXISTS metadata jsonb;
