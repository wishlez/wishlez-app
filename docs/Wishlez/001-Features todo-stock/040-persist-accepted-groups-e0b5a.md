---
title: Persist accepted groups
labels:
  - reconcile
status: Features todo
signboard_id: e0b5a
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=e0b5a
---
Persist accepted groups atomically as valid balanced journals

First version: each action calls `create_journal`, which already persists the group in one transaction. Balance is enforced in the frontend (the total must be 0 to reconcile with selected rows); Rust does not validate it.