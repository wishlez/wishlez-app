# Wishlez

Wishlez is a desktop personal-finance app for understanding where money goes
across accounts and over time. Accounts act as virtual piggy banks; tags and
transactions support cash-flow analysis without requiring a full accounting workflow.

The app is under active development. Imports, automated tagging, reconciliation,
and reporting are planned capabilities, not a claim that they are already complete.

## Run locally

Install Node.js 22.12+ or a newer supported LTS release, pnpm, Rust via rustup,
and the [Tauri platform prerequisites](https://v2.tauri.app/start/prerequisites/).

Run these commands from the repository root:

```shell
pnpm install
pnpm tauri dev
```

Tauri starts the frontend development server automatically. To create a desktop
build and platform bundles:

```shell
pnpm tauri build
```

## Planned work

The product backlog is in `docs/Wishlez/`. Lists are stages,
labels are features, and decisions live in card bodies.

## Cutting a release

Cutting a release is a multi-step process. The steps are:

```bash
release-plz update
version=$(cargo metadata --no-deps --format-version 1 | jq -r '.packages[] | select(.name=="wishlez") | .version')
git commit -am "chore: release v${version}"
git push origin main
release-plz release --forge github --git-token "$(gh auth token --user Gopikrishna19)"
```

## License

Wishlez is open source under the [GNU AGPL v3 or later](../LICENSE).
Third-party components have their own licenses.
