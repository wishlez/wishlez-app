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

- [x] `src/Transactions/TransactionQuickForm.tsx:60` `(a) => !a.isBuiltIn` -> `account`
- [x] `src/Transactions/TransactionQuickForm.tsx:61` `(a) => a.id !== accountId` -> `account`
- [x] `src/Transactions/TransactionQuickForm.tsx:70` `catch (e)` -> `error`
- [x] `src/Transactions/TransactionEntryForm.tsx:61` `catch (e)` -> `error`
- [x] `src/Tags/TagForm.tsx:38` `catch (e)` -> `error`
- [x] `src/Accounts/AccountForm.tsx:45` `catch (e)` -> `error`
## Rust (probably ported from the old repo; review before changing)

- [x] `src-core/src/journal.rs:28` `|mut t|` -> `transaction`
- [x] `src-core/src/journal_models.rs:29` `|j|` -> `journal` (already gone)
- [x] `src-core/src/opening_balance_traits.rs:21` `Err(e)` -> `error` (file renamed from `journal_opening_balance.rs`)
- [x] `src-tauri/menu/src/defined_menu.rs:48` `Some(s)` -> `shortcut`
- [x] `src-tauri/src/error.rs:14,23,32` `from(e: ...)` -> `error`
- [x] `src-tauri/src/portfolio.rs:40,43` `f: impl FnOnce(...)` / `f(&tx)` in `with_tx` -> `runnable`

## Decision points

- Rust items are ported code. A pure rename is safe, so they were renamed.
- Lint rule: decided against it (no ESLint, Biome or clippy rule added). The convention stays enforced by review and `verify`.