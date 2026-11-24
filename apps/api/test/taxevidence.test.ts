import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";
import { tables, withTenant } from "@varchasv/db";
let t: Awaited<ReturnType<typeof testApp>>, cookie: string, payee: string, cash: string, tenantId: string, companyId: string;
const post = (url: string, body: unknown) => t.call(cookie, "POST", url, body);
beforeAll(async () => {
  t = await testApp(); const signup = await t.signup("tax-remediation"); cookie = signup.cookie; tenantId = signup.body.tenantId;
  companyId = (await t.call(cookie,"GET","/companies")).body[0].id;
  const groups = (await t.call(cookie,"GET","/accounts/groups")).body;
  payee = (await post("/accounts", { name: "Tax Evidence Party", groupId: groups.find((g: {key: string}) => g.key === "sundry_creditors").id, pan:"AAACL1234E", stateCode:"27" })).body.id;
  cash = (await t.call(cookie,"GET","/accounts")).body.find((a: {key: string}) => a.key === "cash").id;
});
afterAll(() => t?.close());
const rent = (date: string, base: string, rentalPeriods: {month:string; base:string}[]) => post("/tds/deductions",{deducteeId:payee, section:"194I(b)", date, base, rentalPeriods});
const deduct = async(date: string) => (await post("/tds/deductions",{deducteeId:payee,section:"194C",date,base:"100000"})).body;
const challan = (amount: string, extra: object) => post("/tds/challans",{paidOn:"2026-11-15",amount,accountId:cash,bsrCode:"0510308",challanSerial:"883311",...extra});
describe("persisted tax evidence",()=>{
 it("aggregates actual rental months despite payment dates and unequal allocations",async()=>{
  expect((await rent("2026-05-10","120000",[{month:"2026-07",base:"90000"},{month:"2026-08",base:"30000"}])).body).toMatchObject({taxableBase:"90000.00",tds:"9000.00"});
  expect((await rent("2026-06-10","25000",[{month:"2026-08",base:"25000"}])).body).toMatchObject({taxableBase:"55000.00",tds:"5500.00"});
  expect((await rent("2026-09-10","10000",[{month:"2026-07",base:"10000"}])).body).toMatchObject({taxableBase:"10000.00",tds:"1000.00"});
 });
 it("rejects inconsistent rental allocations before posting",async()=>{
  const before=(await t.call(cookie,"GET","/tds/deductions")).body.length;
  expect((await rent("2026-05-10","120000",[{month:"2026-07",base:"50000"}])).body.error).toBe("rental_allocation_total_mismatch");
  expect((await t.call(cookie,"GET","/tds/deductions")).body.length).toBe(before);
 });
 it("rejects overfunding and allocates explicit partial amounts across quarters",async()=>{
  const june=await deduct("2026-06-15"), september=await deduct("2026-09-15");
  expect((await challan("100",{deductionIds:[june.id,september.id]})).body.error).toBe("challan_allocation_exceeds_deposit");
  const ch=await challan("100",{allocations:[{deductionId:june.id,amount:"60"},{deductionId:september.id,amount:"40"}]});
  expect(ch.status,JSON.stringify(ch.body)).toBe(201);
  const q1=(await t.call(cookie,"GET","/tds/26q?fy=2026-27&quarter=1")).body;
  const q2=(await t.call(cookie,"GET","/tds/26q?fy=2026-27&quarter=2")).body;
  expect(q1.totals.deposited).toBe("60.00"); expect(q2.totals.deposited).toBe("40.00");
  expect(q1.files.deductees.content).toContain("Deposited amount");
  const cert=(await t.call(cookie,"GET",`/tds/certificate?deducteeId=${payee}&fy=2026-27&quarter=1`)).body;
  expect(cert.rows.find((r:{section:string})=>r.section==="194C").depositedAmount).toBe("60.00");
  expect(cert.undeposited).toBeGreaterThan(0);
  expect((await post(`/tds/challans/${ch.body.id}/allocations`,{allocations:[{deductionId:june.id,amount:"1"}]})).body.error).toBe("challan_allocation_exceeds_deposit");
 });
 it("serializes simultaneous capacity consumption on one challan",async()=>{
  const a=await deduct("2026-12-10"),b=await deduct("2026-12-11");
  const ch=await challan("100",{});
  const results=await Promise.all([a,b].map(d=>post(`/tds/challans/${ch.body.id}/allocations`,{allocations:[{deductionId:d.id,amount:"80"}]})));
  expect(results.map(r=>r.status).sort()).toEqual([200,400]);
 });
 it("rejects withdrawn sections on preview and recording",async()=>{
  expect((await post("/tcs/collections",{customerId:payee,section:"206C(1H)",date:"2026-11-10",base:"100000"})).body.error).toBe("section_not_effective");
  expect((await t.call(cookie,"GET","/tcs/sections")).body.some((s:{code:string})=>s.code==="206C(1H)")).toBe(false);
  const historical=await t.call(cookie,"GET",`/tcs/preview?customerId=${payee}&section=${encodeURIComponent("206C(1H)")}&date=2025-03-31&base=100000`);
  expect(historical.status).toBe(200); expect(historical.body.rate).toBe("0.10");
 });
 it("serializes rental instalments for the same rental month",async()=>{
  const results=await Promise.all([rent("2026-10-10","30000",[{month:"2027-08",base:"30000"}]),rent("2026-10-11","30000",[{month:"2027-08",base:"30000"}])]);
  expect(results.map(r=>r.body.tds).sort()).toEqual(["0.00","6000.00"]);
 });
 it("blocks cancelling rent evidence that later deductions depend on",async()=>{
  const first=await rent("2026-10-12","30000",[{month:"2027-09",base:"30000"}]);
  const second=await rent("2026-10-13","30000",[{month:"2027-09",base:"30000"}]);
  expect(first.body.tds).toBe("0.00"); expect(second.body.tds).toBe("6000.00");
  const cancelled=await post(`/tds/deductions/${first.body.id}/cancel`,{reason:"Remove earlier rent"});
  expect(cancelled.status).toBe(409);
  expect(cancelled.body.error).toBe("rental_period_dependency");
  expect((await rent("2026-10-14","25000",[{month:"2027-09",base:"25000"}])).body).toMatchObject({taxableBase:"25000.00",tds:"2500.00"});
  const taxedFirst=await rent("2026-10-14","60000",[{month:"2027-12",base:"60000"}]);
  expect((await rent("2026-10-15","30000",[{month:"2027-12",base:"30000"}])).body.tds).toBe("3000.00");
  expect((await post(`/tds/deductions/${taxedFirst.body.id}/cancel`,{reason:"Remove threshold rent"})).body.error).toBe("rental_period_dependency");
 });
 it("allows cancelling the last rental instalment when remaining tax evidence is consistent",async()=>{
  const first=await rent("2026-10-15","30000",[{month:"2027-10",base:"30000"}]);
  const second=await rent("2026-10-16","30000",[{month:"2027-10",base:"30000"}]);
  expect((await post(`/tds/deductions/${second.body.id}/cancel`,{reason:"Remove last rent"})).status).toBe(200);
  expect((await post(`/tds/deductions/${first.body.id}/cancel`,{reason:"Remove only rent"})).status).toBe(200);
 });
 it("refuses inconsistent historical period tax instead of posting negative tax",async()=>{
  await withTenant(t.appDb.db,tenantId,tx=>tx.insert(tables.tdsDeductions).values({tenantId,companyId,deducteeId:payee,section:"194I(b)",date:"2026-10-17",base:"30000",taxableBase:"60000",rate:"10",tds:"6000",rentalPeriods:[{month:"2027-11",base:"30000",taxableBase:"60000"}]}));
  const attempted=await rent("2026-10-18","25000",[{month:"2027-11",base:"25000"}]);
  expect(attempted.status).toBe(409);
  expect(attempted.body.error).toBe("legacy_rental_period_review_required");
 });
 it("caps a deduction across separate challans and releases allocations on cancellation",async()=>{
  const d=await deduct("2026-11-12");
  const first=await challan("1500",{allocations:[{deductionId:d.id,amount:"1500"}]});
  expect(first.status).toBe(201);
  const second=await challan("1000",{});
  expect((await post(`/tds/challans/${second.body.id}/allocations`,{allocations:[{deductionId:d.id,amount:"600"}]})).body.error).toBe("tax_allocation_exceeds_deduction");
  expect((await post(`/tds/deductions/${d.id}/cancel`,{reason:"Allocation test"})).body.error).toBe("tds_deposited");
  expect((await post(`/tds/challans/${first.body.id}/cancel`,{reason:"Release capacity"})).status).toBe(200);
  expect((await post(`/tds/challans/${second.body.id}/allocations`,{allocations:[{deductionId:d.id,amount:"600"}]})).status).toBe(200);
 });
 it("reports ambiguous legacy rental evidence and refuses to guess its rental months",async()=>{
  const row=await withTenant(t.appDb.db,tenantId,async(tx)=>(await tx.insert(tables.tdsDeductions).values({tenantId,companyId,deducteeId:payee,section:"194I(a)",date:"2025-05-01",base:"30000",taxableBase:"0",rate:"2",tds:"0"}).returning())[0]!);
  const attempted=await post("/tds/deductions",{deducteeId:payee,section:"194I(a)",date:"2026-11-01",base:"30000",rentalPeriods:[{month:"2026-11",base:"30000"}]});
  expect(attempted.body.error).toBe("legacy_rental_period_review_required");
  const gaps=await t.call(cookie,"GET","/tds/evidence-gaps");
  expect(gaps.status).toBe(200); expect(gaps.body.rentalPeriods.some((r:{id:string})=>r.id===row.id)).toBe(true);
 });
 it("retains and reports unfunded legacy links without counting invented deposits",async()=>{
  const ch=await challan("100",{});
  const row=await withTenant(t.appDb.db,tenantId,async(tx)=>(await tx.insert(tables.tdsDeductions).values({tenantId,companyId,deducteeId:payee,section:"194C",date:"2026-08-15",base:"100000",taxableBase:"100000",rate:"2",tds:"2000",challanId:ch.body.id}).returning())[0]!);
  const gaps=(await t.call(cookie,"GET","/tds/evidence-gaps")).body;
  expect(gaps.challanLinks.some((r:{id:string})=>r.id===row.id)).toBe(true);
  const q=(await t.call(cookie,"GET","/tds/26q?fy=2026-27&quarter=2")).body;
  expect(q.deductees.find((r:{date:string})=>r.date==="2026-08-15").depositedAmount).toBe("0.00");
 });
 it("keeps unsupported no-PAN exception requests from posting",async()=>{
  const before=(await t.call(cookie,"GET","/tds/deductions")).body.length;
  const result=await post("/tds/deductions",{deducteeId:payee,section:"194C",date:"2026-11-01",base:"100000",exception:{authority:"User supplied",reference:"unchecked",validFrom:"2026-04-01",validTo:"2027-03-31",rate:"0",allowsNoPan:true}});
  expect(result.status).toBe(400);
  expect((await t.call(cookie,"GET","/tds/deductions")).body.length).toBe(before);
 });
 it("allocates and reports partial TCS with the same deposit capacity rules",async()=>{
  const collected=await post("/tcs/collections",{customerId:payee,section:"206C(1) scrap",date:"2026-08-10",base:"100000"});
  expect(collected.status).toBe(201);
  const ch=await challan("75",{kind:"tcs",allocations:[{deductionId:collected.body.id,amount:"75"}]});
  expect(ch.status).toBe(201);
  const report=(await t.call(cookie,"GET","/tcs/27eq?fy=2026-27&quarter=2")).body;
  expect(report.totals.deposited).toBe("75.00");
  expect(report.collectees[0].depositedAmount).toBe("75.00");
  expect(report.files.collectees.content).toContain("Deposited amount");
 });
});
