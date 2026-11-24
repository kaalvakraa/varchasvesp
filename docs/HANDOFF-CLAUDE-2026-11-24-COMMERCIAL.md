# Commercial-defect handoff (C01–C07), 24 November 2026

Follows `HANDOFF-CODEX-2026-11-24-READINESS.md`. Main checkout `E:\varchasverp`, branch `main`, HEAD `83ad256`, all work uncommitted. No commit/push authorised. English only; no browser checks. A5/A6/A8 held; E/LLM and parked F out of scope.

## What this pass did

Verified and fixed the seven evidenced commercial defects C01–C07 from `commercial-review-2026-11-24.md`. All fixes are code only — no schema change (schema stays `0195_user_mutation_receipts` in source, dev and the installed demo; hosted untouched at 0183). Each fix has a regression that failed for the stated reason first; details and before/after in `commercial-repair-findings.json`.

- C01 report replay bypassing revoked permission — fixed (`lib/idempotency.ts`).
- C02 scheduled export after permission revoked — fixed (`services/reportbuilder.ts`).
- C03 backup email surviving rollback without a record — fixed via the durable provider-receipt path (`services/backups.ts`).
- C04 consignee statement failure rolling back others / aborting later work — fixed (`services/consignment.ts`, `server.ts`).
- C05 tax depreciation before first use — fixed (`packages/domain/src/depreciation.ts`, `services/assets.ts`); the full acquisition/use-year policy still needs accountant confirmation.
- C06 class-rate edit splitting historical basis — fixed by locking the rate once basis exists (`services/assets.ts`).
- C07 CSV totals misplaced/overwritten — fixed (`services/reportbuilder.ts`).

## State and provenance

- Source fingerprint `f50c96b1…fbcf` (`commercial-repair-provenance.json`); baseline before this pass `a3768718…ef16` (`commercial-repair-baseline.json`).
- Installed demo API replaced: SHA256 `29ADE65C27A99959124EFF822106DC9ED15810A98D055B35E3DD08C7D077A0CC`, equal to the staged build `.cache/demo-api-stage-20261124c01c07`. Previous API saved in the newest `E:\Varchasv Demo\delivery-backup-api-*` folder.
- Pre-delivery database backup `.cache/demo-api-backup/demo-before-api-20261124-131126.dump` (SHA256 in its receipt), archive listing validated. No migration ran (schema unchanged).
- Acceptance: 6/6 synthetic checks on the installed bundle against an isolated restored clone `varchasv_accept_c01c07` (`artifact-acceptance-c01-c07.json`). The clone and earlier retained clones (`varchasv_rehearsal_*`, `varchasv_api_accept_20261123`, `varchasv_remediation_20261122`) are retained; remove only on the owner's say-so.
- Tests: complete backend command exit 0 — ordinary 220 files/1,379, security 11, stress 5 (log `.cache/api-full-c01-c07.log`); domain 59/640; typecheck 6/6.
- No process left running (temporary acceptance server stopped).

## Harness note

The acceptance checks initially mis-reported C01 and the balance sheet because of three test-harness bugs that were corrected (undici `getSetCookie`, accepting the invitation anonymously so the invited user gets its own session, and a balanced opening fixture). None was a product issue; the source regressions passed throughout.

## Next action

1. External/acceptance gates in `gate-register.md` (A5/A6/A8, entity/policy/rule, live-provider recovery, Windows-device acceptance, DR pack, release identity, capacity/pilot, hosted parity) remain open and are not code defects.
2. Continue the internal programme (phases 3–6, keyed-route coverage beyond the 92/543 sample).
3. When the owner authorises it, create an immutable release identity (a `main` commit) so the reviewed source and evidence are preserved; the dirty HEAD alone does not contain these changes.
4. `npm run i18n:check` reports Hindi placeholders missing for some `*.errors.*` keys (idempotency, provider outcomes); pre-existing and left under the English-only instruction.
