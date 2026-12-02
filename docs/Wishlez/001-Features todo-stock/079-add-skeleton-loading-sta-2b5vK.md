---
title: List data handling beyond the happy path
labels:
  - portfolio
status: Features todo
signboard_id: 2b5vK
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=2b5vK
createdAt: 2026-12-02T22:55:44.347Z
activity:
  - type: created
    at: 2026-12-02T22:55:44.347Z
---
Loading, empty and error states for lists, not just the happy path. `DataTable` currently shows a hardcoded, untranslated "No results." and flashes it before the first load finishes.

- [ ] Empty state: `DataTable` `emptyText` prop, translated per list (e.g. `transactions.empty`)
- [ ] Loading state: skeleton in `DataTable` while the first load is pending (add the shadcn `skeleton` component, run its audit checklist)
- [ ] Error state: decide what a list shows when loading fails (currently only `showError`)
- [ ] Apply to Transactions, Accounts and Tags lists

## Decision points

- Whether `Transactions.tsx` tracks loading as `transactions == null` or a separate flag.
- Whether a failed load shows an inline message with retry, or stays a dialog only.
