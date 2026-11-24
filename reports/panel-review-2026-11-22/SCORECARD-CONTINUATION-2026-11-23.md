# Continuation scorecard, 23 November 2026

Baseline rubric unchanged: the 30 strict criteria in `SCORECARD-2026-11-23.md`. An unverified criterion earns no point. Nothing here is a customer-readiness rating.

## Result of this pass

| Domain | Before | After | Why |
| --- | ---: | ---: | --- |
| QA correctness | 6/10 | 6/10 | New executed evidence strengthens points already held (boundaries, conservation). The criterion that is still at zero, complete implemented-path coverage, is not met: the coverage matrix shows 85 route files, none yet marked reviewed beyond the parts named in `coverage-reviews.json` |
| ARCH robustness | 7/10 | 7/10 | Exhaustive concurrent-mutation integrity is still at zero: seven mutation families were exercised in parallel in this pass out of the 533 mutating routes |
| CA compliance evidence | 2/10 | 2/10 | No accountant, portal-file or migration acceptance was possible or attempted |

No point was added because no previously unmet criterion became fully met. That is the rubric working as written, not a statement that the pass changed nothing: 11 defects were found and repaired (R56 to R62, R65, R66; R63 and R64 are policy questions).

## Executed evidence in this pass

| Check | Result |
| --- | --- |
| Complete backend command on the final source | Exit 0. Ordinary 207 files, 1,310 tests passed; security 11 passed; stress 5 passed. Log `.cache/api-full-continuation-2.log` |
| Domain | 58 files, 636 passed |
| Typecheck | 6 of 6 packages |
| Route-wide malformed input sweep | Every non-public route (990 routes in 85 files, minus session, restore and file routes): garbage ids and queries, reversed ranges, garbage bodies. No server error after the repairs |
| Parallel last-piece sales with sales below zero refused | 6 requests, 3 succeeded, 3 refused, stock 0 |
| Transfer received twice at once; received versus called back at once | One effect each; nothing left in transit |
| Invoice cancelled twice at once; cancelled versus credited at once; voucher cancelled twice at once | One effect each; stock and customer balance back to start |
| First documents of a new financial year, four at once | Before repair 1 of 4 saved. After repair 4 of 4, distinct numbers, 5 of 5 repeated runs |
| First transfers (new holding warehouse and new series), four at once | Before repair 1 of 4. After repair 4 of 4, distinct numbers, 5 of 5 repeated runs |
| Same master created by four at once (account, item, warehouse) | One created, three refused, no server error |
| Installed API against an isolated clone restored from the fresh backup, synthetic business | 11 of 11 checks passed (`artifact-acceptance-api-delivery.json`) |

## What this pass did not do

Phases 3 to 6 of the protocol (accounting norms and applicability, GST and statutory rule register, the 33 end-to-end scenarios, invariant and property tests) were not started. The feature-by-feature review in phase 1 is not complete. Retry protection across all create endpoints, far-future dates, the legal GST slab table by date, device-series numbering, `ensureServiceItem`, and the performance and capacity review are open. The web interface, browsers and native clients were not touched.

## Release verdict

Unchanged: no-go for unsupervised use; a conditional supervised pilot remains the most the evidence could support, and only for a scope the accountant has accepted (gates A5, ENT, POL). The repairs in this pass remove failures a pilot would have met on its first April morning and on its first malformed request; they do not substitute for the gates in `gate-register.md`.

## Addendum after R63 and R64

Scores stay QA 6, ARCH 7, CA 2. R63 and R64 add controls and tests (12 and 13), and the installed API passed 14 of 14 synthetic checks on a migrated restored copy, but retry protection was shown on the kinds of operation tested, not across all 534 mutating routes, and jobs and external submissions remain open, so the replay criterion gains nothing new. Complete backend command: ordinary 209 files/1,335 passed, security 11, stress 5.
