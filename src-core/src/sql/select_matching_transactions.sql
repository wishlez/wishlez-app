SELECT *
FROM transactions
WHERE journal_id IS NULL
  AND (amount = -:amount OR julianday(date) BETWEEN julianday(:date) - 3 AND julianday(:date) + 3)
ORDER BY date DESC, created_at DESC;
