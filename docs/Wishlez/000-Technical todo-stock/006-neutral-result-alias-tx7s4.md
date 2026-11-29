---
title: "Neutral Result alias"
labels: [tech-debt]
signboard_id: tx7s4
---
Replace the core crate's `WishlezError = rusqlite::Error` alias with a neutral `Result<T>` alias, after all old code is migrated
