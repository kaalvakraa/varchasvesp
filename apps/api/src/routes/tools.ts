import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { GST_STATES, amountInWords, computeInvoiceTax, isValidStateCode, validateGstin } from "@varchasv/domain";
import { numberMatching } from "../lib/validation.js";

const Amount = z.union([z.string().regex(/^-?\d+(\.\d+)?$/), z.number().refine(numberMatching(/^-?\d+(\.\d+)?$/))]).transform(String);
/** A quantity is never negative; refusing it here names the field instead of failing later in the tax sum with a discount error. */
const Quantity = z.union([z.string(), z.number()]).transform(String).refine((s) => /^\d+(\.\d+)?$/.test(s), "invalid_quantity");

/** Stateless helpers the UI calls; no tenant data involved. */
export async function toolRoutes(app: FastifyInstance) {
  app.get("/meta/states", async () => GST_STATES);

  app.post("/tools/gstin", async (req) => {
    const { gstin } = z.object({ gstin: z.string().max(20) }).parse(req.body);
    return validateGstin(gstin);
  });

  app.post("/tools/gst", async (req) => {
    const body = z.object({
      ctx: z.object({
        supplierState: z.string().refine(isValidStateCode),
        placeOfSupply: z.string().refine(isValidStateCode),
        sez: z.boolean().optional(),
        lut: z.boolean().optional(),
        reverseCharge: z.boolean().optional(),
        roundOff: z.boolean().optional(),
      }),
      lines: z.array(z.object({
        qty: Quantity, rate: Amount, discount: Amount.optional(), gstRate: Amount, cessRate: Amount.optional(),
      })).min(1).max(500),
      lang: z.enum(["en", "hi"]).default("en"),
    }).parse(req.body);
    const tax = computeInvoiceTax(body.lines, body.ctx);
    return { ...tax, inWords: amountInWords(tax.grandTotal, body.lang) };
  });
}
