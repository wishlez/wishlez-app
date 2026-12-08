SELECT *
FROM transactions
WHERE journal_id IS NULL
ORDER BY date DESC, created_at DESC;
