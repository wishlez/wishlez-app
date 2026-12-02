---
title: Journal edit page
labels:
  - journals
status: Features todo
signboard_id: ZNnty
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=ZNnty
createdAt: 2026-12-01T23:19:50.321Z
activity:
  - type: created
    at: 2026-12-01T23:19:50.321Z
---
Balanced journals open the detailed editor from the list double-click and the Edit menu item (`transaction_edit/:id`, where the id is the journal id). Orphan transactions use `transaction_entry_edit/:id`.

- [x] Core `read_journal(id)` next to `read_journals`, plus its command
- [x] `transaction_edit/:id` route and page (`TransactionEdit`) reusing `TransactionDetailedForm` (map `Transaction` to request rows for `defaultValues`, stamp the journal id on submit, submit `update_journal`)
- [x] Removing a saved row in edit mode asks for confirmation, then detaches the transaction immediately (`update_transaction` with `journalId: null`), like the old app

## Decision points

- Undo, reopening and editing previously balanced groups (see the schema and editing card).