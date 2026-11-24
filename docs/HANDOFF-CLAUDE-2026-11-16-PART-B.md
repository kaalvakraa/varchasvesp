# Claude continuation prompt

Continue work in `E:\varchasverp`. Read this handoff, the current `AGENTS.md`, `docs/HANDOFF.md`, `docs/BUILD_LOG.md`, and `docs/feature-delivery-A-F.md` before changing code. The user asked Codex to complete all Part B and then explicitly requested a prompt telling Claude what this session did before the context/usage limit.

## First actions

1. Run `git status --short`, `git log --oneline -12`, and inspect relevant diffs. The checkout advanced during this conversation. As last observed on 16 November, HEAD was `e5a481a`, with newer C-section commits and uncommitted C/D work. These later changes were not made by this Part B implementation run. Preserve them.
2. Treat the current source and current delivery tracker as newer than the initial descriptions below. The tracker says Part B was merged as `c36ad42` and separately records another actor's validation. Do not attribute those later commits/test runs to Codex's earlier tools.
3. Identify current demo processes and deployment method before touching `E:\Varchasv Demo`. Do not blindly rerun the version-specific GST patch scripts against a newer full demo build. They check particular Turbopack IDs and were written before the subsequent C work.
4. Continue remaining browser acceptance for Part B: new GSTR-1A types, extended Excel/JSON imports and manual/provider visibility. The annual browser lifecycle was completed in the continuation below; do not repeat the resolved reviewer-login investigation. Record failures honestly and fix actual defects.
5. Update this handoff and the build log with fresh evidence. Keep A5/A6/A8 held. Do not silently move into other unfinished work that another actor owns.

## Latest continuation verification, 16 November 2026

This section supersedes the historical unresolved annual-browser notes below.

- Created this handoff before the usage/context limit, as the user requested.
- Confirmed current HEAD e5a481a and Part B merge c36ad42. Preserved all newer C commits and uncommitted C/D work.
- Started the existing installed demo for verification without rebuilding or replacing its files. During QA, another actor deployed the newer C/D demo tree; observed server/server.mjs and web/server.js replacement and backup web-backup-cd-20261116-103249. Did not replay the old patch scripts or overwrite that deployment. Continued only after its endpoints were available again.
- Diagnosed the earlier annual review timeout as a QA authentication setup error: accepting a new reviewer invitation while still authenticated as the owner returns403. Signing out before invitation acceptance succeeds. No product-code change was needed.
- Fresh synthetic business GST Handoff QA: preparer saved a FY2025 annual GSTR9 workpaper with applicability and a Table10 IGST schedule25.00/source QA-WP-20261116. A separately authenticated accountant reviewer reviewed it: HTTP200, status reviewed, changedSinceReview false.
- On the current demo, browser proof upload to /gst/evidence returned201; recording the synthetic externally-filed acknowledgement returned200, status filed, recordedSnapshot present, one evidence item. Proof retrieval returned200 and captured fields were disabled. Width375 matched document width375. Screenshot: .playwright-mcp/handoff-annual-filed-375.png.
- Reasoned local reopen returned200/status prepared/ARN null and restored editing. CSV returned200 and retained the source-backed schedule. Left this synthetic record reopened, not filed. No actual portal submission or external message occurred.
- Current demo remains available at http://127.0.0.1:3100. Identify current process ownership before stopping or replacing it; it is now the newer C/D deployment, not the original patched GST build.

## User decisions

- Main checkout on `main` only. Relevant changes must also be applied and verified in the installed demo. Authorized pushes target main only. This run did not receive a new instruction to commit or push.
- English-only development and review. Further translation is deferred; retain already-existing translations.
- A5 accountant GST review, A6 actual portal GSTR-2B Excel/JSON acceptance, and A8 G-Retail owner's `.bak` are on hold.
- Complete the whole B10-B19 software scope. Keep statutory/accountant/GSTN acceptance distinct from automated tests and synthetic QA records.
- Automation is a core roadmap requirement. Use exact ERP calculations and permission-controlled services for financial data. The conversational/local LLM discussion is explicitly deferred.
- Preserve existing main and demo functionality and all unrelated edits. Do not reset, clean, overwrite another actor's changes or create feature branches.
- No external messages or live GST submissions were authorized. This ERP prepares workpapers and records manual portal filings; simulator actions must stay visibly simulated.

## What this session implemented

### B10 comparison

`packages/domain/src/gstr3bcompare.ts`, `apps/api/src/services/gstamend.ts`, `apps/web/components/gst/ThreeBCompare.tsx`:

- Live Decimal-based differences while editing, blank versus explicit zero, server rejection of malformed amounts without overwriting stored figures.
- CSV containing ERP, captured portal and accountant-final figures, with current-entry scope and no filing implication.
- Expanded comparison lines for zero-rated tax, RCM, ECO, interest and late fee, alongside outward tax, ITC and cash tax.
- Cash comparison uses detailed cash-tax requirement; comparison basis reports the actual computed basis.

### B11 ITC and B17 statement coverage

`packages/domain/src/gstfiling.ts`, `apps/api/src/services/gstwork.ts`, `apps/web/lib/gstr2b-xlsx.ts`, `GstWorkspace.tsx`:

- Cumulative per-bill caps prevent repeated statement rows or reviewed amendments from double claiming the same book tax.
- Unresolved amount differences, queried rows, unavailable credit and captured pending/rejected IMS actions are held back. Debit and credit notes have the correct directions.
- Reviewed amendment differentials are retained separately from full revised document amounts.
- JSON/Excel coverage added for B2BA/CDNRA, ISD/ISDA, ordinary/SEZ bills of entry and amendments, preserving original references and source sections. Unknown populated sections are reported rather than silently discarded.
- IMS actions A/R/P/N normalize to accepted/rejected/pending/no_action for invoice, ISD and BOE records. These are locally captured portal actions, not a live IMS integration.
- Workspace shows all review rows, section totals, BOEs, unsupported sections, local review and captured IMS controls.
- Saved `manual.itcBasis` now controls review/filing calculations, and review on a 2B basis is blocked without an imported statement.
- Accepted eligible ISD rows feed 4(A)(4) unless a manual ISD amount overrides them. Explicit manual ISD zero is preserved. Reviewed non-amended BOE amounts can feed 4(A)(1) using a controls flag and source reference. Amended BOEs require separately verified net import-goods input.

### B12-B15 3B tables and payment evidence

New `packages/domain/src/gstr3b-details.ts`, `apps/api/src/services/gst3binputs.ts`, `ThreeBControls.tsx`, `ThreeBDetails.tsx`; changes in `returns.ts` and `gstmanual.ts`:

- 3.1.1 ECO operator and supplier-through-ECO values, source reference and inclusion controls. ECO operator tax is cash-only. Existing book inclusion cannot be deducted beyond the available ordinary outward amounts.
- 3.2 composition/UIN classification per customer/period, using posted invoices and credit notes by place of supply. Subtraction from unregistered totals uses document GSTIN snapshots, not the current master GSTIN.
- 6.1 separates credit by source, forward cash, RCM cash, ECO cash, ITC shortfall, interest, late fee, captured cash-ledger balance and additional cash needed. It is a workpaper, not an actual portal offset.
- 5.1 recomputes interest from entered delayed period, applicable due date, actual offset date, rate and head-wise cash liability. From January 2026 the eligible minimum cash balance reduces the base. Payable interest is the greatest of recomputation, captured portal minimum and self-assessed amount. Invalid dates and duplicate periods are rejected.
- Negative outward liability cannot turn into negative cash payable. IGST credit allocation now targets native-head deficits before exhausting the rest, avoiding cash payment while usable native credit is stranded. IGST is exhausted before native credit.
- Detailed CSV includes payment and interest calculation evidence.
- Unsaved manual controls disable review/file and display a save notice. Saved workpaper changes reset review.

### B16 amendments and GSTR-1A

`gstr1amend.ts`, `gstamend.ts`, `Amendments.tsx`, `gstr1-offline.ts`, GST routes:

- Six amendment kinds: b2b/cdn/b2cs/b2cl/exp/cdnu, including SEZ, reverse charge and cess. Duplicate/source-period/cutoff checks added.
- All six amendment worksheets included in workbook extraction, retaining original references. Ordinary export-item extraction crash fixed.
- Separate current-period GSTR-1A correction record in existing `gst_workpapers` using returnType GSTR1A. Add/correct operations preserve before/current values, signed liability delta, reason/source reference and optimistic revision.
- Opens after recorded GSTR-1 and its due-date gate, closes after 3B filing, permits one immutable recorded filing with ARN/date/company-scoped proof. Does not mutate ledger entries or automatically add its entire delta to books-derived 3B, which could double count.
- Working JSON is explicitly not a validated GSTN upload schema.
- Earlier annual-return cutoff is enforced if a filed GSTR9 workpaper exists for the original FY. Actual external annual filing not recorded in the ERP remains an accountant acceptance input.
- 3B ManualFiling component remount key includes GSTR1 status/update time so the GSTR1A panel refreshes after recording the source filing.

### B18 manual filing

- Manual remains the default; provider/simulator controls only render when provider mode is selected.
- Manual footer now describes manual preparation/recording instead of always describing provider filing.
- The GST returns error state uses an English message rather than the missing `common.errors.generic` catalogue key.

### B19 annual returns and approvals

`gstannual.ts`, new `gstannualreview.ts`, `AnnualWorkpaper.tsx`, `GstCompliance.tsx`, `Gstr9Panel.tsx`, `filing.ts`:

- GSTR9/9C/GSTR4 calculated workpapers plus source-backed supplemental schedules, taxpayer/PAN-turnover/applicability information, payment/CMP08 references and CSV.
- Annual independent review, stale-figure detection, save/reset-review, actual externally filed ARN/date/proof record, immutable filed state, audited reasoned reopen.
- Frozen recorded annual snapshot is kept separately from current calculated figures and exported as such.
- Monthly approvals include stored 3B manual values and saved basis; approval is rechecked at upload, EVC request, provider filing and manual review/file.
- Annual forms remain internal workpapers. GSTR4 calculation is a composition estimate. No assertion that an annual export is an official accepted portal payload.

### GST-specific evidence permissions

- Added POST `/gst/evidence` for gst.submit/gst.approve and GET `/gst/evidence/:id` for gst.view.
- GET is restricted to selected company and either the uploader's own file or a file referenced by a GST workpaper. This avoids granting GST-only users access to all legacy business files.
- Manual, GSTR1A and annual UI upload/proof links use these endpoints. Existing general `/files` permissions were deliberately not broadened.

## Database

- `0149_gst_statement_metadata.sql`: nullable JSONB metadata on existing gstr2b_imports and gstr2b_rows, preserving existing RLS.
- `0150_gst_amendment_kinds.sql`: extends the pre-existing CHECK constraint to the six amendment kinds.
- Both were added to the migration journal and applied to the then-current local demo database. Verify the current migration ledger before applying anything again. The later C work has additional migrations.

## Demo deployment work

- `scripts/build-demo-gst-api.mjs`: bundles the source GST route/service boundary, maps existing non-GST dependencies, adds metadata columns to the installed schema factory, replaces only GST route/gstr entry functions and inserts a GST bundle before runtime creation. Keeps unrelated demo modules. Backups are digest-named.
- `scripts/build-demo-gst-web.mjs`: recompiles the GST client factories and returns server page, preserves other factories, gives client assets new names and updates manifests. Format helper is bundled into each client boundary because annual compliance did not originally load the shared format module.
- These are version-specific maintenance scripts. Newer demo builds may require a different deployment strategy. Do not use old mappings or replay them over newer C/D work without review.
- Earlier localhost IPv6 Docker/WSL overlap was diagnosed; demo was verified through `http://127.0.0.1:3100` with matching IPv4 API and `--dns-result-order=ipv4first`. Current listener state may now differ.

## Verification actually observed by this Codex run

- Full domain suite: 408 passed at that point. Later amendment tests increased coverage; do not infer current total from this older run.
- Initial full API run: 810 passed, one failed because the new amendment kinds hit the old DB CHECK before migration0150. After migration, focused Part B regression: 24 passed, including the formerly failing new kinds, explicit ISD0, classification after master GSTIN change, annual lifecycle and GST-only evidence access.
- A second full API run was started (old exec session9427). Its final output was not retrieved before the tool-host generation changed. Do not claim it passed from memory. Current tracker separately records another actor's later run of820/822 with isolated retests; inspect current logs if relying on that evidence.
- GST workbook tests: 7 passed (5 extended2B Excel and2 amendment workbook tests).
- API/web typechecks passed repeatedly. Production webpack build passed208 pages before the last small evidence URL/status copy changes. Fresh final build evidence should be captured if those later changes are material to the current release.
- Demo 375px comparison: invalid amounts disabled save, live0.01 difference, save/readback, malformed API400 without replacing saved data, CSV downloaded and inspected.
- Demo 375px new3B controls: ECO taxable1000/tax180 saved; detailed6.1 reports180 cash; review disabled while unsaved; document width375.
- Annual demo initially failed because format module503444 was not loaded on that route. Bundling the format helper fixed it; compliance page then rendered.
- Annual browser saved a synthetic FY2025 workpaper with applicability and a supplemental schedule. Created a synthetic accountant reviewer and attempted review. The wait for `Status: reviewed` timed out. Cause/result was not established before browser state disappeared after the tool-host reset. Do not call this flow browser-verified. The API tests for independent review/file/reopen passed.
- Browser currently reset to about:blank; old cookies and `globalThis.gstReviewQa` are gone. Create a fresh synthetic QA business if needed, rather than guessing real credentials. No external messages or live GST filing were performed.

## Known follow-up checks

- Annual browser review/upload/file/snapshot/lock/reopen/CSV checks are now verified as described in the latest continuation. The old timeout was resolved by separate authentication, not a product fix.
- Check extended JSON and Excel preview/import and IMS/local review with representative synthetic documents through both source and current demo.
- Verify GSTR1A from source-filed gate through correction, working export and recorded proof; verify new correction kinds and workbook rows.
- Recheck375/768/1440 layouts and current manual/provider visibility. Current main has a newer shell/theme audit, so earlier screenshots are historical evidence only.
- AnnualWorkpaper had em-dash status separators and Gstr9Panel still said missing calculated annual schedules were "Not built here" while supplemental capture exists. Adjust wording only if still present, respecting existing uncommitted work.
- Current main has later C commits and uncommitted C/D edits. Do not claim C/D implementation as part of this Codex session or overwrite it. User's exact continuation scope takes precedence over old task descriptions.

## Primary guidance consulted

- https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm
- https://tutorial.gst.gov.in/downloads/news/advisory_on_interest_calculator.pdf
- https://tutorial.gst.gov.in/downloads/news/gstr_3b_sec_9_5_advisory_19_07_22.pdf
- https://cbic-gst.gov.in/pdf/Circular-170-02-2022-GST.pdf
- https://tutorial.gst.gov.in/userguide/returns/FAQ_gstr2b.htm
- https://tutorial.gst.gov.in/downloads/news/revised_advisory_on_ims.pdf
- https://tutorial.gst.gov.in/downloads/news/creative_advisory_on_boe_in_ims_final_30th_october_2025.pdf
- https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm
- https://taxinformation.cbic.gov.in/content-page/explore-rules/1000468/1000001
- https://cbic-gst.gov.in/pdf/cir-cgst-246-03-2025.pdf

Recheck current authoritative guidance when changing legal calculations. Do not equate software tests, a captured portal value, or a simulated filing with GSTN acceptance or accountant certification.
