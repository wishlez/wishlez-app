---
title: Option to delete a journal's transactions
labels:
  - journals
status: Features todo
signboard_id: yDx4w
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=yDx4w
createdAt: 2026-12-06T00:22:23.303Z
activity:
  - type: created
    at: 2026-12-06T00:22:23.303Z
---
Deleting a journal needs a `[ ] Delete associated transactions` option in the confirmation; otherwise cleaning up is cumbersome, because the transactions have to be removed one by one.

## Rules

- Built-in transactions are always deleted with the journal (see 081).
- Show the checkbox only when the journal has more than 2 transactions and one or more of them is built-in.

## Decision points

- Default state of the checkbox.
- What happens to the non-built-in transactions when it is unchecked (they become standalone entries today).

## Implemented

Built as a three-button dialog (Unpack / Delete Entries / Cancel) instead of a checkbox, shown for every journal. `delete_journal` takes `cascade` and deletes the journal's transactions before the journal. Unpack keeps the entries as standalone transactions. The built-in rule is still open in 081.
