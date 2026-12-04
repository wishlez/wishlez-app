SELECT *
FROM transactions
WHERE journal_id = :id
ORDER BY date DESC, created_at DESC;
