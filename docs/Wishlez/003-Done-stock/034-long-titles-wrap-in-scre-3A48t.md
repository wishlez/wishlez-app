---
title: Long titles wrap in screen header
labels:
  - tech-debt
status: Done
signboard_id: 3A48t
signboard_board: Wishlez
signboard_list: Done
signboard_uri: signboard://open-card?id=3A48t
createdAt: 2026-11-29T23:38:17.353Z
activity:
  - type: created
    at: 2026-11-29T23:38:17.353Z
  - type: moved-list
    at: 2026-11-30T00:13:22.239Z
    fromListDirectoryName: 000-Technical todo-stock
    fromListDisplayName: Technical todo
    toListDirectoryName: 003-Done-stock
    toListDisplayName: Done
---
`Layout.tsx` header is `grid grid-cols-3`, so the title gets a third of the width and long titles (e.g. `Rename "random/asdf"`, or a long account name) wrap.

## Decision points

- Keep today's single row with `grid-cols-[1fr_auto_1fr]` (title gets up to half the width, tabs stay centred), or move to a two-row layout (title on its own row, views and actions below, second row rendered only when present)?