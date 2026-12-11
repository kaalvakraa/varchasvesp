import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, canAll, requireTenant } from "../plugins/auth.js";
import { benefitProvisionWorking, listValuations, postBenefitProvision, saveValuation } from "../services/employeebenefits.js";
import { calendarDate, numberMatching } from "../lib/validation.js";

const Day = calendarDate();
const Fy = z.string().regex(/^\d{4}-\d{2}$/, "invalid_fy");
const Money = z.union([z.string().regex(/^\d{1,14}(\.\d{1,2})?$/, "invalid_amount"), z.number().nonnegative().refine(numberMatching(/^\d{1,14}(\.\d{1,2})?$/), "invalid_amount")]).transform(String);

/**
 * CA-005: gratuity and leave-encashment provisions at a balance-sheet date. The working shows salaries, so it needs payroll
 * access as well as the accounts right an accounting adjustment needs.
 */
export async function employeeBenefitRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const run = <T>(req: Parameters<typeof requireTenant>[0], fn: (tx: Parameters<Parameters<typeof withTenant<T>>[2]>[0], a: { tenantId: string; userId: string; ip: string }) => Promise<T>) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => fn(tx, { tenantId: auth.tenantId, userId: auth.user.id, ip: req.ip }));
  };

  app.get("/employee-benefits/provision", { preHandler: canAll("accounts.view", "payroll.view") }, async (req) => {
    const { asOf } = z.object({ asOf: Day }).parse(req.query);
    return run(req, (tx) => benefitProvisionWorking(tx, asOf));
  });
  // Posts the difference between the required and the held provisions as one journal dated `asOf`; nothing when there is none.
  app.post("/employee-benefits/provision", { preHandler: canAll("accounts.create", "payroll.view") }, async (req) => {
    const { asOf } = z.object({ asOf: Day }).parse(req.body);
    return run(req, (tx, a) => postBenefitProvision(tx, a, asOf));
  });
  app.get("/employee-benefits/valuations", { preHandler: can("accounts.view") }, async (req) => run(req, (tx) => listValuations(tx)));
  // The actuary's year-end figures for a financial year (the actuarial override).
  app.put("/employee-benefits/valuations", { preHandler: can("accounts.edit") }, async (req) => {
    const body = z.object({ fy: Fy, gratuity: Money.nullish(), leaveEncashment: Money.nullish(), note: z.string().trim().min(3).max(500) }).parse(req.body);
    return run(req, (tx, a) => saveValuation(tx, a, body));
  });
}
