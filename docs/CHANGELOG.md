# Changelog

This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.5.0](https://github.com/wishlez/wishlez-app/compare/v0.4.0...v0.5.0) - 2026-12-13

### Added

- implement transactions import form
- add about page

### Performance

- enable text selection and editing options

### Docs

- update backlog

## [0.4.0](https://github.com/wishlez/wishlez-app/compare/v0.3.0...v0.4.0) - 2026-12-12

### Added

- enable transactions filtering
- add full reconciliation of transaction entries

### Performance

- consistently sort the transactions

### Ci

- enable github pages workflow

### Style

- use full variable names

## [0.3.0](https://github.com/wishlez/wishlez-app/compare/v0.2.0...v0.3.0) - 2026-12-08

### Added

- add a product site for Wishlez

### Docs

- add license

## [0.2.0](https://github.com/wishlez/wishlez-app/compare/v0.1.1...v0.2.0) - 2026-12-08

### Added

- add account opening balance

### Performance

- handle transaction entry deletions cleanly

## [0.1.1](https://github.com/wishlez/wishlez-app/releases/tag/wishlez-v0.1.1) - 2026-12-08

### Performance

- track accounts current view for back navigation

## [0.1.0](https://github.com/wishlez/wishlez-app/releases/tag/wishlez-v0.1.0) - 2026-12-08

### Added

- add account details view
- allow editing different transactions
- allow creating quick transactions
- allow editing unbalanced transactions
- list transactions
- enable tag CRUD management
- allow editing accounts
- allow deleting accounts
- show accounts in table with selectable rows
- add accounts navigation
- open portfolio and load accounts
- add error handling
- build launcher window
- initialize custom application window
- initialize application

### Fixed

- handle file opening in macos

### Performance

- handle transaction deletion dynamically
- flatten workspace to move core to root
- revamp wishlez-core into extendable models
- abstract db core operations into reusable crate
- enable window specific higher menu management
- normalize view location
- get menus working in macos
- follow rust convention for custom error setup
- ensure single application instance
- add menu items to portfolio window

### Refactor

- use conventional naming for journal transformations
- organize code based on responsibilites

### Style

- use consistent super and crate scopes
