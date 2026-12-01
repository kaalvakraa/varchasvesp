import json
import re

p = "packages/i18n/messages/en.json"
s = open(p, encoding="utf-8").read()

block = {
    "errors": {
        "claim_closed": "This claim is already settled or written off.",
        "claim_not_billed": "These goods have not been billed yet, so there is no bill to raise a debit note against.",
        "claim_needs_goods_debit_note": "Goods sent back are credited with a debit note from the bill. Settle this claim when the supplier's credit arrives.",
        "unknown_owner": "Pick someone who works in this business.",
        "bill_not_on_hold": "This bill is not on hold.",
        "reason_required": "Give a reason of at least three letters.",
        "above_your_approval_limit": "This order is above the most your role may approve. Someone with a higher limit must approve it.",
        "over_receipt_needs_approval": "More than was ordered can only be accepted by someone with the approve right.",
        "substitute_needs_approval": "A different item in place of the one ordered can only be accepted by someone with the approve right.",
        "order_line_item_mismatch": "That is not the item ordered on this line. To accept it instead, add a note saying why.",
        "confirmation_needs_reference_or_date": "Enter the supplier's reference or the date they confirmed.",
        "confirmed_before_order": "The confirmed date cannot be before the order date.",
        "promised_before_order": "The promised date cannot be before the order date.",
        "eta_before_order": "The new date cannot be before the order date.",
        "order_not_approved": "This order is waiting for approval, or was rejected.",
        "quote_expired": "This quote has expired.",
        "quote_archived": "This quote was removed.",
        "below_quote_moq": "The quantity is below the minimum this quote allows.",
        "unknown_role": "That role does not exist in this business.",
        "not_a_supplier": "This account is not a supplier.",
    },
    "profile": {
        "title": "Terms with this supplier", "edit": "Edit terms", "leadDays": "Usual lead time (days)", "leadHint": "New orders take their expected date from this.",
        "paymentTermsDays": "Payment terms (days)", "termsHint": "New bills take their due date from this.", "minOrderValue": "Minimum order value", "moq": "Minimum order quantity",
        "freightTerms": "Freight", "freight": {"paid": "Supplier pays", "to_pay": "We pay on delivery", "included": "Included in the rate"},
        "freightPerUnit": "Usual freight per piece", "freightHint": "Used to estimate the landed cost of a quote that does not give any.", "defaultWarehouse": "Usual store", "notes": "Notes",
    },
    "dates": {
        "title": "When it is due", "expected": "Asked for", "confirmed": "Supplier confirmed", "promised": "Supplier promised", "supplierRef": "Supplier's reference",
        "confirm": "Record confirmation", "revise": "Change the date", "confirmedOn": "Confirmed for", "newDate": "New date", "reason": "Why the date moved",
        "late": "This order was due on {date} and goods are still to come.", "history": "Changes",
        "kind": {"expected": "Date asked for", "confirmed": "Confirmed date", "promised": "Promised date"},
    },
    "claims": {
        "title": "Supplier claims", "subtitle": "What suppliers owe us for goods that came short or damaged or were sent back.",
        "summary": "{count, plural, =0 {Nothing is open.} one {1 claim is open, worth {value}.} other {{count} claims are open, worth {value}.}} {overdue, plural, =0 {} one {1 is past its deadline.} other {{overdue} are past their deadline.}}",
        "status": "Show", "statusName": {"open": "Open", "settled": "Settled", "waived": "Written off"}, "empty": "No claims here.",
        "supplier": "Supplier", "receipt": "Receipt", "item": "Item", "kind": "What", "kindName": {"short": "Short", "damaged": "Damaged", "returned": "Sent back"},
        "qty": "Pieces", "value": "With GST", "deadline": "Claim by", "owner": "Chasing",
        "state": {"open": "Open", "due_soon": "Due soon", "overdue": "Overdue", "closed": "Closed"},
        "debitNote": "Raise debit note", "settle": "Settled", "waive": "Write off",
        "settlePrompt": "How was it settled? (a note is optional)", "waivePrompt": "Why is this claim being written off?",
    },
    "late": {
        "title": "Late purchase orders", "subtitle": "Open orders whose date has passed with goods still to come.", "empty": "No order is late.",
        "number": "Order", "supplier": "Supplier", "due": "Due on", "daysLate": "Days late", "openQty": "Pieces to come", "openValue": "Value to come", "revisions": "Date changes", "orders": "All orders",
    },
    "match": {
        "title": "Bills that do not match", "subtitle": "Supplier bills that differ from the order or the goods received.", "empty": "Every bill in this period agrees with its order and receipt.",
        "heldSummary": "{count, plural, =0 {No bill is on hold.} one {1 bill is on hold for payment, worth {total}.} other {{count} bills are on hold for payment, worth {total}.}}",
        "onHold": "On hold", "releasedBadge": "Released", "released": "Released for payment: {reason}", "release": "Release for payment", "releasePrompt": "Why is this bill being released for payment?",
        "recheck": "Check again", "line": "Line {n}",
        "status": {"unchecked": "Not checked", "matched": "Agrees with order and receipt", "exception": "Does not match"},
        "flag": {
            "billed_more_than_received": "Billed for more than was received", "rate_differs": "Rate differs from the order", "rate_differs_from_receipt": "Rate differs from the receipt",
            "tax_rate_differs": "Tax rate differs from the order",
        },
    },
}

anchor = "\n  \"alerts\": {"
assert s.count(anchor) == 1
body = json.dumps({"supplierCycle": block}, indent=2, ensure_ascii=False)
body = body[body.index('"supplierCycle"'): body.rindex("}")].rstrip()
s = s.replace(anchor, "\n  " + body + "," + anchor)


def add(after_key_line, new_lines):
    global s
    assert s.count(after_key_line) >= 1, after_key_line
    i = s.index(after_key_line)
    j = s.index("\n", i)
    s = s[: j + 1] + new_lines + s[j + 1:]


d = json.loads(s)
# scanReceive / scorecard / quotes / receiving: find the namespace span and add keys before its first key
def into(ns, kv):
    global s
    m = re.search(r'\n  "%s": \{\n' % re.escape(ns), s)
    assert m, ns
    ins = "".join('    %s: %s,\n' % (json.dumps(k), json.dumps(v, ensure_ascii=False)) for k, v in kv.items())
    s = s[: m.end()] + ins + s[m.end():]


into("scanReceive", {"damaged": "Damaged", "hold": "Hold for inspection", "notSent": "Not sent", "overAccepted": "More than was ordered is counted. It will be accepted and listed with the receipt as over-delivery.",
                     "overNeedsApprover": "More than was ordered is counted. Only someone with the approve right can accept it; ask them to make this receipt.", "notOnOrderRecorded": "They will be recorded with the receipt, not received."})
into("scorecard", {"damaged": "Damaged %", "leadSpread": "Lead time spread (days)", "firstLead": "Days to first receipt", "leadVsTarget": "Days over the usual lead time", "landedVsQuote": "Landed cost against quote %", "openClaims": "Open claims", "oldestClaim": "Oldest claim (days)"})
into("quotes", {"wantedQty": "Quantity wanted", "belowMoq": "Minimum {n}", "freightEstimated": "with the usual freight"})
into("receiving", {"claimsMoved": "Short and damaged goods are now chased from the claims board, with an owner and a deadline for each.", "claimsOpen": "Open supplier claims"})

d = json.loads(s)
assert d["supplierCycle"]["errors"]["claim_closed"]
assert d["scanReceive"]["damaged"] and d["scorecard"]["damaged"] and d["quotes"]["wantedQty"] and d["receiving"]["claimsOpen"]
open(p, "w", encoding="utf-8").write(s)
print("ok")
