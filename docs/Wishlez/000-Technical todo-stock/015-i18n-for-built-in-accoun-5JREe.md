---
title: i18n for built-in account names
labels:
  - portfolio
  - accounts
status: Technical todo
signboard_id: 5JREe
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=5JREe
createdAt: 2026-12-04T21:50:11.839Z
activity:
  - type: created
    at: 2026-12-04T21:50:11.839Z
---
Built-in accounts are seeded at portfolio creation with hard-coded English names (`src-tauri/core/src/portfolio.rs`, e.g. "Opening Balances"), so they are stored in the portfolio database in the language active at creation.

- [ ] Decide where translation happens: translate built-in names in the UI by account id (keeps the DB neutral), or seed names from the active locale at creation

Decision point: translating in the UI by built-in id means user-visible names are not stored, and renaming a built-in account is not possible (check: are built-ins editable?). Seeding by locale keeps one code path but freezes the language per portfolio.
