---
title: Decide how transactions and journals appear together
labels:
  - portfolio
status: Features todo
signboard_id: g2tjf
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=g2tjf
---
## Decision

- "Journal" stays internal; the user sees "transactions". Flat list, no folding (try it; fall back to journals if confusing).
- Transfer: two legs, shown `A → B`. Split: 3+ legs, shown with "Many". Uncategorised: no journal yet.
- Amount of a journal is the sum of positive legs.
- Warning column: orphaned (no journal) and unbalanced (non-zero total).
- Quick Reconcile (replaces Mark as Spent/Earned): amount < 0 balances against Cash Expenses, amount > 0 against Cash Incomes.

## Decision points
- Resolved: the create form keeps Simple/Detailed tabs (Simple = Quick form, Detailed = journal balance table).