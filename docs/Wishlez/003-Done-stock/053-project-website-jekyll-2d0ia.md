---
title: Project website (Jekyll)
labels:
  - overview
status: In progress
signboard_id: 2d0ia
signboard_board: Wishlez
signboard_list: In progress
signboard_uri: signboard://open-card?id=2d0ia
createdAt: 2026-12-08T21:25:23.114Z
activity:
  - type: created
    at: 2026-12-08T21:25:23.114Z
---
A Jekyll site in `docs/` with a landing page, a read-only view of this backlog, and the changelog.

## Decided

- Source is `docs/` (`_config.yml`, `_layouts`, `_includes`, `assets`); `baseurl` is `/wishlez-app`; `_site/` is gitignored.
- Pages: `index.md` (landing), `backlog.md` (one section per board list, rendered from `docs/Wishlez/`), `changes.html` (renders `docs/CHANGELOG.md`).
- The changelog moved to `docs/CHANGELOG.md` and `release-plz.toml` `changelog_path` points to it.
- Local preview: `jekyll serve --source docs --baseurl ''`. Restart after changing `_config.yml`. The instructions were removed from `docs/README.md`.
- Publishing: GitHub Pages, legacy build from `main` at `/docs` (repo setting, built by `pages-build-deployment`). No workflow.
- The footer and landing page carry the AGPL license note and the revised backup and sync wording.

## Tasks

- [x] Landing, backlog and changelog pages
- [x] Move the changelog under `docs/` and update `changelog_path`
- [x] Commit and push the site files (they are only staged locally; the remote `docs/` has only `README.md` and `Wishlez`, and `/backlog/`, `/changelog/` and the CSS return 404)
- [x] Confirm the `baseurl` and links work on https://wishlez.github.io/wishlez-app/ after the push
- [x] Remove the duplicate `license-file` from `Cargo.toml`, `src-tauri/Cargo.toml` and `src-tauri/menu/Cargo.toml` (cargo warns: only one of `license` or `license-file` is needed)

## Decision points

- Local preview instructions were dropped from `docs/README.md`; decide whether they belong elsewhere.

Marked done by the user before the push. The live links were not verified. The duplicate `license-file` lines were removed and `cargo check` is clean.
