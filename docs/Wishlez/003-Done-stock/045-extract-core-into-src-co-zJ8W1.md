---
title: Extract core into src-core
labels:
  - tech-debt
status: Technical todo
signboard_id: zJ8W1
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=zJ8W1
createdAt: 2026-12-03T17:52:01.309Z
activity:
  - type: created
    at: 2026-12-03T17:52:01.309Z
---
Move `wishlez-core` to `src-core/` and make the repo root the Cargo workspace (`src-core`, `src-tauri`, `src-tauri/menu`), so the crate is ready to split into its own repo if needed. `menu` stays in `src-tauri/` (it depends on `tauri`).

- [x] Move `src-tauri/core` to `src-core/`
- [x] Root `Cargo.toml` workspace with `resolver = "3"`, shared `[workspace.dependencies]` and `[profile.release]`; one `Cargo.lock` and one `target/`
- [x] Members use `workspace = true`; the app depends on `../src-core` with the `serde` and `ts` features
- [x] Root `.cargo/config.toml` sets `TS_RS_EXPORT_DIR` (`components/types`) and `TS_RS_LARGE_INT`
- [x] `pnpm types` exports the ts-rs types from every crate (core and menu)
- [x] Agent instructions updated
- [x] Verified: `cargo check --workspace`, `tsc`, `pnpm types` and `tauri dev`

## Decided

Chose a root workspace over a standalone `src-core` workspace: one lockfile keeps shared versions such as `rusqlite` in sync, and one config covers the type export. The crate has no Tauri dependency, so splitting it into its own repo later means giving it its own workspace, lockfile and `.cargo/config.toml`.

The `SCHEMA_VERSION` and migrations question moved to "Account balance in SQL (optimization)".
