---
title: Meaningful database error messages
labels:
  - tech-debt
status: Technical todo
signboard_id: UvTsR
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=UvTsR
createdAt: 2026-11-29T22:35:01.267Z
activity:
  - type: created
    at: 2026-11-29T22:35:01.267Z
---
Database failures currently reach the UI as the generic error (code 0002). Show messages that explain what went wrong.

- Examples: creating or renaming a tag to a name that already exists (primary-key violation), a tag or account that no longer exists when its edit screen loads (`TagEdit` has no not-found state).
- Respect the migration rule: ported code adds no custom error handling. Decide where the mapping belongs (app `WishlezError` conversion vs frontend) before adding anything.

## Decision points

- Where should constraint errors be mapped to user-facing messages, and with which new error codes (next free is 0012)?
- Tag lowercasing is now enforced in core (`to_lowercase()` on create and update) but not in the form or SQL. Keep it core-only, also lowercase in the form so the user sees it while typing, or add a SQL `CHECK`?