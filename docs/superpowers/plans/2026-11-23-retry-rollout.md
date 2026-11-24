# Retry rollout and native financial-year controls

## Authorized scope and design

Continue on dirty main; preserve all prior changes. Complete the client/job/provider gaps described in R64, and expose explicit year opening in the existing native ERP. English only, no browser acceptance or web test suites, no hosted changes, no commits/pushes. A5/A6/A8 remain held.

Use durable context-scoped pending request identities for native online mutations, retaining them across uncertain responses/restarts. The existing offline op IDs remain authoritative. Use the common browser transport for the installed interface, including download POSTs, and preserve request identity through password/passcode retries. Clear pending identity only on a definitive result; fail before sending when persistence is unavailable. Never store request bodies or credentials in the browser retry ledger.

Provider acceptance cannot be rolled back with the books. Commit a separate durable provider attempt before the call, encrypted accepted results before returning to the financial transaction, and replay those results to repair local state after rollback. Unknown/in-flight outcomes block blind resend and are exposed for review. Use an independent small connection pool so an outer financial transaction cannot exhaust its own receipt writer. Only definite provider rejection permits a fresh attempt. Provider identity and tenant isolation are part of the authority boundary.

Add an accounts.approve-gated native financial-years tool listing configured years and opening one selected April–March year online, with confirmation/busy/error states. Do not create years implicitly or relax posting windows. No beyond-window permission is granted by this work.

## Execution

- [x] Add failing native retry persistence/context/concurrency tests; implement common transport and durable store wiring.
- [x] Complete installed-interface transport identity and download call sites without browser checks.
- [x] Add failing provider acceptance/rollback/uncertainty/concurrency tests; implement durable provider receipts with migration, encrypted results and review listing.
- [x] Prove recurring/accrual/depreciation job business-key concurrency; fix any discovered boundary.
- [x] Add native year-opening widget/permission tests and implementation.
- [x] Run affected backend/native/domain/type/build checks, then integrated backend verification after source freeze.
- [x] Package and deliver source/demo changes with backup, migration rehearsal, synthetic acceptance and provenance. Enable mandatory keys only after shipped active clients/download paths are compatible.
- [x] Update R64 inventory, build log and handoff with actual coverage and limits.

## Evidence limits

No claim that every mutating route or complete review phases 3–6 is exhausted. Provider uncertainty is explicitly blocked until reconciled; real live provider acceptance remains untested. Existing lower scores remain evidence-based. Do not delete prior rehearsal databases without owner authorization.

## Verified completion, 24 November

1,364 backend tests passed; 636 domain; 265 native plus three skips; 69 counter. Native analyzer and final Windows build passed. Final interface packaging passed using supported webpack after default CSS-worker launch failure. Installed migration 0194, backup/rehearsal, 17/17 synthetic acceptance, five artifact parity checks and all 17 historical financial comparisons passed. See retry-rollout-review.md and final receipts. No browser checks, commit/push or hosted change. The Evidence limits above remain in force.
