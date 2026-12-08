---
title: "Manage account opening balances"
labels: [accounts]
signboard_id: 725fo
---
## Decided

- The opening balance is a normal transaction on the account, balanced against the built-in `Opening Balances` account (equity), not a column on the account. The account balance stays a single sum of entries.
- It is an auto journal like other built-ins: account +X, Opening Balances -X (same sign pattern as quick transactions), built with `createBalancedTransaction` and `create_journal`.
- The journal id is the account id and is the marker: read the journal by the account id to find the opening entry. The two transactions get generated ids (`create_journal` fills them in). The account's own side is the one whose account is the account.
- It has a fixed date, `1970-01-01T00:00:00.000`, with no date field on the form. It is shown in the account table and on the transactions page like any other entry, so no id filter is needed. It sorts last (root of the list), and the front end shows `---` instead of the date.
- It is not created when the amount is 0. Deleting the opening journal is therefore the same as setting it to 0, so it needs no deletion guard, and built-in accounts (seeded at 0) get none either. Setting a non-zero amount from the account form creates it; the account form is where it is edited and shown in account details.
- Editing deletes the journal and recreates it (so `created_at` is lost). That is accepted: the entry is only for records.
- Built-in accounts have the field disabled, and their pages lock edit, delete and quick reconcile. The opening row is locked on the account it belongs to.

## Tasks

- [x] Create the opening entry and its auto journal when an account is created with a non-zero amount
- [x] Add an "Opening balance" field to the account form
- [x] Upsert from the account form: delete the journal by the account id and recreate it when the amount is non-zero
- [x] Show the opening balance in account details (0 when there is no journal)

## Decision points

- Setting the amount back to 0 on an existing opening journal: decided, the journal is deleted.
- Existing accounts have no opening entry, which now matches the 0 case.

Related: card `016` (transaction list same-day sorting).
