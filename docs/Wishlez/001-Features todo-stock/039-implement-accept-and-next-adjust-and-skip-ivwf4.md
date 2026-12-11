---
title: Implement accept-and-next, adjust, and skip
labels:
  - reconcile
status: Features todo
signboard_id: ivwf4
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=ivwf4
---
Implement accept-and-next, adjust, and skip

Decided for the first version: there is no skip. The queue is the live list of unbalanced transactions, each action commits immediately and the page moves to the next one. To stop, cancel and come back later. Adjusting means the detailed form (see "Detailed reconcile from the context menu"). Undo is the existing journal delete.

## Decision points

- Whether highly trusted cases should eventually bypass review.