---
title: Validate name in Rust
labels:
  - accounts
status: Features todo
signboard_id: e1cl8
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=e1cl8
---
Validate account name in Rust as well as in the form (deferred until a second caller of `create_account`/`update_account` exists, such as import or sync; the form and the `AccountType` enum already guard today's path)

## Notes

- Tags have the same gap: the 1-100 length check lives only in the form (`code_0011`); core only lowercases.