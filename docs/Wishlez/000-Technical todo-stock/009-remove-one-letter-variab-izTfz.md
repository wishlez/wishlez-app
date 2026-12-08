---
title: Remove one-letter variable names
labels:
  - tech-debt
status: Technical todo
signboard_id: izTfz
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=izTfz
createdAt: 2026-12-01T05:02:54.731Z
activity:
  - type: created
    at: 2026-12-01T05:02:54.731Z
---
Convention: never use one-letter variable, parameter or callback names. Use descriptive names (`account`, `error`, `values`).

Found by a repo scan on 2026-11-30 (`src/`, `components/` excluding generated `ui/` and `types/`, and `src-tauri/`).

Out of scope: `const {t} = useTranslation()`. It is the i18next idiom and not ours to control.

## Frontend (suggested during the transaction form work)

Line numbers refreshed on 2026-12-01.

- [ ] `src/Transactions/TransactionQuickForm.tsx:60` `(a) => !a.isBuiltIn` -> `account`
- [ ] `src/Transactions/TransactionQuickForm.tsx:61` `(a) => a.id !== accountId` -> `account`
- [ ] `src/Transactions/TransactionQuickForm.tsx:70` `catch (e)` -> `error`
- [ ] `src/Transactions/TransactionEntryForm.tsx:61` `catch (e)` -> `error`
- [ ] `src/Tags/TagForm.tsx:38` `catch (e)` -> `error`
- [ ] `src/Accounts/AccountForm.tsx:45` `catch (e)` -> `error`
## Rust (probably ported from the old repo; review before changing)

- [ ] `src-core/src/journal.rs:28` `|mut t|` -> `transaction`
- [ ] `src-core/src/journal_models.rs:29` `|j|` -> `journal`
- [ ] `src-core/src/journal_opening_balance.rs:67` `Err(e)` -> `error`
- [ ] `src-tauri/menu/src/defined_menu.rs:48` `Some(s)` -> `shortcut_text` or similar
- [ ] `src-tauri/src/error.rs:14,23,32` `from(e: ...)` -> `error`

## Decision points

- Rust items are ported code. The port-as-is rule applies to behaviour, so a pure rename is safe, but confirm.
- Consider a lint rule (`id-length` in ESLint, or a clippy/`#![deny]` equivalent) so it stays enforced. Not decided. If added, it needs an exception for `t`.