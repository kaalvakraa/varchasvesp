-- Statutory due dates from the owner/CA answers of 9 December 2026, with the owner's correction of 12 December 2026 that the business follows
-- Assam's rules, not Gujarat's. Rows the CA confirmed are marked verified. The PT row is taken from the official text of the Assam Professions,
-- Trades, Callings and Employments Taxation Rules 1947 (tax.assam.gov.in, read 13 Dec 2026) but has not been confirmed by the CA, so it stays
-- unverified. GST quarterly (QRMP) dates depend on the state and are worked out in code (returnDueDate in packages/domain/src/gstfiling.ts);
-- these two GST rows are the monthly filer's dates.
UPDATE statutory_due_rules SET verified = true, updated_at = now(), source_note =
  'CGST Act s.37, Rule 59: monthly filers by the 11th of the next month. QRMP filers: the 13th of the month after the quarter (worked out in code). Confirmed by the CA, 9 Dec 2026.'
  WHERE kind = 'gstr1';
--> statement-breakpoint
UPDATE statutory_due_rules SET verified = true, updated_at = now(), source_note =
  'CGST Act s.39, Rule 61(5): monthly filers by the 20th of the next month. QRMP filers: the 22nd or 24th of the month after the quarter by state, Assam the 24th (Notification 76/2020-CT; worked out in code). Confirmed by the CA, 9 Dec 2026.'
  WHERE kind = 'gstr3b';
--> statement-breakpoint
UPDATE statutory_due_rules SET verified = true, updated_at = now(), label = 'TDS deposit', source_note =
  'Income-tax Rules 2026, Rule 218(2) (Rule 30 of the 1962 Rules before): by the 7th of the next month; tax deducted in March by 30 April. Confirmed by the CA, 9 Dec 2026.'
  WHERE kind = 'tds_deposit';
--> statement-breakpoint
UPDATE statutory_due_rules SET verified = true, updated_at = now(), label = 'TDS statement (Form 138/140; 24Q/26Q up to 2025-26)', source_note =
  'Income-tax Rules 2026, Rule 219(4) (Rule 31A of the 1962 Rules before): 31 July, 31 October, 31 January and 31 May. Confirmed by the CA, 9 Dec 2026.'
  WHERE kind = 'tds_return';
--> statement-breakpoint
UPDATE statutory_due_rules SET verified = true, updated_at = now(), source_note =
  'EPF Scheme 1952 para 38: by the 15th of the next month (September 2026 extended to 31 October 2026 by the EPFO circular of 13 Oct 2026). Confirmed by the CA, 9 Dec 2026.'
  WHERE kind = 'pf';
--> statement-breakpoint
UPDATE statutory_due_rules SET verified = true, updated_at = now(), source_note =
  'ESI (General) Regulations, reg. 31: within 15 days of the end of the month. Confirmed by the CA, 9 Dec 2026.'
  WHERE kind = 'esi';
--> statement-breakpoint
UPDATE statutory_due_rules SET verified = false, updated_at = now(), label = 'Professional tax (Assam)', months_after = 1, due_day = 31, source_note =
  'Assam PT Rules 1947, Rule 12(1)-(2): a monthly return in Form III for the salaries of the preceding month, with the tax paid before it, on or before the last day of the month. Rule 12(3) lets a permitted employer file quarterly, half-yearly or yearly instead. From the official Rules text; not yet confirmed by the CA.'
  WHERE kind = 'pt';
--> statement-breakpoint
INSERT INTO statutory_due_rules (kind, label, frequency, months_after, due_day, overrides, remind_days, source_note, verified) VALUES
 ('tcs_deposit', 'TCS deposit', 'monthly', 1, 7, '{"03": {"monthsAfter": 1, "dueDay": 30}}', 7,
  'Income-tax Rules 2026, Rule 218(2): by the 7th of the next month; tax collected in March by 30 April (under the 1962 Rules March TCS was due on 7 April). Confirmed by the CA, 9 Dec 2026.', true),
 ('tcs_return', 'TCS statement (Form 143; 27EQ up to 2025-26)', 'quarterly', 1, 31, '{"03": {"monthsAfter": 2, "dueDay": 31}}', 7,
  'Income-tax Rules 2026, Rule 219(4): 31 July, 31 October, 31 January and 31 May from tax year 2026-27. Form 27EQ for 2025-26 and earlier was due on the 15th of those months (Rule 31A of the 1962 Rules). Confirmed by the CA, 9 Dec 2026.', true)
ON CONFLICT (kind) DO NOTHING;
