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
Make `wishlez-core` an independent crate at `src-core/` so it could move to its own repo with a clean split. `menu` stays in `src-tauri/` (it depends on `tauri`).

- [ ] Move `src-tauri/core` to `src-core/` with `git mv`, as its own commit with no other changes
- [ ] `src-core/Cargo.toml`: own pinned dependency versions (no `workspace = true`) and an empty `[workspace]` table
- [ ] `src-core/.cargo/config.toml`: `TS_RS_EXPORT_DIR` (`../components/types`) and `TS_RS_LARGE_INT`
- [ ] `src-tauri/Cargo.toml`: `members = ["menu"]`; `wishlez-core` as a path dependency (`../src-core`) with the `serde` and `ts` features
- [ ] Keep the `rusqlite` version identical in both manifests (the app passes `&Transaction` into core)
- [ ] `.gitignore` covers `src-core/target`; update agent instructions that mention `src-tauri/core/`
- [ ] Verify: `cargo test` from `src-core` exports the types; `cargo check` from `src-tauri`; `pnpm tauri dev` builds

## Decision points

- Where `SCHEMA_VERSION` and migrations live (core owns the constant; the app imports it). See "Account balance in SQL (optimization)".
