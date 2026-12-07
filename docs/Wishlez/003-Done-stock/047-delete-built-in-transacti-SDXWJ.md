---
title: Delete built-in transaction with its journal
labels:
  - accounts
status: Features todo
signboard_id: SDXWJ
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=SDXWJ
createdAt: 2026-12-06T00:22:23.290Z
activity:
  - type: created
    at: 2026-12-06T00:22:23.290Z
---
Quick reconcile creates a journal with a built-in counter transaction. Deleting that journal leaves the built-in transaction behind as a stray entry; it should be cleaned up.

Decided: the built-in transaction is deleted automatically along with its journal. No option needed for it.

The remaining transactions are covered by "Option to delete a journal's transactions" (Done).

## Implemented

`delete_journal` always deletes the journal's transactions on built-in accounts before deleting the journal, for both Unpack and Delete Entries.
