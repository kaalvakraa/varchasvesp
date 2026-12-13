import { and, eq } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { deferredTax, depreciationTimingDifference, type TimingItem } from "@varchasv/domain";
import { audit, diff } from "../lib/audit.js";
import { resolveCompany } from "./accounting.js";
import { itSchedule } from "./assets.js";
import { getApplicability } from "./applicability.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export interface DeferredTaxInput {
  /** The effective tax rate the differences will reverse at (the firm's applicable rate), e.g. "25" or "30". */
  taxRatePct: string;
  /** Net book block of fixed assets at year end (cost less accumulated book depreciation), from the balance sheet. */
  bookWdv: string;
  /** Opening net deferred tax: positive = DTL brought forward, negative = DTA. */
  openingNet?: string | undefined;
  /**
   * Other timing differences (s.43B dues unpaid, provisions) as taxable differences: positive -> DTL, negative -> DTA.
   * Unabsorbed depreciation and carried-forward losses are entered with kind "loss" (CA-010 gate).
   */
  otherDifferences?: TimingItem[] | undefined;
}

/** The certainty assessment recorded for a year, if any (CA-010). */
export async function deferredTaxAssessment(tx: Tx, fyLabel: string) {
  const company = await resolveCompany(tx);
  const [row] = await tx.select().from(tables.deferredTaxAssessments)
    .where(and(eq(tables.deferredTaxAssessments.companyId, company.id), eq(tables.deferredTaxAssessments.fy, fyLabel)));
  return row ?? null;
}

/**
 * CA-010. Records whether there is virtual certainty (AS 22) that future taxable income will absorb unabsorbed depreciation
 * and carried-forward losses, with the evidence relied on. Only with this recorded, and saying yes, does the working
 * recognise a deferred tax asset on those losses.
 */
export async function saveDeferredTaxAssessment(tx: Tx, actor: Actor, input: { fy: string; virtuallyCertain: boolean; note: string }) {
  const company = await resolveCompany(tx);
  const before = await deferredTaxAssessment(tx, input.fy);
  const values = { virtuallyCertain: input.virtuallyCertain, note: input.note };
  const [row] = before
    ? await tx.update(tables.deferredTaxAssessments).set({ ...values, recordedBy: actor.userId, updatedAt: new Date() }).where(eq(tables.deferredTaxAssessments.id, before.id)).returning()
    : await tx.insert(tables.deferredTaxAssessments).values({ tenantId: actor.tenantId, companyId: company.id, fy: input.fy, ...values, recordedBy: actor.userId }).returning();
  const d = before ? diff(before, values) : null;
  await audit(tx, {
    tenantId: actor.tenantId, userId: actor.userId, action: before ? "update" : "create", entity: "deferred_tax_assessment", entityId: row!.id,
    before: d ? d.before : null, after: d ? d.after : { fy: input.fy, ...values }, ip: actor.ip,
  });
  return row!;
}

/**
 * AS 22 deferred-tax working. The income-tax written-down value of the asset blocks is taken from the Form-3CD
 * clause-18 schedule (`itSchedule`); the net book block is supplied from the books. Their difference is the
 * depreciation timing difference, combined with any other timing differences the accountant enters. A deferred tax
 * asset on "loss" items is recognised only with the year's certainty assessment (CA-010).
 */
export async function deferredTaxWorking(tx: Tx, fyLabel: string, input: DeferredTaxInput) {
  const it = await itSchedule(tx, fyLabel);
  const taxWdv = it.totals.closingWdv;
  const depDifference = depreciationTimingDifference(input.bookWdv, taxWdv);
  const items: TimingItem[] = [
    { name: "Depreciation (book WDV vs income-tax WDV)", taxableDifference: depDifference },
    ...(input.otherDifferences ?? []),
  ];
  const assessment = await deferredTaxAssessment(tx, fyLabel);
  // CA-10: the framework (AS or Ind AS) comes from the company's compliance profile, as of the year's last day.
  const { applicability } = await getApplicability(tx, `${fyLabel.slice(0, 2)}${fyLabel.slice(5, 7)}-03-31`);
  return {
    fy: fyLabel,
    bookWdv: input.bookWdv,
    taxWdv,
    ...deferredTax(items, input.taxRatePct, input.openingNet ?? 0, assessment ? { virtuallyCertain: assessment.virtuallyCertain, note: assessment.note } : null, applicability.accounting.framework),
  };
}
