SELECT *
FROM transactions
WHERE account_id = :id
ORDER BY date DESC, created_at DESC;
