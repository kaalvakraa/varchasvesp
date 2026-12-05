# Phase E and F implementation spec

Scope: every feature in Phase E (WhatsApp and AI) and Phase F (F1 future pipeline, F2 completion pipeline) from `docs/feature-delivery-A-F.md`, with, for each feature: what it is, how to implement it, how it will be implemented in this codebase, how its implementation is checked, how correctness is assessed, and the guardrails that make it fail onto a safe rail, self heal, and return the user facing path to working in about one second.

This document is a build plan, not a claim of completion. Nothing here is marked done. English only, per the owner's standing instruction. Every F item is mapped to `docs/apparel-plan.md` and `docs/product-status-inventory.md` before it is built.

## 0. How to read this

Each feature uses the same six headings:

1. What: the behaviour in plain terms.
2. Implement: the design, data, API and UI the feature needs.
3. How I will implement: the concrete steps in this repository, naming the files and modules touched or added.
4. Check: the tests and runs that prove it works, each reproducible.
5. Assess: the acceptance criteria (definition of done) that decide whether it is correct.
6. Guardrails: the failure modes, the rail each one falls onto, how it self heals, and the recovery budget.

The cross cutting machinery (adapters, the transactional outbox, the resilience kernel, degraded mode, the test harness, the definition of done) is defined once in Part 1 and referenced by every feature, so each entry stays short.

## 1. Cross cutting foundations

Every Phase E and F feature reuses these. They are built first, because the self healing guarantees depend on them.

### 1.1 Provider neutral adapter contract

The repository already does this for messaging: `apps/api/src/integrations/messaging.ts` defines a `Messenger` interface with two implementations, `WhatsAppCloud` (Meta WhatsApp Cloud API) and `DemoMessenger` (records the message and reports it sent). The module picks the real one when `WHATSAPP_TOKEN` and `WHATSAPP_PHONE_ID` are set, and the demo one otherwise. The assistant in `apps/api/src/services/assistant.ts` does the same for AI: Claude when `ANTHROPIC_API_KEY` is set, a built in rule engine otherwise.

Rule for every external capability in Phase E and F: define a narrow interface, ship a real adapter and a working offline adapter behind the same interface, and select by environment. The core ERP must stay fully usable with every real adapter absent. This is both the test seam and the first rail: when a provider is missing or down, the offline adapter answers, so the feature degrades instead of failing.

New adapter interfaces to add, each alongside `messaging.ts` in `apps/api/src/integrations/`:

- `Transcriber` (voice to text): a browser Web Speech adapter (no server cost, runs in `apps/web`), an optional server adapter (pluggable), and an offline adapter that returns "transcription unavailable, please type".
- `Ocr` (image to text for handwritten order lists, challans, bills): a server adapter (pluggable, for example a vision model behind a key), and an offline adapter that returns the raw image for manual keying.
- `Carrier` (F1 shipping): one interface, per carrier adapters, a manual adapter that records a tracking number typed by a human.
- `Marketplace` and `Storefront` (F1 Shopify, WooCommerce, marketplaces): one interface per concern (catalogue push, order pull, settlement pull), with a file import adapter as the offline fallback.

### 1.2 Transactional outbox and delivery worker

Problem: a side effect (send a WhatsApp message, call a carrier) must happen exactly in step with a committed business change, and must survive a crash or a provider outage.

Design: the transactional outbox. When a business action needs an external side effect, it writes a row to an outbox table inside the same database transaction as the business change. A background worker drains the outbox, performs the side effect through the resilience kernel (1.3), records the outcome, retries failures with backoff, and dead letters after a cap. This gives at least once delivery, automatic recovery after an outage, and idempotency through the provider message id.

Data (new migration, next free number after 0199, with row level security scoped by tenant like every table):

- `comm_outbox`: id, tenant_id, category (maps to consent, 1.3), to, template_name, params jsonb, body, dedup_key (unique per tenant), state (pending, sending, sent, failed, dead), attempts, next_attempt_at, last_error, provider_message_id, created_at, sent_at. The repository already has `messages`, `message_templates`, inbound_messages (migration 0179) and comm_delivery_claims (0186); `comm_outbox` is the send side queue that feeds `messages`.
- `outbox_cursor` or a `SELECT ... FOR UPDATE SKIP LOCKED` claim pattern so several workers never take the same row.

How I will implement:

- Add `apps/api/src/services/outbox.ts` with `enqueue(tx, {tenant, category, to, template, params, body, dedupKey})`, called inside existing service transactions (for example when an invoice is finalised and a reminder is due). Enqueue is pure database work, so it inherits the transaction and the existing idempotency.
- Add `apps/api/src/workers/outbox-worker.ts`: a loop that claims due rows with `FOR UPDATE SKIP LOCKED`, sends through the resilience kernel wrapping the selected `Messenger`, writes `sent` with `provider_message_id` or schedules the next attempt. The reference repository `graphile worker` (already cloned under `reference/`) is the model; a thin custom loop on Postgres is enough at current scale and keeps the dependency surface small. The worker runs in the API process in the single machine demo and as its own process on a server; both are the same code.
- Dedup: `dedup_key` unique per tenant means re enqueuing the same intent (a retry of the business action) is a no op, so nothing is sent twice.

### 1.3 Resilience kernel (the rails and the self healing)

Add `apps/api/src/lib/resilience.ts`, a small dependency free library used to wrap every external call and every fault prone computation. It provides:

- `withTimeout(fn, ms)`: aborts a call that overruns, using `AbortSignal.timeout`, already used in `messaging.ts` (20s) and `assistant.ts` (60s). Timeouts are per capability, short for interactive paths.
- `retry(fn, {tries, baseMs, capMs, jitter})`: exponential backoff with full jitter, only for errors marked retryable (network, 429, 503, 529), never for validation or permission errors.
- `CircuitBreaker` per named dependency: states closed, open, half open. It opens after a threshold of consecutive failures or a failure rate over a short rolling window. While open it fails fast (returns in microseconds, it never waits on a dead dependency), so the caller drops to its fallback at once. After a cooldown it goes half open and lets one trial through; a success closes it, a failure reopens it.
- `bulkhead(name, maxConcurrent)`: caps concurrent calls to one dependency so a slow dependency cannot exhaust the connection pool or the event loop.
- `fallback(primary, secondary)`: runs primary through the breaker and, on fast fail or error, runs secondary (the offline adapter, a cache, or a queue write).

The one second guarantee, stated honestly in tiers, because it cannot mean the same thing for an in process blip and a provider outage:

- Tier A, in process and transient faults (a momentary database contention, one failed pure computation, a brief event loop stall): detect and recover within one second. The retry backoff is capped so the total in path retry budget stays under one second, and the breaker cooldown for these is one second, so the next request self heals.
- Tier B, external provider faults (WhatsApp, a carrier, a vision model, the Claude API): the provider's own recovery cannot be forced. What recovers in under one second is the user facing path, not the provider. The breaker fails fast and the feature drops to its rail at once (queue the message, serve cached availability, answer with the built in assistant), so the person is never left waiting and the core ERP stays responsive. Full external function returns automatically when the provider does, through the half open probe and the outbox drain. This boundary is stated in each feature's Guardrails so no one reads a false promise into it.

Rails (safe degraded behaviour) are defined per feature. The pattern already exists in the code: `DemoMessenger` is the messaging rail, `demoAnswer` is the assistant rail. The kernel makes the drop automatic and fast instead of manual.

### 1.4 Degraded mode doctrine ("drops on the rails")

- Every feature has a declared rail: the behaviour when its provider or a dependency is unavailable. The rail is always safe (it never posts wrong data, never double sends, never blocks the core ERP) and is usually one of: queue and show pending, serve last known good from cache, fall back to the offline adapter, or show a clear "type it instead" path.
- A tiny `feature_health` registry in memory (and a `GET /health/features` endpoint) records each dependency's breaker state. When a breaker is open the UI shows a quiet banner ("messages are queued, sending will resume automatically") rather than an error. When it closes the banner clears. This is the visible side of self healing.
- Nothing in degraded mode requires a human to restart anything. Recovery is automatic: the half open probe closes the breaker, the outbox worker drains the backlog.

### 1.5 Verification harness (how Check works everywhere)

Reusing the repository's existing conventions:

- Domain unit tests in `packages/domain` for pure logic (deterministic, no database).
- Golden tests for any generated artefact (a message body, a draft order, a digest) so the exact output is pinned and a change is visible in review.
- API integration tests with `apps/api/test/helpers.ts` `testApp`, which builds the real Fastify app on the dev Postgres and injects requests as a signed in user; this is how `/auth/demo` and the GST suite are tested.
- Fault injection tests, new and specific to this work: a fake adapter that throws, times out, or returns 429 on demand, asserting that the breaker opens, the rail serves, the half open probe closes it, and the degraded path returns within its latency budget. These tests are what prove the guardrails, not just the happy path.
- End to end smoke in the browser preview (`preview_start`, then read the page and the console) for anything a person sees.
- Load test through `apps/api/scripts/load-test.ts` for throughput sensitive paths (the outbox worker, availability replies).

Every Check entry below names which of these apply. A fix is never called done until its failing case has been reproduced first and then seen to pass, per the project's QA standard.

### 1.6 Definition of done (how Assess works everywhere)

A feature is correct only when all of these hold, and each feature adds its own specific criteria:

- Behaviour: the acceptance criteria in its Assess entry are met and demonstrated on the demo business.
- Tests: unit, golden, integration and fault injection tests pass, and the full API suite and the five workspace typechecks and the production build stay green.
- Permissions and tenancy: every new route is permission gated and row level security scoped; a cross tenant test proves isolation.
- Resilience SLO: with the provider forced down, the rail serves, the core ERP stays usable, the user path responds within budget (Tier A under one second, Tier B fast fail plus rail under one second), and recovery is automatic when the provider returns, shown by a fault injection test.
- Honesty: limits are written on the screen and in the doc where a figure is a plan, an estimate, or an allocation, matching how Phase D features already disclose their assumptions.

## 2. Phase E, WhatsApp and AI

Phase E continues the provider neutral messaging and assistant work. Credentials and opt in are required for live messages. The Mulltiply adapter stays dependent on their API answers. The core ERP must remain usable with no provider.

### E1. Messaging adapter and provider registry

What: one send path for all outbound messages, with the live provider (Meta WhatsApp Cloud) or the offline demo provider chosen by environment, extensible to more channels (SMS, email already via `mailer.ts`).

Implement: keep the `Messenger` interface in `integrations/messaging.ts`; add a registry so a tenant or a message category can select a channel; normalise phone numbers and template language.

How I will implement: extend `messaging.ts` with a `resolveMessenger(tenant, category)` that returns the configured channel, defaulting to the current env choice; wrap the returned adapter with the resilience kernel (breaker named `whatsapp`, 20s timeout, bulkhead). No business logic changes; callers keep calling `send`.

Check: unit tests for number normalisation and template versus text selection (the existing payload shape test extended); fault injection test that a 131047 error maps to `outside_24h_window` and a 5xx opens the breaker.

Assess: a message sends through the live adapter against a Meta test number, and through the demo adapter with no token, with identical call sites.

Guardrails: provider down or token missing drops to `DemoMessenger` (Tier B), the send still enqueues to the outbox so nothing is lost, breaker fast fails after the threshold, half open probe restores live sending automatically; budget: user path returns immediately because sending is asynchronous through the outbox.

### E2. Event outbox and delivery worker

What: reliable, exactly in step, at least once delivery of every message, surviving crashes and provider outages.

Implement and How I will implement: as in 1.2. `comm_outbox` table and migration; `services/outbox.ts` `enqueue`; `workers/outbox-worker.ts` drain loop with `SKIP LOCKED`, backoff, dead letter, dedup.

Check: integration test that enqueuing inside a rolled back transaction leaves no row (atomicity); that a forced provider failure retries and eventually dead letters; that a duplicate `dedup_key` sends once; a load test that the worker clears a backlog at target rate.

Assess: kill the worker mid send and restart it; every pending message is delivered once, none twice, order within a conversation preserved.

Guardrails: worker crash is recovered by restart because state lives in the table, not memory (Tier A, under one second to resume claiming rows); a poisoned row dead letters instead of blocking the queue; provider outage holds rows `pending` and drains automatically on recovery.

### E3. Consent registry per message category

What: a per customer, per category opt in record; no promotional or proactive message sends without consent, and the 24 hour service window rule is honoured.

Implement: `message_consents` table (tenant, party, category, state, source, timestamp); categories such as order_update, payment_reminder, promotion, support. Every enqueue checks consent for its category first.

How I will implement: add the table and a `consent.ts` service with `may(tenant, party, category)`; `outbox.enqueue` refuses and records a skipped reason when consent is absent; inbound messages (migration 0179) that say STOP flip consent off.

Check: integration tests that a promotion to a non consenting party is refused and audited; that STOP revokes; that an order update inside the service window is allowed.

Assess: no category sends without a stored consent of that category; revocation takes effect on the next enqueue.

Guardrails: if the consent store is briefly unreadable the enqueue fails closed (does not send) and queues a retry (Tier A), so a fault never causes an unconsented send; this is the one place the rail is "do nothing", by design.

### E4. Message templates and approval mapping

What: named, versioned templates mapped to Meta approved template names and languages, so conversations can be started outside the 24 hour window.

Implement: the existing `message_templates` table plus a provider name and language per template; a render step that fills parameters.

How I will implement: extend `message_templates` with provider_name, language, params schema; a `renderTemplate(name, params, locale)` in domain returning the body and the provider template descriptor used by `messaging.ts`.

Check: golden tests on rendered bodies for each template and locale; a validation test that a template with a missing parameter is refused before send.

Assess: every outbound category has a template that renders deterministically and matches an approved provider template when live.

Guardrails: an unknown or unapproved template name fails fast at enqueue (not at send), so the error is caught in the app, not swallowed by the provider; rail is to fall back to a plain text body inside the service window when a template is unavailable.

### E5. Promise lookup by variant and date

What: answer "can I promise this style, colour, size by this date", from stock on hand, held, reserved and incoming.

Implement: a read model over availability (the repository already has `services/availability.ts` and `packages/domain/availability.ts`, and migration 0152 availability_promises) exposed as an assistant tool and a message intent.

How I will implement: add a `promise_lookup` tool to `assistant.ts` TOOLS (permission `inventory.view`) that calls the existing availability service; reuse it from the inbound message handler.

Check: domain tests on the availability maths; integration test that the tool returns the same numbers as the availability screen.

Assess: a promise answer matches the availability report for the same variant and date to the piece.

Guardrails: availability computation is in process; on a transient failure it retries within the Tier A budget; if the read model is stale it labels the answer "as of last sync" rather than guessing.

### E6. Price and credit checks

What: answer "what is the price for this customer" and "is this customer within credit", read only.

Implement: price from the customer's price list and scheme; credit from outstanding and the credit limit (the assistant already has `outstanding`).

How I will implement: add `price_check` and `credit_check` tools reusing pricing and `services/returns.ts outstanding`; expose both to the inbound handler.

Check: integration tests against seeded customers with a limit and open bills; golden on the phrasing.

Assess: the credit answer equals the order screen's credit exposure for the same customer.

Guardrails: read only, so the rail is simply to answer from the last committed figures; no self healing concern beyond Tier A retry.

### E7. Draft order from structured lines

What: turn a set of recognised lines (style, colour, size, quantity) into a draft sales order for human confirmation, never a posted order.

Implement: a parser from structured lines to order lines, validated against the catalogue, producing a draft that a person approves in the order screen.

How I will implement: add `services/order-intake.ts` with `draftFromLines(tx, lines)` returning a draft and a list of unmatched lines; it writes a draft order (existing order model) in `draft` state only, never confirmed.

Check: domain tests on matching (exact, synonym, unmatched); integration test that a draft never posts stock or accounting.

Assess: a drafted order appears for approval with every recognised line and a clear list of what did not match; approval is a separate human step.

Guardrails: ambiguous or unmatched lines fall to the rail of "needs review" rather than a wrong match; nothing posts without human confirmation, so a parser error cannot create bad books.

### E8. Order intake from text

What: a customer's free text message becomes recognised lines feeding E7.

Implement: a deterministic extractor first (quantities, known style and colour and size words), with the assistant as an optional enhancer when a key is present.

How I will implement: `order-intake.ts` `linesFromText(text, catalogue)` using the catalogue vocabulary; when Claude is configured it may re rank ambiguous matches, but the deterministic path always runs and is the source of truth.

Check: golden tests over a fixture of real style messages; a test that the deterministic path alone produces a usable draft with no AI.

Assess: a representative set of messages produces correct drafts with the AI off; AI on only improves ambiguous cases.

Guardrails: AI off is the rail and the default correctness bar, so an AI outage changes nothing about whether orders can be taken; Tier B fast fail to the deterministic extractor.

### E9. Order intake from voice

What: a voice note becomes text, then E8.

Implement: the `Transcriber` adapter (1.1), browser Web Speech in `apps/web` as the free default, a pluggable server transcriber, an offline rail that asks the person to type.

How I will implement: add the `Transcriber` interface and the browser adapter in `apps/web`; the server receives text, not audio, so the server path is unchanged and provider neutral.

Check: a web e2e that a spoken phrase reaches the draft; a test that with no transcriber the UI offers typing.

Assess: a voice note in a supported browser produces the same draft as the equivalent text.

Guardrails: no transcriber drops to the type it rail immediately; transcription is never trusted for posting, only for drafting.

### E10. Order intake from photo and handwritten lists

What: a photo of a handwritten order becomes recognised lines, then E7.

Implement: the `Ocr` adapter (1.1), pluggable server vision adapter, offline rail that keeps the image and asks for manual keying.

How I will implement: add the `Ocr` interface; the handler stores the image, calls OCR through the kernel, feeds the text to `linesFromText`; low confidence lines are marked for review.

Check: golden over a fixture of sample images with known contents; a test that OCR off keeps the image and opens manual keying.

Assess: a clear handwritten list produces a draft with a visible confidence per line; nothing posts without review.

Guardrails: OCR provider down drops to manual keying (Tier B, user path immediate); low confidence never auto confirms.

### E11. Availability replies with ETA and substitutes

What: an inbound availability question is answered with on hand, a promised ETA for incoming, and substitute suggestions.

Implement: reuse E5 plus incoming purchase order dates and a substitute rule (same style, near size or colour).

How I will implement: `availability.ts` gains `replyFor(variant, date)` returning on hand, ETA, and ranked substitutes; the inbound handler formats it through a template (E4).

Check: integration tests on ETA from seeded purchase orders; golden on the reply text and the substitute ranking.

Assess: the reply's numbers match the availability screen and the ETA matches the purchase order due date.

Guardrails: missing incoming data yields "no confirmed ETA" rather than a guess; the substitute list is empty rather than wrong when no rule matches.

### E12. Dispatch and proof of delivery messages with discrepancy capture

What: send dispatch and delivery messages, and capture short or damaged goods from a reply photo (the repository has comm_delivery_claims, migration 0186).

Implement: outbound dispatch and POD templates; an inbound photo path that opens a delivery claim.

How I will implement: enqueue dispatch and POD through the outbox on the existing dispatch events; an inbound handler that attaches a photo to a `comm_delivery_claims` row and routes it to the claims queue.

Check: integration test that a dispatch event enqueues one message; that an inbound photo creates exactly one claim; a cross tenant isolation test.

Assess: a dispatch produces a delivered message and a reply photo lands as a claim with owner and deadline.

Guardrails: provider down queues the outbound and holds the inbound webhook payload for reprocessing (inbound_messages, migration 0179), so no delivery event is lost; Tier B.

### E13. Reminders, collection priority, promise to pay

What: due date reminders, a collection priority list, and capturing a promise to pay from a reply.

Implement: a scheduled scan of outstanding that enqueues reminders (consent gated), a priority score, and an inbound parser for "will pay on" replies.

How I will implement: a daily job (same worker infrastructure) that reads `outstanding`, enqueues reminders through the outbox, and writes promise to pay rows (reuse `promises`); priority is a pure domain function over amount, age and promise history.

Check: integration test that reminders respect consent and the service window; golden on the priority ordering; a test that "will pay Friday" records a dated promise.

Assess: the collection list orders by the documented score and reminders only go to consenting parties.

Guardrails: the scan is idempotent per day through `dedup_key`, so a re run never double reminds; a scan failure retries within Tier A and cannot send duplicates.

### E14. Read only balance questions

What: a customer can ask their own balance and recent bills by message, read only.

Implement: an inbound intent that verifies the sender's number against a party and returns that party's balance only.

How I will implement: a handler that resolves the sender to a single party (reuse `find_party`), refuses if ambiguous, and replies with the balance; never exposes another party's data.

Check: integration tests that a known number gets only its own balance; that an unknown or shared number is refused.

Assess: a customer sees only their own figures; no cross party leak in a dedicated test.

Guardrails: identity ambiguity fails closed (no data) rather than guessing; read only, so the rail is to answer from committed figures.

### E15. Supplier messages and reading supplier documents

What: send purchase order, confirmation and shortage messages to suppliers, and read supplier challans and bills from a photo or file into draft purchase documents.

Implement: outbound supplier templates; inbound document reading (OCR, E10) producing a draft goods receipt or purchase bill for human match.

How I will implement: enqueue supplier messages on purchase events; a document handler that drafts a receipt or bill and routes it to the three way match queue, never posting.

Check: integration test that a PO event enqueues a supplier message; that a supplier bill image drafts a bill with its lines for matching.

Assess: supplier messages send and a readable supplier bill becomes a draft that a buyer matches; nothing posts automatically.

Guardrails: OCR down drops to manual keying; a draft never posts without the match step, so a read error cannot create a wrong liability.

### E16. Owner digest and approvals by reply

What: a periodic owner digest (sales, cash, outstanding, alerts) and the ability to approve pending items by reply.

Implement: a digest builder reusing the assistant's `business_overview`, sent on a schedule; an inbound approval path with step up verification for anything that changes money or stock.

How I will implement: a scheduled digest enqueued through the outbox; an approval handler that requires a one time code (not a plain reply) for money or stock actions, reusing the step up pattern in `routes/auth.ts`; read only approvals (for example acknowledging a report) need no step up.

Check: golden on the digest; integration test that a money approval by plain reply is refused without step up; that a verified approval posts through the normal service with its audit entry.

Assess: the digest matches the dashboard; no state changing approval happens without verification.

Guardrails: approvals fail closed without verification; a digest send failure retries through the outbox and never blocks the books.

### E17. Plain language margin explanations

What: the assistant explains a margin figure in words, labelling actual, allocated and estimated parts, consistent with the Phase D profitability waterfall.

Implement: a read tool over the profitability report that returns the components and their basis labels, which the assistant phrases.

How I will implement: add a `margin_explain` tool reusing the D7 profitability service, returning labelled components; the assistant (Claude or the built in engine) renders the sentence.

Check: integration test that the components equal the profitability report; golden on the built in phrasing.

Assess: the explanation's numbers tie back to the report and every estimated or allocated figure is named as such.

Guardrails: AI off uses the built in phrasing (the rail), so explanations survive an AI outage; numbers always come from the report, never from the model.

### E18. Mulltiply adapter

What: connect to Mulltiply once their integration documents answer whether a custom ERP can be connected.

Implement: a `Mulltiply` adapter behind the same messaging or sync interface, built to their contract when it arrives.

How I will implement: stub the interface now; implement against their API when the contract is known; until then the rail is the demo adapter, and the status stays blocked, as recorded in the plan.

Check: when built, contract tests against their sandbox; fault injection for their outage.

Assess: deferred until their API answers; not claimed.

Guardrails: absent provider is the default demo adapter; no core function depends on Mulltiply.

### E19. The business assistant itself

What: the read only question and answer assistant already in `services/assistant.ts`, extended with the new tools above, provider neutral.

Implement: keep the tool based design; Claude when `ANTHROPIC_API_KEY` is set, the built in `demoAnswer` otherwise; every tool permission gated and run in the tenant transaction.

How I will implement: register E5, E6, E11 and E17 tools; keep the 6 turn tool loop and the 60s timeout; the built in engine gains matching intents so the common questions work with no key.

Check: integration tests per tool; a test that every question type answerable by Claude is also answered by the built in engine for the common cases; a test that a tool error returns a safe message, not a stack trace (already handled by the try catch in `ask`).

Assess: the assistant answers the documented question set with the AI off, and only improves phrasing and ambiguous routing with it on.

Guardrails: Claude 429 or 529 maps to `assistant_busy` and drops to the built in engine (Tier B, user path under one second); a tool failure is caught and reported as "tool failed" without breaking the turn; read only, so no action can corrupt data.

## 3. Phase F1, future pipeline

F1 is the separately scoped future backlog: fulfilment sourcing, returns, carriers, buyer and supplier portals, marketplace settlements, Shopify and WooCommerce, customer 360, franchises, API and webhooks, ops, SaaS billing, workflows, merchandising and season and OTB and markdown, forecasting and AI, manufacturing and factory depth, traceability. Each is a cluster; each maps to `apparel-plan.md` before build. The six headings apply at the cluster level, with representative sub items.

### F1.1 Fulfilment sourcing

What: decide which location or supplier fulfils each order line by cost, stock and lead time.

Implement: a sourcing rule engine over availability and lead time producing an allocation per line.

How I will implement: a pure `services/sourcing.ts` scoring function over the availability read model and supplier lead time profiles; it proposes, a human confirms.

Check: domain tests on the scoring; integration against seeded multi location stock.

Assess: proposed sources respect stock and lead time and are explainable per line.

Guardrails: missing data falls to "source manually"; the engine proposes, never auto commits, so a rule error cannot misship.

### F1.2 Returns (RMA)

What: a returns authorisation flow with inspection, restock, hold or write off.

Implement: an RMA document, inspection outcomes, and the resulting stock and credit postings through existing services.

How I will implement: `services/returns-rma.ts` creating an RMA, routing to inspection, posting restock or write off through the existing inventory and accounting services (never a new posting path), with approval for write offs.

Check: integration tests per outcome tie to stock and ledger; a cross tenant test.

Assess: each outcome posts correctly and reconciles with stock and the customer ledger.

Guardrails: a failed posting rolls back the whole RMA transaction (atomic), so a return never half posts; write offs need approval.

### F1.3 Carriers and shipping

What: book shipments and track them through carrier integrations.

Implement: the `Carrier` adapter (1.1), per carrier adapters, a manual adapter that records a human typed tracking number.

How I will implement: `integrations/carrier.ts` with the interface and a manual adapter first; real carriers added one at a time behind the kernel.

Check: contract tests per carrier against their sandbox; fault injection for a carrier outage; a test that the manual adapter always works.

Assess: a shipment books and tracks live, and the manual adapter records tracking with no integration.

Guardrails: carrier down drops to manual tracking (Tier B); booking goes through the outbox so a retry never double books (dedup_key on the shipment).

### F1.4 Buyer and supplier portals

What: external web access for buyers (orders, availability) and suppliers (purchase orders, confirmations).

Implement: scoped external roles over existing data, reusing the auth system with a restricted permission set.

How I will implement: new tenant scoped external roles and a portal route group in `apps/web`, reusing sessions and row level security; no new auth path, so the compliance work stands.

Check: integration tests that a portal user sees only their own orders; penetration style tests for scope escape.

Assess: a buyer sees only their orders, a supplier only their purchase orders, proven by isolation tests.

Guardrails: portal auth reuses the hardened core; a portal fault degrades to read only rather than exposing more; rate limited per the existing limiter.

### F1.5 Marketplace settlements

What: reconcile marketplace payouts against orders and fees.

Implement: a settlement importer and a reconciliation into the shared reconciliation workbench (F2).

How I will implement: a `Marketplace` settlement adapter with a file import rail; settlements feed the reconciliation engine, not a new one.

Check: golden on parsing a settlement file; integration that fees and payouts reconcile to orders.

Assess: a settlement file reconciles to orders with a clear exception list.

Guardrails: unknown lines go to an exception queue, never auto posted; a parser fault fails the import cleanly with the file retained.

### F1.6 Shopify and WooCommerce

What: push catalogue and pull orders from storefronts.

Implement: the `Storefront` adapter per platform, with a file or manual rail.

How I will implement: `integrations/storefront.ts` per platform behind the kernel; catalogue push and order pull are idempotent through external ids.

Check: contract tests against each platform sandbox; a test that a re pulled order does not duplicate.

Assess: orders pull once and catalogue pushes match; isolation per tenant.

Guardrails: storefront down holds sync and resumes automatically; external id dedup prevents duplicate orders.

### F1.7 Customer 360

What: one view of a customer across orders, balance, promises, messages and claims.

Implement: a read aggregation over existing tables, no new source of truth.

How I will implement: a `services/customer360.ts` read composition; purely additive.

Check: integration that each panel equals its source report.

Assess: every figure ties to its underlying report.

Guardrails: a slow panel loads independently and shows "unavailable" rather than blocking the page; read only.

### F1.8 Franchises

What: multi entity grouping with shared masters and separate books.

Implement: a franchise grouping over tenants with controlled master sharing.

How I will implement: a grouping model and scoped master replication, reusing row level security; designed carefully because it crosses tenants, so it ships last in F1 with a dedicated isolation review.

Check: isolation tests that books never mix; that shared masters propagate under control.

Assess: separate books, controlled shared masters, proven isolation.

Guardrails: any cross entity operation is explicit and audited; a sharing fault fails closed to no sharing.

### F1.9 Public API and webhooks

What: an external API and outbound webhooks for integrators.

Implement: a versioned API surface with keys and scopes, and a webhook sender reusing the outbox.

How I will implement: an API key model with scopes; webhooks are outbox categories, so they inherit retry, dedup and dead letter.

Check: contract tests on the API; a test that a webhook retries and signs its payload.

Assess: documented endpoints behave, webhooks deliver at least once with signatures.

Guardrails: a failing subscriber dead letters without blocking others; keys are scoped and revocable; rate limited.

### F1.10 Ops and observability

What: operator tooling: health, metrics, background job visibility, tenant admin.

Implement: `GET /health/features` (1.4), a jobs view over the outbox and queues, and structured logs.

How I will implement: surface the breaker registry and outbox state; a small internal admin page.

Check: a test that the health endpoint reflects a forced breaker open; that the jobs view shows a stuck row.

Assess: an operator can see every dependency's state and every stuck job.

Guardrails: this is the self healing dashboard; it is read mostly and cannot itself change books.

### F1.11 SaaS billing

What: subscription billing for the ERP itself.

Implement: a billing adapter (provider of record) with plans, usage and invoices.

How I will implement: a billing integration behind the kernel; dunning through the outbox.

Check: contract tests against the provider sandbox; a test that a failed charge dunns, not disables, immediately.

Assess: plans, invoices and dunning behave against the sandbox.

Guardrails: a billing outage never locks a tenant out of their data; failures retry and alert.

### F1.12 Workflow engine

What: configurable approvals and automations over business events.

Implement: an event driven rule engine reusing the event stream and the outbox for actions.

How I will implement: `services/workflow.ts` consuming committed events, running declarative rules, enqueuing actions; actions reuse existing services, never raw posting. The reference repository `activepieces` (cloned under `reference/`) is studied for the model, not imported wholesale.

Check: golden on rule evaluation; integration that an action runs exactly once per event.

Assess: documented rules fire once and only through existing services.

Guardrails: a rule error isolates to that rule and dead letters its action; the engine cannot bypass permissions or posting rules.

### F1.13 Merchandising, season, OTB, markdown

What: buying plans, open to buy, and markdown optimisation.

Implement: planning models over sales history and stock, producing proposals.

How I will implement: pure planning services producing proposals a merchant confirms; no auto purchase.

Check: domain tests on OTB and markdown maths; integration on the proposals.

Assess: proposals are explainable and tie to history; confirmation is human.

Guardrails: proposals never auto execute; missing history yields a labelled low confidence plan.

### F1.14 Forecasting and AI

What: demand forecasting, provider neutral, statistics first.

Implement: deterministic statistical forecasts as the base, an optional model as an enhancer, matching the Varchasv rule of free and provider neutral AI.

How I will implement: `services/forecast.ts` with a statistical baseline (moving average, seasonality) that always runs; an optional model only re ranks or adjusts, never replaces, the baseline.

Check: golden on the statistical baseline; a test that forecasts exist with no AI.

Assess: forecasts are produced and explainable with AI off; AI on only refines.

Guardrails: AI off is the rail and the correctness bar; a model outage changes nothing about whether a forecast exists.

### F1.15 Manufacturing and factory depth

What: fabric rolls, cut orders, bundle tickets, quality, actual costing (plan Phase C depth).

Implement: production documents and actual costing feeding the margin bridge.

How I will implement: extend the existing production and job work model (the repository has `services/jobwork.ts` and BOMs) with roll, cut and bundle tracking and actual cost capture, posting through existing accounting.

Check: integration that actual costs reach the margin bridge; traceability from finished piece to roll.

Assess: actual production cost ties to the ledger and to the margin report.

Guardrails: a costing fault rolls back the production transaction; estimates are labelled until actuals close.

### F1.16 Traceability and sustainability

What: trace a finished piece back through production and sourcing.

Implement: a lineage read over production and receipt records.

How I will implement: a `services/traceability.ts` read composition over existing lot and job records; additive.

Check: integration that a piece traces to its lots and job steps.

Assess: a finished piece's lineage is complete and matches the production records.

Guardrails: read only; a missing link is shown as a gap, never fabricated.

## 4. Phase F2, completion pipeline

F2 is the completion backlog of work already started with remainder: location counts, ageing, serials and audit and cycle counts, sales order repair, branch reports and prices, promotions and loyalty and commission, approval memo, delivery and GST journal and samples and LR and repacking, PDF and WhatsApp, purchase attributes, consignment, ledger reposting, interest and tax and TDS and TCS and numbering and cost centres, freight and fees, monthly and export and approval and close snapshots, shared reconciliation and bank formats, scoped permissions, test business restore, device protection, mobile and dashboard rights, event webhooks, travel claims, drill down, vertical and ledger views, current date handling. Each maps to `apparel-plan.md` and `product-status-inventory.md` before build. These are mostly completions of existing modules, so the How I will implement is "extend the existing service and screen, reuse the existing posting and permission paths", and the guardrails inherit Part 1.

### F2.1 Location counts

What: stock counts per location with variance posting.
Implement and How: extend the count service to be location scoped; variances post through the existing adjustment path with approval.
Check: integration on a location count to variance to ledger.
Assess: a location count reconciles to the stock register.
Guardrails: variance posting is atomic and approval gated; a fault rolls back the count.

### F2.2 Ageing

What: receivable, payable and stock ageing buckets.
Implement and How: extend `outstanding` and stock reports with the documented buckets.
Check: golden on bucket boundaries; integration against seeded dated items.
Assess: buckets match the dated source rows to the rupee.
Guardrails: pure computation, Tier A retry only; a date edge case is covered by golden tests.

### F2.3 Serials, audit, cycle counts

What: serial tracking, audit trails and cycle counting.
Implement and How: extend the item model with serials where enabled; cycle counts reuse the count service; audit reuses the existing audit chain (migration 0051).
Check: integration that a serial moves through sale and return; that cycle counts post variances.
Assess: serials are unique per tenant and trace end to end.
Guardrails: duplicate serial fails fast at entry; audit is append only.

### F2.4 Sales order repair

What: fix and reconcile partially processed sales orders (plan item, D7 and O).
Implement and How: a reconciliation of ordered, dispatched, invoiced quantities with unbilled and billed not dispatched lists; extend the order service.
Check: integration on the three quantity identity; golden on the lists.
Assess: the quantities reconcile and the exception lists are correct.
Guardrails: reconciliation is read then propose; corrections post through existing services with audit.

### F2.5 Branch reports and prices

What: per branch reporting and price lists.
Implement and How: scope existing reports and pricing by branch, reusing warehouse scope in the session.
Check: integration that a branch user sees only branch figures and prices.
Assess: branch scoping matches the permission scope; no cross branch leak.
Guardrails: scope reuses row level security; a scope fault fails closed to no data.

### F2.6 Promotions, loyalty, commission

What: promotional schemes, loyalty points, agent commission.
Implement and How: extend pricing and the agent model; loyalty funded offers are separated in the margin bridge (D7 leftover).
Check: golden on scheme maths; integration that loyalty funded discounts show separately in profitability.
Assess: schemes compute correctly and loyalty cost is isolated in margin.
Guardrails: a scheme never produces a negative price without an approval; computation is deterministic.

### F2.7 Approval memo

What: an approval memo document for high value actions.
Implement and How: a memo attached to the existing approval path.
Check: integration that a gated action requires the memo.
Assess: gated actions carry a memo with approver and reason.
Guardrails: fails closed without the memo; audited.

### F2.8 Delivery, GST journal, samples, LR, repacking

What: completion of delivery challans, the GST journal on delivery, sample issues, LR tracking and repacking (the repository already has `/sales/lr` and repack and reopen box screens).
Implement and How: finish these screens and their postings, reusing the GST and stock services; samples post as non revenue issues.
Check: integration per document to its posting; GST journal ties to the return.
Assess: each document posts correctly and appears in the right register.
Guardrails: atomic postings; samples cannot be mistaken for sales in revenue.

### F2.9 PDF and WhatsApp delivery of documents

What: send invoices and statements as PDF over WhatsApp.
Implement and How: render PDF server side, enqueue through the outbox with the document attached; reuses E1 and E2.
Check: golden on the PDF; integration that the send enqueues once.
Assess: the document renders and delivers through the outbox with retry.
Guardrails: provider down queues the PDF; render failure is caught and retried, never a blank send.

### F2.10 Purchase attributes

What: richer purchase line attributes (the plan's purchase depth).
Implement and How: extend the purchase line model and screens; additive.
Check: integration that attributes persist and report.
Assess: attributes round trip and appear in reports.
Guardrails: additive and non posting, so low risk; validation at entry.

### F2.11 Consignment

What: shop in shop and consignment stock and settlement (the repository has a consignment counter).
Implement and How: complete consignment stock ownership and settlement postings.
Check: integration that consignment stock is not owned revenue until sold; settlement ties out.
Assess: consignment ownership and settlement are correct in stock and books.
Guardrails: ownership rules are enforced at posting; atomic settlement.

### F2.12 Ledger reposting

What: controlled reposting of a ledger after a corrected master or rate.
Implement and How: a reposting tool that reverses and reposts through existing paths, approval gated and audited, never an in place edit.
Check: integration that a repost reverses and reposts with a net correct balance and full audit.
Assess: the ledger is correct after repost and every step is audited.
Guardrails: reposting is atomic and reversible; a failure rolls back to the pre repost state; closed periods refuse it.

### F2.13 Interest, tax, TDS, TCS, numbering, cost centres

What: completion of interest calculation, TDS and TCS rules, document numbering and cost centres (much built in the corrective accounting release).
Implement and How: finish the effective dated TDS, TCS and professional tax rules, cost centre tagging and numbering series, reusing the existing tax and numbering services.
Check: golden on each tax computation by effective date; integration on numbering uniqueness and cost centre reports.
Assess: taxes compute per effective dated rules and numbers are unique per series per tenant.
Guardrails: tax rules are data, effective dated and tested by golden; numbering uniqueness is a database constraint, so a race fails safe.

### F2.14 Freight and fees

What: freight and channel fees per sale into margin (D7 leftover).
Implement and How: capture freight and fees per document and allocate into the margin bridge with a basis label.
Check: integration that freight and fees reach profitability with their basis.
Assess: margin includes freight and fees, labelled actual or allocated.
Guardrails: unallocated freight is shown as a gap in margin coverage, never hidden.

### F2.15 Monthly, export, approval, close snapshots

What: period snapshots for export and audit.
Implement and How: a snapshot writer at close that freezes the period's figures; reuses the close cockpit.
Check: integration that a snapshot matches the live figures at close and is immutable after.
Assess: snapshots are immutable and reproduce the closed period exactly.
Guardrails: snapshots are append only; a snapshot write failure blocks the close rather than recording a partial snapshot.

### F2.16 Shared reconciliation and bank formats

What: one reconciliation workbench across bank, GST, gateway, supplier, customer, stock and POS, with saved bank mappings (plan item D1).
Implement and How: build the reconciliation engine once and feed every source into it (bank statements, F1.5 settlements); saved import mappings per bank.
Check: integration per source reconciles with an exception queue; golden on bank format parsing.
Assess: each source reconciles with an aged exception queue and proposed vouchers.
Guardrails: unmatched items age in a queue, never auto cleared; a parser fault retains the file and fails cleanly.

### F2.17 Scoped permissions

What: finer permission scopes (warehouse, branch, report).
Implement and How: extend the role and membership model, reusing `loadSession` scope handling.
Check: isolation tests per scope.
Assess: scopes restrict exactly as documented, proven by tests.
Guardrails: reuses row level security; a scope fault fails closed to no access.

### F2.18 Test business restore

What: a throwaway test business that can be restored (the repository has a check business).
Implement and How: a seed and reset tool scoped to a flagged test tenant only; refuses on a real tenant.
Check: integration that reset only affects the test tenant and is refused elsewhere.
Assess: the test tenant resets cleanly and no real tenant can be reset.
Guardrails: a hard guard on the test flag; destructive reset requires the flag and an explicit confirmation.

### F2.19 Device protection

What: device registration and revocation for sessions.
Implement and How: extend the session model with device records and a revoke path, reusing the password change everywhere else out pattern.
Check: integration that revoking a device ends its sessions only.
Assess: a revoked device cannot act; others are unaffected.
Guardrails: revoke fails closed (ends sessions) rather than open; audited.

### F2.20 Mobile and dashboard rights

What: per role mobile and dashboard visibility (the My Menu work exists).
Implement and How: extend the menu and dashboard to respect role and scope, reusing `/me/menu`.
Check: integration that a role sees only its permitted tiles.
Assess: dashboard and mobile tiles match permissions.
Guardrails: a missing permission hides a tile rather than erroring; read only.

### F2.21 Event webhooks

What: outbound webhooks on business events (overlaps F1.9).
Implement and How: webhooks are outbox categories, so they inherit retry, dedup, dead letter and signing.
Check: integration that an event delivers a signed webhook once with retry.
Assess: events deliver at least once with a signature and a replayable dead letter.
Guardrails: a failing subscriber dead letters without blocking books or other subscribers.

### F2.22 Travel claims

What: employee travel and expense claims (the repository has travel_claims, migration 0105).
Implement and How: complete the claim to approval to reimbursement to posting flow.
Check: integration that an approved claim posts a reimbursement and appears in expenses.
Assess: claims post correctly after approval with audit.
Guardrails: posting is atomic and approval gated.

### F2.23 Drill down

What: drill from a report figure to its documents.
Implement and How: add drill links from report rows to the underlying document query, read only.
Check: integration that a drill returns exactly the documents summing to the figure.
Assess: a drilled set sums back to the report figure to the rupee.
Guardrails: read only; a slow drill loads separately and never blocks the report.

### F2.24 Vertical and ledger views

What: alternative ledger and vertical statement views.
Implement and How: additional read presentations over the existing ledger, no new posting.
Check: integration that each view ties to the trial balance.
Assess: every view reconciles to the trial balance.
Guardrails: read only; a presentation fault shows the standard view.

### F2.25 Current date handling

What: correct handling of the business date across time zones and backdated entries.
Implement and How: a single business date source (already used across services) and consistent close guards (fixed in the corrective release); extend to every remaining screen.
Check: integration on backdated entries into open and closed periods; a time zone test.
Assess: the business date is consistent everywhere and backdating into a closed period is refused with a clear message.
Guardrails: date handling is centralised, so a fix applies everywhere; a backdate into a closed period fails safe.

## 5. Guardrail summary matrix

Every row: the failure, the rail it drops onto, how it self heals, and the recovery budget. Tier A means in process and transient, recover under one second. Tier B means external provider, user path recovers under one second by dropping to the rail, full external function resumes automatically when the provider returns.

| Area | Failure | Rail (safe behaviour) | Self heal | Budget |
|---|---|---|---|---|
| Messaging (E1, E2) | provider down or slow | queue in outbox, demo adapter | breaker half open probe, outbox drain | Tier B, user path immediate |
| Consent (E3) | consent store unreadable | do not send, queue retry | retry on recovery | Tier A, under 1s |
| Intake text, voice, photo (E8 to E10) | AI, transcriber or OCR down | deterministic path or type it or manual key | provider probe | Tier B, user path immediate |
| Availability and promises (E5, E11) | read model stale or slow | label "as of last sync", retry | retry, resync | Tier A, under 1s |
| Assistant (E19) | Claude 429, 529, timeout | built in rule engine | breaker probe | Tier B, under 1s |
| Outbox worker (E2) | worker crash | state in table, nothing lost | restart resumes claiming | Tier A, under 1s |
| Postings (F1.2, F2.*) | posting error mid transaction | full rollback, nothing half posted | retry the whole action | Tier A, under 1s |
| Carriers, storefronts, marketplace (F1.3, F1.5, F1.6) | integration down | manual or file import | external id dedup, sync resume | Tier B, user path immediate |
| Webhooks and public API (F1.9, F2.21) | subscriber failing | dead letter that subscriber | retry with backoff, replay | Tier B |
| Reporting and drill (F1.7, F2.23, F2.24) | slow or missing source | show "unavailable" or standard view | retry | Tier A, under 1s |
| Close and snapshots (F2.15) | snapshot write fails | block the close, no partial snapshot | operator retry | fail safe, not auto |
| Reposting and destructive tools (F2.12, F2.18) | failure mid operation | roll back to prior state | retry the whole operation | Tier A, under 1s |

The cross cutting rule: a fault never posts wrong data, never double sends, never blocks the core ERP, and never requires a human to restart a process. Interactive paths fast fail to a rail in well under one second; durable work (sends, syncs, webhooks) recovers automatically through the outbox and the breaker probes.

## 6. Build order and honest limits

Build order: Part 1 foundations first (resilience kernel, outbox, consent, health), because every feature's guardrails depend on them. Then Phase E in the order E1, E2, E3, E4, then the read tools E5, E6, E11, E17 and the assistant E19, then intake E7 to E10, then messaging flows E12 to E16. Then F2 completions (they finish existing modules and are lower risk), then F1 new capabilities (they add external surface and ship one adapter at a time behind the kernel). F1.8 franchises and F1.4 portals ship last in F1 with a dedicated cross tenant isolation review.

Honest limits, in the spirit of the Phase D disclosures:

- The one second self heal is a user facing path guarantee and a Tier A recovery guarantee. It is not a promise that an external provider recovers in one second; no code can make that true. Each feature says which tier it is.
- Live messaging, AI, OCR, carriers, storefronts, marketplaces and billing all need real credentials and, for messaging, opt in and approved templates. Until those exist the features run on their offline rails, which is by design, not completion.
- Mulltiply stays blocked until their API answers.
- Nothing here is accountant reviewed or validated against a live external service; those are release gates outside the code, exactly as recorded for the compliance work.
- Every F item is mapped to `apparel-plan.md` and `product-status-inventory.md` before it is built, and counted complete only after its Assess criteria are demonstrated on the demo business with its fault injection test passing.
