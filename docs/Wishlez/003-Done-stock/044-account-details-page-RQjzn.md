---
title: Account details page
labels:
  - accounts
status: Features todo
signboard_id: RQjzn
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=RQjzn
createdAt: 2026-12-03T00:41:36.903Z
activity:
  - type: created
    at: 2026-12-03T00:41:36.903Z
---
Double-clicking a user account opens an account details page. Built-in accounts have no details page; they only balance journals, and tracking them is done through tags.

- [x] Backend: `read_account_details(id)` returning `{...account, balance, transactions}`; balance summed in Rust over all the account's transactions; transactions are `TransactionExtended` (needs `journal_id` for the uncategorized filter) with tags
- [x] Backend: register the command (`select_account_transactions.sql`, constant, `core_command!`)
- [x] Shared `TransactionsTable` with the four columns used by `TransactionsPicker` and `TransactionsTableInput`; switch both over
- [x] Route `account_details/:id` (frontend-only id, like `transaction_entry_edit`) and the page: total balance, Edit and Delete
- [x] Edit goes to the existing account edit page; Delete reuses the account list delete flow and returns to the account list
- [x] Transactions of the account below the balance, with a segmented filter: all / untagged / uncategorized (no journal id); balance always covers all rows
- [x] `Accounts.tsx`: double-click opens details; menu and context menu keep Edit
- [x] Creating a transaction from the account page prefills the account on the simple form (e.g. `?account=<id>` next to `?parent=`); detailed form unchanged

## Decision points

- Segmented filter is exclusive for now; revisit if untagged and uncategorized need to combine.
- SQL balance, view and migration are tracked separately in "Account balance in SQL (optimization)".
