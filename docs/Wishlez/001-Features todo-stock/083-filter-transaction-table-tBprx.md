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

- [ ] Search box: matches the description and the amount
- [ ] Date filter: a from/to range
- [ ] Tag filter: one or more tags
- [ ] Account filter: shown only on tables that mix accounts (hidden on the account page)
- [ ] Build the filter bar into the shared transaction table component, so every table gets it without extra wiring
- [ ] Check the transactions page, the account page and `TransactionsPicker` each get the filters

## Decided

- Filtering runs in the frontend over the loaded rows.
- The search matches the description and the amount.
- The filter bar is part of the transaction table, so it appears wherever the table is used.

## Decision points

- Whether filter state is kept per window or per page.
- How it combines with the existing all / untagged / uncategorized filter on the account page.
- Overlap with "Add tag, merchant and date range filtering" under Reports: same controls, different surface. Share the component if both are built.
- Whether the Reconcile page's matches table should also offer an "add more" button using `TransactionsPicker` once it has search (from the done Sequential reconcile page).
