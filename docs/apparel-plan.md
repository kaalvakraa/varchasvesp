# Apparel edition: build plan

Source: `E:\AnvishaMain\reports\Apparel ERP module requirements.md` (research, 27 Oct 2026) and the
GRetail Extreme comparison. The user asked to add every feature in that list ("add all"). Work goes
phase by phase; each phase ends with tests green, the docs updated, a commit and a Vercel deploy.

Status key: [ ] to do, [~] in progress, [x] done.

## Phase A: data model and tax (blocks every apparel sale)
- [x] A1 GST rate by price: slab presets (apparel and footwear, effective-dated: before 22 Sep 2025
      Rs 1,000 with 5/12; from 22 Sep 2025 Rs 2,500 with 5/18; footwear before: Rs 1,000 with 12/18),
      item `gst_slab` + `slab_pieces`, rate picked per line after discounts (bill discounts spread
      first), in the TypeScript and Dart rules with shared fixtures; applied in sales, purchase, POS
      (web and offline); credit notes keep the original line rate. The slab exception report moves to
      D2. Also fixed: PATCH routes no longer reset defaulted fields (zod fills defaults inside partial()).
- [x] A2 Styles: style master (design no., brand, category, season, collection), colour library, size
      scales, optional third dimension (fit); SKU generation (one item per colour and size, own code
      and in-store EAN-13), grid entry on sales, purchase, stock and POS screens; colour-size stock grid.
- [x] A3 Sets and ratio packs: a pack item made of SKUs in a ratio, billed as one line, stock moved
      as pieces; slab test per piece or per set (setting).
- [x] A4 Alternate units: buy in dozens or boxes, sell in pieces. Item units with factors (per item or
      for every variant of a style); sales and purchase lines pick the unit and convert quantity and
      rate to the base unit, so stock, GST slabs and valuation always work in pieces.
- [x] A5 Documents: proforma invoice (own PI series, advance requested, converts to order or invoice,
      "not a tax invoice" print); delivery challan reasons under Rule 55 (supply, approval, job work, not
      a supply, lots, exhibition, other) with value and, for supplies, tax on the challan, transporter and
      vehicle, triplicate print; approval memo with goods taken back (stock returns at the cost it left
      at), invoicing of the rest, the s. 31(7) six-month invoice-by date, a "Goods on approval" page and
      dashboard alerts after 30 days and near the six-month limit.
- [x] A6 Wholesale credit: per customer "warn" or "block" when over the credit limit or with a bill
      overdue past the allowed days (orders, challans sent as supplies, invoices; offline field orders
      only warn); owners and admins (sales.approve) can override, recorded in the audit log. Ageing
      30/60/90/180 and over. Interest on overdue at each customer's rate (or one asked for), with the
      s. 15(2)(d) note that it is billed with GST. Party price lists: a discount off the sale rate plus
      fixed item rates, filled in on new sales documents.
- [x] A7 Brokers and agents: any party ledger can be a broker or agent with a commission rate; customers
      carry a default agent and salesman, which fill in on orders and invoices (an invoice from an order
      takes the order's). Commission is earned on money received: each invoice's taxable value, less
      goods returned, times the share of the bill paid (credit notes come off their own invoice, other
      receipts pay the oldest bill first). Brokerage bills post commission expense, credit the agent net of
      194H TDS (2% once the year's commission passes Rs 20,000, or a rate given) and record each invoice's
      share, so returns after a bill net off on the next one; cancelling a bill puts it back as due.
      Salesman targets per month with slabs (from % of target, commission %), against taxable sales less
      that month's credit notes.

## Phase B: store floor (GRetail parity)
- [x] B1 Schemes at the counter: percent off (with a minimum), amount off, quantity and value slabs,
      buy X get Y (free or a percent off the cheapest of each group), combos and hampers at one price,
      date ranges and an on or off switch. A scheme covers items, styles, brands or categories (the
      server turns these into item ids); one rule set in packages/domain/src/schemes.ts with a Dart
      port and shared fixtures, so the offline counter gives the same discounts. Each line takes one
      scheme, a line with its own discount takes none, and every order of up to six schemes is tried
      to find the biggest saving. Bills record the schemes applied. Wholesale invoices do not take
      schemes yet (trade schemes can follow in E or as a later step).
- [x] B2 Gift vouchers sold with their own codes (money held as a liability, no GST until spent on
      goods), paying all or part of a counter bill, balances given back on a void, unspent balances
      written back to income after expiry. Coupon codes (percent with a cap, or an amount; minimum bill,
      dates, uses) and discount cards (percent while valid), both price reductions worked out by
      promoDiscounts in packages/domain so the screen and the server agree. Referral points for the
      member who brings a new one. Lucky draws among the period's bills with a mobile, one win per
      mobile. Online counters only; the offline counter refuses them.
- [x] B3 Returns and exchanges at the counter: lines back against a bill (up to what is left) with a
      reason (size, colour, defect, damaged, did not like, other) and a condition grade (A back on the
      shelf at the cost it left at; B and C to a "Damaged and seconds" store). A B2C credit note at the
      bill's own prices and tax, refunded to the rupee in cash, UPI or card, or as store credit (a gift
      voucher) that pays for the size or colour swap on the next bill. Refunds come out of the shift's
      cash; returns come off GSTR-1 B2CS and the B2C HSN summary, count as credit notes in documents
      issued, and reduce GSTR-3B. Returns page with counts by reason and condition.
- [x] B4 Alterations and repairs: karigars (in-house, or outside with their own ledger), types with
      the customer's charge and the karigar's labour, slips against a counter bill or on their own with
      trial and delivery dates, taken in, given to a karigar, back (outside labour credited to the
      karigar), handed over with the charge collected on a counter bill unless free. Board by stage
      with overdue and trial-today marks, labour by karigar for the month. Removed restaurant tables,
      kitchen tickets, service charge and recipe-on-sale; the demo is now a garment business.
- [x] B5 Made-to-order tailoring: measurement cards per customer and garment (inches, with a photo),
      karigar rates per garment and process, orders with the customer's own fabric or fabric from
      stock, trial and delivery dates, an advance held as store credit for the order; each process
      given to a karigar and marked done (outside labour credited then), ready when all are done; the
      tailoring bill is a counter bill for stitching and fabric with the advance taken off. The board
      flags trials due, deliveries today and overdue orders.
- [x] B6 Shop-in-shop and consignment: each consignee customer gets its own store ("At <name>"),
      so goods sent stay in your stock and books; take-backs return them to the main store. Their
      sales report becomes a tax invoice from that store at the agreed rate (input, price list or
      sale rate), and goes through over a credit limit with a warning. Reconciliation per item:
      sent, taken back, sold, with them, any mismatch, the oldest pieces out (first in, first out)
      with a bill-by date six months on, flagged after 150 days; a stock count bills the shortage.
- [ ] B7 Image catalogue: photos per style and colour, share on WhatsApp, party-wise selection,
      PDF export.
- [ ] B8 Counter extras: bill hold, salesman tagging at billing, rate-discount lock, footfall,
      appointments and tokens, label printing, SMS adapter (demo until a provider key is set),
      card terminal adapter (demo), RFID file import for stock counts.

## Phase C: job work and production
- [ ] C1 Fabric: rolls and dye lots on batches, metres and kg with per-lot conversion, grey and
      finished stores, one dye lot per lay.
- [ ] C2 Job work depth: process routes, challan from one job worker to the next, partial receipts
      with conversion and loss tolerance, shortage debit note, 11 and 35 month alerts with a
      deemed-supply proposal, rate cards, karigar pending view, 194C on job charges, MRP counting
      stock with job workers; job-worker mode (bill processing only).
- [ ] C3 Cut to pack: size-wise BOM lines, cut order (ratio and plies), lay record, QR bundle
      tickets, stage WIP, rejections and rework, piece-rate wages into payroll.
- [ ] C4 Dispatch: transporter, LR number and date, bale or carton packing list; deductions ledger.

## Phase D: compliance and finance
- [ ] D1 Vendor TDS (section 393 with legacy codes), 194Q per-seller tracker, MSME (Udyam, 15 and
      45 day ageing, disallowance report).
- [ ] D2 GSTR-2B and IMS reconciliation (2B JSON import), Rule 37 and 37A lists, e-invoice 30-day
      alert, GSTR-9 summary, GSTR-2A comparison.
- [ ] D3 Post-dated cheques, stock ageing with NRV write-down, bank stock statement (drawing power),
      cost centres per store, channel and GSTIN.
- [ ] D4 Exports: shipping bill and BRC, RoSCTL and RoDTEP scrip ledger with dated rates, inverted
      duty refund working.

## Phase E: channels, CRM and analytics
- [ ] E1 Marketplace settlement import (Myntra, Ajio, Amazon, Flipkart CSV mappings), per-order
      matching, TCS 0.5% and TDS 0.1% receivable, returns versus RTO, suspense register.
- [ ] E2 Shopify and WooCommerce connectors (demo adapters until keys are set).
- [ ] E3 Retail CRM: mobile-keyed profile, size preference, birthday and anniversary automation,
      RFM segments, feedback.
- [ ] E4 Apparel analytics: style, colour, size, season, broker dimensions; sell-through, size curve,
      ageing and dead stock, GMROI, weeks of supply, ATV and UPT, best and worst sellers, salesman
      performance, branch comparison.
- [ ] E5 Open-to-buy, end-of-season markdown runs, pre-book allocation; traceability per lot.

## Conventions
- Rules live in `packages/domain` (TypeScript) with a Dart port in `apps/varchasv/lib/domain` and
  cases in `spec/fixtures` whenever the offline app needs them.
- Every new string goes into all 12 catalogues (`npm run i18n:check`).
- Services that need a paid account (SMS, card terminal, marketplaces, Shopify) ship as working demo
  adapters that switch to the real API when a key is set.
- No em dashes in UI text or docs.
