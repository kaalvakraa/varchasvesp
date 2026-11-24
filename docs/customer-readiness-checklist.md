# Customer readiness checklist, by feature (A to D)

Status reviewed on 23 November 2026. Use it as a working list: tick a box only when the evidence is attached (a file, a report, a named person's note). A ticked "built and tested" box means code and automated tests exist; it is not a review, an acceptance or a certificate.

## The five gates every feature passes

| Gate | Meaning | Who |
|---|---|---|
| G1 Built and tested | Code, automated tests passing, seen on a running copy in light, dark and at 375px where there is a screen | Engineering |
| G2 Real-data check | Run on real-looking data from a real business (a copy, never the live books) and the figures compared with their current system or the portal | Engineering with the customer |
| G3 Specialist review | A named specialist reads the outputs and records what they accepted and what they changed (CA for accounting, tax and GST; a payroll practitioner for payroll; a warehouse owner for stock flows) | CA or practitioner |
| G4 Pilot | Used for a full month end (and a quarter, for returns) by a friendly customer, in parallel with their existing system, with every difference explained | Customer and support |
| G5 Release evidence | The review, the pilot result and the version tested are filed together, and the customer-facing wording matches what was actually proven | Owner |

The cross-cutting items in section 1 apply to every feature.

---

## 1. Cross-cutting (all modules)

| Item | Done | Evidence needed |
|---|---|---|
| Installed demo and hosted app run the same version as the source, with all migrations applied | [ ] | Version and migration count on each; installed demo is at migration 0148 and has none of D |
| Hosted database has migrations 0180 to 0183 (month lock, bank evidence, sign-off hash, item GST treatment) | [ ] | Backup taken first, ledger count, app-role privileges checked |
| Full automated suite green on a clean checkout | [x] | 187 API files, 620 domain, 126 web at 19 Nov (two files flake under load and pass alone) |
| Backup and restore drill: restore into a fresh database and reconcile the trial balance | [ ] | Dated restore note with the reconciled figures |
| Audit trail meets the Companies (Accounts) Rules edit-log requirement; CA maps each requirement to what the system records | [ ] | CA note; sample log extract for an edited and a cancelled entry |
| Roles and approvals: maker and checker on bank posting, write-downs, month reopen, rate exceptions; direct-post right granted deliberately | [x] built / [ ] reviewed | Role matrix reviewed by the owner |
| Month close lock, opening freeze and append-only saved reports verified on the customer's own data | [ ] | Close, attempt a backdated entry, reopen with reason |
| Independent penetration test of the hosted app, findings fixed | [ ] | Report and fix list |
| Data protection (DPDP Act 2023): consent, retention, deletion, breach procedure | [ ] | Advice note and a written procedure |
| Support process, known-issues list, upgrade and rollback plan for installed copies | [ ] | Documents |
| User guide, month-end checklist, and a one-page "what this software does not do" | [ ] | Documents |
| Licence and sales wording: no "certified", "GST-compliant" or "CA-approved" unless literally true and documented | [ ] | Reviewed text |
| Translations: only English is real; the other 11 languages hold English placeholders | [ ] | Decide: translate, or sell English only |
| Browsers: Chrome checked; Edge and Firefox not tested; keyboard shortcut conflicts unverified | [ ] | Manual pass on Edge and Firefox, Windows and Mac |

---

## 2. Part A: first-run quality

| ID | Feature | G1 | G2 | G3 | G4 | Open items before customers |
|---|---|---|---|---|---|---|
| A1 | Ledger statement (search, filters, period balance, CSV, print) | [x] | [ ] | [ ] | [ ] | Compare a customer's ledger with their current software, line by line |
| A2 | Navigation (dark section rail, feature list, workspace) | [x] | n/a | n/a | [ ] | Watch two real users find five tasks without help |
| A3 | Phone layouts and POS | [x] | [ ] | n/a | [ ] | Counter staff try a full shift on a real phone and a real thermal printer |
| A4 | Translations | [ ] | n/a | [ ] | n/a | English only today |
| A5 | Accountant review of GST exports | [ ] | [ ] | [ ] | n/a | On hold: needs a CA and the test pack |
| A6 | Real GSTR-2B Excel and JSON acceptance | [ ] | [ ] | [ ] | n/a | On hold: needs real portal files |
| A8 | G-Retail migration | [ ] | [ ] | [ ] | [ ] | On hold: needs the SQL Server backup; headers checked against notes only |

---

## 3. Part B: GST and compliance

For every row also tick: figures agree with the portal for at least three real months; nothing is sent to the portal automatically; a CA has initialled the output.

| ID | Feature | G1 | G2 | G3 | G4 | Open items before customers |
|---|---|---|---|---|---|---|
| B10 | 3B comparison (ERP, portal, accountant) | [x] | [ ] | [ ] | [ ] | Three real months |
| B11 | 2B-driven ITC with accept and reject | [x] | [ ] | [ ] | [ ] | Real 2B file; rule 36(4) wording confirmed by CA |
| B12 | 3.1.1 e-commerce supplies | [x] | [ ] | [ ] | [ ] | A customer who actually sells through an e-commerce operator |
| B13 | 3.2 composition and UIN split | [x] | [ ] | [ ] | [ ] | Real mixed customer base |
| B14 | 6.1 payment detail | [x] | [ ] | [ ] | [ ] | Compare with a filed return |
| B15 | 5.1 interest | [x] | [ ] | [ ] | [ ] | CA confirms the current rule and the cash-balance benefit |
| B16 | GSTR-1 amendments and GSTR-1A | [x] | [ ] | [ ] | [ ] | Real amendment month |
| B17 | Wider 2B sections and IMS | [x] | [ ] | [ ] | [ ] | IMS is captured by hand only; say so |
| B18 | Manual filing setting | [x] | [ ] | [ ] | [ ] | Defaults to manual; confirm no simulator in production |
| B19 | GSTR-9, 9C, GSTR-4, approvals | [x] | [ ] | [ ] | [ ] | Labelled incomplete estimates; CA must complete them |
| B20 | Line-level nil-rated, exempt and non-GST classification, GSTR-1 Table 8 | [x] | [ ] | [ ] | [ ] | Check against the GSTN schema; treatment is read from the item as it is now; no screen for item treatment yet |
| B21 | Export and SEZ (zero-rated) reporting | [x] | [ ] | [ ] | [ ] | Not covered by the new nature test; add an export case with a real LUT |
| B22 | E-invoicing (if a customer is above the threshold) | [ ] | [ ] | [ ] | [ ] | A simulator route exists; the real IRP route through a GSP, real credentials and real acknowledgement numbers have not been exercised (check the code first, then prove it) |

---

## 4. Part C: distributor phases

Tick G2 against a real distributor's warehouse, not a demo. Tick G3 with the warehouse owner for stock flows and with the CA for anything that posts to the ledger.

### Stock valuation and cost

| ID | Feature | G1 | G2 | G3 | G4 | Open items |
|---|---|---|---|---|---|---|
| C21 | Valuation policy (FIFO default, locked once stock exists) | [x] | [ ] | [ ] | [ ] | CA approves FIFO and the closing-stock method in writing |
| C22 | Stock-to-ledger tie-out and closing-stock journal | [x] | [ ] | [ ] | [ ] | Run two monthly closes on real data; statements read the register |
| C23 | Lot landed cost | [x] | [ ] | [ ] | [ ] | Freight with and without GST, GTA reverse charge treatment |
| C24 | Lot margins | [x] | [ ] | [ ] | [ ] | Compare with the customer's own margin report |

### Availability and sales

| ID | Feature | G1 | G2 | G3 | G4 | Open items |
|---|---|---|---|---|---|---|
| C25 | Variant and date availability | [x] | [ ] | n/a | [ ] | Two salespeople try to promise the last pieces together |
| C26 | Reservations | [x] | [ ] | n/a | [ ] | Race test on a real order flow |
| C27 | Backorders | [x] | [ ] | n/a | [ ] | |
| C28 | Credit exposure | [x] | [ ] | [ ] | [ ] | Customer agrees the single exposure definition |
| C29 | Order timeline | [x] | [ ] | n/a | [ ] | |
| C30 | Colour-size grid | [x] | [ ] | n/a | [ ] | Apparel customer enters a real season's order |

### Warehouse and dispatch

| ID | Feature | G1 | G2 | G3 | G4 | Open items |
|---|---|---|---|---|---|---|
| C31 | Bins and locations | [x] | [ ] | n/a | [ ] | Real put-away on a real shelf layout |
| C32 | Pick lists from reservations | [x] | [ ] | n/a | [ ] | |
| C33 | Scan verification | [x] | [ ] | n/a | [ ] | Real scanners and labels |
| C34 | Cartons and packing lists | [x] | [ ] | n/a | [ ] | Print on the customer's printer |
| C35 | Dispatch, LR, freight | [x] | [ ] | [ ] | [ ] | Freight GST on GTA; LR numbers from real transporters |
| C36 | Proof of delivery, short and damaged | [x] | [ ] | n/a | [ ] | Photos from a real driver's phone |

### Purchasing

| ID | Feature | G1 | G2 | G3 | G4 | Open items |
|---|---|---|---|---|---|---|
| C37 | Supplier terms, lead time, minimum order | [x] | [ ] | n/a | [ ] | |
| C38 | PO confirmation, revised dates, approval limits | [x] | [ ] | n/a | [ ] | Approval limits per person agreed with the owner |
| C39 | Scan receiving | [x] | [ ] | n/a | [ ] | |
| C40 | Shortage and damage claims, debit notes | [x] | [ ] | [ ] | [ ] | Supplier credit note numbers captured (new); credit notes without number or cited invoice match by amount and date only |
| C41 | Three-way match | [x] | [ ] | [ ] | [ ] | |
| C42 | Supplier scorecard | [x] | [ ] | n/a | [ ] | |
| C43 | Quote comparison and the supplier RFQ page | [x] | [ ] | n/a | [ ] | Link is copied by the buyer; no sending |

### Analysis and controls

| ID | Feature | G1 | G2 | G3 | G4 | Open items |
|---|---|---|---|---|---|---|
| C44 | Margin bridge | [x] | [ ] | [ ] | [ ] | |
| C45 | Restock suggestions | [x] | [ ] | n/a | [ ] | Rules and statistics only; owner checks the first month's suggestions |
| C46 | All reconciliation checks | [x] | [ ] | [ ] | [ ] | CA reads what each check means |

---

## 5. Part D: accounting

Every D row needs the CA (G3). Do each on a copy of a real business's books.

| ID | Feature | G1 | G2 | G3 | G4 | Open items before customers |
|---|---|---|---|---|---|---|
| D1 | Bank exception queue, proposed vouchers, BRS and exports | [x] | [ ] | [ ] | [ ] | Real statements from three banks; maker and checker roles set up |
| D1a | Bank posting policy (suggest, approve, direct right) | [x] | [ ] | [ ] | [ ] | Owner decides who holds the direct-post right |
| D1b | BRS as on a past date, excluded lines schedule | [x] | [ ] | [ ] | [ ] | CA reads the schedule layout |
| D2 | Close cockpit and CA workpapers | [x] | [ ] | [ ] | [ ] | Run a real month end; sign-offs bound to findings |
| D2a | Month close lock and reopen | [x] | [ ] | [ ] | [ ] | Concurrent users tried by the pilot customer |
| D2b | Opening balance freeze and restatement path | [x] | [ ] | [ ] | [ ] | CA agrees the freeze rule and the reopening route |
| D3 | Voucher templates, accruals and prepayments | [x] | [ ] | [ ] | [ ] | |
| D4 | Anomaly checks | [x] | [ ] | [ ] | [ ] | False-positive rate on real books |
| D5 | Loans and capital spending forecast | [x] | [ ] | [ ] | [ ] | |
| D6 | Document inbox | [x] | [ ] | n/a | [ ] | |
| D7 | Supplier statement reconciliation | [x] | [ ] | [ ] | [ ] | Real statements in at least three layouts; credit note limits above |
| D8 | Import and conversion studio | [x] | [ ] | [ ] | [ ] | Real Excel files from the customer; G-Retail exports; undo rule explained |
| D9 | 13-week cash forecast | [x] | [ ] | [ ] | [ ] | It is a plan, not a prediction; payroll and interest limits stated |
| D10 | Stock policy: FIFO, closing stock posted to the trading account, one register basis | [x] | [ ] | [ ] | [ ] | CA approves in writing; two real closes |
| D11 | Generic voucher cancel rule (documents cancel from the document) | [x] | [ ] | [ ] | [ ] | Staff trained on where to cancel what |
| D12 | Write-down and provision approval | [x] | [ ] | [ ] | [ ] | CA confirms lower of cost and net realisable value policy and the age bands |
| D13 | TDS on non-salary payments (26Q) | [x] | [ ] | [ ] | [ ] | CA confirms the rent, director, no-PAN and exception rules; FVU validation of a real file |
| D14 | TCS (27EQ) | [x] | [ ] | [ ] | [ ] | CA confirms the 2% rates and the no-PAN rate; FVU validation |
| D15 | Payroll, professional tax, PF, ESI, TDS on salary | [x] | [ ] | [ ] | [ ] | Payroll practitioner checks a real month; Assam and every state the customer uses; ECR and ESI file validation on the portals; no state-wise professional tax dates |
| D16 | Freight and GTA reverse charge, non-recoverable GST | [ ] | [ ] | [ ] | [ ] | Applicability-aware treatment still to be built and reviewed |

---

## 6. Rules to confirm with a qualified person

These came from commentary or the owner's notes, not from the Act's own text, which could not be read. None should reach a customer's return until a CA has confirmed it.

| Rule | In the system | Confirm |
|---|---|---|
| Rent TDS from 1 April 2025 | Rs 50,000 per month or part of a month, aggregated by the recorded rental month; 10% building, 2% machinery | Payer applicability, original allocations and actual payment/credit timing; [official section 194-I](https://wmstatic-prd.incometaxindia.gov.in/web/guest/w/section-194-i-19), [Finance Act 2025 highlights](https://incometaxindia.gov.in/news/highlights-to-finance-act-2025.pdf) |
| Director fees | No threshold, 10% | Section and rate |
| TCS scrap, timber under a forest lease, tendu leaves | 2% from 1 April 2026 | Rate, section 394 mapping, the no-PAN rate (twice the rate or 5%, kept) |
| Higher rate without PAN, lower-deduction certificates | Typed rates cannot lower it; exceptions need authority, reference, validity | Which exceptions the law allows for no-PAN payees |
| Assam professional tax | Schedule to March 2025; revised slabs from April 2025 | Gazette notification, boundary at Rs 25,000 |
| Other states' professional tax | Seven implemented; the rest report "unsupported" | State, slabs, due dates per customer |
| GST nature of supply | Posted treatment and item facts are retained. Unknown legacy facts block export for review. | Original document evidence, GSTR-1 Table 8 and 3B JSON against the current utility/schema |
| Interest on late GST | Current guidance as of the build | Period and cash-balance benefit |

---

## 7. Release sign-off (one per customer)

| Item | Name | Date | Evidence |
|---|---|---|---|
| CA reviewed outputs and test pack | | | |
| GST practitioner reviewed three real months | | | |
| Payroll practitioner reviewed a real month | | | |
| Pilot month end and quarter completed, differences explained | | | |
| Backup restore drill passed | | | |
| Penetration test findings closed | | | |
| Installed copy and hosted app at the same version | | | |
| Customer-facing wording checked against this list | | | |
| Owner approves release | | | |
