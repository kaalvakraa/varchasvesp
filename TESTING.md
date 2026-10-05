# Testing Varchasv ERP by hand

This guide is for people trying the system as a real business would. Each section lists things to
do and what should happen. If something behaves differently, that's a bug worth reporting (see the end).

## 1. Get a system to test

**Option A: everything in Docker** (testers who don't develop)

1. Install Docker Desktop.
2. Copy `.env.example` to `.env` and set `SECRETS_KEY`. The command to generate one is in the file.
3. Run:

   ```bash
   docker compose --profile app up --build -d
   docker compose --profile app run --rm seed
   ```

4. Open http://localhost:3100.

**Option B: developer setup.** See *Run it locally* in the README, then run `npm run demo:seed`.

**Testing from other computers on the same network:** set `WEB_ORIGIN=http://<this-pc-ip>:3100` in `.env`,
and open that address on the other machine. `COOKIE_SECURE` stays `false` because this is plain HTTP.

### The demo business

`demo:seed` creates **Shree Ganesh Foods**, a food maker in Pune with a café. It has:

- Six months of history (April to September 2026):
  - raw material purchases and paid supplier bills;
  - monthly production of cakes and cookies;
  - wholesale invoices to customers in Maharashtra, Goa and Karnataka, with receipts;
  - café bills and a credit note;
  - three payroll runs (July to September), with leave and attendance;
  - fixed assets and their depreciation;
  - a September bank statement, expense claims, a catering project, and CRM leads.
- Work left open on purpose, for testers to finish:
  - unpaid and overdue invoices;
  - a planned production order;
  - an open purchase order and an open sales order;
  - a pending leave request;
  - a submitted expense claim and a draft one;
  - three unmatched bank lines;
  - an occupied café table with a kitchen order;
  - follow-ups that are due.

It prints the sign-in emails:

- One **owner**.
- One person per role, with the role name in the address: `+accountant`, `+admin`, `+hr`, `+purchase`, `+sales`, `+storekeeper`, `+viewer`. For example, `tester-ab12+sales@varchasv.test`.

Everyone signs in with the `DEV_DEMO_PASSWORD` from `.env` (or `.env.example`). Run the seed again to
get a fresh business, for example one per tester. Pass `--email` to choose the address and
`--business` to choose the name.

### What is simulated

These parts need a paid provider account. Until one is set up, a simulator runs instead. The simulator
follows the real rules and says on screen that it is simulated.

| Feature | Stand-in | Notes |
|---|---|---|
| e-Invoice (IRN), e-way bill, GST return filing | GSP simulator | The OTP is `575757`. The GST screens show it in test mode. |
| Bank feed (Account Aggregator) | AA simulator | Statement CSV import is real. |
| WhatsApp messages | Logged, not sent | Shown on the lead's timeline. |
| Assistant, reading receipts and bills | Demo mode | Set `ANTHROPIC_API_KEY` for the real thing. |
| Email (invitations, password reset, payslips, scheduled reports) | Written to the API log | Set `SMTP_URL` to send real email. In Docker, read them with `docker compose logs api`. |

## 2. Things to check everywhere

- [ ] **Languages:** switch the language at the bottom of the sidebar. Twelve are available: English, Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi, Assamese and Odia.
  - The whole screen changes, with no leftover English.
  - Numbers stay in 0–9 digits with Indian grouping (₹1,23,456.00).
  - The regional translations are machine drafts. Note any wording a native speaker would not use.
- [ ] **Themes:** light and dark both look right on every screen.
- [ ] **Roles:** sign in as each role and confirm you only see and change what the role allows. The viewer can open screens but cannot save anything.
- [ ] **Phones and tablets:** the web app is usable at phone width.
- [ ] **Prints:** invoices, quotations, payslips and Form 16 print on A4. Amounts in words are correct.
  - The second print language is set in *Settings → GST*.
  - Amounts in words exist in English, Hindi and Marathi. Other languages print the words in English.

## 3. Scenarios by module

### Sign-in and account

| Do this | Expect |
|---|---|
| Sign in with a wrong password 11 times in 5 minutes | Refused. The 11th try is rate-limited, even with the right password. |
| *Forgot password?* on the sign-in page, then use the emailed link | You set a new password and are signed out everywhere. The link works only once and expires after an hour. |
| Click your name at the bottom of the sidebar → change password | Your other browsers and devices are signed out. This one stays signed in. |
| Sign up a second business with the same email (*business switcher → new business*) | Both businesses appear in the switcher. Their data never mixes. |

### Sales

| Do this | Expect |
|---|---|
| Quotation → convert to order → delivery challan → invoice | Each step carries the lines forward. Stock goes out at delivery, not again at invoice. |
| Invoice the Goa or Bengaluru customer | IGST (inter-state). A Maharashtra customer gets CGST + SGST. |
| Invoice a customer beyond their credit limit | A warning, not a block. |
| Generate an e-invoice, then an e-way bill | IRN and signed QR on the print. Cancelling works only within 24 hours, and in order: e-way bill first, then IRN, then the invoice. |
| Credit note for part of an invoice | Stock comes back and the customer's balance drops. You can't return more than was sold. |
| *Reports → Receivables* | Ageing buckets. Overdue invoices match the dashboard's warning. |

### Purchasing and inventory

| Do this | Expect |
|---|---|
| Receive the open flour purchase order in full | The order closes. Receiving more than was ordered is refused. |
| Bill it | The supplier's balance goes up. Entering the same supplier invoice number twice is refused. |
| Return part of a bill | A debit note, and stock goes out. |
| *Inventory → Stock summary* | Quantities and values agree with the purchases, sales and production you made. |
| Transfer stock to the café store | The stock moves. Total value is unchanged. |
| Follow the dashboard's low-stock warning | It opens the stock summary at the reorder list: items below their reorder level, with suggested quantities. |

### Manufacturing

| Do this | Expect |
|---|---|
| Release and complete the planned cake production order (some rejected) | Materials consumed per the recipe, including wastage. Good cakes go into stock at cost. |
| *Manufacturing → Material planning* | Shortages for open orders, with purchase suggestions. |

### Café (POS)

| Do this | Expect |
|---|---|
| *POS → Tables*: add to table T2's order, send a KOT, then bill it | The kitchen screen shows the KOT. The bill closes the table. |
| Bill with a phone number, pay part by UPI and part by cash | Change is shown and loyalty points are earned. The next visit can redeem them, up to the set limit. |
| Sell a coffee | Milk and sugar go out of the café store (recipe on sale). |
| Close the session | Expected and counted cash, with the difference. |

### Accounting and GST

| Do this | Expect |
|---|---|
| Record a receipt from a customer | Their oldest invoices are settled first. |
| *Reports → Trial balance, P&L, Balance sheet* | Debits equal credits and the balance sheet balances. |
| *GST → Returns* for September: prepare GSTR-1 and GSTR-3B, connect, upload, file (OTP above) | You get an ARN. September's invoices are then locked. |
| Lock a period (*Settings → Financial years*), then try to post into it | Refused. |
| *Settings → Audit log* | Every change shows who made it, when, and before/after values. |

### HR and payroll

| Do this | Expect |
|---|---|
| Approve the pending leave request | Leave balance drops. Attendance shows the leave days. |
| Run October payroll, finalize, pay | Payslips with PF, ESI, professional tax and TDS. The EPF ECR, ESI and bank files download. |
| Print a payslip and Form 16 in the second language | Bilingual labels. Amount in words in that language (English, Hindi or Marathi). |
| Full and final settlement for an employee | Leave encashment and gratuity (if eligible). |

### Banking, assets, expenses and projects

| Do this | Expect |
|---|---|
| *Banking → HDFC*: handle the 3 unmatched lines | SMS charges post through the rule. Post the electricity bill as an expense, and the Panchavati UPI as a receipt from Hotel Panchavati. |
| Import a statement CSV from your own bank (remove personal data first) | Columns are detected and lines already booked are matched. |
| *Assets*: run depreciation for October | Straight-line and WDV per class. Running the same period twice is refused. |
| Approve and pay the submitted expense claim | Expense and GST input credit posted, and the employee is paid. |
| Log timesheet hours on the catering project, then bill a milestone | Project cost and profit update, and the invoice links to the project. |

### CRM, dashboard and assistant

| Do this | Expect |
|---|---|
| Move a lead through the pipeline to *won* and convert it | It becomes a customer, and the pipeline value on the dashboard updates. |
| Complete a due follow-up | The dashboard's "follow-up late" warning disappears. |
| *Reports → Builder*: build, save and schedule a report | It runs, exports CSV, and the scheduled email arrives (or is logged). |
| Ask the assistant "Who owes me the most?" | It answers from your data. It never posts anything itself. |

### Offline app (Windows/Android)

Run it with `flutter run -d windows`, or build it with `flutter build windows`; the output is in `apps/varchasv/build/windows/x64/runner/Release`. Both need Visual Studio 2022 with the *Desktop development with C++* workload. Android needs the Android SDK.

| Do this | Expect |
|---|---|
| Connect to the cloud with the owner's email | The device registers and data arrives. |
| Turn off the network, record vouchers, a POS bill and attendance | Everything works and is numbered from the device's own series (e.g. `RA1/26-27/00001`). |
| Reconnect | Changes sync once. Nothing is duplicated, and the web app shows them. |
| Record vouchers on two devices offline | Both sync, each with its own number series, so numbers never clash. |

## 4. Reporting a bug

Please include:

- What you did, step by step, and what you expected.
- What happened instead, with a screenshot.
- Your role, the language you used, light or dark theme, and the browser or device.
- The document number (e.g. `INV/26-27/00012`) if there is one.

The date, number and amount fields are where Indian-format bugs hide. Try lakh and crore amounts,
dates around 31 March / 1 April, and inter-state customers.
