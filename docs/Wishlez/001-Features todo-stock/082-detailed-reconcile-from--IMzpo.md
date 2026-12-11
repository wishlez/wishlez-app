---
title: Detailed reconcile from the context menu
labels:
  - reconcile
  - journals
status: Features todo
signboard_id: IMzpo
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=IMzpo
createdAt: 2026-12-07T19:13:00.059Z
activity:
  - type: created
    at: 2026-12-07T19:13:00.059Z
---
Counterpart to quick reconcile. On an unbalanced transaction, the context menu gets "Reconcile..." which opens the detailed journal form pre-filled with that transaction, instead of auto-creating the built-in counter transaction.

- [ ] Transactions list: context menu item "Reconcile..." (alongside "Quick Reconcile"), enabled for unbalanced transactions without a journal
- [ ] Opens the detailed journal form with the selected transaction prefilled as an entry

## Decision points

- Whether it also gets a menu event / shortcut like Quick Reconcile.
- Whether the detailed form can add more existing unbalanced transactions to the same journal.

## Notes

- The "Reconcile..." menu item now opens the sequential reconcile page (see "Sequential reconcile page"), so this card covers only the per-transaction context-menu entry that opens the detailed form. The page's "Reconcile with transactions" option covers adding other unbalanced transactions to the same journal.