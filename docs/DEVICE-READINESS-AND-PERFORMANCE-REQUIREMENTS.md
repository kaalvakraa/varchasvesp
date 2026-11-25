# Device readiness and performance — requirements for a plug-and-play product

**Date:** 25 November 2026. Varchasv ERP is a ready-to-use product for many businesses, not one customer, so "device acceptance" is not a one-machine checklist — it is a **compatibility and performance contract** the software (and the future native app) must meet across many machines. This document states the target, what is achievable with the current stack, the decisions the owner must make, and what belongs to "now" (business logic) versus "later" (the from-scratch native Windows app).

## 1. The target (as stated)

- Runs on **Windows 7, 10 and 11**.
- **Fast and efficient from 4 GB RAM upward**, on low-end to high-end machines.
- **Any printer plug-and-play**, including **thermal** receipt printers.
- **Any barcode scanner plug-and-play**.
- A **variable number of sync devices** (the business decides how many users), with **mobile&harr;PC sync over the internet**.
- A proper **native Windows app, built from scratch after the business logic is implemented**.

## 2. Hard compatibility finding — Windows 7/8 cannot run the current stack

The product currently ships **Node.js 24** (the API) and **PostgreSQL 17** (the database); `package.json` requires Node &ge; 24. Both support **Windows 10 (64-bit) and 11 only**:

- Node.js dropped Windows 7/8/8.1 after v16; v24 will not install or run on them.
- PostgreSQL 17 requires Windows 10 or later (64-bit).
- Every current desktop-app framework for the future native app is the same: **Electron 23+**, **Flutter (Windows)** and **WinUI 3 / .NET 6+** all require Windows 10+. Only an end-of-life toolchain (old Electron, or .NET Framework 4.x) can target Windows 7.
- Windows 7 reached end of security support in **January 2020**. Running a product that handles GST returns, TDS and customer money on an unpatched OS is a security and compliance liability independent of whether it is technically made to run.

**Implication.** A single local install that is genuinely "plug-and-play on Windows 7" is not feasible with any modern, supported, secure stack. Trying to force it would pin the whole product to unsafe, unmaintained runtimes.

**Recommended baseline:** support **Windows 10 (64-bit) and 11** for the local install, and serve **Windows 7/8 or very low-end machines through the thin-client path** below (the same app in a browser against a LAN or cloud server — no heavy local runtime on the old machine). This keeps one codebase and one set of business logic.

## 3. "Fast on 4 GB" — topology is the lever, not micro-optimisation

The current local topology is PostgreSQL + the Node API + the web UI + (later) a native shell, all on one PC. On 4 GB that runs but is tight (Postgres and a Chromium-based shell each want hundreds of MB). Three deployment shapes, chosen per business, decide the experience:

| Shape | Who it suits | 4 GB experience |
| --- | --- | --- |
| **Single-PC local install** (DB + API + UI on the shop PC) | one-counter shops on Win10/11 with 8 GB+ | acceptable on 8 GB; heavy on 4 GB under load |
| **One PC as LAN server, others as thin clients** (browser/native UI over the LAN) | multi-counter shops | best: only the server PC is loaded; counters can be 4 GB / old |
| **Hosted (cloud) server, all devices thin clients** | shops wanting no local server, or on Win7/8 | best for old/low-end devices; needs internet |

What makes it efficient regardless of shape, and is in the backend's control now:
- A **small-machine PostgreSQL profile** (modest `shared_buffers`, `work_mem`, low `max_connections`) shipped with the single-PC install.
- **Capacity hardening** (the separate gate): indexes on every report/filter path, strict pagination, no unbounded scans, bounded import batches — so a large dataset never blows memory or stalls on a small machine. This is the next backend task.
- Keeping the API a single lean process and the native app a **thin UI over the API** (no duplicated heavy logic).

## 4. Plug-and-play printing — design (business logic is ready; the glue is native)

The business logic is already **device-agnostic**: it produces, for every document,
1. a **laid-out invoice/report** (A4 and other sizes) that can be printed through the **Windows print spooler / the machine's default driver** — this is what makes *any* A4/inkjet/laser printer work, because Windows owns the driver; and
2. **raw ESC/POS bytes** for 58/80 mm **thermal** rolls (the `/…/escpos` endpoints) with selectable receipt themes.

"Plug-and-play" for *any* printer is then a **native-app responsibility** (to build later): a small local print agent that can (a) enumerate the OS printers, (b) send a document to a chosen printer via the OS driver, and (c) send **raw ESC/POS bytes** to a chosen thermal printer's port or driver. The requirement on the business logic — already met — is that it never assumes a specific printer: it hands over a document or a byte stream and lets the agent pick the device. The native app must also let the user **map a printer per purpose** (receipt vs invoice vs label) and remember it per device.

## 5. Plug-and-play scanners — design

Barcode/QR scanners are almost universally **USB keyboard-wedge** (or Bluetooth HID): the OS already treats them as a keyboard, so they are plug-and-play at the OS level with no driver. The software requirement, which the native UI must implement, is a **scan-to-field** input on POS billing, inward challan/GRN and stock count that accepts a fast keystroke burst ending in Enter and resolves it by **barcode or SKU** (the backend already matches items by barcode/SKU). No special scanner integration is needed; the UI must simply keep focus in the scan field and debounce.

## 6. Sync over the internet, variable device count — already hardened

This is pure business logic and is in place: each device creates and keeps a **stable operation id** before sending; the server applies each operation **once** (idempotency receipts committed in the same transaction as the effect); the **same id with changed content is refused**; offline entries survive **restart, reconnect and replay**; external effects **commit intent before sending** and are not blindly resent on an unknown outcome; and every operation is **bound to its tenant and user**. The device count is open-ended because each device carries its own ids. Two deployment requirements remain, outside the business logic: the public sync endpoint must be served over **TLS**, and many devices per business raises the **capacity** question (section 3). Session expiry, step-up and rate limits already exist in the API.

## 7. Now vs later

**Now (backend / business logic — in scope, serves every device):**
- Capacity and performance tuning (indexes, pagination, small-machine DB profile) so it is fast at 4 GB and at scale.
- Keep the business logic correct and sync-safe (done and under continuous test).

**Later (the from-scratch native Windows app — after the business logic is finalised):**
- OS install/packaging and the supported-OS matrix run on real Windows 10/11 machines.
- The print agent (printer discovery, OS-driver print, raw ESC/POS send, per-purpose printer mapping).
- The scan-to-field UI and its focus/debounce behaviour.
- Device acceptance proper: install/upgrade/uninstall, offline&rarr;reconnect&rarr;replay, printing and scanning on representative real hardware across the supported OS range.

## 8. Decisions needed from the owner

1. **Supported OS baseline:** Windows 10/11 only (recommended), or must Windows 7/8 be supported — in which case those machines use the thin-client/hosted path, not a local install?
2. **Default topology per business:** single-PC local install, one-PC-as-LAN-server + thin clients, or hosted cloud? (This is what actually decides the 4 GB experience.)
3. **Native app framework (later):** Electron, Flutter or WinUI/.NET — all Windows 10+. (Only an EOL stack reaches Windows 7; not recommended.)

Once (1) and (2) are set, the device-acceptance test plan and the native-app print/scan agent specs can be finalised; the capacity work can start immediately and is independent of these decisions.
