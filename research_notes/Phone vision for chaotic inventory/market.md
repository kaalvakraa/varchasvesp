# Phone vision competition and Mulltiply fit

Research checked 16 November 2026. Product descriptions are vendor claims, not independently validated performance. Public pages establish advertised capabilities, not contractual guarantees. This bounded review cannot establish absence of an end-to-end competitor.

## What does Mulltiply actually know and expose?

### Takeaway
Mulltiply has a credible workflow and integration starting point for a phone-camera inventory assistant. Its public material does not establish a complete retailer stock ledger or automatic physical-stock reconciliation.

### Cited Findings
- Mulltiply describes its core customers as wholesalers/distributors, plus manufacturers and D2C brands; industries include FMCG, pharma, steel and clothing. It describes WhatsApp text, voice and handwritten-order interpretation, with unclear variants/quantities clarified before confirmation. These are order-capture workflows, not a documented shelf-count feature. — [Mulltiply platform](https://mulltiply.ai/)
- Distributor workflows identify customer, products, quantity and configured selling units, including cartons/packets; connect orders, billing, delivery and salespeople. Supported Marg, Tally and Busy versions, required fields, pricing, stock and order flow are confirmed during onboarding. — [Distributor workflow](https://mulltiply.ai/businesses/distributor)
- Exact integration data flows, versions and configuration are confirmed during onboarding; the public integration page specifically describes structured WhatsApp orders into accounting workflows. — [Integrations](https://mulltiply.ai/integrations)
- Inventory API: POST `/v2/godowns/thirdparty-stock-sync`, API-key authentication, array of flat objects with required `syncId` (external product-variant identifier) and numeric `inventoryQuantity` (latest known stock value to store). This documents a current-value push rather than an inventory movement delta. Rows process independently; unknown IDs may be ignored/rejected depending on configuration. Response may have successful HTTP/status plus non-processable rows. Checklist says existing IDs and numeric quantities are required; negative quantities should be fixed/rejected unless business policy allows. — [Inventory Sync](https://docs.mulltiply.ai/inventory/)
- Item-master API creates/updates hierarchical items, SKU variants and selling units. Required item fields include identifier, name, brand and category; SKU barcode is optional. Product-image links are supported. — [Item Sync](https://docs.mulltiply.ai/item/)

### Inferences
- A practical camera workflow could reuse item images, variant IDs, selling units and order/customer context, but first needs explicit unit conversion and master-data mapping.
- Distributor deliveries minus distributor orders are not retailer on-hand inventory. Retailer sales to consumers, other suppliers, opening balance, returns, damage, theft and transfers must be captured or explicitly unknown. An order is also not necessarily a delivered quantity. This is a conservation/accounting requirement, not a verified Mulltiply feature.
- Do not send visible facings directly as `inventoryQuantity`. This scalar may affect commerce availability, and public documentation does not define its physical-versus-available semantics.

### Gaps
- No reviewed primary documentation establishes retailer POS ingestion, completeness of all inventory movements, reservation treatment, stock valuation, physical adjustment workflow or automatic retailer stock truth.
- Inventory endpoint does not document warehouse/location field, unit field, observation timestamp, version/conflict guard, idempotency key, movement reason or audit/reversal semantics. Backend behavior requires confirmation; missing public fields do not prove missing private APIs.
- Funding, 4,500 customers and complete retailer-sales access were not established; do not repeat them.

## What do the six competitor examples really measure and connect?

### Takeaway
Phone shelf recognition and offline recognition already exist, and warehouse products already connect physical observations to WMS exceptions and validated writes. The meaningful distinction is count scope, deployment assumptions and correction workflow, rather than whether computer vision or ERP integration exists.

### Cited Findings
| Example | Advertised observation/output | Integration and prerequisites | What this establishes |
|---|---|---|---|
| ParallelDots ShelfWatch | Phone/AR and static-photo capture, on-device offline recognition; SKU availability, share of shelf and compliance. Synthetic training from one product photo. | Advertises ERP/CRM/BI/SFA integration and raw-image model prototyping/training. | Strong retail-execution overlap, including traditional trade; cited material does not demonstrate arbitrary hidden-unit totals or specific stock-adjustment write semantics. [Product](https://www.paralleldots.com/); [Capture/training](https://www.paralleldots.com/resources/blog/all-in-one-image-recognition-platform) |
| Trax | iOS on-device facings count, shelf share and compliance during scanning, including offline operation. Other update describes uploading product samples and new SKU recognition in under two weeks. | Tasks and visits configured by store/user; new SKU recognition remains onboarding work. | Offline phone shelf insights already sold; these stated outputs are shelf KPIs, not documented complete physical inventory. [Offline facings](https://traxretail.com/blog/trax-quarterly-innovation-in-action/); [New SKU workflow](https://traxretail.com/blog/trax-quarterly-whats-new-in-product-innovation/) |
| Scandit | MatrixScan Count counts tracked visible barcodes, including non-unique duplicate codes. Separate ShelfView combines image recognition/barcodes/cloud analytics, mobile guided walkthrough video, robots or fixed cameras to build shelf twins and prioritize out-of-shelf/low-stock/plugs. | MatrixScan SDK/native app integration or Express CSV workflows; device suitability matters. Store Intelligence Platform advertises ERP/POS connection, mobile/cloud architecture and guided actions. | Do not reduce Scandit to barcode identity or claim phones cannot count duplicates. Scanning exposed item codes can count actual items; it cannot certify unobserved stock. ShelfView adds major image-based overlap. [Duplicate-count docs](https://docs.scandit.com/7.6.15/sdks/web/batch-scanning/); [ShelfView](https://www.scandit.com/products/shelfview/); [Platform](https://www.scandit.com/solutions/store-intelligence-platform/) |
| Pensa | Digital shelf reconstruction; SKU facings, segment/row/index and dimensions. Claims whole-category coverage without reference images. Mobile-platform actions include stockouts and promotion gaps. | Shelf intelligence and mobile execution workflows; cited sheet lists shelf positions rather than hidden-depth quantity. | An important challenge to assuming every vendor requires hand-provided packshots. A 3D shelf representation is not by itself proof of full unit-stock counting. [Positions sheet](https://pensasystems.com/wp-content/uploads/2024/06/Pensa-Shelf-Positions-Solution-2024.pdf); [In-store action](https://pensasystems.com/wp-content/uploads/2025/01/Pensa_In-Store-Action.pdf) |
| Captana / Vusion | Fixed low-power cameras/sensors monitor shelf conditions, automated product detection and planogram compliance. Vendor-published listing describes empty-slot detection, mobile replenishment tasks and electronic-label flashing. | Hardware installation/cloud plus advertised ERP data exchange. | Shelf gap-to-task workflow exists; this is not a phone-only deployment, and the cited descriptions do not specify total hidden units. [Vusion](https://www.vusion.com/convenience-stores-solutions/); [Vendor listing](https://marketplace.microsoft.com/en-us/product/ses-imagotag.captana?tab=overview) |
| Gather AI | Warehouse drone/forklift vision reads identifiers and actual pallet case quantities. 2D uses stacking patterns; 3D combines head-on/top-down views for irregular/mixed pallets. Compares WMS quantities and raises photographic exceptions. | API/file WMS/ERP integration; validated API transactions can post back. Double-deep visibility needs clearance; no camera sees through pallets. Unresolved labels become review exceptions. | Concrete physical-count/reconcile/write overlap; industrial capture geometry differs substantially from a cheap-phone kirana aisle. [Gather FAQ](https://gather.ai/faqs) |

- Express Inventory Count can count without an expected list, persist scans and export CSV; list-based mode supports up to 120 barcodes and configurable duplicate handling. These are documented limits of this Express feature, not universal MatrixScan SDK limits. — [Express documentation](https://docs.scandit.com/7.6.9/hosted/express/configuration/inventory-count/)
- Scandit's count brochure specifies iOS and selected Android devices. Therefore a generic Android claim is not evidence of acceptable performance on the cheapest phones. — [Brochure](https://www.scandit.com/resources/guides/matrixscan-count-product-brochure/)
- Vendor accuracy figures use different targets: ParallelDots markets recognition/OSA accuracy, Pensa markets shelf-condition reconstruction, Scandit ShelfView markets shelf-insight accuracy, and Gather markets inventory-record accuracy. Do not rank these percentages or turn them into an expected full-store stock-count accuracy. — [ParallelDots](https://www.paralleldots.com/); [Pensa](https://pensasystems.com/wp-content/uploads/2024/06/Pensa-Shelf-Positions-Solution-2024.pdf); [Scandit](https://www.scandit.com/products/shelfview/); [Gather](https://gather.ai/faqs)

### Inferences
- It is inaccurate to pitch novelty as “phone photo + product recognition + ERP integration” or “offline shelf AI.” Multiple examples advertise these components.
- Barcode units, visible product facings, inferred pallet case counts, shelf availability and full store stock are distinct measurement targets. Recognition success must not be used to imply hidden-stock observability.

### Gaps
- No matched independent benchmark, identical messy Indian store dataset, cheap-phone latency benchmark or comparable public price was found in this bounded review.
- Generic ERP integration marketing does not specify whether a vendor merely exports KPIs, creates tasks, proposes adjustments or posts approved stock changes. Gather provides unusually explicit validated-write documentation; other vendors need workflow demonstrations/contracts.

## Where might a Mulltiply phone-camera product be defensible?

### Takeaway
The promising hypothesis is assisted inventory onboarding and evidence-backed business correction in a sparse-data SMB workflow. It remains a hypothesis requiring store trials and competitive demos, not a proven empty market.

### Cited Findings
- Existing products already support training new SKUs (ParallelDots/Trax), counting without expected barcode lists (Scandit Express), reference-image-free shelf reconstruction (Pensa), and photographic exception review (Gather). Each proposed differentiator should be tested against these examples. — [ParallelDots training](https://www.paralleldots.com/resources/blog/all-in-one-image-recognition-platform); [Trax onboarding](https://traxretail.com/blog/trax-quarterly-whats-new-in-product-innovation/); [Express](https://docs.scandit.com/7.6.9/hosted/express/configuration/inventory-count/); [Pensa](https://pensasystems.com/wp-content/uploads/2024/06/Pensa-Shelf-Positions-Solution-2024.pdf); [Gather](https://gather.ai/faqs)

### Inferences
- Candidate product wedge: within Mulltiply, capture a shelf/carton/loose item on phone; propose identity, pack size and unit; ask a short clarification for unknown or near-identical variants; preserve evidence and uncertainty; create a reviewed item or count; then propose a named business correction with an accountable approver and reversible audit trail.
- Label the scope: “8 visible units,” “shelf fronts checked,” “closed carton: owner confirms 24,” “backroom uncounted.” Use multi-view capture, item movement or human confirmation when hidden depth matters; do not silently extrapolate fronts into totals.
- Treat offline capture/queueing separately from offline recognition and offline ERP mutation. Test low-memory inexpensive Android devices, heat, battery, blur, glare, poor lighting, mixed languages, package changes, sachets and intermittent connectivity.
- Prove value by time to establish trustworthy opening inventory, corrections accepted/rejected, unresolved unknowns, unit-conversion errors, coverage, wrong stock writes avoided and business outcomes. A photo-recognition accuracy number alone misses the product's central risk.
- Pilot narrow workflows with controlled truth: receiving against invoice/order, selected SKU cycle counts, empty/low shelf alerts with backroom confirmation, or owner-assisted opening-stock onboarding. Add fully automatic posting only where capture coverage, identity, units and conflict handling are demonstrated.

### Gaps
- The strongest unmet need may be onboarding unknown inventory and reliable corrections, but primary product pages cannot prove competitors fail here. Require demos with unseen SKUs, poor masters, hidden inventory and disputed counts.
- Mulltiply must establish which business owns inventory, authoritative ledger source, consumer-sales visibility, all-supplier coverage and correction authorization before claiming expected retailer stock.
