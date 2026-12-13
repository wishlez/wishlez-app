---
title: Filter transaction tables
labels:
  - portfolio
status: Features todo
signboard_id: tBprx
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=tBprx
createdAt: 2026-12-09T01:50:07.273Z
activity:
  - type: created
    at: 2026-12-09T01:50:07.273Z
---
Every place that shows a transaction table gets the same filters: a search box, a date filter and a tag filter. This includes the transactions page, the account page and the transaction picker (`TransactionsPicker.tsx`, used for selecting multiple transactions), which currently has no search.

- [x] Search box: matches the description, the amount and the date (Fuse.js fuzzy search)
- [x] Date filter: a from/to range, using the shadcn calendar in a popover (`DateInput`)
- [x] Tag filter: one or more tags
- [x] Account filter: shown only on tables that mix accounts (hidden on the account page)
- [x] Build the filters as a separate `TransactionFilters` bar plus a `useFilteredTransactions` hook, so any table can plug them in
- [x] Check the transactions page, the account page and `TransactionsPicker` each get the filters
- [ ] Parked: Reconcile tables get the filters, only if they grow long enough to need them (the user is checking). Reconcile already uses `TransactionsTable`; it would just need `useFilteredTransactions` and `TransactionFilters` wired in. Open questions: which of the two tables (`TransactionReconcile.tsx` lines 89 and 126), and where the bar goes on the stepper page

## Decided

- Filtering runs in the frontend over the loaded rows.
- The search is fuzzy (Fuse.js) over the description, the amount and the date.
- The filter bar is a separate component and hook, `[filters, setFilters, filteredTransactions] = useFilteredTransactions(transactions)`, used next to the table rather than inside it.

## Decision points

- Whether filter state is kept per window or per page.
- How it combines with the existing all / untagged / uncategorized filter on the account page.
- Overlap with "Add tag, merchant and date range filtering" under Reports: same controls, different surface. Share the component if both are built.
- Whether the Reconcile page's matches table should also offer an "add more" button using `TransactionsPicker` once it has search (from the done Sequential reconcile page).
