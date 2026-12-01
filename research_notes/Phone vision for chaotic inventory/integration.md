# Phone capture and ERP reconciliation

## Which capture architecture is defensible?
### Takeaway
Use WhatsApp for invitations, reminders, evidence intake and exception resolution; use a small camera companion for guided capture, region coverage, offline queues and explicit completion. These are architecture recommendations, not measured product results.
### Cited Findings
- Meta media URLs expire in five minutes; incoming webhook media IDs expire in seven days. Download authenticated media promptly into controlled evidence storage. Images have a 5 MB limit; video formats have codec restrictions and 16 MB limits. Do not assume arbitrary long high-resolution warehouse video can traverse WhatsApp unchanged. [Meta media](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/media)
- Browser getUserMedia requires a secure context and permission; sources can be physical or virtual. Consequently camera API use alone is not proof of live truthful physical capture. [MDN camera](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- Service workers support offline-first applications, and IndexedDB stores structured data including files/blobs. [Service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API), [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
### Inferences
- Store original evidence, hash, source message ID, user/device/session, capture-time claim, server receipt time, region and processing/model versions. A server timestamp proves receipt at that time, not capture time or truth. A hash proves byte integrity after hashing, not scene authenticity.
- Camera guidance can improve evidence: session challenge, label close-up, wide region sweep, progress checklist, random recapture and supervisor review. None proves absent stock elsewhere or inside opaque containers.
- Offline operation: generate unique local operation IDs before capture, save media plus manifest atomically, show pending/acknowledged/failed counts, retry idempotently, retain until server acknowledgement and verify hashes. Do not rely solely on background sync; provide foreground resume and queue export/recovery.
- Deduplicate separately by operation/message ID (transport replay), file hash (same bytes), and physical region/object overlap (same stock in different frames). Never sum all frame detections.
### Gaps
- Meta Flows components page returned HTTP429; current PhotoPicker camera/gallery restrictions and client-version limits were not independently verified. Do not promise forced live camera or offline Flows. Test the exact current client/component schema before launch.
- Browser local storage can be lost or constrained; verify supported phones, storage pressure, permission denial, page close, battery loss and reconnect. This research has not established a universal offline guarantee.

## How should existing ERPs be integrated?
### Takeaway
Version-detect each installation and use a local policy adapter with reversible draft proposals and post-write verification. The blanket assertion that Tally has no REST API is too imprecise and outdated if used to imply no JSON/HTTP integration.
### Cited Findings
- Native JSON exchange is available from TallyPrime7.0 onward, including masters, transactions and reports. Earlier installations cannot be assumed to have this native structure. JSON over HTTP is not by itself evidence of REST resource semantics. [Tally native JSON](https://help.tallysolutions.com/tally-prime-integration-using-json-1/)
- TallyPrime provides XML-over-HTTP integration, with HTTP server configuration and default port9000. Official current documentation describes third-party extraction via HTTP/XML or ODBC. [XML](https://help.tallysolutions.com/xml-integration/), [Third-party integration](https://help.tallysolutions.com/integration-initiated-from-tpas/)
- Legacy official Tally.ERP9 documentation explicitly distinguishes read-only ODBC from read/write XML. Do not treat ODBC as a voucher-write interface. [Legacy capabilities](https://help.tallysolutions.com/article/DeveloperReference/integration-capabilities/introduction.htm)
- BUSY official FAQs say there is no standard API access and direct users to paid dealer customization; other FAQs describe Excel import and Tally-to-BUSY utilities. This is evidence for installation-specific discovery, not a universal public CRUD API promise. [BUSY standard API](https://busy.in/faqs/third-party-services/customization-validation/6/), [Import options](https://busy.in/faqs/third-party-services/integration/4/)
### Inferences
- Keep the ERP authoritative for booked movements; observation service authoritative only for its evidence and proposals. Start read-only plus approved export; validate adapter against a copied company, exact installed release, enabled stock dimensions, costing method and voucher configuration.
- Run a local connector outbound to the service; avoid exposing the ERP listener publicly. Preserve credentials locally and use least privilege.
- Write approved receipts, transfers, returns or stock adjustments according to business policy and supported voucher types. Never overwrite a stock balance with a camera estimate. Record ERP voucher IDs and adapter idempotency keys; read back and reconcile after writes, including uncertain timeout outcomes.
- An observed discrepancy does not identify its accounting cause. Missing receipt, unposted sale, theft, damage, wrong unit and duplicate item are different exceptions. Keep financial valuation/tax classification under the accountant's approved process. No automated tax-compliance guarantee.
### Gaps
- No verified official Marg developer contract was obtained; do not sell generic Marg integration before vendor/dealer confirms supported release, licensing, read/write scope, identifiers and test environment.
- No primary documentation inspected here establishes a universally available native REST CRUD API for every Tally version. Say exactly which HTTP/XML/native JSON interface the adapter uses rather than repeating an absolute REST slogan.

## What stock model and acceptance controls are necessary?
### Takeaway
Reconcile scoped observations against book stock at a known cutoff; do not equate a visual detection with a complete stock count. The following controls are proposed design requirements.
### Cited Findings
- GS1 distinguishes GTIN01, batch/lot10, serial21, expiry17 and logistic-unit SSCC00. Product identity, lot identity and container identity are different fields. [GS1 application identifiers](https://ref.gs1.org/ai/)
### Inferences
- Maintain canonical identity plus reversible, source-specific alias mappings: ERP item ID, supplier name, local nickname, GTIN, brand, variant, pack size and base unit. Map probable duplicates for review; do not destructively merge masters merely because names or embeddings are similar. Retain history and unresolved conflicts.
- Stock key: SKU/variant, lot, serial where applicable, location, owner, custodian and condition. Store quantity and unit separately, with versioned explicit pack conversions. A carton barcode does not prove sealed contents; changing pack hierarchy requires master review.
- Distinguish event time, device-claimed capture time, server ingestion time, processing time and approval/posting time. Preserve timezone and clock uncertainty. Maintain movement events (receipt, dispatch, transfer with paired legs, return, damage, repack/conversion, correction) rather than replacing totals.
- Establish cutoff by region/session and track movements crossing each cutoff. Either pause moves or log them and bridge observed balances to a common instant. Do not compare a morning camera count against an evening ERP balance without movement reconciliation.
- Completion gate: enumerated expected regions and containers, explicit visited/blocked/unknown status, overlap resolution, unidentified-item queue, unit resolution, late/offline uploads accounted for, movement bridge complete and reviewer signoff. Unseen means unknown, not zero. Separate system-seen evidence from operator-declared coverage.
- Results must state whether they are exact discrete counts (independent ground truth), measured quantities with declared tolerance/calibration, or declared statuses (sealed, empty, inaccessible). Never mix those into one count-accuracy claim.
- Report automation coverage = eligible cases accepted without human intervention / all eligible cases; accepted-result accuracy = correct automatically accepted cases / all automatically accepted cases. Also disclose abstentions, exclusions, correction effort and end-to-end session completeness. Evaluate representative heldout sessions across sites, lighting, pack types, clutter and devices; split by session/site to prevent near-duplicate leakage.
- Illustrative statistical bound only: with299 independent accepted cases and zero errors, the exact one-sided95% binomial upper error bound is 1-0.05^(1/299), approximately0.997%. This does not establish99% accuracy under clustered warehouse errors, distribution shift or selected easy cases; use session-clustered evaluation and report coverage simultaneously.
### Gaps
- No evidence here demonstrates a production inventory accuracy rate, full-warehouse completeness rate or ROI for this proposed system. Pilot measurements are required before claims.
