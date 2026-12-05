import { and, eq } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { businessDate, dec, money } from "@varchasv/domain";
import { resolveCompany } from "./accounting.js";
import { outstanding } from "./returns.js";

export function collectionScore(overdue: string, oldestDays: number, brokenPromises: number) {
  return dec(overdue).times(1 + Math.min(180, oldestDays) / 180).times(1 + Math.min(3, brokenPromises) / 4);
}

export async function collectionPriority(tx: Tx, date = businessDate()) {
  const company = await resolveCompany(tx);
  const receivables = await outstanding(tx, company.id, "receivable", date);
  const promises = await tx.select({ id: tables.promises.id, customerId: tables.promises.customerId, date: tables.promises.promisedOn, status: tables.promises.status })
    .from(tables.promises).where(and(eq(tables.promises.companyId, company.id), eq(tables.promises.kind, "payment")));
  const byCustomer = new Map<string, typeof promises>();
  for (const promise of promises) {
    const rows = byCustomer.get(promise.customerId);
    if (rows) rows.push(promise);
    else byCustomer.set(promise.customerId, [promise]);
  }
  return receivables.rows.flatMap((party) => {
    const overdue = party.openItems.filter((bill) => bill.daysOverdue > 0);
    const amount = money(overdue.reduce((total, bill) => total.plus(bill.amount), dec(0)));
    if (!dec(amount).gt(0)) return [];
    const customerPromises = byCustomer.get(party.partyId) ?? [];
    const brokenPromises = customerPromises.filter((promise) => promise.status === "broken").length;
    const oldestDays = Math.max(...overdue.map((bill) => bill.daysOverdue));
    return [{
      id: party.partyId, name: party.name, amount, oldestDays, brokenPromises,
      score: money(collectionScore(amount, oldestDays, brokenPromises)),
      promises: customerPromises.filter((promise) => promise.status === "open"),
    }];
  }).sort((a, b) => dec(b.score).comparedTo(a.score) || a.name.localeCompare(b.name) || a.id.localeCompare(b.id)).slice(0, 100);
}
