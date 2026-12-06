---
title: "Accounts overview"
labels: [overview, accounts]
signboard_id: 75u2u
---
Keep occasional management out of the primary transaction workspace.
Accounts are virtual piggy banks rather than a requirement to learn accounting.

## Related features

Multi-window and desktop experience covers menu enabling and
per-window navigation state.

## Decided

Decided: built-in accounts may be renamed but not retyped or deleted. They have
fixed ids (`BuiltinAccountId`), so no logic depends on their names.

Duplicate account names are allowed; names are not required to be unique.

Account details page: double-click an account to open it. It shows the balance
(summed in Rust over all the account's transactions) and its transactions, with
an all / untagged / uncategorized filter. Creating a transaction from it
prefills the account on the simple form.
