# G-Retail Extreme: what the Reports archive shows

Source: `E:\GretailExtreme\Reports.rar` (52 MB), supplied by the owner on 4 November 2026. Reviewed the same day.
Labels: **[F]** read directly from a file; **[I]** inferred (method stated); **[Q]** a question for the owner.

## 1. How the archive was handled

- Extracted into a fresh folder outside the repository. Nothing from it is committed.
- **Not read or recorded:** cell values in the spreadsheets (headers and shapes only), the three PDFs, and any customer or business names. The report files name about a dozen other businesses through their database connection names; those are left out here.
- **A security note.** About 196 report files contain the word "Password" next to their database connection settings, and nearly all of them embed a connection to a SQL Server database. I filtered those strings out and did not read them, but the files may carry credentials. Treat `Reports.rar` and `Reports.zip` as sensitive: do not share them further, and consider changing the database login if they have left your control.

## 2. What is in it [F]

| Content | Count | Notes |
|---|---|---|
| Crystal Reports layouts (`.rpt`, one `.arpt`) | 1,039 | Print and report designs. No business data inside; they hold the layout and the database fields each report reads |
| Excel workbooks (`.xlsx`, `.xlsm`) | 36 | 29 are G-Retail data exports or test sheets (section 5); 7 are government and bank templates |
| `Reports.zip` | 1 (21 MB) | 950 entries, 946 layouts; all but 2 names are already in the folder, so no new information |
| Subfolders | 2 | `NewOSREP` (7 outstanding-report layouts) and `SISExcelFile` (7 spreadsheets, the shop-in-shop stock and sales exports) |
| Text files | 3 | A thermal counter-slip template, a SQL Server table script, an empty file |
| PDFs, vCard template, Crystal log | 3, 1, 1 | PDFs not opened; the log is Crystal runtime noise |

Report families by file name (approximate): tax invoice and bill prints 199, vouchers (receipts, payments, journals, challans, approvals, alterations) 154, account envelopes and party prints 83, outstanding and ageing 80, sales reports 91, barcode and label prints 69, stock and item reports 60, production and job work 43, purchase 37, GST and tax 31, attendance and payroll 14, orders and delivery 9, other 161.

## 3. The finding that matters most: it runs on Microsoft SQL Server

- [F] `view.txt` is a SQL Server script (`USE [...]`, `CREATE TABLE [dbo].[ViewOpeningTrialBalance]`, `SET ANSI_NULLS ON`).
- [F] Nearly every report (1,037 of 1,039) connects through an ODBC data source (`pdsodbc.dll`), one per customer database, with database names of the form `GRetail_Extreme...` and `GExtreme_<customer>`. A demo database name (`GRetail_Extreme_Demo`) is the most common connection in the folder.

**What follows:** the best migration source is not a spreadsheet or a Tally-style export. It is a **SQL Server backup (.bak) restored to a copy of SQL Server and read with SQL, read-only**. That gives full fidelity for masters, history, bill-wise outstanding, e-invoice evidence and stock. It also answers the open question in the migration spec about which database engine G-Retail uses (D3).

## 4. The G-Retail data model, as far as the reports reveal [I]

Method: the report files list their tables and columns as readable strings. Tables are counted by how many reports mention them. Columns were assigned to tables by co-occurrence across all 1,039 reports (a column that appears in almost every report using a table, and rarely elsewhere). This is a good map, **not an authoritative schema**: some column assignments are noisy, and no data types or keys were read. A restored database (or `INFORMATION_SCHEMA`) will confirm all of it.

522 distinct table and view names appear. The main ones, with reports using each:

### Masters (`mst*`)

| Table | Reports | What it holds |
|---|---|---|
| `mstCompany` | 986 | company, address, GST and tax settings, branch option, financial-year link |
| `mstAccount` | 930 | **every ledger in one table**: customers, suppliers, banks, agents, all other accounts. Columns include `AccountID`, `AccountName`, `AcEntryType`, `BsgrID` (balance sheet group), `AccountCategoryID`, `AgentAccountID`, `RegionID`, `GSTNo`, `PANNo`, `StateID`, address lines, `Mobile1/2`, `Email`, `CreditDays`, `AccountLimit`, `DiscPrc`, `InterestPrc`, bank details (`BankName`, `BankAccountNo`, `IFSCCode`), `TDSID`, member fields (birthday, anniversary, family, card number), `IsActive`, `IsCompositionScheme` |
| `mstItem` | 707 | one row per **sellable barcode**: `ItemID`, `ItemName`, `DesignID`/`DesignNo`, `ColorID`, `Size1`, `ProductID`, `BrandID`, `StyleID`, `ItemGroupID`, `DepartmentID`, `PurcRate`, `LotNo`, `MinStock`, `MaxStock`, mark-up and mark-down percentages, `MesrUnitCode`, `BarcodeType`, `BarcodeShortcut` |
| `mstDesign`, `mstColor`, `mstProduct`, `mstBrand`, `mstStyle`, `mstSize`, `mstProductSize`, `mstSeason`, `mstMaterial`, `mstDepartment`, `mstSubCategory1-3` | 654, 587, 451, 372, 294, ... | the apparel attribute masters; `viewProductSize` (255 reports) is the item-by-size matrix |
| `mstDayBook` | 525 | the voucher books: name, prefix (`VoucherPreFix`), number length, `TransactionDayBookID` |
| `mstFinYear` | 61 | `OpeningDate`, `ClosingDate`, `AllDataLock`, `YearCode`, `GSTFromDate` |
| `mstTax`, `mstHSNCode` | 208, 133 | tax types and HSN, with the GST ledger account ids |
| `mstSalesman` | 226 | salesmen **and** their payroll set-up (basic, DA, HRA, PF, ESI, professional tax, bonus, salary) |
| `mstBranch`, `mstRegion`, `mstState`, `mstUser`, `mstTDS`, `mstProcess`, `mstOrderType`, `mstAttendanceType`, `mstBsgrGroup` | various | branches (rate and purchase options), regions, users, TDS, production processes, balance sheet groups |

### Transactions (`trn*`)

| Table | Reports | What it holds |
|---|---|---|
| `trnSales`, `trnSalesItem` | 314, 269 | **sales invoices, retail and wholesale in one**: voucher number and date, party, tax amounts (`CGST`, `SGST`, `IGST`), and the way it was paid (`CashAmt`, `CardAmt`, `ChequeAmt`, `CreditNoteUseAmt`, `OsAmt` left on account), `SalesType`, `TranType`, `DayBookID`, salesman, agent commission, e-way bill, TCS and TDS fields, loyalty and scheme fields |
| `trnWhSalesOrder`, `trnWhSalesOrderItem` | 93, 82 | wholesale sales orders (with `viewWhSalesOrderBalance`) |
| `trnPurchase`, `trnPurchaseItem`, `trnPurcOrder*`, `trnInChallan*`, `trnOutChallan*` | 54, 44, ... | purchase bills, orders, inward and outward challans |
| `trnStock`, `trnStockInOut`, `trnStockInOutItem`, `trnStockInOutBox` | 62, 69, 56, 13 | stock movements, branch transfers (`FromBranchID`, `ToBranchID`, `StockInOutStatusID`), box scans |
| `trnCsbn`, `trnCsbnAcct`, `trnCsbnAcctBill` | 47, 48, 29 | **cash and bank vouchers** (receipts and payments, `PayRec`, `ChequeNo`, `ClearingDate`, `TDSPrc`) with **bill-wise settlement** lines (`ReceiveAmt`, `RecType`, `ModuleVoucherNo`, `DiscountAmt`) |
| `trnJV`, `trnJVAcct` | 14, 14 | journal vouchers (with TDS fields) |
| `trnBillWiseReceipt*` | 6 | bill-wise receipts with adjustment and commission |
| `trnEInvoice` | 31 | **e-invoice evidence**: `EInvoice_IRN`, `EInvoice_AckNo`, `EInvoice_AckDt`, `EInvoice_SignedQRCode`, `EInvoice_SignedInvoice`, response and cancel JSON, plus `EwbNo`, `EwbDt`, `EwbValidTill`, vehicle and transporter fields |
| `trnEwayBill`, `trnEwayBillItem` | 5 | e-way bill detail |
| `trnApproval*`, `trnSample*`, `trnAlterIR*`, `trnSalesMeasurement`, `trnCreditNoteIssue`, `trnDeliveryOrder`, `trnDayClose` | various | approval memos, samples, alterations and tailoring, credit notes, delivery orders, day close |
| `trnJob*`, `trnProcessPlanning*`, `trnUnFinishJobIssue*`, `trnMaterialPurchase*` | 43, 23, ... | job work, production planning, piece-rate payroll |

### The views that matter for migration

| View | Reports | Why it matters |
|---|---|---|
| `ViewOsCreate`, `ViewOsAdjust`, `ViewOsBalance`, `ViewOsBalancePeriodWise` | 80, 59, 62, 24 | **bill-wise outstanding for customers**: bill total, bill type (`OsType`, `DrCr`), the module and id that created it (`ModuleType`, `ModuleID`), and each adjustment (`AdjVoucherNo`, `AdjVoucherDate`, `AdjAmount`, `AdjDiscAmount`, `TDSAmt`). `viewPurcOS*` is the same for suppliers |
| `ViewSalesGSTDetail`, `ViewPurchaseGSTDetail` | 141, 18 | tax by line, for GST reconciliation |
| `viewProductSize`, `viewSalesItemDesignColorRateLotWise`, `viewStockinoutItemDesignColorRateLotWise` | 255, 29, 12 | the item matrix and stock-by-design views |
| `ViewOpeningTrialBalance` (from `view.txt`) | 1 | opening trial balance by company unit, branch, year and account |

## 5. Spreadsheet exports found [F: headers and shapes only]

These are the exports G-Retail users already produce, so each is a **practical interim import format** while the SQL Server connector is built.

**Sales line export** (28 to 32 columns, about 1,100 data rows in the largest): Brand Name, Branch Name, Voucher Date, Barcode, Item ID, Account Name, Region Name, DesignNo, Fabric, Fit, Product Name, Item Name, Style, HSNCode, Size, (R.Sales Voucher No, R.Sales Voucher Date), Qty, Sales Qty, WhSale Rate1, Amount, Taxable Amt, Item Disc Amt, CGST Amt, IGST Amt, Amt With Tax, Mobile1, GST No, City Name, (Agent Name), Voucher No, Voucher With Prefix.

**Stock exports**: Brand Name, Company Barcode, Design No., Color, Quantity, Packing Quantity, Style, Sleeves, Neck, Gender, WhSales Rate, MRP (about 1,730 rows); variants add Barcode, Product, Lot No, Size, Fabric; a simpler form has Brand, Barcode, ItemName, DesignNo, Color, Size, MRP, Qty, Company Barcode (about 1,030 rows).

**Tax invoice export**: Sr.No., Barcode, Company Barcode, Design No, Size, Qty, MRP, Sales Rate, Disc %, Gross Amount, Item, HSN Code, Net Rate, Net Amt.

**One headerless sheet** of about 7,400 rows by 15 columns (text, number and amount columns) with no label row; its meaning needs the owner's confirmation.

**Government and bank templates the users file through** (so G-Retail data is turned into these by hand or by macro): the GSTR-1 offline workbook template (two versions), the GSTR-3B Excel utility, the GSTR-4 offline utility, the MSME layout workbook, the e-way bill preparation tool, and the HDFC bulk payment format. These tell us what outputs a G-Retail customer expects from Varchasv (section 7).

## 6. Other findings

- **Thermal receipt template language** [F]: `ReceiptPrint_ForWhCounterSlip.txt` is a text template with `<text="..." width="42" align="C">` lines, `{VoucherNo}`-style placeholders and `[DETAIL]` repeat blocks (42 characters wide). If Varchasv adds raw thermal printing (discovery Q-09), supporting this layout style gives G-Retail customers familiar counter slips.
- **The print estate is large** [F]: more than 1,000 layouts, many customer-specific copies of the same invoice or voucher (dates in names, "Copy", per-customer variants). A migrating customer will expect their own invoice layout. Varchasv's print pages are fixed (18 pages); a template choice per document type is a likely requirement, not a migration item.
- **Many deployments** [F]: the layouts connect to more than a dozen differently named databases, so this folder came from an implementer's machine. Layouts are not a trustworthy guide to one customer's custom fields.

## 7. What this changes

### 7.1 For the migration engine (`UNIVERSAL_MIGRATION_ENGINE_SPEC.md`)

1. **D3 is largely answered.** The G-Retail connector should be a **SQL Server read-only extractor** run against a restored backup, with a spreadsheet fallback built on the export layouts in section 5. The connector contract is unchanged; this is a connector that reads relational tables instead of files.
2. **Gap G2 (bill-wise opening outstanding) has a real source.** `ViewOsCreate`, `ViewOsAdjust` and `ViewOsBalance` give bill totals, due behaviour and every adjustment, which is exactly the open-bill data the engine needs. Cash and bank vouchers carry bill-wise allocations in `trnCsbnAcctBill`.
3. **Gap G5 (e-invoice evidence) has a real source.** `trnEInvoice` stores the IRN, acknowledgement number and date, signed QR and signed invoice, and the e-way bill number and validity. These can be preserved on historical invoices; they must never be regenerated.
4. **One table for all ledgers.** `mstAccount` mixes customers, suppliers, banks, agents and every other account; the mapping must classify by `AcEntryType`, `BsgrID` and the account-group relation, not by table. Retail and wholesale invoices share `trnSales`; separate them by `SalesType`, `TranType` and `DayBookID`.
5. **Employees come from `mstSalesman`**, which also holds the payroll structure. Piece-rate payroll sits in the production tables.
6. **New fidelity checks** for the reconciliation engine: payment mode splits on an invoice (`CashAmt`, `CardAmt`, `ChequeAmt`, `CreditNoteUseAmt`, `OsAmt`) must map to tenders and receivables correctly.

### 7.2 For the product (not migration)

- Export **GSTR-1 in the offline workbook layout**, a **GSTR-3B** summary, **GSTR-4**, the **MSME** form and an **e-way bill bulk upload** file, plus a bank **bulk payment** file. G-Retail customers do all of these through Excel utilities today; matching them is a visible advantage. (Varchasv already builds GSTR-1 and 3B JSON for the portal; the Excel layouts are additional.)
- **Per-document print templates** and **thermal slip layouts** (above).

## 8. What I need next [Q]

1. **A SQL Server backup (.bak) of the G-Retail demo database** (`GRetail_Extreme_Demo`), or read-only access to it. A demo database has no real customer data, which avoids the privacy problem entirely. If there is no demo backup, a small test company with invented data would do.
2. The **G-Retail version number** and the SQL Server version it runs on (shown in G-Retail's About box, and in SQL Server Management Studio).
3. Confirmation of what the headerless 7,400 row sheet is.
4. Whether the owner wants the **interim spreadsheet importers** built now (sales lines, stock, tax invoice layouts) while the SQL Server connector waits for the backup. These are small and would let a G-Retail customer bring in masters, stock and sales history immediately.

## 9. Limits of this review

- Column-to-table assignment is statistical (section 4). Data types, keys, constraints and row counts are unknown until a database is available.
- No row data was examined; spreadsheet cell values and PDFs were deliberately not read.
- The layouts reflect many customers' configurations, so a column existing in a layout does not mean a given customer fills it.
