SELECT t.*,
       a.name        as account_name,
       a.account_type,
       a.is_built_in as account_is_built_in
FROM transactions t
       LEFT JOIN accounts a ON t.account_id = a.id
WHERE t.journal_id IS NULL
ORDER BY t.date DESC;
