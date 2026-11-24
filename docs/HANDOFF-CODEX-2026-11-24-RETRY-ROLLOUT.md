# Retry rollout handoff — 24 November 2026

Read the 23 November Codex and Claude remediation handoffs first. Continue in `E:\varchasverp` on dirty `main`; preserve all earlier work. No commit/push or hosted change is authorized by this handoff. English only. No browser acceptance or web UI test suites. A5/A6/A8 held, E/LLM expansion paused.

The owner asked to fix the active-client/mandatory-key gap and provide native financial-year opening after R63/R64. Implementation is in `docs/superpowers/plans/2026-11-23-retry-rollout.md`; detailed reviewed boundaries, failure evidence and limits are in `reports/panel-review-2026-11-22/retry-rollout-review.md`.

## Current implementation

- ERP native online requests persist opaque pending identities in the encrypted LocalDb. Same request survives uncertainty/restart; changed uncertain contents are blocked before send. Session/server/method/path scope, shared overlapping requests, failure-before-send on storage failure. Existing sync operation IDs retained.
- Installed interface common transport and download POSTs now send durable retry identities. It preserves uncertain keys and password/passcode retries, binds displayed Shell tenant/user, verifies current session and supplies server-checked context headers. No browser execution claim.
- Counter mobile sends its existing durable outbox key in the header too.
- Typed HTTP replay preserves Buffer/Date/undefined/bigint. Backup encryption is inside the recorded transaction, yielding byte-identical replay. Portable exports/test-business copies exclude operational replay tables to avoid recursive archives and inherited external state; database recovery backups retain them.
- Migration 0194 adds tenant-scoped provider_attempts. Independent small pool commits claims and encrypted accepted results outside the business transaction; unknown/in-flight outcomes cannot blindly resend. Uploaded filing payload/reference is bound; fiscal identity ignores portal username. EWB generation boundary permits a new bill after confirmed cancellation. Repeatable provider actions use stable client intent.
- Provider review metadata/reference endpoint and native read-only tool show unknown outcomes; no automatic query/reset/live provider acceptance is claimed.
- Native Financial years tool is permission-gated, online-only, confirms April–March year opening and refreshes configured/closed years. Existing demo settings page also exposes explicit opening. No beyond-window permission granted.

## Verification recorded so far

Targeted provider/sales/GST tests: 35 passed; HTTP/provider/backup/restore/job subsets passed. Native full suite: 265 passed, 3 skipped; analyzer no issues. Windows release built successfully in retry-native-final-build2.log after correcting a malformed inherited Git environment only for that process. Counter mobile 69 passed. Domain 636 passed. DB/domain/API typechecks and builds passed.

The default demo interface bundler could not start a CSS worker. The installed framework supports webpack; final package built successfully in `.cache/retry-demo-interface-final.log`. No SDK upgrades or browser tests. Crypto 3.0.7 merely promoted from locked transitive dependency to direct dependency.

Independent review found omitted filing version, username-scoped fiscal uncertainty and stale displayed browser context. All fixed and re-reviewed with no remaining material finding in those particular boundaries. The changed uncertain body test was observed failing before repair. Binary replay failures were observed before repair. Existing sales tests caught EWB regeneration and were preserved. A midnight-sensitive forecast fixture was corrected to move pay day into the opposite half-month, retaining its assertion; isolated ten tests passed.

## Final delivery checkpoint

Complete backend command passed on final source: **213 files, 1,364 tests** (1,348 ordinary + 11 security + 5 stress), exit 0. The midnight forecast fixture repair is included. Detailed log .cache/retry-full-api-green.log. Earlier superseded runs are not represented as green.

Installed demo now uses schema **0194_provider_attempts**, API SHA256 **FDE93D69C58431A25634579AFE29E4CBDF47FE59D32C92973A4227685BCE006C**, interface build **0HatDqSOkXH8LavNApG6l** and the matching launcher with **IDEMPOTENCY_REQUIRED=all**. Both staged and installed acceptance passed 17/17 synthetic checks. All 17 original financial preservation checks matched, including 66,479 account opening/classification rows. All temporary acceptance servers stopped. Source/API/migrator/journal/launcher/interface-build parity verified.

Database backup: E:\varchasverp\.cache\demo-api-backup\demo-before-api-20261123-185141.dump; SHA256 A510D429F36041368AE181B52CF17B1A45D2E5F58FF7E97EAB515AC3AD926298. Application/API backup: E:\Varchasv Demo\delivery-backup-api-20261123-185141; interface/launcher backup: E:\Varchasv Demo\delivery-backup-retry-20261123-185140. Isolated migration rehearsal retained. Previous acceptance/rehearsal databases preserved; no deletion authorized.

Final receipts under reports/panel-review-2026-11-22/: retry-rollout-delivery.json, retry-rollout-verification.json, retry-rollout-provenance.json, retry-rollout-staged-acceptance.json, retry-rollout-installed-acceptance.json, installed-financial-preservation.json. Source fingerprint: b527230c56cefcd21ffa420b493c6b4bacfe1f69f026dd8df5c0f8178dd7e798. The source remains dirty/uncommitted on main, no push. Hosted environment untouched.

Native build includes Financial years and Submission review under Tools for authorized users. The installed Electron demo has explicit year opening in Settings → Financial years. Do not describe the native binary as installed over Electron. A complete Windows release directory is required, not the executable alone.

This pass is finished within the recorded scope. Next work is the remaining broad review and acceptance gates below, not repeating this passing release suite without a new change/failure. Full route/job/device coverage is not inferred from shared mechanism tests.

## Remaining limits

This is not an individual execution/certification of every mutating handler, raw-DB side effect, cron/email/report/backup/statement job, device/runtime or all later review phases. Financial recurring/accrual/depreciation concurrency was exercised directly; other scheduler deliveries remain for broader failure review. Unknown live provider outcomes remain blocked until actual evidence/reconciliation is available. Hosted database/API untouched, last reported schema 0183.

Scores remain QA 6/10, ARCH 7/10, CA 2/10 under the existing evidence rubric. All held professional/real-file/migration/pilot gates remain. Do not claim unsupervised customer readiness.
