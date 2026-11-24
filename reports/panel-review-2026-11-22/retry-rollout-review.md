# Retry rollout review — 24 November 2026

## Scope

Complete the active-client retry gap, prove scheduled financial posting identities, protect GSP external submissions, and expose explicit financial-year opening in the existing native ERP. Main checkout/branch only, existing dirty work preserved, English only, no commit/push or hosted migration. Browser/web acceptance remains excluded. Existing demo interface packaging is necessary for delivery.

## Implementation and reviewed boundaries

- Native ERP online mutations persist an opaque pending identity in the encrypted local database before sending. The slot is scoped to server/session, method and path and retains a payload fingerprint. Identical retries survive a client restart; changed uncertain contents are blocked before sending. Storage failures refuse the operation before sending. Concurrent identical calls share one request. Offline sync retains its existing op IDs.
- Installed-interface transport persists only opaque identities and hashes, preserves them across uncertain responses and step-up/passcode prompts, and handles direct POST download paths. It validates the business/user displayed by Shell against the live session, and the server validates supplied context headers before mutation. No browser acceptance is claimed.
- Counter mobile forwards its already durable invoice requestKey as Idempotency-Key. Its outbox remains the owner of that identity.
- HTTP transaction receipts preserve binary/date/undefined/bigint result types. Encrypted backup generation is inside the recorded transaction, so replay produces exactly the same encrypted bytes. Operational receipt tables are excluded from portable business exports/copies to prevent recursive archives; full database recovery backups retain them.
- A separate small database pool commits provider attempt claims before contacting GSP. Accepted results are encrypted and committed before returning to the business transaction. They survive its rollback and are replayed with Date types intact. Unknown/in-flight outcomes block blind resend; metadata and document/return references are available through a permission-protected review list and native tool. No plaintext payload, token, OTP or encrypted result is exposed by that list.
- Filing identity includes the uploaded payload hash and reference; an accepted ARN cannot be applied to changed return figures. Fiscal resource identity excludes portal username. Definite provider rejection permits retry; unknown outcome does not. E-way-bill generation uses the previous bill as a generation boundary, allowing a fresh bill after confirmed cancellation. Repeatable operations have a stable client intent identity, so a later intentional vehicle change/upload is distinct from retrying a lost response.
- Native Tools includes Financial years (accounts.approve + company.view), confirmation, supported year validation, configured/closed listing, refresh and explicit offline/error/busy states. No permission to bypass future posting dates is granted. The existing demo settings page also exposes explicit year opening.

## Independent review

A separate reviewer inspected the listed changed boundaries. They identified omitted uploaded-return version, portal username in fiscal resource identity, and adoption of another tab's session. These were corrected and re-reviewed; no remaining material flaw was reported in those specific fixes by static inspection. This is not certification of all routes or modules.

## Verification evidence

- Native changed-uncertain-payload test was observed failing (a second send occurred), then passed after intent-slot protection.
- Binary backup replay was observed failing first with HTTP 500, then with different encrypted bytes; typed replay and encryption placement repaired both failures.
- Existing sales regression caught legitimate e-way-bill regeneration after cancellation; generation identity was corrected and sales/provider regressions passed.
- Independent provider tests cover accepted result after local rollback, date reconstruction, concurrent attempts, changed payload under uncertainty, tenant/provider isolation, definite rejection, changed uploaded return and changed portal username.
- Three real-database concurrent job tests prove one recurring voucher, one accrual posting and one depreciation charge; those services already had durable business identities/locks, so no new second job-posting engine was introduced.
- A midnight-sensitive forecast fixture was reproduced failing: moving pay day 23 to 25 can stay in the same seven-day bucket. It now chooses the opposite half-month from the independently seeded payment date; the unchanged weekly-difference assertion passes. This was a fixture defect, not proof of an incorrect forecast engine.
- Complete native suite: 265 passed, 3 skipped. Native analyzer: no issues. Final Windows release compiled after clearing malformed inherited Git configuration only in that build process. Counter mobile: 69 passed. Domain: 636 passed. DB/domain/API typechecks and builds passed.
- Default demo-interface bundler could not start its CSS worker. The installed framework's supported webpack build successfully packaged the final interface. No SDK/dependency upgrade, browser test or web UI test suite was used. Crypto 3.0.7 was promoted from an already locked transitive Dart dependency to a direct dependency.
- Staged API acceptance: 17/17 synthetic checks passed on the isolated demo acceptance copy, mandatory keys enabled, simulator only, external senders disabled; server stopped afterward.
- Complete final backend command: exit 0, 213 files, 1,364 tests passed (ordinary 1,348; security 11; stress 5), zero failures. Log: .cache/retry-full-api-green.log.
- Installed demo delivery completed with validated database backup, isolated restore/migration rehearsal preserving all existing table counts, migration 0194, matching API/interface/launcher and mandatory-key activation. Installed acceptance passed 17/17 synthetic checks. All 17 original financial comparisons matched, including 66,479 account opening/classification rows. Temporary verification server stopped.
- Delivered API SHA256: FDE93D69C58431A25634579AFE29E4CBDF47FE59D32C92973A4227685BCE006C; interface build: 0HatDqSOkXH8LavNApG6l. Recovery receipts: retry-rollout-delivery.json, retry-rollout-verification.json and retry-rollout-provenance.json.

## Explicit remaining limits

The generic HTTP hook intercepts tenant transactions; this pass does not claim every one of the 500-plus mutating handlers and their multi-transaction/raw-database side effects has been individually executed or certified. Financial scheduled runners above were exercised; other cron/email/report/backup/statement delivery paths are not collectively certified by those three tests. Their full failure/recovery review remains part of the broader module audit.

Live GSP acceptance and automatic reconciliation/query of unknown outcomes are unavailable; an unknown attempt remains blocked for provider/evidence review, not automatically retried or cleared by elapsed time. The review list is read-only. No new live provider integration is implied.

The standard development API remains compatible with optional keys; the delivered demo launcher requires all covered authenticated mutations to send them. Existing sync/auth/device/provider exemptions remain documented. No mandatory-mode activation is implied for the unchanged hosted database/API at migration 0183.

The overall evidence scores remain QA 6/10, ARCH 7/10, CA 2/10. Full later accounting/GST/scenario/invariant phases and A5/A6/A8/pilot gates remain unaccepted. No 10/10 or unsupervised customer-readiness claim.
