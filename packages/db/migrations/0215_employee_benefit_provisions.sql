-- CA-005: gratuity and leave encashment are provided at every balance-sheet date (apps/api/src/services/employeebenefits.ts).
--
-- 1. The gratuity cap as data. Coded to the owner's decision sheet of 8 Dec 2026, pending the CA's sign-off: Rs 20 lakh
--    (no new limit has been notified under the Code on Social Security, 2020, so the Payment of Gratuity Act cap still
--    applies). A change to the cap is a new version of PAY.GRATUITY, never an edit of this row.
INSERT INTO compliance_rules (rule_id, domain, jurisdiction, source_citation, effective_from, version, parameters, status) VALUES
 ('PAY.GRATUITY', 'PAY', 'IN',
  'Payment of Gratuity Act, 1972 s.4(3) cap Rs 20,00,000 (S.O. 1420(E), 29-03-2018); Code on Social Security, 2020 in force 21-11-2025 (PIB 21-11-2025), no new limit notified. Owner decision sheet 08-12-2026 (CA-005), pending CA sign-off',
  '2018-03-29', 1,
  '{"cap":"2000000","daysPerYear":"15","monthDivisor":"26","minYearsPermanent":5,"minYearsFixedTerm":1}',
  'IMPLEMENTED-SOURCE-UNVERIFIED');
--> statement-breakpoint

-- 2. The actuary's year-end figures, per company per financial year. When a figure is present the year-end provision is
--    trued up to it instead of the formula. Either figure may be left out (that benefit stays on the formula).
CREATE TABLE employee_benefit_valuations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  fy varchar(7) NOT NULL,
  gratuity numeric(18, 2) CHECK (gratuity >= 0),
  leave_encashment numeric(18, 2) CHECK (leave_encashment >= 0),
  note text NOT NULL CHECK (length(btrim(note)) > 0),
  recorded_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (gratuity IS NOT NULL OR leave_encashment IS NOT NULL)
);
--> statement-breakpoint
CREATE UNIQUE INDEX employee_benefit_valuations_company_fy ON employee_benefit_valuations (company_id, fy);
--> statement-breakpoint
ALTER TABLE employee_benefit_valuations ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON employee_benefit_valuations USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE ON employee_benefit_valuations TO varchasv_app;
