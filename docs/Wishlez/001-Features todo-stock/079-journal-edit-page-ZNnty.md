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
The list already navigates a journal double-click to `journal_edit/:id?mode=detailed`, but the route does not exist. Balanced journals always open the detailed editor.

- [ ] Core `read_journal(id)` next to `read_journals`, plus its command
- [ ] `journal_edit/:id` route and page reusing `TransactionDetailedForm` (map `Transaction` to request rows for `defaultValues`, submit `update_journal`)
- [ ] Removing a row in edit mode detaches the transaction (`update_transaction` with `journalId: null`), see the edit-mode delete card

## Decision points

- Undo, reopening and editing previously balanced groups (see the schema and editing card).