DELETE
FROM accounts
WHERE id = :id AND is_built_in = 0;
