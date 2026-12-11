import { describe, expect, it } from "vitest";
// @ts-expect-error a plain Node script without type declarations
import { lintFolder, lintOnline, lintTransactional } from "../../../packages/db/scripts/lint-migrations.mjs";

// DEV-011: a new migration may not block writes to an existing table for the length of an index build or a CHECK scan.
describe("migration lint", () => {
  it("refuses a plain index on an existing table and a CHECK without NOT VALID", () => {
    expect(lintTransactional(`CREATE INDEX "x_idx" ON "sales_invoices" ("date");`)).toHaveLength(1);
    expect(lintTransactional(`ALTER TABLE "items" ADD CONSTRAINT "rate_ok" CHECK ("sale_rate" >= 0);`)).toHaveLength(1);
  });

  it("accepts a CHECK added NOT VALID, and indexes and checks on a table the same migration creates", () => {
    expect(lintTransactional(`ALTER TABLE "items" ADD CONSTRAINT "rate_ok" CHECK ("sale_rate" >= 0) NOT VALID;`)).toEqual([]);
    expect(lintTransactional(`CREATE TABLE "widgets" ("id" uuid, "n" int);
--> statement-breakpoint
CREATE INDEX "widgets_n_idx" ON "widgets" ("n");
--> statement-breakpoint
ALTER TABLE "widgets" ADD CONSTRAINT "n_ok" CHECK ("n" > 0);`)).toEqual([]);
    expect(lintTransactional(`-- CREATE INDEX "old" ON "items" ("x");\nALTER TABLE "payroll_runs" ADD COLUMN "emailed_at" timestamptz;`)).toEqual([]);
  });

  it("lets an online step hold only statements that are safe outside a transaction and safe to run again", () => {
    expect(lintOnline(`CREATE INDEX CONCURRENTLY IF NOT EXISTS "x_idx" ON "sales_invoices" ("date");
--> statement-breakpoint
ALTER TABLE "items" VALIDATE CONSTRAINT "rate_ok";`)).toEqual([]);
    expect(lintOnline(`CREATE INDEX CONCURRENTLY "x_idx" ON "sales_invoices" ("date");`)).toHaveLength(1);
    expect(lintOnline(`UPDATE "items" SET "sale_rate" = 0;`)).toHaveLength(1);
  });

  it("passes the repository's migrations as they are", () => {
    expect(lintFolder(new URL("../../../packages/db/migrations", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"))).toEqual([]);
  });
});
