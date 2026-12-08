---
title: "Clean up journals when deleting accounts and transactions"
labels: [accounts]
signboard_id: tyntj
---
Deleting an account is intentional and cascades to its transactions (`transactions.account_id` is `ON DELETE CASCADE`). Deleting a tag already cascades to `transactions_tags`. What is left behind is the other side of each affected journal and empty journals. Clean those up.

## Decided

- `delete_account` reuses `delete_transaction` per transaction, and `delete_transaction` reuses `delete_journal(tx, id, false)`: it deletes the built-in side and the journal row, and leaves other accounts' entries as journal-less transactions (`SET NULL`). Unbalanced journals are already handled elsewhere.
- A transfer between two user accounts keeps its other-side entry when one account (or one entry) is deleted. The journal stays while a non-built-in entry remains.
- "Empty" means no non-built-in transactions left in the journal. A journal holding only a built-in side is never valid.
- The account page builds its row with `journal: null`, so deleting there runs the entry delete (`delete_transaction`) even for journaled entries. That is intentional and is where the cleanup matters. The journal dialog in the transactions list (`delete_journal`, unpack or delete entries) is a separate flow and is unchanged.

## Tasks

- [x] `delete_transaction`: read the entry's `journal_id` first, delete the row, and if the journal has no non-built-in transactions left, run `delete_journal(tx, id, false)` (use `NOT EXISTS` in any SQL, not `NOT IN`, because of NULL `journal_id`)
- [x] `delete_account`: read the account with its transactions (before any delete), call `delete_transaction` for each, then run `DELETE_ACCOUNT`. No journal or built-in lookup needed, since `delete_transaction` owns the rule. Mind that `Account.transactions` is an `Option`
- [x] Update the account delete confirmation: entries in other accounts that were balanced against the deleted transactions are left as unbalanced transactions. The entry delete message is unchanged, since users only see one transaction go
- [ ] Verify (checked against `MyPortfolio.wfolio` by deleting account `Tt1`):
  - [x] Account with quick transactions: built-in sides and journals gone
  - [x] Transfer leg: the other account's entry stays, the journal stays unbalanced
  - [x] Delete one quick entry from the account page: both entries and the journal gone

## Implemented

`delete_transaction` removes the entry, then, if the journal has no non-built-in entries left, calls `delete_journal(tx, id, false)`. `delete_account` reads its transactions and calls `delete_transaction` for each before `DELETE_ACCOUNT`. Verified against `MyPortfolio.wfolio`.

## Dropped

Rename, merge and archive semantics, and account type changes. Type is visual only, and merge/archive were speculative.
