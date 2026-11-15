ALTER TABLE gstr1_amendments DROP CONSTRAINT IF EXISTS gstr1_amendments_kind_valid;
ALTER TABLE gstr1_amendments ADD CONSTRAINT gstr1_amendments_kind_valid CHECK (kind IN ('b2b','cdn','b2cs','b2cl','exp','cdnu'));
