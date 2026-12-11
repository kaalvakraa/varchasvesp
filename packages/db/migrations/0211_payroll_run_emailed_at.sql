-- QA-D-010. When payslips were last emailed for a run. A second send has to say it is meant ("again"), so a repeat
-- click does not mail every employee's salary breakdown a second time. NULL for every existing run: no record was kept.
ALTER TABLE "payroll_runs" ADD COLUMN "emailed_at" timestamp with time zone;
