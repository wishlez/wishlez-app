---
title: "Reset menu on reload"
labels: [windows]
signboard_id: xh6v6
---
Reset menu state on portfolio page load or reload (`reset_portfolio_menu`, awaited before render)

## Decision points

- How to reset menu state after a webview reload (frontend call on mount versus a Rust page-load hook).
