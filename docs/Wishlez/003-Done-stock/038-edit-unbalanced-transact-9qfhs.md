---
title: Edit unbalanced transaction
labels:
  - journals
status: In progress
signboard_id: 9qfhs
signboard_board: Wishlez
signboard_list: In progress
signboard_uri: signboard://open-card?id=9qfhs
createdAt: 2026-12-01T23:19:50.312Z
activity:
  - type: created
    at: 2026-12-01T23:19:50.312Z
---
Orphan transaction edit page (`transaction_entry_edit/:id`) reusing the single-transaction entry form. Implemented and committed. The `transaction_edit` route now opens the journal editor.

- [ ] Smoke-test at runtime (open from the list, edit, save)