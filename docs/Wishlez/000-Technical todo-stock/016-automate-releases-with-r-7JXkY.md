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
Tag and release from `main` with notes in the GitHub release body, not in `CHANGELOG.md`.

Config lives in `release-plz.toml` (git-only, no publish).

## Tasks

- [ ] Baseline: single `0.0.0` version and one `v0.0.0` tag on a commit that has the root `Cargo.toml`
- [ ] Single shared version (`[workspace.package] version`, `version.workspace = true` in each member)
- [ ] One tag: `git_tag_name = "v{{ version }}"` on `wishlez`; core and menu tags/releases disabled
- [ ] GitHub release on `wishlez` with `git_release_body = "{{ changelog }}"`
- [ ] `[changelog] commit_parsers` grouping feat, fix, perf, refactor, docs, build
- [ ] Release script on `main`: `release-plz update`, read the version via `cargo metadata | jq`, one commit, push, then `release-plz release --forge github --git-token ...`
- [ ] Dry-run check (`release --dry-run` can't report the version, so verify via `update` + diff)

## Decision points

- Keep `tauri.conf.json` and `package.json` versions in sync with `Cargo.toml`? release-plz doesn't touch them.
- Run locally or in CI?
- Does an empty release body occur with `changelog_update = false`? Test before relying on it.
- `perf:` should bump a patch like `fix:`; docs say non-`feat`/`fix` commits bump a patch, confirm with a test commit after the baseline tag.

## Notes

- Push `main` before `release`, or the tag API fails with `422 Could not verify object`.
- Without a baseline tag, release-plz won't bump `Cargo.toml`.
