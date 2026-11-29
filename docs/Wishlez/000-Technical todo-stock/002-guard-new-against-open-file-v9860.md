---
title: "Guard New against open file"
labels: [tech-debt]
signboard_id: v9860
---
Guard New against replacing an already-open file as a nice-to-have

## Decision points

- Whether New targeting an open file should focus its existing window or return a clear already-open error.
