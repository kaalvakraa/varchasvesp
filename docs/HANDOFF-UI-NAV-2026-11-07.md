# Handoff: UI navigation and register layout

## Published state

- Repository: `kaalvakraa/varchasvesp`
- Branch: `main`
- Published commit: `cc134a0` (`feat(web): match section and feature navigation layout`)
- The commit is based on the already approved work from `4a1f223` and was pushed as a fast-forward.

## What changed

- Desktop now has three areas: dark top-level section rail, adjacent light subsection and feature list, and the main feature view.
- The rail contains Home, Masters, Inventory, Purchase, Sales, Transactions, Accounting, GST, CRM, Financial planning, Tax and compliance, People, Analytics, Administration, Reports, and Utilities. Manufacturing and Projects remain available as Varchasv-specific sections.
- Report routes are grouped in Reports; import, backup, device, number-series, and otherwise unassigned screens are grouped under Utilities. Existing permissions and working destinations are retained. Planned entries remain disabled and marked Soon.
- Registers use compact numbered rows with sorting, per-column filters, search, Excel export, and print. Sales date filters appear in the table's filter band.
- Accounting and GST calculation, posting, API, and export behavior were not changed by this UI update.

## Verification and limits

- `npm run typecheck -w @varchasv/web`: passed.
- `git diff --check`: passed.
- Tests were not run because the owner deferred the test phase.
- `npm run build -w @varchasv/web` started but produced no further output; it was interrupted after the process stopped responding. Production build and deployment status are unverified.
- No browser screenshot review or responsive checks were run. Confirm the navigation and report layout at desktop, tablet, and phone widths in the later UI test phase.

## Next step

During the planned test phase, review section-to-feature navigation, representative report lists and filters, keyboard access, and 1440/1280/768/375 pixel layouts. Check a print preview and Excel output. Do not treat this handoff as product or QA acceptance.
