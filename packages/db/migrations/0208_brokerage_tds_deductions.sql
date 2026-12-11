-- Commission tax (194H) held back on a brokerage bill now goes on record as a tds_deductions row, because that
-- row is what a challan is linked to (tax_challan_allocations.deduction_id) and what Form 26Q reads to say a
-- quarter's tax has been deposited. Bills posted before that change have no such row, so their tax counts
-- toward the quarter's "deducted" and can never count toward "deposited": the return warns of a deposit
-- mismatch for good and reports the tax as unpaid however many challans were filed for it. This puts the
-- missing rows on record so those quarters can be squared off.
--
-- The row carries the bill's own voucher rather than a new one: the ledger already credited TDS payable when
-- the bill was posted, and a deduction must not move the books a second time. no_pan is read from the agent's
-- PAN as it stands, which is what the bill's own rate was worked out from.
INSERT INTO tds_deductions (tenant_id, company_id, deductee_id, section, date, base, taxable_base, rate, tds, no_pan, voucher_id, note, status, created_by, created_at)
SELECT b.tenant_id, b.company_id, b.agent_id, '194H', b.date, b.amount, b.amount, b.tds_rate, b.tds,
       a.pan IS NULL, b.voucher_id, 'Brokerage bill ' || b.number, 'posted', b.created_by, b.created_at
FROM brokerage_bills b
JOIN accounts a ON a.id = b.agent_id
WHERE b.status = 'posted'
  AND b.tds > 0
  AND b.voucher_id IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tds_deductions d
    WHERE d.company_id = b.company_id AND d.voucher_id = b.voucher_id AND d.section = '194H'
  );
