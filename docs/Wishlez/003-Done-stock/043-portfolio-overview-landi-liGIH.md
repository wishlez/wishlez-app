---
title: Portfolio overview landing page
labels:
  - portfolio
status: Done
signboard_id: liGIH
signboard_board: Wishlez
signboard_list: Done
signboard_uri: signboard://open-card?id=liGIH
createdAt: 2026-12-04T21:47:44.588Z
activity:
  - type: created
    at: 2026-12-04T21:47:44.588Z
---
Replaced the empty `Layout` at route `/` with an `Overview` page (`src/Portfolio/Overview.tsx`) that links to Transactions, Accounts and Tags through a shadcn navigation menu (`components/ui/navigation-menu.tsx`).

Context: the empty `/` page was a workaround for the Tauri bootstrap run; the overview gives the portfolio window a real landing page.

- [x] `Overview` page with navigation links
- [x] Route `/` renders `Overview`
- [ ] Hard-coded English labels (Overview, Transactions, Accounts, Tags); move to i18n if the page stays
