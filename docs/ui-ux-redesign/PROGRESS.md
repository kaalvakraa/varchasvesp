# UI/UX redesign progress index

Updated 4 November 2026.

## Phases

| Phase | State | Evidence |
|---|---|---|
| 0 Discovery validation | done | `00_DESIGN_STRATEGY.md`; routes, screens and menu checked against source; duplicates and gaps recorded |
| 1 Design system | partly | tokens, contrast fixes, elevation, glass, chart colours (`01_DESIGN_TOKENS.md`); shared components not yet built (`06_SHARED_COMPONENTS.md`) |
| 2 Global shell | partly | module tabs with mega menu and workspace tabs built and checked; header selectors, notifications and role homes not built (`02_APPLICATION_SHELL.md`) |
| 3 Screen framework | not started | DataTable, FilterBar, ObjectHeader, Editor, states |
| 4 Benchmark modules | not started | order in the brief: Inventory style master, Finance ledger, Sales, POS, Procurement, GST, BI |
| 5 Remaining modules | not started | |
| 6 Business intelligence | started | `/bi` home with live headline figures; `/bi/kpis` dictionary (12 measures); dashboards, studio, explorer not built |
| 7 Responsive and mobile | not started | only 1440px viewed |
| 8 QA | not started | no automated tests exist for the web UI; `tsc --noEmit` passes |

## Counts

- Feature specifications written: 268 of 268.
- Screens listed in the matrix: 229 of 229.
- BI specifications written: 15 of 15.
- Screens rebuilt to the new design: 2 new (`/bi`, `/bi/kpis`); shell and tokens apply to all.

## Code changed (apps/web and packages/i18n)

New: `components/MegaMenu.tsx`, `components/PasswordInput.tsx`, `lib/modules-nav.ts`, `lib/workspace-dirty.ts`, `lib/bi-catalogue.ts`, `app/(app)/bi/page.tsx`, `app/(app)/bi/kpis/page.tsx`.
Changed: `components/Shell.tsx`, `components/TabStrip.tsx`, `components/ui.tsx`, `components/accounts/VoucherForm.tsx`, `components/insights/Insights.tsx` (moved `compactRupees` to `lib/format.ts`), `lib/nav.tsx` (dropped an unneeded `"use client"` so server pages can read it), `lib/format.ts`, `app/globals.css`, login and sign-up pages, and the message files (English plus placeholders in the other languages, listed in `NEEDS-TRANSLATION.txt`).
`components/MenuBar.tsx` is no longer used; it is left in place.

## Backend dependencies recorded

Record search endpoint; scope selector (company, branch, store) in the session; notification and task aggregate; layout store for dashboards; BI measures beyond the 12 defined; footfall and floor-area data for retail measures; stage and rejection data for production analytics.

## Checks run

`tsc --noEmit` on `apps/web`: clean. Menu coverage script: 187 of 187 existing screens reachable, 0 lost. Browser checks (1440px): module menu opens by click, hover, Alt+M and closes with Esc; tabs add, pin and show the unsaved dot; BI home and sign-in render; show-password toggles the field type.
Not run: any automated test suite, accessibility scan, 1280, 768 or 375 px layouts, dark mode screenshots, the device app.
