# Screen audit, 16 November 2026

Every screen of the web app, in light mode and dark mode.

## How it was run

`scripts/screen-audit.cjs` drives a real Chrome against the app on a demo database and, for each route and
each mode, measures the contrast of every piece of text against the background actually painted behind it,
then records sideways page scroll, elements wider than the window, server errors, script errors and whether
the first few tab stops draw a focus ring. Screenshots were read for layout.

Thresholds: 4.5:1 for body text, 3:1 for large text, as WCAG 2.2 AA sets them.

| Pass | Routes | Modes | Width |
| --- | --- | --- | --- |
| App screens | 207 | light, dark | 1440 |
| Record screens opened from a list (order, invoice, bill, item, employee and 29 more) | 35 | light, dark | 1440 |
| Sign-in, sign-up, forgotten password | 3 | light, dark | 1440 |
| Main screens on a phone | 35 | light, dark | 375 |

## What was wrong, and what was done

### The cause of most of it

The merge that brought the flat blue interface back onto `main` (`c36ad42`) kept the new colour values but
lost the block that defined the custom classes those screens use: `glass-shell`, `bg-grad-brand`,
`bg-grad-primary`, `text-grad-brand`, `glass`, `glass-strong`, `neu`, `neu-sm`, `neu-inset`, `neu-pressed`.
A Tailwind class with no definition does nothing at all, so the top bar and the dashboard banner were left
with no background. Their white text then sat on the pale page, which is why the top bar and the greeting
were invisible in light mode. In dark mode the page behind them happened to be dark, so the same fault
showed only as a flat, muddy banner.

`globals.css` is now rebuilt on the flat version and those classes are defined again, flat: the top bar is
solid navy in both themes, the banner is navy, the blue button is one solid blue, and panels are a plain
surface with an edge. The soft-UI layer that came with the other design (raised cards, sunken fields, a
coloured wash behind the page, frosted panels over the work) is gone with it.

### Findings

| Screen | Mode | Issue | Status |
| --- | --- | --- | --- |
| Every screen, top bar | light | Product name, business name, New, Take a tour, Assistant, user name: white text with no background behind it, invisible | Fixed: `glass-shell` is solid navy again |
| Dashboard banner | light | Greeting, subtitle, the three entry buttons, sales today and sales this month: white on a pale page | Fixed: `bg-grad-brand` is solid navy again |
| Every screen, top bar | both | Ctrl K and F2 keycaps forced to white on a field that is no longer dark (1:1) | Fixed: they use the keycap tokens |
| Every screen, top bar | light | Language control used the page-surface colours on the navy bar (3.18:1) | Fixed: it uses the rail colours |
| Items, and every drawer | dark | The list behind an open drawer was blurred and dimmed until it could not be read | Fixed: the scrim is a plain wash, no blur, in `Drawer` and the module flyout |
| Every list built on the shared table | dark | Row text, dates and column headings were painted on hard-coded white (1.05:1 and 2.33:1) | Fixed: the shared table uses surface and border tokens |
| Every screen | light | Secondary text `--muted` was 4.34:1 on grey grounds | Fixed: `--muted` is `#586a7f`, `--faint` is `#5e6e83` |
| Every screen | dark | Blue text on a blue chip was 3.98:1 | Fixed: dark `--primary` is `#4d90f7` |
| Every screen | dark | White on the blue New button was 3.68:1 | Fixed: that button is solid `#1d4ed8` in both themes |
| Dashboard, My Menu, team, print settings, CRM, backup | dark | `text-white` on danger, primary and success backgrounds (2.77:1 at worst) | Fixed: they use `text-on-danger` and `text-on-primary`, which flip with the theme |
| Messages, and every success badge | light | Green `#15803d` was 4.37:1 on its own soft ground | Fixed: `--success` is `#166f37` |
| Attendance | both | The weekly-off legend was `text-muted/60`: 2.37:1 light, 3.01:1 dark | Fixed: full `text-muted` |
| Every list built on the shared table | both | The count beside each status filter was at 80% opacity (3.63:1) | Fixed: no opacity |
| Dashboard | light | The rupee sign on the tiles was at 55% opacity (3.99:1) | Fixed: 75% |
| Salesman targets | both | The page scrolled 22px sideways: a fixed 14rem column | Fixed: `minmax(14rem,auto)` |
| Reports (and every report screen) | both | `overflow-hidden` on the report list stopped it sticking and left a tall empty panel beside short reports | Fixed: `overflow-clip` |
| Dashboard | phone | 52px of sideways scroll from the top-lists sections | Fixed: `min-w-0` |
| All actions, module windows | phone | 327px of sideways scroll from the search column | Fixed: `min-w-0` |
| Checks | phone | 56px of sideways scroll: the date form did not wrap | Fixed: `flex-wrap` |
| New sales order, new invoice | phone | The Dispatch and terms button spilled out of its row | Fixed: it no longer shrinks or wraps |
| Every list | phone | The values under each row name were run together with middle dots and carried no column names | Fixed: a two-column list with the column name above each value |

### After the fixes

The whole sweep was run again: 207 app screens, 35 record screens, 35 phone screens, each in both modes,
and the three signed-out screens. Nothing was reported: no text below its threshold, no sideways scroll, no
element wider than the window, no server or script error, no unstyled focus stop. Web typecheck passes and
the web tests pass, 54 of 54.

### Checked and found sound

Sign-in, sign-up and forgotten password in both modes. The Go to palette and the New item drawer in both
modes. Every Part C screen that had never been looked at: credit exposure, availability and backorders,
pick lists, bins, delivery challans, LR and transport, margin by lot, supplier scorecard, quote comparison,
requests for quotation, checks, and the work queue on the dashboard. No server errors, no script errors and
no unstyled focus stops were found on any of the 207 app screens in either mode.

### Not covered

- The print layouts (`/print/...`) and the two public share links were not audited.
- States that need a click were not swept, apart from the drawer and the palette: open menus, toasts,
  validation errors, the lock screen and the passcode dialog.
- `/banking/rules` logged one hydration mismatch in light mode on the first pass. It did not happen again on
  a targeted re-run, so it is unexplained rather than fixed.
- Where text sits on an image or a gradient the ground cannot be measured exactly; such text is only
  reported below 3:1.
- Contrast is measured, not judged. It says nothing about whether a screen is well laid out.

## Keeping it from happening again

`apps/web/test/theme-contrast.test.ts` runs with the web tests. It checks the token pairs in both themes
against 4.5:1, that white stays above 7:1 on the navy bar, that the blue behind white button text stays
above 4.5:1, that every colour the Tailwind theme points at is a declared token, and that every custom
class a screen uses is defined in `globals.css`. That last check is the one that would have caught the
merge.
