-- CS-011. Owner decision, 8 Dec 2026: add deadline reminders, with the due dates kept as configurable data.
--
-- Global reference data, like compliance_rules (0196): the statutory calendar is the same for every tenant, so there
-- is no tenant column, and the app role may only read it. A date that changes (a notification extends it, the CA
-- corrects it) is changed here by a migration, not in code. The due date for a period is worked out by
-- statutoryDueDate() in packages/domain/src/duedates.ts:
--
--   due month = the period's last month + months_after; due day = due_day, or the last day of that month if shorter.
--   overrides: per period-end month ("01".."12"), a different months_after and/or due_day (March TDS, Q4 TDS return).
--   frequency 'quarterly': only periods ending in June, September, December and March have a due date.
--
-- THE CA MUST CONFIRM EVERY ROW BELOW BEFORE THE REMINDERS ARE RELIED ON. They are the standard due dates as the
-- product understood them on 8 Dec 2026 ("verified" is false on every row). Extensions by notification, state-wise
-- GST staggering, QRMP quarterly filing, holiday shifts and the Income-tax Act 2025 renumbering are not modelled.
CREATE TABLE statutory_due_rules (
  kind varchar(20) PRIMARY KEY,
  label text NOT NULL,
  frequency varchar(10) NOT NULL,
  months_after smallint NOT NULL,
  due_day smallint NOT NULL,
  overrides jsonb NOT NULL DEFAULT '{}',
  remind_days smallint NOT NULL DEFAULT 7,
  source_note text NOT NULL,
  verified boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT statutory_due_rules_frequency CHECK (frequency IN ('monthly', 'quarterly')),
  CONSTRAINT statutory_due_rules_day CHECK (due_day BETWEEN 1 AND 31),
  CONSTRAINT statutory_due_rules_months CHECK (months_after BETWEEN 0 AND 12),
  CONSTRAINT statutory_due_rules_remind CHECK (remind_days BETWEEN 0 AND 60)
);
--> statement-breakpoint
ALTER TABLE statutory_due_rules ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY rules_read ON statutory_due_rules FOR SELECT USING (true);
--> statement-breakpoint
GRANT SELECT ON statutory_due_rules TO varchasv_app;
--> statement-breakpoint
-- Seed: standard due dates, UNVERIFIED. The CA must confirm each one (see the header).
INSERT INTO statutory_due_rules (kind, label, frequency, months_after, due_day, overrides, remind_days, source_note) VALUES
 ('gstr1', 'GSTR-1', 'monthly', 1, 11, '{}', 7,
  'CGST Act s.37, CGST Rules r.59: 11th of the following month for monthly filers. QRMP (quarterly, IFF) not modelled. UNVERIFIED: CA to confirm.'),
 ('gstr3b', 'GSTR-3B', 'monthly', 1, 20, '{}', 7,
  'CGST Act s.39, CGST Rules r.61: 20th of the following month for monthly filers. QRMP 22nd/24th by state not modelled. UNVERIFIED: CA to confirm.'),
 ('tds_deposit', 'TDS deposit', 'monthly', 1, 7, '{"03": {"monthsAfter": 1, "dueDay": 30}}', 7,
  'Income-tax Rules r.30: 7th of the following month, tax deducted in March by 30 April. UNVERIFIED (and the Income-tax Act 2025 renumbering is not checked): CA to confirm.'),
 ('tds_return', 'TDS return (24Q/26Q)', 'quarterly', 1, 31, '{"03": {"monthsAfter": 2, "dueDay": 31}}', 7,
  'Income-tax Rules r.31A: 31 July, 31 October, 31 January for the first three quarters, 31 May for the January-March quarter. UNVERIFIED: CA to confirm.'),
 ('pf', 'PF contribution and ECR', 'monthly', 1, 15, '{}', 7,
  'EPF Scheme 1952 para 38: within 15 days of the close of the wage month. UNVERIFIED: CA to confirm.'),
 ('esi', 'ESI contribution', 'monthly', 1, 15, '{}', 7,
  'ESI (Central) Regulations r.31: within 15 days of the end of the calendar month. UNVERIFIED: CA to confirm.'),
 ('pt', 'Professional tax', 'monthly', 0, 31, '{}', 7,
  'State law, seeded as Maharashtra (monthly payer): by the last day of the month. Other states differ (for example Karnataka by the 20th of the next month). UNVERIFIED: CA to confirm for the state.');
