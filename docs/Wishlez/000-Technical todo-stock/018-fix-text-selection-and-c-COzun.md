---
title: Fix text selection and copy/paste
labels:
  - windows
status: Technical todo
signboard_id: COzun
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=COzun
createdAt: 2026-12-12T18:44:59.083Z
activity:
  - type: created
    at: 2026-12-12T18:44:59.083Z
---
Text selection and clipboard shortcuts are broken in the webview.

- [ ] Selection: `src/app.css` base layer applies `select-none` to `*`, so inputs and content can't be selected and Cmd+A misbehaves. Scope it (for example `select-none` on `body`, then `select-text` on table cells, inputs and textareas), or apply it only to chrome such as the sidebar, tabs and toolbars.
- [ ] Copy/paste: on macOS, Cmd+C/V/X/A/Z only work in a webview through the native Edit menu. `menu_launcher.json` and `menu_portfolio.json` only have Close and Quit predefined. Add an Edit submenu with Undo, Redo, Cut, Copy, Paste and Select All; `spec::PredefinedKind` needs those variants mapped to Tauri's `PredefinedMenuItem`.
- [ ] Check both windows (launcher and portfolio) and every kind of input.
