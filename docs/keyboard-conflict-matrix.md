# Keyboard conflict matrix

Which Alt and Ctrl+Alt keys (and a few others) a browser or desktop may take before the page sees them. **Nothing in the "Needs a manual check" columns has been verified.** The only browser available while this was built was the Chromium pane inside the desktop app, and it cannot show whether Chrome, Edge or Firefox intercept a key before the page: key presses were sent to the page as synthetic key events, which proves what the app does with a key, not what the browser does with it. The cells below say what is known to clash from published browser and desktop defaults. Treat them as "expect a problem", not as a test result.

Legend: **Clash** a known default for that key. **Check** no known default, still needs a real key press to confirm. **Tested (page)** the app's handling was tested with synthetic events in Chromium.

| Binding | Keys | Chrome Windows | Edge Windows | Firefox Windows | macOS (Safari, Chrome) | Linux (Chrome, Firefox) | App handling |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Lock | Ctrl+Alt+L, alt Alt+L | Check | Check | Check | Cmd+Option+L is Check | Clash: locks the session on many desktops | Tested (page) |
| Next, previous tab | Ctrl+Alt+Left, Right, alt Alt+PageDown, PageUp | Check | Check | Check | Clash: Mission Control | Clash: switches workspaces | Tested (page) |
| Close, reopen workspace tab | Ctrl+Alt+W, T, alt Alt+W, Alt+R | Check | Check | Check | Check | Ctrl+Alt+T clash: opens a terminal on Ubuntu | Tested (page) |
| Go To | Ctrl+K, Alt+G | Ctrl+K may focus the address bar search in Firefox: Check | Check | Clash: Ctrl+K focuses the search box | Check | Check | Tested (page) |
| Dispatch and terms | F12, alt Alt+K | Clash: F12 opens the developer tools unless the page takes it first | Clash: same | Clash: same | Check | Check | Tested (page) |
| Working date | Alt+F2 | Check | Check | Check | Check | Clash: run dialog on GNOME and KDE | Tested (page) |
| Export | Alt+E | Clash: opens the browser menu | Clash: opens the browser menu | Clash: opens the Edit menu when the menu bar is shown | Check | Check | Tested (page) |
| Create master from a picker | Alt+C | Check | Check | Check | Check | Check | Tested (page) |
| Alter master from a picker | Alt+A | Check | Check | Check | Check | Check | Tested (page) |
| New record | Alt+N | Check | Check | Check | Check | Check | Tested (page) |
| Email | Alt+M | Check | Check | Check | Check | Check | Bound, no report uses it |
| Cancel document | Alt+X | Check | Check | Check | Check | Check | Tested (page) in the harness for the key; the cancel form itself needs the full app |
| Duplicate | Alt+2 | Check | Check | Check | Check | Clash: Alt+number switches tabs in Chrome and Firefox | Needs the full app |
| Credit notes, returns | Ctrl+F8, Ctrl+F9 | Check | Check | Check | Check | Check | Needs the full app |
| Other vouchers | F10 | Check | Check | Clash: F10 shows the menu bar | Check | Check | Needs the full app |
| Help | ?, Ctrl+/ | Check | Check | Check | Check | Check | Tested (page) |

## What to check by hand

On each browser and system you use, open any screen of the app and press each key above once. A key passes when the app reacts and the browser does not. When a key clashes, change it on **Settings, Keyboard shortcuts** (the screen refuses a key the browser always keeps, but cannot know a desktop's own keys), and tell whoever maintains the catalogue so the default can change.

Steps worth doing on a real keyboard, because the test harness could not:

1. Click in a text box on any entry form, press F8: a new sales invoice opens (a dialog asks first when the form holds unsaved work).
2. On a sales invoice, type `12*4+3` in a quantity box and press Ctrl+S: the line saves with 51.
3. Press Ctrl+Delete in an item row, then Ctrl+Z with the cursor outside a text box: the row returns. Ctrl+Z inside a text box must still undo typing.
4. Open any dialog, press F8: nothing happens behind it. Press Esc: it closes.
5. On a report, press Down a few times, Enter, then Esc: you return to the report with the same row highlighted.
6. On a Mac, check Cmd+S, Cmd+K, and that Option+G (Go To) works.
7. On Windows with a Polish or German keyboard, type a letter that needs AltGr in a text box: no shortcut may fire.
8. With an input method editor (Hindi, Chinese, Japanese), compose text and press Enter to accept a suggestion: the form must not save or move on.
