# Upgrade and rollback runbook

How to move a running Varchasv install to a newer version, and how to go back if the new version is wrong.
It covers the Docker Compose install (`docker compose --profile app`) and a hosted database (Neon, Supabase,
RDS) reached through `DATABASE_OWNER_URL`. Last tried on a copy on 13 Dec 2026; the record is at the end.

## What changes in an upgrade

- **Code**: the API and web images (`varchasv-erp`) and the tools image (`varchasv-erp-tools`, migrations).
- **Database**: new files in `packages/db/migrations` are applied in order by `npm run db:migrate`, which runs as the
  database owner. Steps that cannot run inside a transaction (`CREATE INDEX CONCURRENTLY`, `VALIDATE CONSTRAINT`) live
  in `migrations/online/` and run after the rest.
- **The phone app** is upgraded separately, through the store; it keeps working against an older or newer API because
  the sync protocol only adds operations.

The migrator refuses to run a migration that throws data away (drops a table or column, truncates, deletes) unless that
migration has a down migration in `migrations/down/`, or a backup taken just before is named in
`MIGRATION_BACKUP_SNAPSHOT`. So a plain upgrade cannot lose data by accident; it stops first and says which file.

## Before you start

1. Read the release notes for every version between the one running and the target (`docs/releases/`). Note any
   migration marked `-- destructive: requires backup snapshot`.
2. Pick a quiet time. Migrations so far take seconds on a small business's data, but a large `CREATE INDEX` can take
   minutes; the app stays up while online steps run.
3. Check there is room for one more backup on the backup disk or bucket.
4. Tell users that the system will restart once.

## Upgrade

1. **Take a backup** and keep its name.
   - Compose: `npm run db:backup` (writes `backups/varchasv-<time>.dump`).
   - Hosted: `pg_dump "$DATABASE_OWNER_URL" -Fc -f varchasv-before-<version>.dump`, and also note the provider's
     point-in-time-recovery timestamp.
2. **Check the backup restores**: `npm run db:drill` (Compose), or restore it into a scratch database as in
   "Rollback" step 3 and compare the counts in "Checks". Do not go on if this fails.
3. **Get the new code**: `git fetch && git checkout <release tag or commit>`.
4. **Build the images**: `docker compose --profile app build`.
5. **Run the migrations**: `docker compose --profile app run --rm migrate`
   (hosted: `DATABASE_OWNER_URL=... npm run db:migrate` from the new checkout). If it refuses because of a destructive
   migration, set `MIGRATION_BACKUP_SNAPSHOT=<the backup file name from step 1>` and run it again.
   It prints `migrations applied` and any online steps.
6. **Start the new version**: `docker compose --profile app up -d api web`.
7. **Run the checks** below. If any fails, roll back.

## Checks

- `GET /health` answers 200.
- An owner can sign in, and the trial balance for today opens and balances.
- The counts below match the numbers taken just before the upgrade (they must not drop):

  ```sql
  select 'vouchers', count(*) from vouchers
  union all select 'gl_entries', count(*) from gl_entries
  union all select 'sales_invoices', count(*) from sales_invoices
  union all select 'purchase_bills', count(*) from purchase_bills
  union all select 'stock_ledger', count(*) from stock_ledger
  union all select 'payslips', count(*) from payslips
  union all select 'audit_log', count(*) from audit_log
  union all select 'books_balance', (coalesce(sum(debit),0) = coalesce(sum(credit),0))::int from gl_entries
  union all select 'migrations', count(*) from drizzle.__drizzle_migrations;
  ```

  `migrations` goes up by the number of new migration files; everything else stays the same; `books_balance` is 1.
- One sale and one purchase can be saved and printed.

## Rollback

Choose by what went wrong.

**The code is wrong, the database is fine** (most cases; the migrations only added things):

1. `git checkout <previous version>`, `docker compose --profile app build api web`, `docker compose --profile app up -d api web`.
2. Run the checks. An older API works on a newer schema as long as the release notes for the version you left say its
   migrations only add tables, columns or indexes. If they say otherwise, use the next path.

**The database is wrong, or the old code cannot run on the new schema**:

1. Stop the app: `docker compose --profile app stop api web`.
2. Take one more backup of the database as it is now, so nothing entered after the upgrade is lost for good.
3. Restore the backup from upgrade step 1 into a fresh database:
   - Compose: `npm run db:restore -- backups/<file>.dump` (it asks before replacing).
   - Hosted: create an empty database, then
     `pg_restore -d "<new database url>" --no-owner --role varchasv_owner --exit-on-error <file>.dump`,
     grant `varchasv_app` connect on it, and point `DATABASE_OWNER_URL` and the app's `DATABASE_URL` at it.
     The provider's point-in-time recovery to just before the upgrade is the alternative.
4. Put the old code back and start it, as in the first path.
5. Run the checks against the counts taken before the upgrade.
6. Anything entered between the upgrade and the rollback is not in the restored database. Its record is in the backup
   from step 2; re-enter it by hand, or ask before trying to copy rows across.

## Record of the trial on a copy, 13 Dec 2026

Done on a scratch Postgres 16 database, not on any customer's data.

| Step | Result |
|---|---|
| Old version | Database built with the migrations as of commit `cf93d04d` (11 Dec 2026): 216 migrations, the old unique index `purchase_bills_supplier_invoice` |
| Data | `seed:demo --years 0` through the API: 218 vouchers, 731 ledger lines, 54 sales invoices, 42 purchase bills, 885 stock movements, 48 payslips, 679 audit entries; books balance |
| Backup | `pg_dump -Fc`, 1.7 MB, 1 second |
| Upgrade | Today's `npm run db:migrate` (main at `68402476`): applied `0233_drizzle_snapshot_sync` and the online step `0232_purchase_bills_supplier_invoice_live`, 1 second. Migrations 216 → 217; every other count unchanged; the index became the partial `purchase_bills_supplier_invoice_live` |
| After upgrade | Today's API against the upgraded copy: `/health` 200, owner sign-in 200, trial balance 200, purchase bills 200 |
| Rollback | `pg_restore` of the backup into a fresh database, 3 seconds, exit 0. Every count identical to before the upgrade, migrations back to 216, the old index back, `varchasv_app` grants and row-level security in place |
| Roll forward again | `npm run db:migrate` on the restored copy applied the same steps cleanly |

Not covered by this trial: a migration that throws data away (none was pending), a hosted provider's
point-in-time recovery, the phone app, and the time a large customer's data would take. Repeat the trial on a copy of
the real database before the first upgrade at a customer.
