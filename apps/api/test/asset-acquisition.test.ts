import { afterAll, beforeAll, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { tables, withTenant } from "@varchasv/db";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>, cookie: string, tenantId: string, classId: string, cash: string;
const post = (body: object) => t.call(cookie,"POST","/assets",{classId,name:"Asset purchase evidence",purchaseDate:"2026-11-20",cost:"100000",acquisition:"paid",accountId:cash,gstRate:"18",supplierGstin:"27AAPFU0939F1ZV",invoiceRef:"CAP/101",...body});
beforeAll(async()=>{
 t=await testApp();const signup=await t.signup("asset-acquisition-evidence",{gstin:"27AAPFU0939F1ZV"});cookie=signup.cookie;tenantId=signup.body.tenantId;
 classId=(await t.call(cookie,"POST","/assets/classes",{preset:"computers"})).body.id;
 cash=(await t.call(cookie,"GET","/accounts")).body.find((a:{key:string})=>a.key==="cash").id;
});
afterAll(()=>t?.close());
it("requires an explicit reviewed GST treatment before posting acquisition",async()=>{
 const missing=await post({});expect(missing.status).toBe(400);expect(missing.body.error).toBe("asset_itc_review_required");
 expect((await post({itcTreatment:"eligible"})).body.error).toBe("asset_itc_review_required");
 expect((await t.call(cookie,"GET","/assets")).body).toHaveLength(0);
});
it("capitalises ineligible GST and preserves purchase evidence without input credit",async()=>{
 const bought=await post({itcTreatment:"capitalise",itcReason:"Blocked credit reviewed",itcEvidence:"Accountant review CAP/101"});
 expect(bought.status,JSON.stringify(bought.body)).toBe(201);
 expect(bought.body).toMatchObject({cost:"118000.00",purchaseTax:{itcTreatment:"capitalise",taxable:"100000.00",cgst:"9000.00",sgst:"9000.00",total:"118000.00",invoiceRef:"CAP/101",supplierGstin:"27AAPFU0939F1ZV",itcReason:"Blocked credit reviewed",itcEvidence:"Accountant review CAP/101"}});
 const accounts=(await t.call(cookie,"GET","/accounts")).body;
 expect(accounts.find((a:{key:string})=>a.key==="input_cgst").balance).toBe("0.00");
 expect(accounts.find((a:{key:string})=>a.key==="cash").balance).toBe("-118000.00");
 expect(accounts.find((a:{name:string})=>a.name==="Computers & laptops").balance).toBe("118000.00");
 await expect(withTenant(t.appDb.db,tenantId,tx=>tx.update(tables.assets).set({purchaseTax:{...bought.body.purchaseTax,itcTreatment:"eligible"}}).where(eq(tables.assets.id,bought.body.id)))).rejects.toMatchObject({cause:expect.objectContaining({message:"asset_purchase_facts_immutable"})});
});
// The ledger debits input CGST and SGST the moment the credit is recorded as eligible, so the return has to
// claim the same figure: holding it back left the credit stranded in the trial balance with nothing that
// could ever release it, because the purchase facts are immutable once written. The asset still carries the
// reconciliation flag, since a fixed-asset invoice is not matched against GSTR-2B and the accountant has to
// check it against the statement by hand; the comparison shows that credit on a line of its own. The tax on
// the asset capitalised in the test above is not credit, so it stays out.
it("claims eligible asset credit on the books basis and still flags it for statement reconciliation",async()=>{
 const bought=await post({itcTreatment:"eligible",itcReason:"Business computer reviewed",itcEvidence:"Reviewed invoice CAP/102",invoiceRef:"CAP/102"});
 expect(bought.status).toBe(201);expect(bought.body).toMatchObject({cost:"100000.00",purchaseTax:{itcTreatment:"eligible",reconciliationStatus:"pending"}});
 const accounts=(await t.call(cookie,"GET","/accounts")).body;
 expect(accounts.find((a:{key:string})=>a.key==="input_cgst").balance).toBe("9000.00");
 const row=(await t.call(cookie,"GET","/assets")).body.find((a:{id:string})=>a.id===bought.body.id);
 expect(row).toMatchObject({purchaseTaxReviewRequired:true,purchaseTaxReviewReason:"statement_reconciliation_pending"});
 const report=(await t.call(cookie,"GET","/gst/gstr3b?period=112026")).body;
 expect(report["4"].itcBasis).toBe("books");
 expect(report["4"].a5_allOther).toMatchObject({igst:"0.00",cgst:"9000.00",sgst:"9000.00",cess:"0.00"});
});
it("keeps legacy acquisitions visibly unreviewed instead of inferring eligibility",async()=>{
 const opening=await post({acquisition:"opening",gstRate:"0"});expect(opening.status).toBe(201);
 expect(opening.body.purchaseTax).toBeNull();
 const rows=(await t.call(cookie,"GET","/assets")).body;
 expect(rows.find((a:{id:string})=>a.id===opening.body.id)).toMatchObject({purchaseTaxReviewRequired:false,purchaseTaxReviewReason:"opening_balance_no_current_itc_claim"});
 const legacy=await withTenant(t.appDb.db,tenantId,async tx=>(await tx.insert(tables.assets).values({tenantId,companyId:opening.body.companyId,classId,code:"LEGACY-FA",name:"Legacy purchase without retained tax evidence",purchaseDate:"2025-11-20",putToUseOn:"2025-11-20",cost:"100000",voucherId:rows.find((a:{voucherId:string|null})=>a.voucherId).voucherId}).returning())[0]!);
 expect((await t.call(cookie,"GET",`/assets/${legacy.id}`)).body).toMatchObject({purchaseTaxReviewRequired:true,purchaseTaxReviewReason:"legacy_purchase_evidence_missing"});
});
