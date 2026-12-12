---
title: About screen
labels:
  - windows
status: Features todo
signboard_id: lCI2y
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=lCI2y
createdAt: 2026-12-12T22:59:06.172Z
activity:
  - type: created
    at: 2026-12-12T22:59:06.172Z
---
A custom About screen, reachable from Help > About on every platform and from the macOS app menu, so there is only ever one About screen.

- [ ] Add `AppAbout` to `menu_id.rs` (id `app_about`) and handle it in `src-tauri/src/menu.rs`, like `FileOpenLauncher`
- [ ] Add an About item to the Help section of `menu_portfolio.json` and `menu_launcher.json`
- [ ] macOS: replace the predefined `.about(None)` in `app_submenu()` (`defined_menu.rs`) with a normal menu item using the same id
- [ ] About dialog in the frontend: app name and version (Tauri `getVersion()`)
- [ ] Check the dialog opens from both windows and from the macOS app menu

## Decided

- Help > About is custom on every platform; the macOS app menu item opens the same screen, never the native panel.
- Help (and Window) are registered as the macOS Help and Window menus via `role` in the menu JSON; this work is in the working tree and still needs a check in the app.

## Decision points

- Dialog inside the current window, or its own small window (lean: dialog).
- Third-party licenses and notices could be shown here; see the "Review third-party licenses" card.
