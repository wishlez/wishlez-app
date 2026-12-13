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

- [x] Add `OpenAbout` to `menu_id.rs` (id `open_about`) and handle it in `src-tauri/src/menu.rs`, like `FileOpenLauncher`
- [x] Add an About item to the Help section of `menu_portfolio.json` and `menu_launcher.json`
- [x] macOS: replace the predefined `.about(None)` in `app_submenu()` (`defined_menu.rs`) with a normal menu item using the same id
- [x] About window in the frontend: logo and version (Tauri `getVersion()`)
- [x] Check the window opens from both windows and from the macOS app menu

## Decided

- About is its own small fixed-size window (`about.html`) that closes when it loses focus.
- The version is single-sourced from the root `[workspace.package]` (see the release-plz card), so `getVersion()` shows the released version.
- Help > About is custom on every platform; the macOS app menu item opens the same screen, never the native panel.
- Help (and Window) are registered as the macOS Help and Window menus via `role` in the menu JSON, and confirmed working in the app by the user.

## Decision points

- Not built: third-party licenses and notices could be shown here; see the "Review third-party licenses" card.
