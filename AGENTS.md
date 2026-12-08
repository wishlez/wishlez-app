# Wishlez agent instructions

Project knowledge and conventions for AI agents working in this repo. Inspect the tree before relying on any path
below; do not assume or document legacy-repo details (the user provides that context).

## Product

- Wishlez is a Tauri v2 desktop app: React, Tailwind CSS, shadcn, React Router, pnpm.
- Wishlez is cash-flow-first: accounts are virtual piggy banks; balanced journals support deeper/pro workflows. Read
  the relevant backlog features for behavior, terminology, and UX decisions rather than duplicating them here. Treat
  unfinished ideas as proposals, not settled decisions.

## Frontend

- Build UI in small steps.
- The shadcn MCP (`@shadcn` registry) is installed; generated components live in `components/ui/`. Follow the
  `shadcn-ui` and `tailwind` skills.
- `DataTable` selects the row on right-click (`onContextMenu`), so row-menu actions that use the selected row are
  correct. Don't flag this in review.

## Backend

- `src-core/` (`wishlez-core`) holds DB operations, models, SQL, and schema/seeding as plain
  `fn(tx: &Transaction, ..) -> rusqlite::Result<T>` with no Tauri dependency; its `serde` and `ts` features gate the
  derives.
- ts-rs types export to `components/types` (gitignored). Run `pnpm types` after changing a model; a fresh checkout
  needs it before `tsc`.
- The app crate (`src-tauri/src/`) holds lifecycle, `views/`, `state/` (`CurrentPortfolio`), `commands.rs` (one-line
  `#[tauri::command]` wrappers calling core via `portfolio.with_tx`), and `error.rs`.
- Rust import and visibility rules follow the `rust` skill. In this repo: `src-core/` and `src-tauri/menu/`
  are sub-crates; `state/` and `views/` are app folder modules; `src-tauri/src/*.rs` are flat app files.

## Dev data

- `MyPortfolio.wfolio` at the repo root is the user's live dev portfolio (a SQLite database). It is gitignored
  (`*.wfolio`).
- It holds real test data the user is actively using, so treat it as read-only: never write to, delete, or recreate
  it, and never commit it. To inspect it, query a copy (`cp MyPortfolio.wfolio /tmp/x.db`, then
  `sqlite3 -readonly /tmp/x.db`), because the running app may have it open.
- Use it to verify DB behavior after a change (for example, cleanup on delete), and say which rows or accounts the
  check relied on.

## Porting from the old app

- The user copies old code as is; only the Tauri wrapper and `portfolio.with_tx` change.
- Don't suggest anything the old code didn't do (custom error handling, error codes, validation); let the DB fail and
  let `?` convert.
- The old code is the happy-path first phase (make it work, make it right, make it fast). New needs go to a backlog
  card so ported work and new work stay distinct.
- The agent's job is to read and analyze, not write the port.
- In `verify`, flag added custom error handling, error codes, or validation the old code didn't have.

## Docs

- `docs/README.md` is the documentation landing page.
- The root `README.md` is a concise intro with local dev instructions and a link to the backlog board.
- Do not fill either with internal implementation notes.

## Backlog

- The durable backlog is the Signboard board at `docs/Wishlez/`; manage it with the `signboard-backlog` skill.
- Lists: `000-Technical todo-stock`, `001-Features todo-stock`, `002-In progress-stock`, `003-Done-stock`,
  `004-Cancelled-stock`. Labels are defined in `docs/Wishlez/board-settings.md`.
- If the Signboard MCP can't reach `docs/Wishlez/`, tell the user to trust it in Signboard.
