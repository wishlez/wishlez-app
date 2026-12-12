---
title: "Translate remaining menu and dialog strings"
labels: [windows]
signboard_id: ksgdi
---
## Notes

- Menu titles and item labels live in the hardcoded English `menu_launcher.json` and `menu_portfolio.json`, so they bypass i18next.
- Predefined items (Close, Quit and the Edit items from card `018`) already follow the system language on macOS.
- The Edit submenu title is our own string. macOS adds Writing Tools, Dictation and Emoji & Symbols to the Edit menu; unconfirmed whether it still does when the title is translated (it likely finds the menu by its standard items, not its title).

## Decision points

- How menu strings get translated: keys in the JSON resolved on the Rust side, or built from the frontend.
- Whether a translated Edit title keeps the macOS extras; check once menus are translated.

