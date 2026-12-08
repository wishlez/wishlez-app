---
title: "Keep list tab in URL"
labels: [accounts]
signboard_id: 0r5bn
---
Keep the accounts list's selected tab (user / built-in / all) in the URL query (e.g. `?view=builtin`) so returning from create or edit restores the same tab; `usePortfolioNavHandler` already supports `query`

## Implemented

- The tab lives in `?view=` (derived from the URL, no local state). Create, edit and open pass `parent` carrying the list URL, so returning restores the tab.
- Added `usePortfolioNavPath` to build nav paths, shared by `usePortfolioNavHandler` and `Account.tsx`.
