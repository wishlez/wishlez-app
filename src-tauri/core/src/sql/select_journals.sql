SELECT t.*,
       a.name        as account_name,
       a.account_type,
       a.is_built_in as account_is_built_in,
       j.description as journal_description
FROM transactions t
       LEFT JOIN journals j ON t.journal_id = j.id
       LEFT JOIN accounts a ON t.account_id = a.id
ORDER BY CASE WHEN t.journal_id IS NULL THEN 0 ELSE 1 END, t.date DESC;
