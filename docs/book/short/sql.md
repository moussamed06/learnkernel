# SQL

### Ask

```sql
SELECT title, minutes        -- which columns
FROM films                   -- which table
WHERE year > 2010            -- which rows
  AND genre IN ('comedy', 'drama')
ORDER BY minutes DESC        -- longest first
LIMIT 5;
```

Text goes in single quotes. Every statement ends with a semicolon. `LIKE 'The %'` matches the start of a text, `BETWEEN 1 AND 5` includes both ends.

### Join and count

This runs in SQLite as it stands.

```sql run
CREATE TABLE films (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE screenings (
  id INTEGER PRIMARY KEY,
  film_id INTEGER NOT NULL REFERENCES films(id),
  seats INTEGER NOT NULL CHECK (seats >= 0)
);
INSERT INTO films VALUES
  (1, 'Night Ferry'), (2, 'Paper Moons'), (3, 'Winter Bees');
INSERT INTO screenings (film_id, seats)
VALUES (1, 12), (1, 30), (2, 7);

SELECT f.title, count(s.id) AS shows,
       coalesce(sum(s.seats), 0) AS seats
FROM films AS f
LEFT JOIN screenings AS s ON s.film_id = f.id
GROUP BY f.id, f.title
ORDER BY seats DESC;
```

```output
title        shows  seats
-----------  -----  -----
Night Ferry  2      42
Paper Moons  1      7
Winter Bees  0      0
```

`JOIN` keeps rows that have a partner. `LEFT JOIN` keeps every row of the first table. `WHERE` drops rows before they are grouped, `HAVING` drops groups afterwards.

### Change

| Task | Statement |
| --- | --- |
| Add | `INSERT INTO t (a, b) VALUES (1, 'x')` |
| Change | `UPDATE t SET a = 2 WHERE id = 7` |
| Remove | `DELETE FROM t WHERE id = 7` |
| Undo is possible | `BEGIN;` then `COMMIT;` or `ROLLBACK;` |

### Steps, ranks, speed

```sql
WITH placed AS (
  SELECT title, genre,
         rank() OVER (PARTITION BY genre ORDER BY rating DESC) AS place
  FROM films
)
SELECT * FROM placed WHERE place <= 3;

CREATE INDEX screenings_film ON screenings (film_id);
```

`WITH` names a step. A window function (`OVER`) adds a total or a rank and keeps every row. An index makes a search on that column quick. `EXPLAIN QUERY PLAN` in SQLite, or `EXPLAIN` in PostgreSQL, tells you whether it is used.

### Three mistakes

1. **`= NULL`.** Unknown is never equal to anything, so this finds no rows. Write `IS NULL`.
2. **`UPDATE` or `DELETE` without `WHERE`.** It changes the whole table. Write the condition in a `SELECT` first and look at the rows.
3. **A sum after a join that repeats rows.** If a film has three screenings, its length is added three times. Count the rows before you trust a total, or add up each table in its own `WITH` step.

Never glue text from a visitor into a query. Use a `?` or a named placeholder and pass the value separately.
