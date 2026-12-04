---
title: Query performance (make it fast)
labels:
  - accounts
status: Technical todo
signboard_id: vBCfn
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=vBCfn
createdAt: 2026-12-03T22:22:21.025Z
activity:
  - type: created
    at: 2026-12-03T22:22:21.025Z
---
Make it fast, after make it work and make it right. Measure first on a large imported file; don't optimize on a hunch.

- [ ] Compare join vs batch `map_` loader for transaction extensions (account, journal description): time `read_journals` both ways
- [ ] Batch `map_tags`: one query for all ids instead of one per transaction (today it is N+1)
- [ ] Account balance in SQL, index on `transactions(account_id)`: see `KDHvH`
- [x] `map_journal` now calls `read_journal_row` (journal only, no transactions), so the redundant reload is gone

## Decision points

- What size of data counts as "slow enough to act".
