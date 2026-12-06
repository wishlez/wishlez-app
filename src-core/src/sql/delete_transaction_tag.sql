DELETE
FROM transactions_tags
WHERE transaction_id = :transaction_id
  AND tag = :tag;
