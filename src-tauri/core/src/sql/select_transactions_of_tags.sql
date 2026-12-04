SELECT *
FROM transactions
       JOIN transactions_tags ON transactions.id = transactions_tags.transaction_id
WHERE transactions_tags.tag = :id
ORDER BY date DESC, created_at DESC;
