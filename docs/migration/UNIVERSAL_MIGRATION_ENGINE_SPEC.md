# Universal Migration Engine: specification

Status: proposal for decision, 4 November 2026. Nothing here is built except the starter importer described in section 2.

Labels: **[F]** fact read from the repository (file cited), **[P]** proposal, **[Q]** open decision (collected in section 16).

## 1. Purpose and the promise

A business moves from its current ERP to Varchasv, keeps its records and their relationships, reconciles its books and stock, and starts work without retyping its data.

The promise is **accountability, not "lossless from any ERP"**:

- Every source record ends in exactly one disposition (section 10.3). No record is silently skipped, duplicated or altered.
- Every alteration (mapping, rounding, exclusion) has a recorded rule and an approver.
- We keep two things for each record: the **original evidence** (as exported, untouched) and its **best structured form** in Varchasv. Where a source cannot supply a field, the migration report says so before cutover.

Non-goals: live two-way sync with the old ERP; migrating payroll statutory filings already made; re-issuing government documents (IRN, e-way bill) for history; changing any accounting or stock rule to make a migration easier.

## 2. Where we stand

| Fact | Evidence |
|---|---|
| Starter importer: CSV parties and items, Tally XML ledger and stock-item masters. Dry run, per-row result (`create`, `exists`, `error`), opening balance on a party, opening quantity and rate on an item | `apps/api/src/services/importer.ts` (`importParties`, `importItems`, `importTally`); routes `POST /import/parties`, `/import/items`, `/import/tally` in `routes/gst.ts`; screen `/settings/import` |
| Gated by `special.importData`; body limits 10 MB (CSV) and 30 MB (Tally) | `routes/gst.ts` |
| Whole import runs inside one HTTP request and one database transaction | `importer.ts` takes a `Tx` |
| An opening balance is **one figure on the account**: `accounts.opening_balance`. Outstanding by party is that figure plus ledger entries, settled oldest first, plus bill-wise allocations (`bill_allocations`). Due dates come only from `sales_invoices.due_on` and `purchase_bills.due_on` | `schema.ts` `accounts`; `services/returns.ts` `outstanding()` |
| Opening stock goes in through a stock journal of kind `opening` | `schema.ts` stock journals (`kind: opening/adjustment/transfer/issue`); `importer.ts` uses `postStockJournal` |
| Vouchers are idempotent on `clientId` (or `id`): a repeat returns the existing voucher | `services/accounting.ts` `postVoucher`, lines 151 to 156 |
| Document vouchers can carry the document's own number (`documentNumber`); device-printed numbers are accepted for offline vouchers | `VoucherInput` in `services/accounting.ts` |
| `createSalesInvoice` takes **no** source number and no IRN or acknowledgement; numbers come from the series, row-locked | `InvoiceInput` in `services/sales.ts`; `nextNumber` in `accounting.ts` |
| `gl_entries`, `stock_ledger`, `audit_log`, `sync_changes` are insert-only; vouchers must balance (trigger) | `docs/product-discovery/06_DATA_AND_API_MAP.md` |
| A period lock or closed year refuses posting on or before the lock date | `assertPeriodOpen` in `services/accounting.ts` |
| Business actions send messages by themselves (`autoEmit`) and can run e-invoice and e-way bill | `services/sales.ts`, `services/comms.ts`; GSP adapter |
| Files are stored **in Postgres** (`files.data bytea`, with `sha256`, name, size, tenant) | `schema.ts` `files` |
| No job queue: a 60 second in-process interval and `/cron/*` endpoints | `server.ts`; discovery file 09 |
| Stock value is not posted to the ledger, so stock cannot be reconciled to a ledger control account | plan S2; discovery 13 (Q-12) |
| There is no G-Retail importer and no sample of what G-Retail exports | discovery 13 (Q-11) |

## 3. Architecture

```
Source ERP files / read-only extracts
        |
  1. Connector layer           (knows one source: parses, extracts, reports capabilities)
        |
  2. Landing zone              (immutable: original artifacts, checksums, manifest)
        |
  3. Canonical records         (normalised envelope + original payload reference)
        |
  4. Mapping and transform     (field, id, unit, tax, status mappings; validation; duplicates)
        |
  5. Rehearsal and reconcile   (sandbox business; source totals vs Varchasv reports)
        |
  6. Controlled import         (existing domain services; one transaction per business document)
        |
  Varchasv production business
```

Rule: **the engine adds no accounting or stock logic.** It translates, then calls the same services the screens call (`postVoucher`, `createSalesInvoice`, `postStockJournal`, and so on) through a migration entry point (section 8.4).

### 3.1 Storage of originals

[F] Files live in Postgres today. [P] Define an `ArtifactStore` interface (`put`, `get`, `head`, `delete`) with a Postgres implementation now (the existing `files` table, plus a `kind = migration_artifact` and a `migration_id`) and an object-store implementation later if the Cloudflare direction is confirmed ([Q] D1). Postgres is adequate for tens of megabytes per artifact; a full backup of a large retail database is not, and needs the object store or a chunked upload. The 10 and 30 MB route limits do not apply to migration uploads; they use a chunked, resumable upload with a per-chunk and whole-file SHA-256.

### 3.2 Execution

[F] There is no queue. [P] A `migration_jobs` table with a claimed-by and heartbeat column, a worker loop started from the existing scheduler (so no new infrastructure), and every step written to be re-entered after a crash. This is a stepping stone toward plan item N2, not a rival to it.

## 4. Canonical model

### 4.1 Record envelope

```json
{
  "migrationId": "uuid",
  "source": { "system": "TALLY", "version": "7.0", "companyId": "src-co-1", "entityType": "SALES_INVOICE", "recordId": "SI/2024-25/0182" },
  "canonicalType": "sales_invoice",
  "canonicalVersion": 1,
  "originalRef": { "artifactId": "uuid", "locator": "xpath-or-row-or-offset" },
  "payload": { },
  "relationships": [ { "type": "customer", "sourceRecordId": "Arvind Fabrics" } ],
  "sourceHash": "sha256",
  "state": "extracted"
}
```

The canonical model is versioned (`canonicalVersion`); an old migration stays reproducible with the mapping and transform versions it ran under. Unknown or unsupported source fields stay in `payload.extra` and are never dropped.

### 4.2 Canonical entities and their Varchasv targets

| Canonical entity | Varchasv target | Entry point | State |
|---|---|---|---|
| company, branch | `companies`, `branches` | company service | setup, not imported |
| fiscal year | `fiscal_years` | onboarding / company | exists; must exist and be open for each source date |
| lookup lists (brand, season, fabric and so on) | `lookups` | lookups service | service exists |
| account group, account (ledger) | `account_groups`, `accounts` | `importTally`, accounts service | masters only today |
| bank account | `accounts` (cash or bank), `bank_profiles` | accounts, banking | partial |
| style, colour, size scale | `styles`, `colors`, `size_scales` | styles service | service exists |
| item, SKU, barcode, HSN | `items`, `item_barcodes`, `hsn_codes` | `importItems` | partial |
| price list | `price_lists`, `price_list_items` | price lists service | service exists |
| customer, supplier | `accounts` | `importParties` | partial (no multiple addresses or contacts) |
| employee, salary structure, leave opening | `employees`, `salary_structures`, `leave_openings` | HR services | service exists |
| opening balance (account) | `accounts.opening_balance` | importer | single figure only (gap G2) |
| opening stock | stock journal `opening` | `postStockJournal` | exists |
| voucher (receipt, payment, journal, contra) | `vouchers`, `voucher_lines`, `gl_entries` | `postVoucher` | idempotent; needs source number option (G1) |
| sales invoice, credit note | `sales_invoices`, `credit_notes` | `createSalesInvoice` | no source number or IRN (G1, G5) |
| purchase bill, debit note, goods receipt | `purchase_bills`, `purchase_returns`, `goods_receipts` | purchasing service | no source number (G1) |
| bill allocation | `bill_allocations` | billreceipts service | exists |
| counter bill | `pos_bills` | POS service | side effects heavy (G4) |
| stock movement | `stock_ledger` via documents and journals | never written directly | n/a |
| attachment | `files` | files service | exists |

Anything marked "needs" is a gap listed in section 9.

## 5. Staging tables [P]

All tables carry `tenant_id` with row level security and grants added in the same migration (the `rls.py` convention). Tables that record evidence are insert-only, enforced the same way as `gl_entries`.

```sql
migration_projects        id, tenant_id, name, mode, cutoff_date, status, sandbox_tenant_id, created_by, created_at
migration_sources         id, project_id, system, product_version, capability_manifest jsonb, company_ref
migration_artifacts       id, project_id, file_id -> files, kind, original_name, size, sha256, received_at   -- insert-only
migration_extract_runs    id, project_id, source_id, scope jsonb, started_at, finished_at, status, counts jsonb
migration_source_records  id, project_id, run_id, source_entity, source_record_id, canonical_type, canonical_version,
                          artifact_id, locator, payload jsonb, source_hash, disposition, disposition_reason, disposition_by
                          UNIQUE (project_id, source_entity, source_record_id, source_hash)               -- insert-only; dispositions in a child table
migration_dispositions    id, source_record_id, state, rule_id, reason, decided_by, decided_at              -- insert-only history
migration_mapping_profiles id, system, product_version, name, version, body jsonb, approved_by
migration_field_mappings  id, project_id, profile_id, source_field, target_field, transform, status
migration_entity_links    id, project_id, source_entity, source_record_id, target_entity, target_id, mapping_version,
                          source_hash, imported_at, last_verified_at
                          UNIQUE (project_id, source_entity, source_record_id)
migration_validation_results id, project_id, source_record_id, severity, code, message, blocking
migration_import_batches  id, project_id, stage, status, started_at, finished_at, counts jsonb, claimed_by, heartbeat_at
migration_import_items    id, batch_id, source_record_id, status, target_ref, error
migration_reconciliations id, project_id, run_at, scope, status
migration_reconciliation_lines id, reconciliation_id, measure, source_value, target_value, difference, tolerance, status, drill jsonb
migration_approvals       id, project_id, role, user_id, decision, note, at
migration_audit_events    id, project_id, actor, action, detail jsonb, at   -- also written to audit_log (hash chain)
```

Notes:

- The unique source identity prevents duplicates: two ledgers with the same name in two source companies stay two records; names are never a key.
- `source_hash` is over the canonical, key-sorted payload. A re-run that sees a changed hash for a known id reports a **change**, never overwrites silently.
- [F] Varchasv writes its own audit entries for what the migration does (an import is an action in Varchasv). Source history (who created the invoice in the old system and when) is stored as source evidence on the record and is **never** replayed as Varchasv audit events.

## 6. Connector contract [P]

```ts
interface MigrationConnector {
  id: string;                        // "tally", "gretail", "csv"
  getCapabilities(): Promise<MigrationCapabilities>;
  inspect(artifacts: ArtifactRef[]): Promise<SourceInspection>;                 // companies, years, branches, counts, completeness
  extract(scope: ExtractionScope): AsyncIterable<CanonicalRecord>;              // masters, then transactions, in dependency order
  extractAttachments(scope: ExtractionScope): AsyncIterable<SourceAttachment>;
  controlTotals(scope: ExtractionScope): Promise<SourceControlTotals>;          // totals the source itself reports
  validateSnapshot(artifacts: ArtifactRef[]): Promise<SourceValidation>;        // checksums, truncation, encoding
}
```

Capability manifest per vendor and version, shown to the customer **before** they start:

```
supportedFormats, supportedEntities, fullHistory, incrementalExport, attachments, originalIds,
billAllocations, stockBatches, serials, knownLimitations, adapterVersion
```

A connector is listed as available only when it has passed its fixture suite (section 14). **We do not advertise a G-Retail connector until we hold real export files.**

### 6.1 First connectors

| Connector | Input | Notes |
|---|---|---|
| Guided CSV and XLSX | Downloadable templates, header detection, per-column type check | Replaces and extends today's party and item CSV; adds vouchers, open bills, opening stock, employees |
| TallyPrime | XML, JSON or Excel exports of masters, vouchers, bill allocations, stock | Extends `parseTallyXml`; needs real voucher exports to fix the shape ([Q] D4) |
| G-Retail Extreme | SQL Server backup restored to a copy and read with SQL (read-only); spreadsheet exports as fallback | Design in `GRETAIL_ARCHIVE_FINDINGS.md`; needs a demo database backup ([Q] D3) |
| Generic SDK | Same interface | Later |

## 7. Mapping and transformation

A **mapping profile** (JSON, versioned, signed off) holds: source fields to canonical fields, entity relationships, account-group map, tax map (source tax ledger to GST head and rate), unit map with conversion factors, voucher-type and document-status maps, stock-valuation note, known exceptions.

Transform functions (deterministic, pure, unit-tested): `trim`, `normaliseGstin` (reuses `validateGstin`), `date(format)`, `decimal(places)` (exact decimal, no floats), `unitConvert(factor)`, `lookup(table)`, `signFromDrCr`, `splitName`, `padNumber`. No scripting language in v1.

Rules for matching:

- A record is **matched** to an existing Varchasv record only by source identity (the links table) or by a strong key (GSTIN plus state for a party; barcode for an SKU; HSN plus description is not strong).
- Similar names are **never** merged automatically. They go to a review queue showing both records side by side, with the decision remembered.
- Duplicate barcodes in the source are flagged, not renumbered.

A saved profile is reusable only when the new source reports the same product version and the same custom-field fingerprint; any difference opens a review instead of silent reuse.

## 8. Import pipeline

### 8.1 Stages and dependencies

| Stage | Data | Depends on |
|---|---|---|
| 1 | Company, branches, warehouses, fiscal years (all years the data touches) | tenant setup |
| 2 | Units, GST and HSN, lookup lists | 1 |
| 3 | Account groups, accounts, bank accounts | 1, 2 |
| 4 | Styles, colours, size scales, items, barcodes, price lists | 2 |
| 5 | Customers and suppliers | 3 |
| 6 | Employees, salary structures, leave openings | 1 |
| 7 | Opening balances and opening stock (modes 2 and 4) | 3 to 6 |
| 8 | Open or historical documents, vouchers | 3 to 7 |
| 9 | Bill allocations, credit notes against bills, reconciliation links | 8 |
| 10 | Attachments and links | 8 |

Order inside stage 8 follows document dependency: order, challan, invoice, credit note, receipt, allocation; order, goods receipt, bill, payment, allocation. A receipt is never imported before the bill it settles, and its allocation is imported with it, so a paid invoice cannot appear unpaid.

### 8.2 Idempotency and resumability

- Every source record has one `migration_entity_links` row once imported. A retry looks the link up first and returns the earlier result.
- Vouchers additionally pass a deterministic `clientId = sha256(projectId + sourceEntity + sourceRecordId)` so [F] `postVoucher`'s own duplicate check protects against a race.
- A **business document is one transaction**: header, lines, GL and stock effects commit together or not at all. Batches are sets of documents, never half a document.
- A failed batch re-runs only its failed items. Batch size is bounded (default 200 documents) so a transaction stays short.

### 8.3 Side-effect policy

On import the following **must not** happen. A `migrationContext` flag (set only by the migration entry point, requiring `special.importData`) is read by each:

| Effect | Where | Policy |
|---|---|---|
| Automatic customer messages (`autoEmit`: bill, delivery, repair, credit exception, reminders) | `services/comms.ts` | suppressed |
| E-invoice and e-way bill generation | GSP adapter calls | suppressed; stored source IRN and QR instead |
| Loyalty points, scheme counters, commission accrual | POS and commission services | **decision**: off for history, with an optional one-time recalculation ([Q] D7) |
| Number series advance | `nextNumber` | see 8.4 |
| `sync_changes` rows for 16 synced tables | triggers | fire normally; devices must do a full re-pull after cutover (G13) |
| Audit | `audit()` | on; actor is the migrating user, with `migration_id` in the detail |
| Closed or locked periods | `assertPeriodOpen` | stays enforced; open the needed periods first, then lock after sign-off |

### 8.4 Preserving source document numbers and dates

[F] Document services allocate numbers from the series and take no source number. [P] Add an optional, guarded `migration` argument to the document entry points: `{ sourceNumber, sourceDate, evidence }`. When present (and only with `special.importData` inside a migration job) the service uses the source number as the document's number, skips the series, and stores the evidence reference. After import, set the series so the next live number is higher than any imported number that matches the series pattern.

Limits to surface in the profile: GST allows 16 characters of letters, digits, `-` and `/` (`/settings/number-series` rule); a longer or differently formatted source number cannot be a valid Varchasv document number. Options per profile: keep the source number as a reference and give the document a new Varchasv number, or refuse. Decide per business ([Q] D6).

## 9. Gaps in the engine that block full fidelity

| ID | Gap | Why it matters | Proposed fix |
|---|---|---|---|
| G1 | Document services take no source number | historical invoice numbers would be renumbered | guarded `migration` argument (8.4) |
| G2 | Opening outstanding is one figure per account; bill-wise ageing needs due dates, which only invoices and bills carry | importing "₹25 lakh receivable" loses bills, due dates, ageing, follow-ups | option A: import open bills as opening documents (a new `opening_bill` document with number, date, due date, amount, party; account opening balance for that party set to 0 to avoid double counting). Option B: import full history for the open bills only. Decision needed ([Q] D5) |
| G3 | Stock value does not post to the ledger | cannot reconcile stock to a control account | reconcile stock value operationally (quantity and value from stock summary vs source) and record that the ledger comparison is not available; revisit with Q-12 |
| G4 | `autoEmit` and similar side effects have no off switch | importing history would message customers | `migrationContext` flag (8.3) |
| G5 | No place for source IRN, acknowledgement number and signed QR on a historical invoice | e-invoice evidence would be lost | add evidence columns (or a typed `source_evidence` row linked to the document) on sales invoice and credit note |
| G6 | [F] Books can start no earlier than 1 April 2024, the oldest year the payroll tax tables cover (`services/onboarding.ts` line 57); every source year also needs a fiscal-year row | history before April 2024 has nowhere to post; a business with older history can only archive it | confine posted history to FY 2024-25 onward and keep older years in the archive (mode 4), or lift the limit for migrated years with a documented reason ([Q] D8) |
| G7 | Files are in Postgres, import routes capped at 10 and 30 MB | large exports and backups | `ArtifactStore` and chunked upload (3.1) |
| G8 | Import is one request in one transaction | large jobs time out or hold locks | job table and worker loop (3.2) |
| G9 | Devices keep a sync cursor and horizon | after a bulk import they would pull far too much or miss data | after cutover, force every device to re-enrol or full-pull; document this in the cutover checklist |
| G10 | Customers and suppliers are accounts with one address | multiple addresses and contacts are common in G-Retail and Tally | extend party import to a contacts list only if the target model has a place (check before promising) |

## 10. Reconciliation

### 10.1 Levels

1. **Structural**: counts per entity (source records = imported + preserved-as-evidence + excluded + rejected + unresolved), required fields, references, duplicates, file checksums.
2. **Business**: totals per measure, below.
3. **Operational**: sample documents opened side by side by the owner (rehearsal sign-off).

### 10.2 Measures and where each comes from

| Measure | Source side | Varchasv side |
|---|---|---|
| Trial balance debit and credit totals, per account | source control totals | `GET /reports/trial-balance`, `reports/ledger` |
| Customer and supplier outstanding, per bill | source open bills | `outstanding()` in `services/returns.ts` (bill-wise via `bill_allocations`) |
| Cash and bank balances | source | `analytics` dashboard cash and bank figures |
| Stock quantity per SKU and warehouse | source | `stockSummary` |
| Stock value | source (and its valuation method) | `stockSummary` (G3: no ledger comparison) |
| Sales and purchase totals, taxable value, discounts, returns | source | `reports/sales-register`, purchase reports |
| GST tax by head and period | source | `GET /gst/gstr1`, `/gst/gstr3b` |
| Integrity | n/a | `/reports/integrity` (ten existing checks) must pass |
| Attachments | stored sha256 | `files.sha256` |

Amounts compare as exact decimals. A permitted rounding difference needs a recorded rule and tolerance; there is no default tolerance.

### 10.3 Dispositions (a record is always in exactly one)

`imported` · `mapped_to_existing` · `preserved_as_evidence` · `excluded_by_rule` (rule id and approver) · `rejected_awaiting_correction` · `unresolved_blocking`

Cutover is refused while any record is `rejected_awaiting_correction` or `unresolved_blocking`, or any reconciliation line is `exception` without an approved explanation. There is no "skipped" state in the schema (the enum has six values).

### 10.4 Drill-down

Every difference opens to the records that explain it: the invoice, allocation, credit note or rounding rule. A bare "₹2,000 short" is not an acceptable report.

## 11. Modes and the double-counting rule

| Mode | Brings in | Rule |
|---|---|---|
| 1 Masters only | masters | no balances |
| 2 Opening position | masters, balances, open bills (G2), opening stock, cash and bank | as of the cutoff date |
| 3 Full history | masters, all documents and vouchers in scope, allocations | **no** separate opening balances for anything the history already produces |
| 4 Hybrid | recent history as documents; older history kept as a searchable archive (artifacts plus an index); opening position at the cutoff | the cutoff date is explicit and stored on the project |

Accounting rule enforced by the engine, not by the operator: for any account, either its balance at the cutoff is produced by imported transactions or it is an opening balance, never both. The reconciliation compares the account's closing balance at the cutoff to the source and fails if it is double.

## 12. Lifecycle, rehearsal, cutover, rollback

### 12.1 Lifecycle

1. Source discovery and capability report.
2. Upload (chunked, checksummed) and snapshot validation.
3. Profile the data (counts, gaps, duplicates).
4. Choose mode and cutoff.
5. Auto-map; resolve exceptions.
6. Dry run on a throwaway copy of the staging data (no writes to any business).
7. **Rehearsal import into a sandbox business** (a separate tenant created for this project).
8. Reconcile; owner and accountant review sample documents; sign-off.
9. Freeze the source; extract the final delta (incremental if the connector supports it, otherwise a fresh full export compared by source id and hash).
10. **Production import**: the same project, same mapping versions, same deterministic ids, run against the production business.
11. Final reconciliation and sign-off by the required roles.
12. Post-cutover checks (first day: numbering, receipts, stock, devices re-pulled).

### 12.2 Rehearsal model

[F] A tenant is a business with its own data and row level security; two tenants cannot be merged. So "import into a test business, then activate it" does not work. [P] Rehearse in a sandbox tenant, then **re-run the identical, deterministic import** into production. The links table and fixed mapping versions make the second run reproducible; any difference between the runs is itself a reconciliation finding.

### 12.3 Rollback

[F] Ledgers are append-only; a posted voucher is cancelled by a reversal (lifecycle `posted -> cancelled`). Therefore:

- Before cutover, rollback is free: discard the sandbox, keep the staging data.
- After production import, rollback is a **visible, per-document cancellation batch** (it leaves cancelled documents and reversal entries, and consumes numbers). It is allowed only before any live transaction has been accepted, requires step-up and two approvers, and is recorded. This is why rehearsal accuracy is the real safeguard.
- The source ERP is never modified by us.

## 13. API and permissions [P]

Prefix `/migration`, all tenant-scoped and audited; existing `special.importData` is required for any write; cutover steps also require `settings.approve` and step-up (`POST /auth/step-up`); sign-offs reuse the `change_requests` approval pattern.

```
POST   /migration/projects                       create (mode, cutoff, source system)
GET    /migration/projects, /:id                 list, status, counts
POST   /migration/projects/:id/artifacts         begin chunked upload (returns upload id)
PUT    /migration/uploads/:uploadId/:n           chunk
POST   /migration/uploads/:uploadId/complete     verify sha256, register artifact
POST   /migration/projects/:id/inspect           run connector.inspect
POST   /migration/projects/:id/extract           queue extraction
GET    /migration/projects/:id/profile           counts, issues, coverage per entity
GET/PUT /migration/projects/:id/mapping          profile and overrides
GET    /migration/projects/:id/exceptions        review queue; POST resolve / exclude (with rule and reason)
POST   /migration/projects/:id/dry-run           validate, no writes
POST   /migration/projects/:id/rehearse          import to sandbox
POST   /migration/projects/:id/reconcile         run reconciliation; GET results and drill-down
POST   /migration/projects/:id/approve           role sign-off
POST   /migration/projects/:id/cutover           production import (step-up, two approvers)
POST   /migration/projects/:id/rollback          cancellation batch (guarded)
GET    /migration/projects/:id/audit
```

## 14. Screens (Migration Centre) [P]

Route `/settings/migration`; built on the shared `DataTable`, states and chart kit; desktop first, phone shows status and approvals only.

1. Choose the source (cards with capability manifests; unsupported items not shown as available).
2. Source company, years, branches, mode and cutoff.
3. Discovery and profiling (real counts).
4. Mapping workbench (suggested, manual, transform preview, save profile).
5. Exception workbench (fix one, fix many by rule, re-upload, exclude with reason and approval, export).
6. Reconciliation (side by side, drill-down).
7. Rehearsal (sandbox link, sample-document checklist).
8. Cutover (role sign-offs, checklist, final reconciliation).

The acceptance checklist is part of screen 8 and is a gate, not decoration: every box is backed by a query.

## 15. Testing

- **Fixtures per connector**: real exports with the customer's data removed, plus hand-built edge files (cancelled vouchers, partial receipts, duplicate barcodes, long numbers, unit mismatches, tax-inclusive lines).
- **Golden reconciliation**: each fixture has an expected reconciliation result in the repository; a connector change that alters it fails the build.
- **Idempotency tests**: running any stage twice changes nothing; killing a job mid-batch and resuming gives the same final state.
- **Property tests**: sum of imported voucher lines balances per voucher; source record count equals the sum of dispositions.
- **Side-effect tests**: an import produces no messages, no GSP calls and no commission or loyalty rows (unless chosen).
- **Scale test**: agree a target ([Q] D9), then measure; do not promise volumes before measuring.

## 16. Phases

| Phase | Deliverable | Exit criterion | Size |
|---|---|---|---|
| M1 | Projects, artifact store with chunked upload, source records and dispositions, links table, migration audit, job runner | a CSV set can be uploaded, parsed into canonical records and every record has a disposition | M |
| M2 | Canonical schema, mapping profiles, transform library, exception workbench | exceptions can be fixed or excluded with rules, and re-run is idempotent | L |
| M3 | Guided CSV and XLSX templates; migration entry points with source numbers (G1), side-effect flag (G4) | a spreadsheet customer migrates masters and open documents into a sandbox | M |
| M4 | Opening position: bill-wise outstanding (G2), opening stock, cash and bank; reconciliation engine and report | trial balance, bill-wise AR/AP and stock reconcile exactly on fixtures | L |
| M5 | Full TallyPrime vouchers and allocations | a real Tally company reconciles exactly | L, needs samples (D4) |
| M6 | G-Retail adapter | a real G-Retail customer reconciles exactly | L, **blocked** on samples (D3) |
| M7 | Incremental delta, hybrid archive, SDK, rollback batch | delta import reconciles; archive searchable | L |

First release target: **M1 to M4 with the CSV connector**, then Tally.

## 17. Open decisions

| ID | Question |
|---|---|
| D1 | Is the Cloudflare object store (R2) a hard requirement for artifacts, or is Postgres acceptable for the first release? (discovery Q-03) |
| D2 | Which roles must sign off a cutover (owner, accountant, inventory, HR)? |
| D3 | **Partly answered** by `GRETAIL_ARCHIVE_FINDINGS.md`: G-Retail runs on Microsoft SQL Server and its report files reveal the table layout. Still needed: a SQL Server backup of the G-Retail demo database (no real customer data), and the G-Retail and SQL Server versions |
| D4 | Can you provide a real TallyPrime company export including vouchers and bill allocations (and the Tally version)? Does G-Retail offer "export to Tally"? |
| D5 | For bill-wise opening outstanding (G2): a new opening-bill document, or full history for open bills only? |
| D6 | Source numbers longer than 16 characters or in other formats: keep as reference with a new Varchasv number, or refuse? |
| D7 | Loyalty points, scheme counters and commissions for history: off, or one-time recalculation? |
| D8 | How far back can history go (books start date, fiscal years before it)? |
| D9 | Target volumes (documents per business, files, total size) for the scale test |
| D10 | Is the customer's old ERP data exposure acceptable in a shared tenant database during rehearsal, or must rehearsal use an isolated database? |

## 18. Where this departs from the proposal that prompted it

The proposal is sound in structure and its principles are kept (source preservation, canonical layer, reconciliation before cutover, never "silently skipped"). It assumed things this codebase does not yet provide:

1. **"Reuse the existing domain services"** is right, but those services cannot yet accept a source document number, historical IRN evidence or bill-wise opening items (G1, G2, G5). Those are changes to existing services and must be built and tested, not assumed.
2. **R2 for artifacts** is not available today; files are in Postgres (section 3.1), behind an interface so R2 can replace it.
3. **"Import into a test company, then activate it"** does not work with tenants; the model here is rehearse in a sandbox tenant, then re-run deterministically in production (12.2).
4. **`migration_origin` columns on target records** would touch dozens of tables, including insert-only ones. The links table is the source of truth for origin; at most the voucher gets an origin marker.
5. **Rollback** after production import is a cancellation batch, not a delete, because ledgers are append-only (12.3).
6. **Inventory-to-ledger reconciliation** is not possible while stock value is not posted to the ledger (G3).
7. **Connector claims**: the proposal lists many ERPs. Only CSV and Tally can be committed to now; G-Retail has no sample; everything else waits for real files.
