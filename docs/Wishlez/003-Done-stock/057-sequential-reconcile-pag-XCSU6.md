---
title: Sequential reconcile page
labels:
  - reconcile
status: In progress
signboard_id: XCSU6
signboard_board: Wishlez
signboard_list: In progress
signboard_uri: signboard://open-card?id=XCSU6
createdAt: 2026-12-12T16:31:30.967Z
activity:
  - type: created
    at: 2026-12-12T16:31:30.967Z
---
The "Reconcile..." menu item opens a page that walks through unbalanced transactions one at a time, newest first. Built and confirmed working in the app by the user.

- [x] Backend: `read_matching_transactions(date, amount)` returns unbalanced transactions with the opposite amount or within 3 days
- [x] "Reconcile..." menu item always enabled, route `/transaction_reconcile`
- [x] Shows the current transaction and "N left"; message when nothing is unbalanced
- [x] Three options (radio): quick reconcile, auto reconcile with an account, reconcile with transactions
- [x] "Reconcile with transactions": matching rows with a remaining-difference readout; enabled only when the total is 0
- [x] Single Reconcile button; Cancel returns to the transaction list; mode resets to quick reconcile after each commit
- [x] Shared `useCreateTransaction` hook (invoke, success toast, error) and `toTransactionEntryRequest` mapper
- [x] Create transaction form (quick and detailed tabs) also goes through `useCreateTransaction`; `create_journal` is invoked only there. Quick form values are built by `toQuickTransaction`, shared `toBalancedTransaction` builds the pair
- [x] Confirm all three options work in the running app
- [x] Confirm creating from both tabs of the create form still works and shows the success toast

## Decided

- The queue is the live query of unbalanced transactions: no skip, no pointer, no stored state. "N left" is the live count.
- Each action is an immediate permanent commit. Cancel just leaves; undo is the existing journal delete.
- Match rule: opposite amount OR within 3 days. A balancing set is chosen by ticking rows; the total must be 0.
- The new transaction takes the current transaction's description.
- Every create goes through `useCreateTransaction`, whose `onDone` runs only on success, so forms need no return value. Reconcile-from-a-row and create-from-a-form stay separate (a row must reuse the orphan's id) and share `toBalancedTransaction`.
- Account option lists non-built-in accounts only, excluding the current transaction's own account; tags are copied.

## Follow-up

- Whether the matches table should offer an "add more" button using `TransactionsPicker`; tracked under "Filter transaction tables" since it depends on search.