# 06 — CA Practice for Garment Wholesale Accounting

**Purpose:** reference for building an ERP whose reports and accounting-policy options practising
Indian CAs will trust for a **garment wholesaler** (later extended to retail).
**Date of research:** 2026-11-26. **Author:** research pass (AI). Research only — no code changed.

## How to read this document

- Each item is labelled **STATUTE** (binding instrument — cited) or **PRACTICE-NORM** (what CAs
  commonly do; not law, choice is defensible but optional).
- Statutory figures carry a primary/first-party source. Where a figure is from secondary commentary
  (CAclubindia, ClearTax, Taxguru, Tally/Busy guides) it is flagged as **secondary — verify against
  the bare Act/notification** before the ERP hard-codes it.
- **INFERENCE** marks my own reasoning rather than a sourced statement.
- The GST garment slab and several TDS numbers changed recently (GST 2.0 w.e.f. 22-Sep-2025; 194H
  rate Oct-2024, thresholds Apr-2025). ERP config must be **effective-dated**, not constant. INFERENCE.

---

## 1. Layer-2 accounting POLICY OPTIONS (option → source → impact)

A "Layer-2" policy is one the CA legitimately *chooses* within the standard; the ERP should expose it
as a configurable policy per company/financial-year, not bake one answer in.

### 1.1 Inventory cost formula

- **Options:** FIFO **or** Weighted Average (moving or periodic). Specific identification only for
  non-interchangeable items (rare in garment wholesale). **Retail method** (sell price less normal
  gross-margin %) permitted as a convenience technique when items are numerous, fast-changing and
  carry similar margins — the natural fit for the later **retail** use-case. **LIFO is NOT permitted.**
- **Source:** **STATUTE/standard** — AS 2 *Valuation of Inventories* (ICAI), paras on cost formulas
  and the retail method; Ind AS 2 for companies on the Ind AS roadmap. Tax recognises the method
  consistently followed (s.145A requires inventory at lower of cost/NRV incl. of tax/duty).
- **Impact:** In rising prices FIFO → higher closing stock, higher book profit, higher tax now;
  Weighted Average smooths. Must be applied consistently; a change is a change in accounting policy
  (disclose, AS 1 / AS 5). INFERENCE on the directional tax effect.
- **ERP:** store formula per item-group; lock mid-year changes; keep a valuation audit trail
  (layer-wise for FIFO, running-average log for WAC) so the CA can reproduce closing stock value.

### 1.2 Net Realisable Value (NRV) write-down / slow-moving / seasonal / fashion markdown

- **Options (PRACTICE-NORM for the *how*, STATUTE for the *requirement*):** inventory is carried at
  **lower of cost and NRV** (STATUTE — AS 2). The *provisioning policy* is the Layer-2 choice:
  ageing-band % (e.g. 0–90 / 91–180 / 181–365 / >365 days), season-end blanket markdown on
  last-season fashion lines, or item-level NRV from actual realisable selling price less cost to sell.
- **Source:** AS 2 (NRV); the % ladder itself is a **PRACTICE-NORM** — CAs pick a defensible policy,
  there is no statutory table.
- **Impact:** write-down hits P&L (reduces profit and tax) in the year recognised; reversal allowed if
  NRV recovers (AS 2). Over-provisioning can be challenged by AO as unascertained/contingent.
- **ERP:** ageing-driven NRV engine with a configurable band table + manual item override; post as a
  provision (contra-stock) so gross stock and net stock are both visible.

### 1.3 Depreciation — method & useful life

Two **parallel** regimes must co-exist (companies keep both books):

- **Companies Act / financial statements — STATUTE:** Schedule II, Companies Act 2013 — *useful-life*
  based (SLM or WDV, company's choice; component accounting for significant parts). Indicative lives:
  general plant & machinery 15 yrs; furniture & fittings 10 yrs; office equipment 5 yrs; computers &
  data-processing 3 yrs; electrical installations 10 yrs; motor vehicles (non-commercial) 8 yrs;
  buildings (RCC) 60 yrs. *Verify the Part C table against the bare Schedule before hard-coding —
  secondary sources did not reproduce the full table.*
- **Income-tax — STATUTE:** s.32 + Income-tax Rules Appendix I — **block of assets, WDV only**,
  half-year rule (<180 days → 50% rate). Typical blocks: Plant & Machinery 15%; Furniture & Fittings
  10%; Computers 40%; Motor vehicles 15%; Buildings 10% (5% for temporary/other). *Rates are the
  long-standing Appendix I figures — confirm current-year rate for the asset before use.*
- **Impact:** the two regimes diverge every year → **deferred tax** (AS 22 / Ind AS 12) and a
  depreciation reconciliation in the tax computation and Form 3CD (cl. 18).
- **ERP:** maintain **two depreciation ledgers** (books per Schedule II, tax per block), auto-produce
  the book-vs-tax depreciation reconciliation and the Form 3CD cl.18 block table.

### 1.4 Discounts & rebates

- **Options / treatment (STATUTE on substance, PRACTICE-NORM on mechanics):**
  - **Trade discount** at invoice → net of revenue; never a separate expense. (AS 9.)
  - **Cash/early-payment discount** → expense (discount allowed) / income (discount received);
    recognised on settlement.
  - **Volume/target rebates & schemes** → reduce revenue when reliably estimable (provision) else on
    crystallisation. Under GST a **post-supply discount** reduces taxable value **only if** agreed
    before/at supply, linked to invoices and the recipient reverses ITC (CGST s.15(3)) → raise a
    **credit note** (s.34). STATUTE — CGST Act ss.15(3), 34.
- **Impact:** GST credit notes reduce output tax only if s.15(3)(b) conditions met; otherwise discount
  is a P&L cost with no GST relief. Mistreating scheme discounts is a common GSTR-1 vs books gap.
- **ERP:** distinguish invoice-level vs post-supply discount; link post-supply credit notes to original
  invoices and to GSTR-1 CDNR; flag discounts that fail s.15(3) (no GST adjustment, P&L only).

### 1.5 Revenue timing — sale-or-return / goods on approval / consignment

- **STATUTE (books):** AS 9 — revenue on sale-or-return recognised only when buyer confirms / the
  approval period lapses / significant risks & rewards pass; goods still with the customer on approval
  remain the seller's **stock-in-transit/with-approver**, not a sale.
- **STATUTE (GST):** CGST Act **s.31(7)** — for goods removed on *approval for sale or return*, the
  tax invoice is issued at the **earlier of** (a) time of supply, or (b) **six months from date of
  removal**; movement goes on a **delivery challan** (Rule 55) until then. Secondary — Tally/Taxguru;
  verify the bare s.31(7).
- **Impact:** books and GST can diverge in timing (GST may force an invoice at 6 months even if the
  customer has not yet "bought" in the AS-9 sense). Consignment: stock stays principal's asset; agent
  sales trigger the principal's revenue + GST.
- **ERP:** an approval/consignment register tracking removal date, 6-month auto-trigger for GST
  invoice, challan-to-invoice conversion, and separate "stock with approver/agent" valuation bucket.

### 1.6 GST ledger presentation

- **PRACTICE-NORM (presentation) / STATUTE (existence of the taxes):** CAs expect CGST/SGST/IGST/Cess
  **input** and **output** as *separate* ledgers under *Duties & Taxes*; RCM payable tracked apart;
  an **Electronic Credit Ledger** and **Electronic Cash Ledger** mirror; net GST payable computed
  output − eligible ITC. Rounded net liability per return.
- **Source:** presentation is practice; the tax heads are CGST/SGST/IGST Acts (STATUTE).
- **ERP:** ledger tree mirroring the GST portal (separate IGST/CGST/SGST input, output, RCM, cash,
  credit), so GSTR-3B maps 1:1 to the trial balance.

### 1.7 Rounding policy

- **Options (STATUTE for tax rounding, PRACTICE-NORM for invoice rounding):** income-tax computation
  rounded to nearest ₹10 (s.288B); GST tax amount rounded to nearest rupee **per invoice** (CGST
  s.170 — round half up). Invoice line vs total rounding (a "Round Off" ledger) is a presentation
  norm. Financial statements usually in whole ₹ / ₹ '000 / lakhs per Schedule III rounding rules.
- **ERP:** configurable rounding (per line / per tax head / invoice total), dedicated Round-Off ledger,
  and separate statutory rounding for the tax computation and GST return.

**Compact option catalogue (option → source → impact):**

| Policy | Permitted options | Source (label) | FS / tax impact |
|---|---|---|---|
| Inventory cost formula | FIFO; Weighted Avg; (Specific ID); Retail method. LIFO barred | AS 2 / Ind AS 2 (STATUTE); s.145A | FIFO↑ profit in inflation; consistency required |
| NRV / slow-moving | Ageing %, season markdown, item NRV | AS 2 requires LCNRV (STATUTE); ladder = PRACTICE-NORM | write-down ↓profit/tax; reversible |
| Depreciation | SLM/WDV useful-life (books) vs block-WDV (tax) | Sch II Companies Act 2013; s.32 + Appendix I (STATUTE) | book≠tax → deferred tax (AS 22) |
| Discounts | invoice trade; cash; volume rebate; GST credit note | AS 9; CGST s.15(3), s.34 (STATUTE) | GST relief only if s.15(3) met |
| Sale-or-return | recognise on approval/lapse; GST invoice ≤6 months | AS 9; CGST s.31(7) (STATUTE) | books/GST timing diverge |
| GST ledgers | separate in/out CGST-SGST-IGST, RCM, cash/credit | GST Acts (STATUTE); layout PRACTICE-NORM | 3B maps to TB |
| Rounding | per line / head / total; Round-Off ledger | s.288B, CGST s.170 (STATUTE); invoice rounding PRACTICE-NORM | immaterial; audit-tidy |

---

## 2. Reports / exports CAs expect (shape = columns)

Onboarding a CA is easy only if the ERP reproduces the **Tally-shaped** outputs they already read.
Top ~12, with expected columns:

1. **Trial Balance (grouped, Tally-style).** Cols: Particulars (ledger, nested under group) |
   Opening Dr | Opening Cr | Transactions/Debit | Credit | Closing Dr | Closing Cr. Toggle
   detailed/condensed; drill group → ledger → voucher.
2. **Ledger (account statement).** Cols: Date | Particulars (contra) | Vch Type | Vch No | Debit |
   Credit | Running Balance. With opening & closing; party ledgers show bill-wise.
3. **Group Summary / Group vouchers.** Group → constituent ledgers with closing balances; monthly
   columnar option (Apr…Mar).
4. **Profit & Loss (vertical, Tally two-column + Schedule III view).** Trading: Opening Stock,
   Purchases (net of returns), Direct Expenses, Gross Profit c/d vs Sales, Closing Stock. Below GP:
   indirect income/expenses → Net Profit. Provide a Schedule III-mapped version for financials.
5. **Balance Sheet (Schedule III).** Equity & Liabilities / Assets with note numbers; Tally
   liabilities-left / assets-right view **and** the vertical Schedule III statement.
6. **Party-wise Outstanding — Receivables & Payables Ageing.** Cols: Party | GSTIN | Bill No | Bill
   Date | Due Date | Bill Amount | Pending | Overdue days | buckets **0–30 / 31–60 / 61–90 / 91–180 /
   >180**. Separate debtors & creditors; "on-account" unadjusted shown.
7. **Stock Summary / Stock valuation.** Cols: Item (under group, with Size/Colour) | Opening Qty &
   Value | Inward | Outward | Closing Qty | Rate | Closing Value | valuation method shown. Godown-wise
   and batch/season-wise breakouts; UQC visible.
8. **GSTR-2B vs Purchase Register reconciliation.** Cols per supplier-invoice: GSTIN | Supplier | Inv
   No | Inv Date | Taxable | IGST/CGST/SGST | **in 2B?** | **in books?** | status (Matched / In 2B not
   books / In books not 2B / Value mismatch) | ITC eligible (Y/N, Rule 38/42/43 & s.17(5) flags).
9. **GSTR-1 vs GSTR-3B vs Books.** Period rows: Taxable value & tax per source (Books / GSTR-1 /
   GSTR-3B) and the two differences; split B2B/B2C/CDN/exports; HSN summary cross-check.
10. **ITC working.** Opening credit | ITC as per 2B | ITC availed in 3B | ineligible/blocked (s.17(5))
    | reversal (Rule 42/43) | RCM ITC | net eligible | closing electronic credit ledger. Reconciles to
    the credit-ledger balance.
11. **TDS working (payable & receivable).** Deductee | PAN | Section (194C/194H/194Q…) | Amount paid |
    Rate | TDS | Challan/BSR | Quarter | 26Q reference; plus TDS-receivable vs **26AS/AIS**. MSME &
    threshold-breach flags.
12. **Form 3CD data pack.** Cl.14 (stock valuation method & deviation), Cl.18 (depreciation block
    table), Cl.21 (disallowances incl. **40A(3)** cash > limit, 43B), Cl.26 (43B), Cl.31
    (269SS/269ST/269T loans & cash receipts), Cl.34 (TDS compliance). Each as the audit-ready table.

**Also expected (round out to the asked set):**
- **MSME ageing (s.43B(h) / MSMED).** Supplier | Udyam No | Micro/Small | Invoice | Due (15/45 days) |
  Days o/s | amount paid beyond limit (disallowed unless paid in year).
- **Cash-limit / high-value cash breach report.** Receipts ≥ ₹2,00,000 from a person/day/single
  transaction (**269ST**); cash expense payments > ₹10,000/day/person (**40A(3)**, ₹35,000 for goods
  carriage). Cols: Date | Party | Voucher | Amount | Section | Breach reason.

---

## 3. Month-end and year-end close routine a CA runs for a trader

**PRACTICE-NORM** (standard close checklist; sequence matters). INFERENCE where noted.

**Monthly:**
1. Bank reconciliation(s); clear suspense; record bank charges/interest.
2. Cash book tie-out; verify no single cash receipt ≥ ₹2L (269ST) and no cash expense > ₹10k (40A(3)).
3. Sales & purchase register scrutiny; sequence of invoice numbers (no gaps/dupes); returns matched.
4. **GSTR-1** (outward) vs sales register; file.
5. Download **GSTR-2B**; reconcile vs purchase register; freeze ITC eligible; park disputed ITC.
6. **GSTR-3B**: output per GSTR-1, ITC per 2B-reconciliation, RCM self-invoiced & paid; pay cash gap.
7. e-way bill vs invoice tie-out (value & count); e-invoice (IRN) coverage if turnover ≥ threshold.
8. TDS: deduct, deposit by 7th, check thresholds (194C/194H/194Q); book TCS on sales if 206C(1H).
9. Stock: physical/perpetual check on key lines; post NRV/ageing provision; reconcile godown.
10. Accrue expenses; party ledger confirmations for large balances; ageing review.

**Quarter / half-year:** TDS returns (26Q); **ITC-04** (job-work) half-yearly/annual per turnover;
advance tax (15/6/9/12 %); debtor-creditor confirmations.

**Year-end:**
1. Cut-off testing (last invoices, goods-in-transit, sale-or-return 6-month triggers).
2. Final stock valuation per chosen formula + full NRV markdown; reconcile book stock to physical.
3. Depreciation — Schedule II (books) and block-WDV (tax); fixed-asset register tie-out; CWIP.
4. Provisions (bad debts, warranty, bonus, gratuity), prepaid/accruals, forex restatement.
5. Reconcile GSTR-1 ↔ 3B ↔ books for the year; GSTR-9/9C turnover & ITC; reverse excess ITC.
6. TDS: 26AS/AIS vs books (both sides); 43B(h) MSME disallowance; 43B statutory-dues check.
7. Finalise TB → P&L → BS (Schedule III); related-party; deferred tax (AS 22).
8. Tax computation; Form 3CD build; ratios for cl.40; management representations.

---

## 4. Common ERRORS & GST / income-tax NOTICE TRIGGERS (garment traders)

All **PRACTICE-NORM / risk-intelligence** (what triggers departmental scrutiny; not a single statute).

- **GSTR-1 vs GSTR-3B mismatch** — outward tax declared in 1 ≠ paid in 3B → DRC-01B / ASMT-10.
- **GSTR-2B vs ITC claimed in 3B** — ITC availed > 2B (post Rule 36(4)/s.16(2)(aa), ~0% buffer) →
  DRC-01C auto-notice.
- **e-way bill vs invoice / turnover** — EWB value >> declared outward supply, or EWBs with no matching
  invoice; common for garment bales moved on challan without conversion.
- **High cash** — cash sales spike, cash deposits in bank vs declared turnover; 269ST receipts;
  40A(3) payments; cash purchases from unregistered parties.
- **Turnover vs bank/UPI inflow** mismatch (AIS/third-party); garment B2C under-reporting.
- **Ratio anomalies** — abnormal GP margin vs industry, sudden ITC:output ratio jump, low tax-to-
  turnover, stock-to-sales outliers → risk-based selection / cl.40 3CD ratio scrutiny.
- **HSN / rate errors** — wrong per-piece slab (5% vs 18%), HSN 61 vs 62 vs 63 misclassification,
  missing 6-digit HSN (mandatory above turnover threshold).
- **RCM not paid** — GTA freight, unregistered job-work, legal/advocate — unreported RCM → ITC & demand.
- **Blocked ITC claimed** — s.17(5) (motor vehicles, personal, free samples/gifts of garments).
- **Credit notes without s.15(3)** — discounts netted off output tax though conditions unmet.
- **TDS defaults** — 194C/194H on broker commission & job-work not deducted; 194Q vs 206C(1H) overlap.
- **Mismatch 26AS/AIS vs ITR** — TDS/turnover reported by customers not matching books.

---

## 5. Tally / Busy interchange (enough to spec an export/import later)

### 5.1 Tally XML — import envelope (official Tally help)

Masters (All Masters report) and vouchers (Vouchers report) use this skeleton (verified on Tally's
sample-XML help page):

```xml
<ENVELOPE>
 <HEADER><TALLYREQUEST>Import Data</TALLYREQUEST></HEADER>
 <BODY>
  <IMPORTDATA>
   <REQUESTDESC><REPORTNAME>All Masters</REPORTNAME></REQUESTDESC>  <!-- or "Vouchers" -->
   <REQUESTDATA>
    <TALLYMESSAGE xmlns:UDF="TallyUDF">
       <!-- LEDGER / STOCKITEM / VOUCHER element(s) -->
    </TALLYMESSAGE>
   </REQUESTDATA>
  </IMPORTDATA>
 </BODY>
</ENVELOPE>
```

- **Ledger master:** `<LEDGER Action="Create"><NAME>…</NAME><PARENT>Sundry Debtors</PARENT>…` plus
  optional ADDRESS/PINCODE/COUNTRYNAME/LEDSTATENAME/EMAIL, GST regn (PARTYGSTIN), opening balance.
  PARENT group must already exist.
- **Stock item master:** `<STOCKITEM Action="Create"><NAME>…</NAME><BASEUNITS>PCS</BASEUNITS>`
  `<PARENT>stock group</PARENT>` plus GST details (HSN, rate), opening qty/rate/value. BASEUNITS = UQC.
- **Voucher (sales/purchase):**
  `<VOUCHER VCHTYPE="Sales" ACTION="Create" OBJVIEW="Accounting Voucher View">` with
  `<DATE>YYYYMMDD</DATE>`, `<VOUCHERTYPENAME>`, `<VOUCHERNUMBER>`, `<ISINVOICE>Yes</ISINVOICE>`,
  repeated `<LEDGERENTRIES.LIST>` (`<LEDGERNAME>`, `<ISDEEMEDPOSITIVE>`, `<ISPARTYLEDGER>`,
  `<AMOUNT>`, party `<BILLALLOCATIONS.LIST>` with `<BILLTYPE>New Ref</BILLTYPE>`) and
  `<ALLINVENTORYENTRIES.LIST>` (`<STOCKITEMNAME>`, `<RATE>`, `<AMOUNT>`, `<ACTUALQTY>`,
  `<BILLEDQTY>`, `<BATCHALLOCATIONS.LIST>`, `<ACCOUNTINGALLOCATIONS.LIST>`). Receipt/Payment/Journal
  use the same VOUCHER shape with the matching VCHTYPE and only LEDGERENTRIES (no inventory).
- **Sign convention:** `<ISDEEMEDPOSITIVE>` = Yes for the debit side; AMOUNT negative = debit in some
  entries — follow an actual Tally export of each voucher type to get signs right. INFERENCE from
  Tally's own advice to "export a voucher to see exact tags."
- **Gateway:** file import, or HTTP POST to `http://<Tally-host>:9000` (XML gateway). Masters must
  exist before vouchers reference them (create groups → ledgers/stock items → vouchers).

### 5.2 Busy interchange

Busy imports/exports via **MS-Excel / CSV templates** (Masters: Accounts, Items with standard header
rows) and **XML**; transactions import via its "Import Transactions" templated Excel, and it also
supports a Tally-to-Busy migration path. **Secondary / vendor docs — confirm exact Busy template
headers against Busy's own help and a sample export from a live Busy install before building.**
INFERENCE: targeting **Tally XML first** (richer, documented, more widely demanded by CAs) and a Busy
**Excel/CSV** template second is the pragmatic order.

### 5.3 Feasibility note (for the RETURN)

See one-paragraph summary in the return.

---

## 6. Garment-specific modelling notes

- **HSN chapters:** **61** knitted/crocheted apparel, **62** non-knitted (woven) apparel, **63** other
  made-ups (bed/table/home linen, sacks, worn clothing). Also 50–60 for fabric/yarn (upstream).
- **Per-piece rate threshold (STATUTE — GST, effective 22-Sep-2025 "GST 2.0"):** readymade garments
  **≤ ₹2,500 per piece → 5%**, **> ₹2,500 per piece → 18%** (same slab logic across HSN 61/62; made-ups
  under 63 similarly value-banded). This **replaced** the old ₹1,000 threshold (5% up to ₹1,000, 12%
  above). **Secondary sources (Busy, CAclubindia, PIB press note) — verify the exact rate notification
  number on cbic-gst.gov.in before hard-coding; keep the threshold effective-dated.** INFERENCE: ERP
  must pick the rate from **per-piece MRP/transaction value**, so rate is a function of unit price, not
  a fixed item attribute — critical for garment correctness.
- **Size/Colour matrix SKUs:** model garment as *style* (parent) × *size* × *colour* = SKU; keep a
  variant matrix so stock, HSN, price-band and UQC attach at SKU level but reporting rolls up to style.
- **Ratio packs / bales / sets:** sold as a pack (e.g. 1-2-2-1 size ratio) or bale; need a
  **composite/kit item** that explodes into component SKUs for stock but invoices as a pack, with
  correct UQC and per-piece value for the rate slab.
- **UQC (STATUTE — GST return requires standard UQC):** garments **PCS** (pieces); fabric **MTR**;
  bales/bundles map to PCS of contained pieces or **NOS**; dozens → PCS. Wrong/free-text UQC is a
  GSTR-1 rejection/mismatch trigger.
- **Broker / agent commission (STATUTE):** TDS **s.194H** @ **2%** (reduced from 5% w.e.f. 01-Oct-2024)
  on commission/brokerage, threshold **₹20,000** p.a. (raised from ₹15,000 w.e.f. 01-Apr-2025). Broker
  also charges **GST 18%** on his commission (forward charge) → claimable ITC. *Rate/threshold are
  recent changes — secondary sources; verify against Finance Act 2025 / s.194H bare text. Note
  renumbering to s.393 under the Income-tax Act 2025 may apply for FY2026-27+.*
- **Job work — stitching / embroidery / dyeing (STATUTE):** principal sends goods on **delivery
  challan** (CGST Rule 45/55); file **Form ITC-04** — **half-yearly** if aggregate turnover > ₹5 cr,
  **annual** if ≤ ₹5 cr (w.e.f. Oct-2021). Job-worker charges GST on job-work service (textile
  job-work rate — confirm current rate, revised around 22-Sep-2025). Goods not returned within 1 yr
  (3 yr capital goods) deemed supplied. *Secondary — confirm ITC-04 frequency & current job-work rate.*
- **GTA / LR freight (STATUTE):** a transporter issuing a **consignment note (LR)** is a GTA. Freight
  under **RCM @ 5% (no ITC)** payable by the recipient (registered person/body corporate/factory
  etc.) unless the GTA opts **forward charge** (Annexure V: 5% no-ITC or 12% with-ITC). Income-tax
  **TDS s.194C** on freight (1%/2%) — **exempt** if GTA furnishes PAN + declaration of owning
  **< 10 goods carriages** (s.194C(6)). *Secondary (gstcouncil flyer, forum) — verify the <10-vehicle
  declaration mechanics.*
- **Sale-or-return / consignment (STATUTE):** see 1.5 — AS 9 recognition on approval; GST invoice at
  earlier of supply or 6 months (s.31(7)); challan movement; consignment stock stays principal's asset.
- **RCM catch-alls to model:** GTA (above), unregistered job-work/purchases, advocate/legal — self-
  invoice + pay + claim ITC. INFERENCE for completeness.

---

## DOWNLOAD MANIFEST

Exact URLs → suggested local path under
`E:\AnvishaMain\docs\compliance\research\downloads\`. **Not yet downloaded (research only);** downloads
need the user's go-ahead. The PIB garment press-note PDF was auto-saved by the research fetch to the
session tool-results folder (binary; text not extractable inline) — re-download to the path below for a
durable copy.

| # | Document | URL | Local path |
|---|---|---|---|
| 1 | ICAI **AS 2** Valuation of Inventories (full text) | https://live.icai.org/bos/vcc/pdf/AS_2.pdf | `downloads/icai_as2_inventories.pdf` |
| 2 | ICAI AS 2 (alt copy, EIRC) | https://www.eirc-icai.org/uploads/background_materials/AS%202_1777005077.pdf | `downloads/icai_as2_eirc.pdf` |
| 3 | Tally **sample XML** (masters & voucher skeletons) | https://help.tallysolutions.com/sample-xml/ | `downloads/tally_sample_xml.html` |
| 4 | Tally **XML integration** (gateway, port 9000, envelope) | https://help.tallysolutions.com/developer-reference/integration-capabilities/method-specific-integration/xml/ | `downloads/tally_xml_integration.html` |
| 5 | Tally **Import Object** attributes (TDL) | https://help.tallysolutions.com/import-object-definition-attributes/ | `downloads/tally_import_object_attributes.html` |
| 6 | Tally **import file definition & events** (All Masters / Vouchers) | https://help.tallysolutions.com/how-to-use-import-file-definition-and-related-events/ | `downloads/tally_import_file_definition.html` |
| 7 | Tally TDL **voucher & invoice customisation** reference | https://help.tallysolutions.com/article/DeveloperReference/tdl_reference/voucher_and_invoice_customisation.htm | `downloads/tally_tdl_voucher_customisation.html` |
| 8 | **PIB** press note — GST 2.0 garment/textile rates (Sep-2025) | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc2025917639401.pdf | `downloads/pib_gst2_garment_rates_sep2025.pdf` |
| 9 | Income-tax Dept — **s.269ST** provision | https://www.incometaxindia.gov.in/w/what-is-the-provision-of-section-269st- | `downloads/itd_269st.html` |
| 10 | Income-tax Dept — **mode of receipts & payments** (cash limits) | https://www.incometaxindia.gov.in/w/mode-of-receipts-and-payments | `downloads/itd_cash_limits.html` |
| 11 | Income-tax Dept — **s.194H** | https://www.incometaxindia.gov.in/w/section-194h-34 | `downloads/itd_194h.html` |
| 12 | Income-tax Dept — **Schedule II** host page | https://www.incometaxindia.gov.in/w/schedule-ii | `downloads/itd_schedule_ii.html` |
| 13 | **GST Council** flyer — Goods Transport Agency under GST | https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Goods%20Transport%20Agency%20in%20GST_11%20September%202017.pdf | `downloads/gstcouncil_gta_flyer.pdf` |
| 14 | GST portal manual — **Form ITC-04** | https://tutorial.gst.gov.in/userguide/inputtaxcredit/Manual_itc04.htm | `downloads/gst_itc04_manual.html` |
| 15 | Tally guide — **Sale on approval under GST** (s.31(7)) | https://tallysolutions.com/gst/sale-on-approval-basis-under-gst | `downloads/tally_sale_on_approval.html` |

**To obtain later (not found as a single primary URL this pass — verify/replace):** ICAI *Guidance Note
on audit of inventories* / traders; the exact **GST rate notification** (CGST (Rate)) implementing the
₹2,500 garment slab on cbic-gst.gov.in; the bare **CGST s.15(3), s.31(7), s.34**; **Companies Act 2013
Schedule II Part C** table (MCA); **Income-tax Rules Appendix I** depreciation table. INFERENCE: these
exist as primary sources but need a targeted fetch.

---

## Source list (used this pass)

- ICAI AS 2 — https://live.icai.org/bos/vcc/pdf/AS_2.pdf
- PIB GST 2.0 garment press note — https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc2025917639401.pdf (binary; not text-extracted)
- Busy — New GST on garments — https://busy.in/gst-rates/garments/
- CAclubindia — GST on clothes w.e.f. 22-Sep-25 — https://www.caclubindia.com/articles/gst-on-clothes-with-latest-tax-rates-amp-hsn-code-w-e-f-22-sep-25-55551.asp
- Income-tax Dept — s.269ST — https://www.incometaxindia.gov.in/w/what-is-the-provision-of-section-269st-
- Income-tax Dept — mode of receipts & payments — https://www.incometaxindia.gov.in/w/mode-of-receipts-and-payments
- Taxguru — Budget 2025 s.194H amendment — https://taxguru.in/income-tax/budget-2025-amendment-section-194h-tds-commission-or-brokerage.html
- Tally sample XML — https://help.tallysolutions.com/sample-xml/
- Tally XML integration — https://help.tallysolutions.com/developer-reference/integration-capabilities/method-specific-integration/xml/
- Tally — sale on approval under GST — https://tallysolutions.com/gst/sale-on-approval-basis-under-gst
- GST Council — GTA flyer — https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Goods%20Transport%20Agency%20in%20GST_11%20September%202017.pdf
- GST portal — ITC-04 manual — https://tutorial.gst.gov.in/userguide/inputtaxcredit/Manual_itc04.htm
- ICMAI — job work / ITC-04 (half-yearly from Oct-2021) — https://icmai.in/upload/Taxation/Courses/PPT/GST_12_1401_2023_1_A.pdf

**Reliability note:** statutory *figures* above (GST garment slab, 194H rate/threshold, 269ST ₹2L,
40A(3) ₹10k/₹35k, depreciation lives/rates, ITC-04 frequency) rest substantially on secondary
commentary this pass. Before the ERP hard-codes any of them, confirm against the bare Act/Rule/
notification (manifest rows 8–14 and the "to obtain later" list). Effective-date every rate.
