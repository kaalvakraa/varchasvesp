# Part A completion plan

**Goal:** finish the locally actionable Part A work in main and the installed demo, with English-only changes.

**Design:** retain the navigation approved in `HANDOFF-UI-NAV-2026-11-07.md`; collapse report navigation on small screens; preserve labelled phone cards when editor rows change; use wrapping actions and two-column payment entry on phones. Existing permissions, posting logic and accounting calculations remain the authority. User requested immediate execution, so routine implementation choices are delegated to the builder.

**Approach:** improve the existing responsive components and shared table adapter. Replacing the shell or writing separate mobile forms would duplicate workflows and discard approved navigation.

## Tasks
- [x] Reproduce and fix dynamic phone-table labels; verify newly added and removed rows and desktop/phone switching.
- [x] Collapse the report menu on phones with an accessible toggle; retain desktop navigation.
- [x] Audit remaining editor and POS controls, fix concrete overflow and touch-target problems, exercise representative routes and transaction flows.
- [x] Synchronize changed modules and required styles into the demo without overwriting its unrelated features; verify both builds.
- [x] Recheck A1/A7/A9 evidence and prepare concrete GST review/sample acceptance checklist for A5/A6. Keep external accountant review, real files and G-Retail backup explicitly open.
- [x] Update Part A tracker with the approved navigation evidence and exact verification coverage.

No translation, LLM implementation, commit or push is included. All source changes stay on main. All externally dependent gates remain honest.
