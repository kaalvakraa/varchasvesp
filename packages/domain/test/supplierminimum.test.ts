import { expect, test } from "vitest";
import { supplierMinimumVerdict } from "../src/supplierminimum.js";

test("compares net order value and quantities exactly at supplier thresholds", () => {
  expect(supplierMinimumVerdict({ netValue: "4999.99", quantity: "50", minValue: "5000", minQuantity: "50" })).toEqual({ valueShort: "0.01", quantityShort: "0.0000", allowed: false });
  expect(supplierMinimumVerdict({ netValue: "5000", quantity: "49.9999", minValue: "5000", minQuantity: "50" })).toEqual({ valueShort: "0.00", quantityShort: "0.0001", allowed: false });
  expect(supplierMinimumVerdict({ netValue: "5000", quantity: "50", minValue: "5000", minQuantity: "50" }).allowed).toBe(true);
  expect(supplierMinimumVerdict({ netValue: "0.30", quantity: "0.3", minValue: null, minQuantity: null }).allowed).toBe(true);
});
