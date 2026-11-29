---
title: "Tech debt overview"
labels: [overview, tech-debt]
signboard_id: kziv8
---
Track concrete internal cleanup, defensive handling, and regression prevention.
Keep user-facing capabilities in their owning features. This is a rolling bucket;
its status reflects recorded work, not a promise to eliminate all technical debt.

## Logging task scope

- Silent errors: replace discarded results in second-instance handling, Dock
  reopening, launcher reopening after exit requests, and the Open Launcher menu
  action with explicit error reporting. Preserve non-panicking menu-switch error
  handling and surface actionable failures in the UI where appropriate.
- Production diagnostics: configure persistent file logging, for example with
  `tauri-plugin-log` targeting the app's per-user log directory. Capture the above
  errors and existing menu-switch diagnostics even when launched from Finder or
  the Dock, rather than relying on terminal-only `eprintln!` output. Document how
  users can locate and share logs for debugging.

## Form layout investigation

- Reported in Create Account: extra space below the account-type radio group on
  page load disappears after the first input focus change. Removing `autoFocus`
  moves the correction from blur to focus; later focus changes do not reproduce it.
- Setting the fieldset to `display: block` did not resolve it. Replacing the
  native `fieldset`/`legend` pair with `div`/`p` did, isolating that element pair
  rather than `Controller` or reserved error space. Shadcn's wrappers render the
  same native elements.
- Reproduce in the affected browser/WebView, capture initial and corrected
  dimensions, and investigate native fieldset/legend sizing. The exact cause is
  unconfirmed. Preserve accessible grouping if retaining the `div`/`p` workaround.

## Navigation and structure notes

- Route table: centralize route patterns and builders (for example
  `/accounts/:id/edit`) instead of building `/${id}` strings in
  `usePortfolioNav`, `usePortfolioNavHandler`, and `Layout`'s back path. Defer
  until an edit screen needs route params; today the menu ID doubles as the route.
- Database crate: move `data/` operations, models, and SQL out of the Tauri app
  crate. Keep `CurrentPortfolio` injection and `#[tauri::command]` wrappers in the
  app crate beside the commands, and decide the boundary before moving code.
- Core error alias: `wishlez-core` keeps `pub type WishlezError = rusqlite::Error`
  so migrated old code compiles unchanged. It shares its name with the app's
  `WishlezError` enum. Keep it until all old code is migrated, then rename to
  `pub type Result<T> = rusqlite::Result<T>` and update the imports.

## Related features

Multi-window and desktop experience.
