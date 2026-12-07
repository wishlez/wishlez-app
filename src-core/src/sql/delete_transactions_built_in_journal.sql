DELETE
FROM transactions
WHERE journal_id = :id
  AND account_id IN (SELECT id FROM accounts WHERE is_built_in = 1);
