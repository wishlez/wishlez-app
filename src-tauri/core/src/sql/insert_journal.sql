INSERT INTO journals
  (id, description)
VALUES (:id, :description)
ON CONFLICT (id) DO UPDATE SET id = excluded.id;
