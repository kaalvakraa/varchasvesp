import { describe, expect, it } from "vitest";
import { rentalAllocationError, fundingAllocations, taxErrorMessage } from "../lib/tax-evidence";
import { ApiError } from "../lib/client-api";
describe("tax evidence form requests",()=>{
 it("requires each month and the exact payment total",()=>{
  expect(rentalAllocationError([{month:"2026-07",base:"90000"},{month:"2026-08",base:"30000"}],"120000")).toBeNull();
  expect(rentalAllocationError([{month:"2026-07",base:"50000"}],"120000")).toContain("payment amount");
  expect(rentalAllocationError([{month:"2026-07",base:"1"},{month:"2026-07",base:"1"}],"2")).toContain("once");
 });
 it("preserves explicit partial amounts without allocating full tax or already paid amounts",()=>{
  const entries=[{id:"a",outstanding:"1940"},{id:"b",outstanding:"1960"}];
  expect(fundingAllocations(entries,["a","b"],{a:"60",b:"40"})).toEqual([{deductionId:"a",amount:"60.00"},{deductionId:"b",amount:"40.00"}]);
  expect(()=>fundingAllocations(entries,["a"],{a:"2000"})).toThrow("outstanding");
  expect(()=>fundingAllocations(entries,["missing"],{})).toThrow("Refresh");
 });
 it("explains unsupported no-PAN relief and historical evidence gaps",()=>{
  expect(taxErrorMessage(new ApiError(400,"validation_error",[{path:"exception",message:"unsupported_no_pan_exception"}]))).toContain("eligibility");
  expect(taxErrorMessage(new ApiError(409,"legacy_rental_period_review_required"))).toContain("review");
 });
});
