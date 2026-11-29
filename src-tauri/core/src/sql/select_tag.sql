SELECT name, (SELECT COUNT(*) FROM transactions_tags tt WHERE tt.tag = tags.name) AS transaction_count
FROM tags
WHERE name = :name;
