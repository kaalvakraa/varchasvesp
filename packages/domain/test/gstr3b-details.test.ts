import { expect, test } from "vitest";
import { computeInterest, paymentDetail } from "../src/gstr3b-details.js";
import { gstSetOff } from "../src/gstr.js";
const h = (igst = "0", cgst = "0", sgst = "0", cess = "0") => ({ igst, cgst, sgst, cess });
test("negative outward liability is retained in reports but cannot become negative cash payable",()=>{
  expect(gstSetOff(h("-100"),h("50")).cashPayable.igst).toBe("0.00");
  expect(gstSetOff(h("-100"),h("50")).creditCarriedForward.igst).toBe("50.00");
});
test("allocates IGST credit to deficits before stranding usable native credits",()=>{
  const r=gstSetOff(h("0","100","100"),h("100","100","0"));
  expect(r.cashPayable).toEqual(h("0.00","0.00","0.00","0.00"));
  expect(r.paidByCredit.igst.sgst).toBe("100.00");
  expect(r.paidByCredit.cgst.cgst).toBe("100.00");
});
test("interest uses actual delayed days, minimum cash benefit from January 2026, and portal floor", () => {
  const r = computeInterest([{ period:"012026", dueOn:"2026-02-20", offsetOn:"2026-03-02", annualRate:"18", netCashLiability:h("10000"), minimumCashBalance:h("2000") }], h("50"));
  expect(r.rows[0]?.days).toBe(10);
  expect(r.computed.igst).toBe("39.45");
  expect(r.payable.igst).toBe("50.00");
  expect(computeInterest([{ period:"122025", dueOn:"2026-01-20", offsetOn:"2026-01-30", annualRate:"18", netCashLiability:h("10000"), minimumCashBalance:h("2000") }]).computed.igst).toBe("49.32");
});
test("interest rejects invalid dates, does not make early payment negative and caps cash benefit", () => {
  const base = {period:"012026",dueOn:"2026-02-20",offsetOn:"2026-02-19",annualRate:"18",netCashLiability:h("100"),minimumCashBalance:h("200")};
  expect(computeInterest([base]).computed.igst).toBe("0.00");
  expect(()=>computeInterest([{...base,dueOn:"2026-02-30"}])).toThrow("invalid_interest_date");
});
test("6.1 separates credit, forward cash, RCM, ECO, ITC shortfall, interest and fees", () => {
  const r=paymentDetail(h("100"), {igst:h("20"),cgst:h(),sgst:h(),cess:h()},h("80"),h("10"),h("5"),h("2"),h("3"),h("4"),h("6"));
  expect(r.igst).toMatchObject({creditUsed:"20.00",cashTax:"97.00",interest:"3.00",lateFee:"4.00",totalCashRequired:"104.00",cashLedgerBalance:"6.00",additionalCashRequired:"98.00"});
});
