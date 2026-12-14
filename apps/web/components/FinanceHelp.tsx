import { BookOpen, ChevronDown } from "lucide-react";

type Guide = { title: string; rows: [string, string][] };

const guides: Record<string, Guide> = {
  "/gst/workspace": {
    title: "Check purchases and filing dates",
    rows: [
      ["Filing calendar", "Check due dates and outstanding returns. The quarterly switch changes the ERP calendar. Confirm your registration’s filing frequency on the portal first."],
      ["GSTR-2B check", "Download the period’s input tax credit (ITC) statement from the GST portal. Selecting JSON imports it immediately. For Excel, check the preview and period before importing. Compare supplier invoices with purchase bills."],
      ["Accept local review · Hold/query", "Accept a difference only after checking the bill. Hold it while you ask the supplier. A local decision can affect the 2B-based credit calculation. Record the actual Invoice Management System (IMS) status separately."],
      ["E-invoice window", "Find sales invoices waiting for an Invoice Reference Number (IRN) and see the time remaining."],
      ["Rule 37", "Review unpaid supplier bills and credit at risk. This list estimates the exposure. Check the payment history before recording a reversal."],
    ],
  },
  "/gst/returns": {
    title: "Prepare a return and record filing",
    rows: [
      ["Tax period · Apply", "Load one month. The section shortcuts jump down this page. First check sales, then reconcile purchase credit, then review tax payable."],
      ["GSTR-1 · Summary / Transactions", "This statement reports outward supplies. Summary groups sales. Transactions lets you search a document or party. B2B covers registered customers, B2CL covers large interstate consumer invoices, B2CS covers other consumer sales and EXP covers exports."],
      ["Notes, HSN and documents", "Credit notes reduce the relevant sales. HSN groups products by classification. Check document number ranges and cancellations against the sales register."],
      ["Amendments · GSTR-1A", "Use amendments for earlier periods. For a correction in the same period, find GSTR-1A in the 3B manual filing record. Check its availability after GSTR-1 and before filing GSTR-3B. Save corrections and record the external filing separately."],
      ["GSTR-3B · Books / GSTR-2B", "3B summarises tax due and eligible purchase credit. Books uses the ERP records. The 2B view uses imported statement decisions. Check the basis shown, especially if a statement is missing. Save the intended basis in the filing record."],
      ["3.1 · 3.2 · 4 · 5 · 5.1 · 6.1", "Review sales and reverse charge, interstate breakdown, ITC and reversals, exempt and non-GST purchases, interest and late fees, then the credit and cash calculation. Cash payable is an estimate until reconciled with the portal."],
      ["Compare · Save figures", "Compare the ERP, portal and accountant’s final amounts. Expand the manual details to enter missing inputs and evidence. Save figures to recalculate the working."],
      ["Mark as reviewed · Record as filed", "Review the saved figures. After actual portal filing, enter the acknowledgement reference number (ARN), filing date and evidence. Reopen changes the local record only."],
      ["Download JSON / Excel", "Download all GST exports saves a ZIP and a copy under backups / GST Returns. Choose the annual FY separately. Check the drafts, complete the applicable GSTN workbooks and generate final JSON in the utilities. Enter GSTR-1A changes on the portal. Never upload a ZIP or practice records."],
      ["Simulator · Upload · File with EVC", "In demo mode, connect with the test OTP, upload a copy, then use the verification code to practise filing. These steps can lock local records. Only the GST portal can confirm a real submission."],
    ],
  },
  "/gst/compliance": {
    title: "Review credit, annual returns and approvals",
    rows: [
      ["GSTR-2A", "Import the portal’s changing supplier statement in JSON. Compare it with the period’s 2B statement to find missing invoices, mismatched amounts and potential supplier filing issues."],
      ["Rule 37A · Reverse / Reclaim", "Check supplier filing status for the financial year. Reverse records a credit adjustment against the chosen account. Reclaim records its recovery when eligible. Both affect the books."],
      ["Annual working · GSTR-9", "Enter the year in which the financial year starts. Review annual sales, purchase credit and tax figures. Switch between the imported 2B and books comparisons to investigate gaps."],
      ["GSTR-9C · GSTR-4", "9C is the annual reconciliation statement. Here it compares books and documents. GSTR-4 is the annual composition return. The rate field drives an estimate. Confirm which form applies before using the working."],
      ["Save annual workpaper · Review", "Add missing schedules, references and evidence. Save before an independent review. CSV exports support checking. Record an externally filed return with its ARN, date and proof."],
      ["Return approval", "Select GSTR-1 or 3B and enter MMYYYY. Request approval to capture the figures. Expand the snapshot to review them. Approve or reject with a reason. Changed figures require fresh review."],
    ],
  },
  "/gst/exports": {
    title: "Track overseas shipments and refunds",
    rows: [
      ["Shipments · Update", "Record the shipping bill, port, bank realisation certificate and money received. Use the balance and due date to chase export proceeds."],
      ["Incentive rates", "Choose RoDTEP or RoSCTL, tariff prefix, rate and dates. Review earned amounts and missing rates. Delete removes a rate."],
      ["Scrips · Use", "Add an issued duty credit, then record each amount used, its date and purpose. Check the available balance and expiry."],
      ["Inverted duty refund", "Choose dates and an output rate to estimate a refund where input tax rates exceed output rates. This screen tracks trade exports. Return downloads are under GST returns."],
    ],
  },
  "/gst/slab-exceptions": {
    title: "Check the rate charged on each sale",
    rows: [["From / To · Show", "Compare the charged rate with the ERP’s expected rate for the item’s piece value. Investigate the listed documents and differences before correcting any invoice."]],
  },
  "/settings/gst": {
    title: "Set up GST and invoice printing",
    rows: [
      ["Filing method", "Choose manual filing to record the accountant’s portal acknowledgement. The GSP simulator lets you practise the provider workflow."],
      ["E-invoice · E-way bill threshold", "Set the ERP’s invoice registration and goods movement checks for this business. Confirm the applicable requirements separately."],
      ["Print settings · Save", "Choose bilingual printing, the second language, bank details and invoice terms. Save applies the settings to the business."],
    ],
  },
  "/accounts/vouchers": {
    title: "Find an entry or approve a journal",
    rows: [
      ["All · Payment · Receipt · Contra · Journal", "These tabs filter existing entries. Set the dates and apply the filter. Open a voucher number to inspect its debit and credit lines."],
      ["New voucher", "Enter a payment, receipt, transfer or adjustment. For example, record an electricity payment here. A sales invoice already posted by Sales has its own voucher."],
      ["Held journals · Approve / Reject", "Check the accounts, amount and narration. Another authorised person can post the journal or reject it with a reason. The person who entered it cannot self-approve."],
      ["Print all as PDF", "Open a print view for the selected period and voucher type. Use the browser’s Save as PDF option to keep a copy."],
    ],
  },
  "/accounts/vouchers/new": {
    title: "Choose the right voucher",
    rows: [
      ["Payment (F5) · Receipt (F6)", "Payment records money going out, such as rent. Receipt records money coming in. For a customer paying specific invoices, use Bill wise receipt to allocate it."],
      ["Contra (F4)", "Move funds between your own cash and bank accounts. For a cash deposit, debit the bank and credit cash."],
      ["Journal (F7)", "Record a non-cash adjustment. For example, debit an expense and credit an amount payable for a cost incurred before the bill arrives."],
      ["Add line · Remove", "Split an entry across accounts. Remove deletes a draft row. Check the difference reaches zero and the date, accounts and reference are correct."],
      ["Post voucher · Cancel", "Post commits the entry or sends a controlled journal for approval. Cancel leaves the form. Cancelling a posted voucher is a separate action on its detail page."],
    ],
  },
  "/accounts/vouchers/detail": {
    title: "Check or correct a posted voucher",
    rows: [["Voucher lines", "Compare the debit and credit, narration and source. Check the original document before making a correction."], ["Cancel voucher", "Where permitted, provide the reason to reverse a posted entry. The cancelled voucher stays in the history. Enter the corrected transaction separately."]],
  },
  "/accounts/chart": {
    title: "Find or set up a ledger",
    rows: [["Groups · Search · Show archived", "Filter accounts by group or name. Open the account name to inspect its ledger for the period."], ["New account · Edit · Save", "Choose a group that puts the balance in the right part of your reports. The pencil edits an existing ledger. Archive an unused account to retain its history."]],
  },
  "/accounts/bill-receipt": {
    title: "Allocate money to open bills",
    rows: [["Receipt / Payment", "Select a customer for money received or a supplier for money paid. Choose cash or bank, date, reference and total."], ["Fill oldest · Clear", "Allocate to the oldest bills first, or clear the allocation and enter amounts beside individual bills. Check any on-account remainder before saving."], ["Save", "Posts the receipt or payment. For a ₹5,000 receipt against two bills, you can assign ₹3,000 to one and ₹2,000 to the other."]],
  },
  "/accounts/gst-jv": {
    title: "Adjust GST balances in the books",
    rows: [["Set-off · Add a row", "Choose a liability and the credit used against it. Add a row for each allocation. The available combinations depend on the tax head."], ["Reverse / Claim · Raise / Reduce", "Use the relevant tax amounts and counter-account to record a supported correction. Check the narration and date."], ["Post voucher", "Records the adjustment in the ledger. Portal payment and return filing are separate steps."]],
  },
  "/accounts/inbox": {
    title: "Track documents waiting for action",
    rows: [["Add to inbox · Show · Assign", "Add supporting files, then filter by status or owner and assign the next task."], ["Mark filed · Reject · Reopen", "Link the processed record, explain why a document was rejected, or put it back in review. Filing a document here tracks internal processing."]],
  },
  "/accounts/recurring": {
    title: "Repeat a voucher on a schedule",
    rows: [["New recurring entry · Save", "Set up rent or a subscription with accounts, amount, frequency and dates."], ["Post due entries · Stop / Resume", "Post the due vouchers after checking them. Pause or restart a schedule to control later postings."]],
  },
  "/accounts/accruals": {
    title: "Recognise expenses in the right month",
    rows: [["New schedule", "Accrue an expense before the bill arrives and reverse it next month, or spread a prepayment such as annual insurance across the months covered."], ["Post due entries · Cancel", "Create the due vouchers. Cancel a schedule to stop future entries. Check existing postings separately."]],
  },
  "/accounts/voucher-templates": {
    title: "Reuse a common entry",
    rows: [["Save template · Post", "Save the usual accounts for an entry you make on demand. Verify the date and amount each time you post. Remove deletes the reusable template."]],
  },
  "/accounts/reconciliation-overview": {
    title: "Find balances that need investigation",
    rows: [["Review differences", "Compare the control accounts and supporting records. Follow the link on a discrepancy to inspect its source before making an adjustment."]],
  },
  "/accounts/reconciliation": {
    title: "Match a customer or supplier statement",
    rows: [["Match · Open", "Select the party and dates, paste the statement lines and match them with the ledger. Open a saved run to continue."], ["Match selected · Undo · Assign", "Group corresponding lines, undo an incorrect match or assign unexplained differences for investigation."], ["Write-off · Approve and post", "Request a write-off with a reason. A different authorised reviewer can post it or reject it. Close the reconciliation when the review is complete."]],
  },
  "/banking": {
    title: "Reconcile a bank account",
    rows: [["Open a bank", "Choose the bank ledger whose statement you want to check. Review the account setup and outstanding matches before importing another statement."]],
  },
  "/banking/detail": {
    title: "Match statement lines to vouchers",
    rows: [["To match · Accept · Match by hand", "Check a suggested match or select existing vouchers whose total equals the statement line. Matching links existing records."], ["Create / Propose · Ignore", "Use a new voucher for a genuinely missing entry, such as bank charges. Propose sends it for review. Ignore sets a line aside with a reason."], ["Matched · Ignored · Reconciliation statement", "Undo an incorrect match or restore an ignored line. Compare book and bank balances and investigate outstanding amounts."]],
  },
  "/banking/exceptions": {
    title: "Resolve unexplained bank lines",
    rows: [["Show · Work", "Filter by account, assignee and age. Give a line an owner and reason or suggest a voucher. Review the proposed posting before approval."], ["Download", "Save the queue for follow-up or a bank reconciliation statement for the selected account."]],
  },
  "/banking/rules": {
    title: "Set up bank matching rules",
    rows: [["Save", "Use distinctive bank narration to recognise recurring entries such as charges. Check the account and matching conditions before saving a rule."]],
  },
  "/banking/settlements": {
    title: "Trace a card or gateway payout",
    rows: [["Settlement details", "Compare the payment batch, deductions and net bank receipt. Open the linked voucher to inspect the accounting entry."]],
  },
  "/accounts/tds": {
    title: "Track withholding and collection",
    rows: [["Deductions · Challans · Return", "Review tax deducted at source, link payments to challans and prepare the return working. Check the party, section and date before cancelling an entry."], ["TCS · Tracker · Sections", "Review tax collected at source and outstanding items, then inspect the section settings used by the ERP."]],
  },
  "/accounts/close": {
    title: "Review a month before locking it",
    rows: [["Sign off · Undo", "Check each control and record the reviewer’s note. Undo a sign-off if a check needs another look."], ["Close month · Reopen", "Close after the required checks pass. Reopening requires a reason. Review the affected entries and repeat the checks."]],
  },
  "/accounts/close/cockpit": {
    title: "Coordinate month-end work",
    rows: [["Set up · Add step", "Load standard checks or add a task, then assign an owner. Mark completed steps done, skip with a reason or reopen a check."], ["Add workpaper · Review", "Attach the supporting calculation for the period. Another reviewer checks it. Review the waiting list before you close the month."]],
  },
  "/accounts/working-capital": {
    title: "Plan short-term funding",
    rows: [["Exposure · Suppliers · Forecast", "Check what customers owe, what you owe suppliers and when cash may be needed."], ["Cheques · Commitments", "Record a cheque and update its actual outcome. Add regular cash commitments or stop one when it ends. Review drawing power against the bank’s terms."]],
  },
  "/accounts/scenarios": {
    title: "Explore a possible business change",
    rows: [["Add change · Save", "Try assumptions such as a change in costs. Compare the projected effect with the baseline. Save a named scenario to revisit it or remove draft changes."]],
  },
  "/accounts/cash-forecast": {
    title: "Check the next 13 weeks of cash",
    rows: [["Assumptions · Save · Use", "Adjust expected receipts and outflows to find weeks with a shortfall. Save a set of assumptions and load it again for comparison. Delete removes the saved scenario."]],
  },
  "/accounts/loan-forecast": {
    title: "Plan debt repayments and capital spending",
    rows: [["Add loan · Close loan", "Use the principal, rate and repayment dates to forecast instalments. Close the plan when repayments end."], ["Add capital spending", "Enter a planned purchase and expected date. Mark the plan done or cancelled when the decision changes."]],
  },
};

const reports: Record<string, string> = {
  books: "Check cash and bank movements, ledger groups by month, expenses, reverse-charge purchases, bill allocations or cash flows. Choose the view and period before opening an account.",
  transactions: "Trace activity over a period and open the underlying documents to check an amount.",
  "day-book": "See the entries for a day in posting order. Check the voucher reference before investigating a difference.",
  "bill-profit": "Compare sales and cost by bill to investigate a low margin.",
  "gst-rate": "Compare taxable values and tax by rate. Use this report to investigate unexpected rates.",
  "trial-balance": "Compare ledger debit and credit balances. Equal totals can still contain entries against the wrong account.",
  "profit-loss": "Review income and expenses over the selected period to see the profit or loss.",
  "balance-sheet": "Review assets, liabilities and equity at the selected date.",
  "cash-flow-statement": "Trace movements in cash from operating, investing and financing activities.",
  tcs: "Review tax collected at source and check the linked transactions against collection records.",
  ledger: "Check opening balance, debit and credit movements and closing balance for one account.",
};

export function financeGuide(path: string): Guide | undefined {
  if (guides[path]) return guides[path];
  if (path.startsWith("/accounts/vouchers/")) return guides["/accounts/vouchers/detail"];
  if (path.startsWith("/banking/")) return guides["/banking/detail"];
  const report = path.startsWith("/reports/") && reports[path.split("/")[2] ?? ""];
  if (report) return { title: "Read this report", rows: [["What to check", report], ["Filters and copies", "Apply the dates or filters first. Print opens the browser’s print dialog. A spreadsheet or CSV download saves a copy for analysis."]] };
}

export function FinanceHelp({ guide }: { guide: Guide }) {
  return (
    <details lang="en" className="group mb-3 print:hidden">
      <summary className="inline-flex min-h-9 max-w-full cursor-pointer list-none items-center gap-2 rounded-lg border border-border-input bg-surface px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary-soft">
        <BookOpen className="size-4 shrink-0" aria-hidden />
        How to use this page
        <ChevronDown className="size-4 group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-2 rounded-lg border border-border bg-surface px-4 py-3">
        <h2 className="font-semibold">{guide.title}</h2>
        <dl className="mt-2 divide-y divide-border text-sm">
          {guide.rows.map(([label, explanation]) => (
            <div key={label} className="grid gap-1 py-2 sm:grid-cols-[minmax(10rem,16rem)_1fr] sm:gap-5">
              <dt className="font-semibold">{label}</dt>
              <dd className="max-w-[86ch] leading-relaxed text-text-secondary">{explanation}</dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  );
}
