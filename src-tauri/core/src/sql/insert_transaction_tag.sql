INSERT INTO transactions_tags
  (tag, transaction_id)
VALUES (:tag, :transaction_id)
ON CONFLICT (tag, transaction_id) DO NOTHING;
