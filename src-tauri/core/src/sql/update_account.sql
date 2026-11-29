UPDATE accounts
SET name         = :name,
    account_type = CASE WHEN is_built_in = 1 THEN account_type ELSE :account_type END
WHERE id = :id;
