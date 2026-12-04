---
title: Transaction root model with optional extensions
labels:
  - accounts
  - journals
status: Technical todo
signboard_id: 3VwUd
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=3VwUd
createdAt: 2026-12-03T22:12:04.950Z
activity:
  - type: created
    at: 2026-12-03T22:12:04.950Z
---
One root `Transaction` mirroring the DDL columns, with optional extensions, so account details (and later features) can expand it without a new type per combination.

Rule: every extension is an `Option`; `None` means not loaded, `Some` means loaded (even if empty). Loaders are `map_`-style traits, like `map_tags`.

- [ ] Root `Transaction`: DDL columns (`id`, `description`, `amount`, `date`, `account_id`, `journal_id`) plus optional `account`, `journal_description`, `tags: Option<Vec<String>>`
- [ ] Remove `TransactionExtended`; `IntoJournals` works on `Vec<Transaction>`
- [ ] `WithTags` once on `Transaction`; tags `None` until `map_tags`
- [ ] `Journal.transactions`, `read_transactions_without_journal`, `read_transaction`, `commands.rs` return types
- [ ] Generated TS types and the frontend readers of `transaction.account` and `transaction.tags` (`TransactionsPicker`, `TransactionsTableInput`, `TransactionAccount`, `TransactionEntryEdit`, `TransactionRow`)

## Decision points

- Whether `account` is loaded by a join (as today) or by a `map_` loader for the details page.
