# Synthetic GST practice files

These files are for testing only. Never submit them to GSTN. The two JSON drafts and six CSV workpapers cover December 2026 and FY 2025–26. The December figures include ₹147,200 in taxable domestic sales, ₹16,000 in exports and ₹7,500 in input IGST.

## Reproduce the samples

From the repository root, install dependencies, build the workspace packages and prepare a migrated local demo database. Set GST_DEMO_DATABASE_URL to the local application connection using the varchasv_app role. Use the same application secrets as the local demo if configured.

Run `node --import tsx apps/api/scripts/seed-gst-demo.mts` to create a fresh synthetic business through the application API. Each run generates a unique login and four months of transactions. The script prints a private local directory under .cache/gst-practice. Only the samples subdirectory belongs in version control. Keep login.txt and database backups private.

For Excel workbooks, install the verified templates as described in [GST export checks](../gst-export-checks.md) and set GST_TEMPLATE_DIR to that directory before running the seed. The complete ZIP is saved under the configured backup root. The sample filenames use the date of generation.
