---
title: Generate simple candidates
labels:
  - reconcile
status: Features todo
signboard_id: etuie
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=etuie
---
Generate simple candidates using accounts, amounts, and date proximity

First version built on the Sequential reconcile page: opposite amount OR within 3 days (`read_matching_transactions`), no ranking, no tolerance, same currency only.

## Decision points

- Candidate ranking, date spans, amount tolerances, and currencies.