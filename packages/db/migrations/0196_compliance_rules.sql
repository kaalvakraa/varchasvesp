-- ENG-01: effective-dated, append-only compliance rule register (docs/compliance/APPLICABILITY.md).
-- Global reference data: statutory rules are the same for every tenant, so there is no tenant/company column.
-- Append-only: a change inserts a new (rule_id, version); the app role has SELECT only, so rules are maintained
-- by migration/maintainer, never edited by tenants.
CREATE TABLE compliance_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_id varchar(80) NOT NULL,
  domain varchar(8) NOT NULL,                    -- ACC | GST | IT | TDS | PAY | CS | CTRL | DATA
  jurisdiction varchar(8) NOT NULL DEFAULT 'IN', -- 'IN' or a state code
  source_citation text NOT NULL,
  effective_from date NOT NULL,
  effective_to date,                             -- null = open
  version integer NOT NULL,
  conditions jsonb NOT NULL DEFAULT '{}',
  parameters jsonb NOT NULL,
  status varchar(32) NOT NULL,                   -- DRAFT | IMPLEMENTED-SOURCE-UNVERIFIED | PROFESSIONALLY-REVIEWED | RETIRED
  verified_by text,
  verified_on date,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(rule_id, version)
);
CREATE INDEX compliance_rules_lookup ON compliance_rules(rule_id, effective_from);
ALTER TABLE compliance_rules ENABLE ROW LEVEL SECURITY;
-- Public law: readable by all tenants; no tenant isolation applies to shared reference data.
CREATE POLICY rules_read ON compliance_rules FOR SELECT USING (true);
GRANT SELECT ON compliance_rules TO varchasv_app;

-- Seed: faithful copies of the current code constants in @varchasv/domain, status IMPLEMENTED-SOURCE-UNVERIFIED.
-- apps/api/test/rulereg.test.ts asserts these equal the constants, so a constant cannot silently drift from the
-- register: changing PF/ESI/PT_RULES["27"] without adding a new rule version fails the build. Effective dates for
-- PF/ESI/PT are themselves UNVERIFIED (noted in the citation and in docs/compliance/OPEN_QUESTIONS.md); the dates
-- below are conservative lower bounds so the current rule resolves for any present-day period.
INSERT INTO compliance_rules (rule_id, domain, jurisdiction, source_citation, effective_from, version, parameters, status) VALUES
 ('PAY.PF', 'PAY', 'IN',
  'EPF & MP Act, 1952 / Code on Social Security, 2020; rates as coded (@varchasv/domain PF) — effective date UNVERIFIED',
  '2017-07-01', 1,
  '{"wageCeiling":"15000","employeeRate":"12","employerRate":"12","epsRate":"8.33","edliRate":"0.5","adminRate":"0.5"}',
  'IMPLEMENTED-SOURCE-UNVERIFIED'),
 ('PAY.ESI', 'PAY', 'IN',
  'ESI Act, 1948; rates as coded (@varchasv/domain ESI) — effective date UNVERIFIED',
  '2019-07-01', 1,
  '{"wageCeiling":"21000","employeeRate":"0.75","employerRate":"3.25","lowWageDaily":"176"}',
  'IMPLEMENTED-SOURCE-UNVERIFIED'),
 ('PAY.PT.27', 'PAY', '27',
  'Maharashtra State Tax on Professions, Trades, Callings and Employments Act — slabs as coded (@varchasv/domain PT_RULES["27"]); effective date UNVERIFIED',
  '2023-04-01', 1,
  '{"slabs":[[7500,0],[10000,175],[null,200]],"femaleSlabs":[[25000,0],[null,200]],"february":300}',
  'IMPLEMENTED-SOURCE-UNVERIFIED');
