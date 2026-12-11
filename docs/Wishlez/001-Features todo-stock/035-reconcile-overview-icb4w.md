---
title: Reconcile overview
labels:
  - overview
  - reconcile
status: Features todo
signboard_id: icb4w
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=icb4w
---
Favor a predictable review sequence over repeatedly constructing selections.
Walk through unbalanced transactions one at a time, newest first, and let the
user reconcile each with one action.

The first version is the "Sequential reconcile page" (in progress): the queue
is the live list of unbalanced transactions, so there is no skip and no stored
state. "N left" shows what remains. Every action commits immediately, and undo
is the existing journal delete. Candidates are matched by opposite amount or
within 3 days of the current transaction.

An earlier iteration showed amount matches between two accounts within about
a week and supported bulk selection. That is useful prior art, not a requirement
to recreate the same window.

Later cards in this list (candidate groups, persistence, conflict prevention,
one-to-many matching) apply to a smarter, proposal-driven version and are not
needed by the first page.

## Related features

Journal actions, Imports, Filter transaction tables.