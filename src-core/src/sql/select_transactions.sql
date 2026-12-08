SELECT *
FROM transactions
ORDER BY CASE WHEN journal_id IS NULL THEN 0 ELSE 1 END, date DESC, created_at DESC;
