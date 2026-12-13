---
title: "First end-to-end import"
labels: [imports]
signboard_id: n2qav
---
Implement the first end-to-end import with useful error feedback

## Progress

- Built: File → Import Transactions... opens a page to choose a CSV (papaparse in the webview), map description,
  date (with format), and amount columns, pick the target account, and preview all rows live in a `DataTable`.
- Import validates every row with zod and blocks the whole import with a row-specific error; the backend upsert runs
  in one DB transaction, so any failure commits nothing.
- Amounts are rounded to cents (`Math.round(x * 100)`) rather than truncated as the old app did.
- Imported rows have no journal, so they appear as unreconciled transactions.
- Verified working in the app by the user.

## Possible follow-ups

- [ ] Preview renders every row; consider a cap for very large files
- [ ] Highlight failing rows in the preview

## Decision points

- How much import preview and correction the first version requires.
