-- W1 (compliance): record the first research-driven statutory changes in the effective-dated rule register.
-- Append-only: new rows only. The resolver returns the highest version IN FORCE at a date, so adding PAY.PF v2
-- (from 2026-09-17) means a date on/after 17 Sep 2026 resolves to the Rs 25,000 ceiling while an earlier date still
-- resolves to v1 (Rs 15,000) — effective-dating with no edit to v1. These rows are REFERENCE DATA only; no engine is
-- re-routed yet, so nothing in the product's behaviour changes until an engine is intentionally cut over (next step).
-- See docs/compliance/research/RESEARCH_CHECKPOINT.md (D1, D4).

-- D1: EPF statutory wage ceiling raised Rs 15,000 -> Rs 25,000, S.O. 5109(E) dated 17-09-2026 under the Code on
-- Social Security, 2020. Ceiling value corroborated official (PIB press release 22-09-2026) + multiple firms; the
-- exact gazette PDF (EPS-cap mechanics, Sep-2026 pro-rata) is still on the download manifest, so status stays
-- SOURCE-UNVERIFIED pending the primary PDF. EPS remains 8.33% capped at the ceiling (cap moves to ~Rs 2,083).
INSERT INTO compliance_rules (rule_id, domain, jurisdiction, source_citation, effective_from, version, parameters, status) VALUES
 ('PAY.PF', 'PAY', 'IN',
  'EPF & MP Act, 1952 / Code on Social Security, 2020 — wage ceiling Rs 25,000 per S.O. 5109(E) dated 17-09-2026 (PIB release 22-09-2026 + multiple firms); gazette PDF pending download',
  '2026-09-17', 2,
  '{"wageCeiling":"25000","employeeRate":"12","employerRate":"12","epsRate":"8.33","edliRate":"0.5","adminRate":"0.5"}',
  'IMPLEMENTED-SOURCE-UNVERIFIED');

-- D4: Section 194T (new) — TDS on a firm/LLP's payments to a partner (salary, remuneration, commission, bonus,
-- interest; profit-share excluded). 10%, threshold aggregate > Rs 20,000/partner/FY, effective 01-04-2025
-- (introduced by Finance (No.2) Act 2024). Two-source VERIFIED (official 194T page + Taxmann/Cleartax); primary
-- bare-Act text pending download, so SOURCE-UNVERIFIED for build.
INSERT INTO compliance_rules (rule_id, domain, jurisdiction, source_citation, effective_from, version, parameters, status) VALUES
 ('IT.TDS.194T', 'TDS', 'IN',
  'Income-tax s.194T (new, Finance (No.2) Act 2024), eff 01-04-2025 — firm/LLP to partner; profit-share excluded; under IT Act 2025 maps into the master TDS section 393',
  '2025-04-01', 1,
  '{"ratePct":"10","thresholdAnnual":"20000","applies":"firm_to_partner","oldSection":"194T","newSectionAct2025":"393"}',
  'IMPLEMENTED-SOURCE-UNVERIFIED');
