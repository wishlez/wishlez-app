---
title: Support tags while editing transactions or journals
labels:
  - journals
status: Features todo
signboard_id: emrvf
signboard_board: Wishlez
signboard_list: Features todo
signboard_uri: signboard://open-card?id=emrvf
---
Create/edit needs the tag selector (Applied / Suggested / Rejected, manual add, Suggest button). Not ported yet from the old app:

- [ ] Tag name embeddings in `create_tag` / `update_tag`
- [ ] Port `tag_feedback` and its SQL
- [ ] `rejected_tags` on the transaction request, and feedback learning in `upsert_transaction`
- [ ] `read_suggested_tags` command
- [ ] Tag selector UI

## Decision points

- How to bring in `minilm_tagger` (about 90 MB ONNX model, `ort` load-dynamic): copy into the workspace (LFS?) or reference by path.
