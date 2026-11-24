# Continuation handoff, 23 November 2026

> Historical checkpoint, superseded 24 November 2026. Do not follow the old “ask R63/R64” or optional-key/client rollout instructions below. Those owner decisions were implemented; the installed demo subsequently reached 0194 with mandatory keys. The current follow-up adds source migration 0195, actor-scoped business creation receipts, invitation replay repairs, service/device first-use locks and explicit English fallback. Consult `reports/panel-review-2026-11-22/readiness-follow-up.md` and its delivery/verification receipts for actual final installation and checks. Hosted, commits/pushes, test-database deletion and external gates remain separately authorized work. Old hashes and counts below describe their dated checkpoint only.

Read `HANDOFF-CODEX-2026-11-23-REMEDIATION.md` first; this adds to it. Main checkout `E:\varchasverp`, branch `main`, HEAD `83ad256` (equal to origin). All work, including R01 to R55 from the earlier pass, is uncommitted. No commit or push is authorised. English only. No browser checks. A5, A6, A8 held; E and LLM paused.

## State

- Source fingerprint (this pass): `ed5db9bf...161fdc` in `reports/panel-review-2026-11-22/continuation-provenance.json` (15 files changed and 69 new relative to the earlier fingerprint `cf82f2a4...`; the 64 route files edited by one mechanical change count as new there because they were clean before).
- Schema journal: 0192 in source and in the installed demo. No migration written in this pass. Hosted database: 0183 only; not touched (source is now at 0193).
- Installed demo `E:\Varchasv Demo`: API replaced with the bundle built from this source, SHA256 `1EB75EBC74BFB306119C9174D1A58522BB7D2F1F97CA9ECA30C41A9081782D70` (previous `7D8571E44244AAB0FB0BF128D31E82E732E41772D16AAA9AD0C054D98EBD3FA7`, saved in `delivery-backup-api-20261123-135713`). Web and schema unchanged. Its app was not running when delivery happened (only its database service was up) and this pass did not start it; use the normal launcher.
- Backups: database `E:\varchasverp\.cache\demo-api-backup\demo-before-api-20261123-135713.dump`, SHA256 `04A44ED12D575E1BD9467DF2AA1D865F6CDF59CE639BF5AECDB3EFA70FE8F2FD`, archive listing validated. Earlier backup `demo-before-20261123-123940.dump` retained.
- Acceptance clone `varchasv_api_accept_20261123` was left in the demo's database cluster (restored from the backup, with one synthetic business). It is mine; remove it only with the owner's go-ahead.
- Processes: none left running by this pass (temporary acceptance server on 4187 stopped).

## Changes this pass (summary; details in `continuation-findings.json`)

`apps/api/src/lib/validation.ts` and `lib/singleton.ts` (new); `app.ts` error handler and a NUL check; 64 route files use `calendarDate()`; `services/accounting.ts` (financial year and series creation serialised), `transfers.ts`, `approvalmemos.ts`, `purchasing.ts` (holding warehouses); `packages/domain/src/gst.ts` (`TaxInputError`, rate bounds); `routes/sales.ts`, `purchasing.ts`, `styles.ts`, `sync.ts` (percent bounds). New tests: `input-boundaries`, `route-malformed-input`, `concurrency-sweep`, `first-use-races`, `business-invalid-input` (API) and `gst-input-bounds` (domain). New scripts: `scripts/coverage-matrix.mjs`, `scripts/continuation-provenance.mjs`, `scripts/demo-api-delivery.ps1` (API-only delivery with backup and rollback), plus `tmp/build-api-stage.mjs`, `tmp/accept-api-delivery.ps1`, `tmp/accept-api-checks.mjs`.

## Not changed on purpose

The test script's batching (security and stress run alone), all test timeouts, the four seven-rupee integrity-test fixtures, and the business-policy questions R63 (far-future dates) and R64 (retry keys).

## Next action

1. Ask the owner the two policy questions in R63 and R64, and the gate questions in `gate-register.md`, once; do not repeat them.
2. Continue phase 1: take the coverage matrix rows still marked `inventory only` and review the money-moving ones first (purchases and supplier payments, POS, payroll, assets, returns). Probe with real parallel requests the way `concurrency-sweep.test.ts` does.
3. Then phase 3 and 4 with primary sources only; record each rule in a register with its source, effective date and test.
4. After any further source change, rerun `node apps/api/scripts/test.mjs`, rebuild with `tmp/build-api-stage.mjs` (update its stage folder name), and deliver with `scripts/demo-api-delivery.ps1` while the demo is stopped.

## Later the same day: owner decisions R63 and R64 implemented

The owner decided both policy questions; both are built, tested and delivered to the installed demo. Details: `continuation-findings.json` (R63, R64), `idempotency-inventory.md`.

- Source fingerprint now `ad82ca15...aa0d4` (`continuation-provenance.json`). Schema 0193 (`0193_posting_window_rights`) in source, in the installed demo and in the dev database. Hosted database untouched (0183).
- Installed API SHA256 `B8F822E90D07BE0B82290F3DB573D04C51843DCAB02D863F945DB02AA9ECB18B` (equals the staged build in `.cache/demo-api-stage-20261123c`). Previous API saved in the newest `delivery-backup-api-*` folder; pre-delivery database backup `.cache/demo-api-backup/demo-before-api-*.dump` (newest). The migration was rehearsed first on `varchasv_rehearsal_20261123174536` (restore of that backup; every existing table count unchanged). That copy and the earlier `varchasv_api_accept_20261123` are mine and are retained until the owner says to remove them.
- Acceptance: 14 of 14 synthetic checks on the installed API against the migrated rehearsal copy (`artifact-acceptance-api-delivery-r63-r64.json`). Temporary server stopped. The demo app itself is not running (as before); start it with the normal launcher.
- Tests: complete backend command exit 0, ordinary 209 files 1,335 passed, security 11, stress 5 (log `.cache/api-full-continuation-4.log`); domain 58 files 636.
- Needs doing by people, not code: open the next financial year in good time (`POST /fiscal-years {"fromYear": 2027}`; no screen exists because the web client was out of scope), grant `special.postBeyondWindow` to whoever may post beyond 30 days (no built-in role has it), and have the web and ERP Flutter clients send `Idempotency-Key` before `IDEMPOTENCY_REQUIRED=all` is ever switched on.
- `npm run i18n:check` lists Hindi keys missing for `vouchers.errors.*` and `payroll.errors.*`; none are from this pass and I did not confirm they predate it. Not changed (English-only instruction).
- Five existing test files that work at fixed dates ahead of today (assets, tds, tdsquarters, tcssectionsettings, api) were adapted in their set-up only, because the new rules change what a future date means; their assertions stand.
