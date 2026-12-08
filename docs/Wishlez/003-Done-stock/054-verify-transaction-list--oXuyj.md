---
title: Verify transaction list sorting
labels:
  - portfolio
  - journals
status: Technical todo
signboard_id: oXuyj
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=oXuyj
createdAt: 2026-12-08T07:01:57.753Z
activity:
  - type: created
    at: 2026-12-08T07:01:57.753Z
---
The transactions list looks right by date: journal-less (unbalanced) entries first, then journals, each by date DESC. Same-day order is not guaranteed.

- [x] Check `select_transactions.sql` (`ORDER BY CASE WHEN journal_id IS NULL THEN 0 ELSE 1 END, date DESC`) and `select_transactions_without_journal.sql` (`ORDER BY date DESC`): no `created_at` tie-break, unlike `select_transactions_of_account.sql` and `select_transactions_of_journal.sql` (`date DESC, created_at DESC`)
- [x] Check how journal rows are dated and sorted on the transactions page
- [x] Decide whether the list needs the same `created_at DESC` tie-break

Decision: the unbalanced-first grouping stays as is. Both queries now end with `date DESC, created_at DESC`, matching the account, journal and tag queries. Verified by the user on the transactions page.