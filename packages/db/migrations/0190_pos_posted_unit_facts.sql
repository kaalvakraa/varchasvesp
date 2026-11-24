-- Retain unknown legacy units for review rather than using mutable item masters.
ALTER TABLE pos_bill_lines ADD COLUMN statutory_facts jsonb;
