---
title: Portfolio overview
labels:
  - overview
  - portfolio
status: To-do
signboard_id: '29326'
signboard_board: backlog-board
signboard_list: To-do
signboard_uri: signboard://open-card?id=29326
activity:
  - type: moved-list
    at: 2026-11-29T20:53:26.969Z
    fromListDirectoryName: 001-In-progress-stock
    fromListDisplayName: In-progress
    toListDirectoryName: 002-Done features-stock
    toListDisplayName: Done features
  - type: moved-list
    at: 2026-11-29T20:53:32.002Z
    fromListDirectoryName: 002-Done features-stock
    fromListDisplayName: Done features
    toListDirectoryName: 003-Done technical-stock
    toListDisplayName: Done technical
  - type: moved-list
    at: 2026-11-29T20:54:02.159Z
    fromListDirectoryName: 003-Done technical-stock
    fromListDisplayName: Done technical
    toListDirectoryName: 002-Done features-stock
    toListDisplayName: Done features
  - type: moved-list
    at: 2026-11-29T20:54:04.208Z
    fromListDirectoryName: 002-Done features-stock
    fromListDisplayName: Done features
    toListDirectoryName: 001-In-progress-stock
    toListDisplayName: In-progress
  - type: moved-list
    at: 2026-11-29T20:54:08.275Z
    fromListDirectoryName: 001-In-progress-stock
    fromListDisplayName: In-progress
    toListDirectoryName: 000-To-do-stock
    toListDisplayName: To-do
---
Make Journals the primary working surface. Explore menu-first navigation between
Journals and Dashboard without requiring a sidebar or horizontal navigation.
The product is cash-flow-first; double-entry details support advanced workflows.

## Portfolio protection scope

Distinguish an app-only password gate from encryption of the `.wfolio` file:
only encryption protects a copied file from being read outside Wishlez. Evaluate
SQLCipher with rusqlite for password-based database encryption, including
cross-platform builds, unlock prompts before database reads, safe migration of
existing plaintext portfolios, password changes, and backup protection. Do not
store or log plaintext passwords.
