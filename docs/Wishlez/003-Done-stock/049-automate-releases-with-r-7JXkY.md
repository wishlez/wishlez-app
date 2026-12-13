---
title: Automate releases with release-plz
status: Technical todo
signboard_id: 7JXkY
signboard_board: Wishlez
signboard_list: Technical todo
signboard_uri: signboard://open-card?id=7JXkY
createdAt: 2026-12-08T03:57:00.316Z
activity:
  - type: created
    at: 2026-12-08T03:57:00.316Z
---
Tag and release from `main` with notes in the GitHub release body. The changelog is `docs/CHANGELOG.md` (`changelog_path`), and the project site renders it.

Config lives in `release-plz.toml` (git-only, no publish).

## Decided

- Scope by commits, not crate code: a root `wishlez` package (stub lib `cargo_stub.rs`, `publish = false`) so frontend-only commits count. The other crates (`wishlez-core`, `wishlez-menu`, `wishlez-tauri`) are `release = false`, with no `changelog_include`.
- Single plain tag `vX.Y.Z` (release-plz's default for one public package); the baseline is `v0.1.0` on the first release commit.
- The release-plz changelog and the version bump come from `release-plz update`; `commit_parsers` group feat/fix/perf.
- The old `0.0.0` baseline is dropped. The root `[workspace.package]` version is back: the root `wishlez` and `wishlez-tauri` inherit it, and `tauri.conf.json` has no `version`, so the About window's `getVersion()` shows the released version. `release-plz update` was confirmed to still bump it.

## Tasks

- [x] Single tag and baseline (`v0.1.0`)
- [x] Root package so every commit counts
- [x] `[changelog] commit_parsers` for feat, fix, perf
- [x] Release body and `v0.1.1` release confirmed working by the user
- [ ] Not confirmed, optional follow-ups: a release script wrapper, removing the stale `wishlez-v0.1.0` tag and release, and extra `commit_parsers` groups (refactor, docs, build)

## Decision points

- Keep `package.json` in sync with `Cargo.toml`? release-plz doesn't touch it (`tauri.conf.json` is now covered by inheritance).
- Run locally or in CI?
- `perf:` bumps a patch (observed: `perf: track accounts...` produced `0.1.1`); keep as is.
- `features_always_increment_minor = true`: by default release-plz bumps a patch for `feat:` while the major version is `0`. With the option, `feat:` bumps minor (observed: `feat: add account opening balance` produced `0.2.0`).

## Notes

- Push `main` before `release`, or the tag API fails with `422 Could not verify object`.
- A missing baseline tag for the tag naming in use makes the changelog list the whole history.
- `chore:` is used for release commits only.
