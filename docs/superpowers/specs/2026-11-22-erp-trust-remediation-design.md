# ERP trust remediation design

Status: proposed engineering design and acceptance contract. This document is not an accountant's approval, a production-release approval, or an assertion that any score is 10/10.

## Request and scope

The owner requests correction of every known risk, continuing discovery across all existing modules, extensive testing, and a final scorecard using QA, Indian accounting/compliance, and architecture/security lenses. The immediate deliverable is the plan before implementation.

Baseline: main checkout `E:\varchasverp`, branch `main`, commit `83ad256aaa6ac23d2e799d17b3f09f0171c2d82e`, plus preserved working-tree edits. Reinspect this baseline before execution; another worker may advance it. Installed-demo artifacts last inspected were dated 16 November 2026. Do not assume database or deployment parity.

Scope includes existing source and installed functionality, all API entry points, both Flutter clients, imports/exports, integrations, jobs, and shared calculations. Unimplemented roadmap items are recorded as scope gaps rather than treated as tested features. Communications safety is included; expanding paused E/LLM functionality is not needed to correct an existing risk.

## Engineering approach

Chosen proposal: repair shared mutation boundaries, retain immutable posted facts and approved historical policy, then close each module with independently reviewable evidence. Preserve existing workflows where they are sound.

Alternatives considered:

- Endpoint-specific patches: lower initial change volume, but equivalent sync/import/template paths already demonstrate bypasses. Retain only thin adapters around common rules.
- Broad accounting-engine replacement: could create a uniform design, but would introduce conversion and regression risk across established documents. No replacement is justified by the current evidence.
- Shared-boundary corrections plus targeted module repairs: selected because it addresses demonstrated causes and permits incremental regression and migration review.

These are engineering proposals, not decisions attributed to the owner or a CA. Business-specific legal applicability must be captured separately.

## Non-negotiable operating constraints

- Main checkout and main branch only; preserve other people's edits.
- English only for current development and acceptance.
- No commit or push without the owner's instruction. An authorised push targets main only.
- Synchronise and verify changes affecting `E:\Varchasv Demo`; retain its actual configuration and data.
- Use synthetic records and sandbox adapters. No real filing, payment, customer message or destructive hosted change is part of test execution.
- A5 accountant acceptance, A6 real GST-file acceptance and A8 G-Retail backup acceptance remain explicit external gates. Engineering can prepare the packs while those gates are held.
- Do not discard paused communications edits or ship them as completed functionality. Record their dependency and feature-gate them until their reviewed scope is ready.
- No silent alteration of posted documents, historical rate selections, approved opening balances or accepted filing records.
- Decimal arithmetic for monetary calculations. Preserve explicit rounding and UoM precision.
- Do not globally disable GL, stock, audit or month-lock protections to make a restore/import/test pass.

## QA design

Every risk gets an identifier, prior-review cross-reference, evidence class, regression, module owner, affected migration/deployment and closure status. Distinguish confirmed execution, static path evidence, conditional risk, environment failure, policy decision and external acceptance.

Each corrective task follows this cycle: demonstrate the failure; implement the smallest complete boundary/lifecycle repair; exercise normal, rejection, retry, correction and failure paths; reconcile DB, GL, stock, tax and reports; obtain an independent review; update evidence. A test that expects the old defect is corrected only against an authoritative business/legal oracle, with the old expectation retained in review history.

Review every existing module using a feature/entry-point/state-transition matrix. Discovery can add tasks at any point. New S0/S1 findings block promotion of the affected release. A completed list of known defects is not proof that unreviewed modules are correct.

## Accounting/compliance design

Capture the entity's legal form, applicable reporting framework, turnover periods, GST registrations/branches, scheme, withholding applicability, payroll jurisdictions and filing obligations. Unknown applicability is explicit and must not become a zero liability or an automatic exemption.

Retain FIFO and periodic-register accounting for businesses already using that supported policy. Support ledger-only businesses through an explicit policy. A change of basis has an effective date, reconciled opening, review evidence and immutable history; it must not be inferred retrospectively from the existence of a later stock row. Perpetual COGS is a separate policy conversion, not a repair silently imposed on existing books.

Opening positions may be prepared in a draft batch. Acceptance requires complete control totals, stock/party reconciliation and approval. Later correction requires an authorised dated adjustment or an explicit restatement/reopening with preserved versions. Never insert an unexplained balancing amount to hide a residual.

Effective-dated statutory rule sets carry applicability, jurisdiction, source reference, publication/effective dates, section mappings, rounding policy, schema version and review status. Posted lines/runs retain the exact rule/version and classification used. Changing a master must not rewrite history. A lower-rate exception is a typed legal capability with evidence, not a free-form boolean that overrides mandatory conditions.

Tax registers consume an explicit fiscal-source feed, including asset disposals where applicable. GL-to-return reconciliation explains book/timing differences, blocked/reversed credit and manual adjustments. Do not force claimed ITC to equal all book input tax or force the stock register to equal periodic GL at every instant; define approved reconciliation checkpoints and bridges.

Prepare A5 workpapers, current-schema exports and A6 acceptance cases. Accountant acceptance is recorded against exact versions and outputs. Software tests and AI review do not substitute for that acceptance.

## Architecture/security design

Use a trusted mutation context derived by routes/jobs, never accepted from a request body. It records actor, tenant/company, source, permissions, posting-date authority and idempotency identity. Shared services enforce the invariant regardless of HTTP, device, import, template, recurring or scheduled entry.

Separate interactive date choice from a trusted approved source document or schedule. A background-service principal has a finite capability set and cannot silently bypass period locks, company ownership, audit or financial holds. An offline retry can recover the original operation without acquiring new date or posting privileges.

Coordinate opening edits, policy conversions, close and financial mutations through documented transaction locks. Acquire the company accounting-boundary gate, then period locks in chronological order, then resource/source rows in stable type/ID order, then numbering rows. Revalidate mutable state while locked. Use bounded retries only when the whole operation is idempotent.

Validate aggregate consumption for each source line before writing. Source identities, parent documents, item/UoM, customer/supplier, warehouse, status and remaining quantity/value are checked together. Reversals follow owning document lifecycles and downstream dependencies.

Separate display pagination from complete approval evidence. Hash stable record IDs plus material amounts/state/version across the entire evidence set. Keep audit events complete; large batches use linked immutable chunks rather than dropped rows.

External sends use durable attempts, claim/lease recovery and reconciliation of uncertain acceptance. Exactly-once delivery is not promised when a provider cannot support it. Do not blindly replay an ambiguous external success after DB rollback.

Offline storage is namespaced by server, tenant and identity, with durable writes before claiming local acceptance. Stop/fence in-flight work on account changes. Both Flutter clients and the API share versioned fixtures and rejection semantics.

## Safety and historical repair

Each fix has a read-only detector for already-affected synthetic or real installations where relevant: orphaned source vouchers, excess credits/returns, mismatched openings, invalid sequences, over-recovered loans, duplicate provisions/depreciation, tax-source omissions and overallocated challans.

Detection is not permission to rewrite posted history. Produce a reviewed repair proposal, backups, accounting impact and reversal/restatement strategy. Preserve original facts and audit every accepted correction. Do not make an audit log appear to contain an original event it never recorded.

Migrations are allocated serially from the current journal at implementation time. Rehearse upgrades from pre-correction and existing-tenant schemas, including older roles and incomplete metadata. Unknown historical classifications are staged for review, not fabricated from current masters.

## Release and scoring contract

Score every in-scope module separately on correctness, robustness and compliance-evidence readiness, with testability also reported. The release aggregate cannot hide a weak module through an average. Unreviewed or externally unverified criteria are marked unverified; passing unit tests does not earn them.

10/10 is a defined evidence target for a declared release scope, never a guarantee that no future defect exists. All ten criteria for an axis must be evidenced, all applicable S0/S1/S2 issues must be closed, and the applicable external gates must be satisfied. A parked/unimplemented feature remains visibly outside accepted scope and must not be marketed as ready.

The final scorecard records commit/artifact hashes, rule and schema versions, migrations, datasets, commands, dates, failed and isolated reruns, residual risks, named reviewers and source/demo/hosted parity. If a gate remains held, report the achieved state honestly instead of assigning 10.

## Questions that affect acceptance

1. What legal entity, reporting framework, turnover band and GST/withholding/payroll profile will the pilot use?
2. Confirm periodic FIFO versus any requested conversion; define stock-to-GL checkpoint, NRV policy and who approves restatements.
3. Confirm maker/checker thresholds, direct-bank override grants, offline date policy and sanctioned numbering/cancellation behaviour.
4. Who supplies accountant acceptance, real portal files and the G-Retail backup, and what data may be used in a supervised pilot?

Core integrity fixes can proceed without inventing answers to these questions. Applicability-dependent finalisation remains blocked where an answer is necessary.
