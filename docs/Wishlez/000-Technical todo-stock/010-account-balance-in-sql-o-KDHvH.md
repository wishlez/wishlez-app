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
Optional optimization, only if needed. Account details sums the balance on the frontend from the loaded transactions. If the accounts list needs balances (or the details page paginates), compute them in SQL instead.

- [ ] Accounts list balance: `accounts_with_balance` view (`LEFT JOIN` transactions, `GROUP BY` account) shared by `select_accounts` and `select_account`
- [ ] `AccountWithBalance` type so `Transaction.account` doesn't carry a fake balance
- [ ] Index on `transactions(account_id)` if per-account queries get slow
- [ ] Schema version bump and migration, since `create_portfolio` only runs for new files

## Decision points

- Whether this is needed at all: measure first. A stored balance column is a last resort (kept in sync on every write).
