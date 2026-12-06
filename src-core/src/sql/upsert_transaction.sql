INSERT INTO transactions
  (id, description, amount, date, account_id, journal_id)
VALUES (:id, :description, :amount, :date, :account_id, :journal_id)
ON CONFLICT (id) DO UPDATE SET id          = excluded.id,
                               description = excluded.description,
                               amount      = excluded.amount,
                               date        = excluded.date,
                               account_id  = excluded.account_id,
                               journal_id  = excluded.journal_id;
