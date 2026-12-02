---
title: Implement Convert to Journal with built-in balancing entries
labels:
  - journals
status: Features todo
signboard_id: ebann
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=ebann
---
Quick Reconcile menu item (single item; sign of the amount picks the built-in account). Menu item exists but is inert.

- [x] Enable only when the selection is orphaned transactions
- [x] Frontend-only, ported from the old `AutoJournal.swift`: builds the request and calls `create_journal`

## Decision points

- Whether Quick Reconcile works on multi-selection (one journal per orphan).
- Handling of already-journaled transactions (currently: disabled).
