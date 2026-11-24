# Readiness follow-up handoff — 24 November 2026

Continue in `E:\varchasverp` on `main`; preserve all dirty work. No commit/push or hosted change is authorized by this pass. Do not delete retained demo/test databases. English only; no browser acceptance or web UI tests. A5/A6/A8 stay held; E/LLM stays parked. Installed demo changes require backup, isolated migration rehearsal, artifact parity, synthetic acceptance and historical financial preservation.

## Authority

Read `reports/panel-review-2026-11-22/readiness-follow-up.md`, `readiness-verification.json`, `readiness-delivery.json`, `readiness-keyed-coverage.json` and `readiness-provenance.json`. Prior handoffs are dated checkpoints; do not reuse their old optional-key/client or migration instructions. A missing or pending receipt does not prove a pass. The final verification receipt must distinguish the initial callback-fixture failure from subsequent checks.

R82 additionally hardens the evidence recorder: `verify-readiness-checks.mjs` records actual auxiliary command exits and log hashes, and `verify-readiness-evidence-gates.mjs` deliberately supplies failed/empty evidence and restores originals. Read `readiness-check-exits.json` and `readiness-evidence-gates.json`; do not infer success from a log lacking error text. Delivery saves migration rehearsal table counts for inspection. Re-run these checks after relevant changes, rather than copying a previous pass.

## Changes

R73–R82 append to `continuation-findings.json`, preserving R01–R72. This pass fixes device-series/service-item first-use races, wrong-kind/archived service-name reuse, invitation token/email replay, business-creation replay after active-business change, effective English fallback and native catalogue generation, isolation of a STOP callback fixture using a shared contact across 351 retained test businesses, a backup scheduler fixture that crossed 03:00 IST, and duplicate backups when concurrent scheduler workers select the same slot. The two fixture repairs do not certify capacity. The backup test uses fixed scheduler time and no longer changes other businesses' schedules. R81 rechecks enabled/due state under the row lock; external email uncertainty/rollback recovery is still not certified.

Migration `0195_user_mutation_receipts` is additive. User receipts are RLS-isolated and transaction-local; business creation/session selection commit together. The actual demo client transport now scopes this operation to the authenticated user rather than the business it changes. Ordinary mutations retain tenant context protection. Invitation email uses durable provider tracking; old unrecoverable invitation receipts stop for review, and unknown external outcomes are not retried blindly.

The keyed fixture harness is opt-in (`VERIFY_KEYED_REPLAY=1`) and writes sanitized observations. The successful sample is 92/543 route families, 111 observations; this is not all-route certification. Early failed probes remain in `.cache`. API tests import the actual client transport and simulate lost HTTP responses in Node; no browser was used.

Effective shared catalogue check passes with 9,340 keys and 407 English fallbacks. Raw translations remain incomplete; strict translation checking intentionally reports them. No other-language translations were authored. `packages/i18n/native-messages.json` preserves 95 prior native-only messages and their existing translations, extracted from clean HEAD ARBs. The generator now uses ICU parsing, safe identifiers, stable collision aliases and Flutter escaping. Native generation/analyzer/tests/Windows release have been exercised; runtime device acceptance remains open.

## Verification and delivery mechanics

- Full backend: prefer `npm run test:isolated --workspace=@varchasv/api` after normal dependency/build setup. It creates and migrates a fresh local port-5433 synthetic database, runs ordinary tests with two workers and security/stress exclusively, retains the database for inspection and records its name. It never deletes or resets existing databases and does not relax timeouts. The prior `node scripts/test.mjs` runner remains available; accumulated shared test data produced an additional 20-second GST fixture timeout under load, retained in the evidence.
- Domain: 636 tests. Native ERP: 265 passed, 3 existing skips; analyzer clean and Windows release built. See final receipt rather than assuming these counts remain current after future edits.
- `tmp/build-readiness-final-stage.mjs` creates `.cache/demo-readiness-final-stage-20261124`, including R81. Do not use the older API stage. `tmp/stage-readiness-interface.ps1` copies the compiled compatible interface into a fresh demo stage. Existing stages/backups are preserved.
- `scripts/deliver-retry-rollout.ps1` accepts `-ApiStage`, `-InterfaceStage`, `-ReportPath`, plus `-Apply`. The API helper backs up/restores/rehearses migration and refuses occupied demo ports. Do not accidentally use old default stages.
- `tmp/start-readiness-final-acceptance.ps1 -Staged` uses the final R81 API stage and retained isolated acceptance copy; without `-Staged` it uses installed demo. External mail/provider settings are removed. `tmp/accept-readiness.mjs --staged` or without it runs 21 synthetic checks. Stop only the process matching `.cache/readiness-acceptance-pid.json` and its verified entry.
- `scripts/verify-demo-numbering.mjs` is read-only aggregate inventory. No ambiguous device series or duplicate voucher number groups were observed. R62 historical duplication remains unproven.
- `scripts/verify-demo-financial-preservation.mts` compares 17 historical row/opening digests to the original retained restored copy; new synthetic acceptance businesses are excluded. Preserve the four pre-existing ₹7 fixtures.
- `scripts/readiness-provenance.mjs` fingerprints changed source/docs without commits. Reports are excluded to avoid self-reference. Local safety snapshot details are in the review; it is not an offsite backup.

## Still open

No independent accountant acceptance, real GST portal files, real G-Retail backup, signed entity/policy applicability, full primary-source statutory rule register, all 33 scenarios/invariants, all 543 route branches/schedulers, live GST-provider query reconciliation, real-device/capacity run or supervised pilot is supplied by this pass. Historical missing facts and future-dated demo records remain evidence/administrative review. Next-year opening has an existing native screen and remains an administrative task. India-only timezone remains current product scope. Hosted parity, committing and deleting retained test copies require explicit owner direction. Scores remain QA 6, ARCH 7, CA evidence 2; no-go for unsupervised use.
