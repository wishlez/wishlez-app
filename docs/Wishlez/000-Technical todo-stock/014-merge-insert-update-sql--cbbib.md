---
title: Merge insert/update SQL into upserts
status: Technical todo
signboard_id: cbbib
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=cbbib
createdAt: 2026-12-04T03:14:44.097Z
activity:
  - type: created
    at: 2026-12-04T03:14:44.097Z
---
For consistency, replace the separate `insert_*.sql` and `update_*.sql` files with upserts (`INSERT ... ON CONFLICT (...) DO UPDATE`), as `upsert_transaction.sql` already does.

- [ ] `insert_account.sql` + `update_account.sql` → `upsert_account.sql`
- [ ] `insert_journal.sql` + `update_journal.sql` → `upsert_journal.sql`
- [ ] `insert_tag.sql` + `update_tag.sql` → `upsert_tag.sql`
- [ ] Update the `sql.rs` constants and the callers in `account.rs`, `journal.rs`, `tag.rs`
- [ ] `insert_transaction_tag.sql`: check whether it needs an upsert (composite key)

## Decision points

- Tag primary key is the name, so renaming (`update_tag`) can't be a plain upsert on `name`. Decide how rename is handled.
