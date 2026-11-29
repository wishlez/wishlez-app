---
title: "Windows overview"
labels: [overview, windows]
signboard_id: ugm0b
---
Support independent portfolio documents and deliberate additional views of the
same portfolio. Editable comparison windows should share the portfolio connection,
not require separate read-only connections.

## Notes

The earlier multi-second native file-dialog delay disappeared after a restart.
It is not an outstanding portfolio-load optimization task.

On macOS, five cold file-open attempts worked after the startup refactor. The
launcher and portfolio opens are spawned independently, so their ordering may
still need investigation. Packaged warm opens and other platforms remain to be
smoke-tested.

## Navigation state and menu gating

Menus are defined in JSON in the `wishlez-menu` crate, each with a default
enabled flag. Each window owns its own menu instance, stored in the app's
`WindowMenus` registry; on macOS the stored menu is re-attached on focus.
React decides eligibility (for example `usePortfolioNavToggle(account_edit, selected)`)
and Rust only applies it, so no Rust-held route or selection state is planned.
`usePortfolioNavToggle` cleanup disables the item, which is correct only for items
whose default is disabled; use `reset_portfolio_menu` for others. Context menus and
double click must share the same eligibility check.

## Database events

Publish change events from the data layer after committed mutations so every
window of the same portfolio can refresh. Pairs with the shared-connection New
Window task. Decide event granularity (table, entity, or row) and delivery to
windows.

## Related features

Technical debt and reliability tracks internal cleanup and
defensive handling separately from desktop capabilities.
