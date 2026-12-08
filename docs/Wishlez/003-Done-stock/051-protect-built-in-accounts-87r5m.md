---
title: "Protect built-in accounts"
labels: [accounts]
signboard_id: 87r5m
---
Protect built-in accounts according to their journal-balancing role

## Implemented

Guards are in the UI only, by design (no backend validation): delete is disabled for built-ins on the accounts list and the account page, the account type is locked in the edit form, a lock icon marks built-ins, and the quick form excludes them as a choice.
