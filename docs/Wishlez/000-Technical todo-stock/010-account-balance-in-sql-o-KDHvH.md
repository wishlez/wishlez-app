---
title: Account balance in SQL (optimization)
labels:
  - accounts
status: Technical todo
signboard_id: KDHvH
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=KDHvH
createdAt: 2026-12-03T03:29:50.601Z
activity:
  - type: created
    at: 2026-12-03T03:29:50.601Z
---
Optional optimization, only if needed. Account details sums the balance in Rust from the account's loaded transactions. If the accounts list needs balances (or the details page paginates), compute them in SQL instead.

- [ ] Accounts list balance: `accounts_with_balance` view (`LEFT JOIN` transactions, `GROUP BY` account) shared by `select_accounts` and `select_account`
- [ ] `AccountWithBalance` type so `Transaction.account` doesn't carry a fake balance
- [ ] Index on `transactions(account_id)` if per-account queries get slow
- [ ] v2 schema: `journals.description` becomes `NOT NULL` (`Journal.description` is a plain `String`; the frontend already enforces it, so v1 files are fine for now)
- [ ] Migration support (the view needs it, since `create_portfolio` only runs for new files):
  - [ ] Core owns `SCHEMA_VERSION` (app import done), bump to 2
  - [ ] Open raises a fixable error for older versions: yes migrates and opens, no stays in launcher/previous window
  - [ ] Scalable migration sequence (ordered `if from < N` steps)

## Decision points

- Whether this is needed at all: measure first. A stored balance column is a last resort (kept in sync on every write).
- Who decides current / needs-migration / unsupported: core (lean) or the app's `Portfolio::open`.
- Where `SCHEMA_VERSION` and migrations live: core owns the constant and the app imports it (as in the migration support item above).
