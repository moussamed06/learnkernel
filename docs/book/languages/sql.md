# SQL

## Your first query

The Lantern is a cinema with two rooms and one tired laptop. On the laptop is a list of films, and the owner wants to know which ones are short enough for a Tuesday matinee. She could scroll. With eight films that works.

A **database** keeps lists like hers in tables, and SQL is the language for asking it questions. Here is hers, and the question.

```sql run
CREATE TABLE films (title TEXT, year INTEGER, minutes INTEGER);

INSERT INTO films VALUES
  ('The Salt Road', 1998, 124),
  ('Night Ferry', 2011, 97),
  ('Paper Moons', 2019, 88),
  ('The Last Signal', 2024, 131);

SELECT title, minutes
FROM films
WHERE minutes < 100;
```

```output
title        minutes
-----------  -------
Night Ferry  97
Paper Moons  88
```

There are three statements, and each one ends with a semicolon. `CREATE TABLE` makes an empty table with three columns. `INSERT` puts four rows in it. `SELECT` asks the question: show these two columns, from this table, but only the rows where the film is shorter than 100 minutes.

Look at what the question leaves out. It never says how to search, which row to start with, or when to stop. You describe the answer, and the database finds it.

### Get a database

Many programs understand SQL. This book uses **SQLite**, because it keeps a whole database in one file and there is no server to look after. Type this in a terminal:

```console
sqlite3 --version
```

Macs come with it. If your computer says the command is unknown, go to sqlite.org, open Download, and take the “command-line tools” for your system. On Linux your package manager has it, usually under the name `sqlite3`.

Larger projects often use PostgreSQL. Almost everything here works there too, and the book tells you where it doesn’t.

### Open a file and type

Give SQLite a file name. If the file doesn’t exist, SQLite makes it when you create your first table.

```console
sqlite3 lantern.db
```

You get a prompt that says `sqlite>`. Type these two lines first. They make the answers line up in columns, as they do in this book.

```text
.mode column
.headers on
```

Lines that start with a dot are orders to the `sqlite3` program itself. They aren’t SQL, they take no semicolon, and PostgreSQL has never heard of them. `.quit` gets you out.

Now type the three statements from the top of the chapter. If you press Enter and see `...>`, SQLite is waiting for the rest. Most often a semicolon is missing, so type one and press Enter again.

For anything longer than a line or two, write the SQL in a file called `films.sql` and run it from inside SQLite with `.read films.sql`. A file can be corrected. A line you typed an hour ago is gone.

### See what you have

A star means every column.

```sql run
CREATE TABLE films (title TEXT, year INTEGER, minutes INTEGER);
INSERT INTO films VALUES ('Night Ferry', 2011, 97);
INSERT INTO films VALUES ('Paper Moons', 2019, 88);

SELECT * FROM films;
```

```output
title        year  minutes
-----------  ----  -------
Night Ferry  2011  97
Paper Moons  2019  88
```

`SELECT *` is good for looking around. In a program, name the columns. If somebody adds one next year, a star hands your program something it didn’t expect.

SQL ignores capitals in its own words, so `select` works as well as `SELECT`. Most people write the keywords in capitals because it makes a query quicker to read. Text between quotes is different: there, `'night ferry'` and `'Night Ferry'` are two different films.

### When it goes wrong

```sql run fail
CREATE TABLE films (title TEXT, year INTEGER, minutes INTEGER);
SELECT tilte FROM films;
```

```output
Parse error near line 2: no such column: tilte
  SELECT tilte FROM films;
         ^--- error here
```

SQLite read the sentence fine, then looked for a column called `tilte` and found none. The little arrow points at the word. This is the most common error you’ll meet, and a spelling mistake is the first thing to check.

```sql run fail
CREATE TABLE films (title TEXT, year INTEGER, minutes INTEGER);
SELECT title minutes, FROM films;
```

```output
Parse error near line 2: near "FROM": syntax error
  SELECT title minutes, FROM films;
                        ^--- error here
```

`syntax error` means the sentence itself makes no sense. The database names the first word it couldn’t fit in, which here is `FROM`. The mistake sits right before it: a comma with nothing after it. There is a second mistake in that line, and no message about it at all. Exercise 3 is about that one.

Text goes in single quotes. Double quotes mean “the name of a column or table”, which is a mix-up to avoid from the first day.

### Practice

1. Write down what this shows before you run it on the four films: `SELECT year FROM films WHERE year > 2011;`
2. Ask for the title and year of every film longer than two hours.
3. Remove the comma from the broken query above, so that it says `SELECT title minutes FROM films;`. It runs. What does it show, and why is that worse than an error?
4. Add a film you like with `INSERT`, then check with `SELECT *` that it is there.

## Choosing rows

The rest of the book uses this bigger list. It has a number for each film, a genre and a rating out of ten. Put it in a file called `films.sql`, so that you type it once.

```sql setup
CREATE TABLE films (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  year INTEGER NOT NULL,
  minutes INTEGER NOT NULL,
  genre TEXT NOT NULL,
  rating REAL
);
INSERT INTO films VALUES
  (1, 'The Salt Road',   1998, 124, 'drama',     7.8),
  (2, 'Night Ferry',     2011,  97, 'thriller',  6.9),
  (3, 'Paper Moons',     2019,  88, 'comedy',    7.1),
  (4, 'The Last Signal', 2024, 131, 'thriller',  8.2),
  (5, 'Winter Bees',     2007, 102, 'drama',     NULL),
  (6, 'Two Left Shoes',  2015,  93, 'comedy',    5.4),
  (7, 'Harbour Lights',  1998, 110, 'drama',     7.1),
  (8, 'Small Thunder',   2024,  79, 'animation', NULL);
```

`PRIMARY KEY` marks the column that identifies a row. `NOT NULL` means a value must be given. Two films have `NULL` for a rating, which means nobody has rated them yet. All three get a proper explanation later. For now they are part of the table.

### One condition

`WHERE` looks at every row and keeps those for which the condition is true.

```sql run
SELECT title, year FROM films WHERE genre = 'drama';
```

```output
title           year
--------------  ----
The Salt Road   1998
Winter Bees     2007
Harbour Lights  1998
```

One equals sign, not two. The other comparisons are `<`, `<=`, `>`, `>=`, and `<>` for “different from”.

### More than one

The owner wants a comedy or a thriller, under 95 minutes. Here is her first try. Read it and guess what comes out.

```sql run
SELECT title, genre, minutes FROM films
WHERE genre = 'comedy' OR genre = 'thriller' AND minutes < 95;
```

```output
title           genre   minutes
--------------  ------  -------
Paper Moons     comedy  88
Two Left Shoes  comedy  93
```

She asked for less than 95 minutes and got both comedies, which happen to be short. It looks right. Now a long comedy arrives.

```sql run
INSERT INTO films VALUES (9, 'Long Lunch', 2021, 142, 'comedy', 6.0);

SELECT title, genre, minutes FROM films
WHERE genre = 'comedy' OR genre = 'thriller' AND minutes < 95;
```

```output
title           genre   minutes
--------------  ------  -------
Paper Moons     comedy  88
Two Left Shoes  comedy  93
Long Lunch      comedy  142
```

A film of 142 minutes is on the short list. `AND` is worked out before `OR`, the way multiplying comes before adding. The database read the condition as “a comedy of any length, or a thriller under 95 minutes”. Brackets say what you meant:

```sql run
INSERT INTO films VALUES (9, 'Long Lunch', 2021, 142, 'comedy', 6.0);

SELECT title, genre, minutes FROM films
WHERE (genre = 'comedy' OR genre = 'thriller') AND minutes < 95;
```

```output
title           genre   minutes
--------------  ------  -------
Paper Moons     comedy  88
Two Left Shoes  comedy  93
```

Whenever `AND` and `OR` meet in one condition, write the brackets, even when you are sure. The next reader isn’t.

### Shorter ways to say it

A row of `OR`s on the same column can be a list, and a pair of limits can be a range.

```sql run
SELECT title, genre, year FROM films
WHERE genre IN ('comedy', 'thriller') AND year BETWEEN 2011 AND 2019;
```

```output
title           genre     year
--------------  --------  ----
Night Ferry     thriller  2011
Paper Moons     comedy    2019
Two Left Shoes  comedy    2015
```

`BETWEEN` includes both ends. Night Ferry is from 2011 and it is in the answer. `NOT IN` turns the list round.

### Part of a text

`LIKE` compares with a pattern. In a pattern, `%` stands for any number of characters, including none, and `_` stands for exactly one.

```sql run
SELECT title FROM films WHERE title LIKE 'The %';
SELECT title FROM films WHERE title LIKE '%light%';
```

```output
title
---------------
The Salt Road
The Last Signal
title
--------------
Harbour Lights
```

The second one found a capital L with a small one. In SQLite, `LIKE` ignores capitals for the plain letters A to Z. In PostgreSQL it doesn’t, and you would write `ILIKE` to get this behaviour. If a search works on your laptop and finds nothing on the server, look here first.

A quote inside a text is written twice: `'Ines''s Garden'`.

### Practice

1. Which films does `WHERE NOT genre = 'drama' AND year < 2012` find? Answer from the table before you run it.
2. Find the films from 1998 and 2024 that are longer than 100 minutes.
3. This query should find everything that isn’t a comedy or a drama. It finds every film in the table. Why?

   ```sql
   SELECT title FROM films
   WHERE genre <> 'comedy' OR genre <> 'drama';
   ```

4. Find the titles that have two words. (A title with two words has one space.)
5. Somebody searches for `100%` in a list of juice names. What does the pattern `'%100%%'` match, and what is the trouble with it?

## Order, limits and sums

A list of films for the poster should start with the best one. Without an order, a database may hand you the rows any way it likes. It often looks sorted by accident, until the day it doesn’t.

```sql setup
CREATE TABLE films (
  id INTEGER PRIMARY KEY, title TEXT, year INTEGER,
  minutes INTEGER, genre TEXT, rating REAL
);
INSERT INTO films VALUES
  (1, 'The Salt Road',   1998, 124, 'drama',     7.8),
  (2, 'Night Ferry',     2011,  97, 'thriller',  6.9),
  (3, 'Paper Moons',     2019,  88, 'comedy',    7.1),
  (4, 'The Last Signal', 2024, 131, 'thriller',  8.2),
  (5, 'Winter Bees',     2007, 102, 'drama',     NULL),
  (6, 'Two Left Shoes',  2015,  93, 'comedy',    5.4),
  (7, 'Harbour Lights',  1998, 110, 'drama',     7.1),
  (8, 'Small Thunder',   2024,  79, 'animation', NULL);
```

```sql run
SELECT title, rating FROM films
ORDER BY rating DESC, title
LIMIT 4;
```

```output
title            rating
---------------  ------
The Last Signal  8.2
The Salt Road    7.8
Harbour Lights   7.1
Paper Moons      7.1
```

`DESC` is short for descending, highest first. Leave it out and you get the lowest first. Two films have a 7.1, so the second name in the list, `title`, decides between them. `LIMIT 4` cuts the list off after four rows.

`LIMIT` without `ORDER BY` gives you four rows, but which four is up to the database.

### Page two

`OFFSET` skips rows. Three films to a page, second page:

```sql run
SELECT id, title FROM films ORDER BY title LIMIT 3 OFFSET 3;
```

```output
id  title
--  ---------------
8   Small Thunder
4   The Last Signal
1   The Salt Road
```

Sort by something that has no ties, or add the `id` at the end. Otherwise a film can turn up on two pages and another on none.

### Work things out

A column in the answer can be a calculation. `AS` gives it a name.

```sql run
SELECT title,
       minutes / 60 AS hours,
       minutes % 60 AS left_over,
       round(minutes / 60.0, 2) AS exact
FROM films
WHERE genre = 'drama';
```

```output
title           hours  left_over  exact
--------------  -----  ---------  -----
The Salt Road   2      4          2.07
Winter Bees     1      42         1.7
Harbour Lights  1      50         1.83
```

The first column may surprise you. A whole number divided by a whole number stays whole, and the rest is thrown away. `%` gives you that rest. Write `60.0` and the division keeps its decimals. PostgreSQL works the same way here. MySQL doesn’t, so check before you trust a percentage.

Text is glued together with `||`, and there are functions for the usual jobs:

```sql run
SELECT upper(title) || ' (' || year || ')' AS poster,
       length(title) AS letters
FROM films ORDER BY letters DESC LIMIT 3;
```

```output
poster                  letters
----------------------  -------
THE LAST SIGNAL (2024)  15
TWO LEFT SHOES (2015)   14
HARBOUR LIGHTS (1998)   14
```

`ORDER BY` may use the name `letters`, though that column exists only in the answer. `WHERE` can’t in standard SQL, because the database picks the rows first and works out the columns afterwards.

### Different values

```sql run
SELECT DISTINCT genre FROM films ORDER BY genre;
```

```output
genre
---------
animation
comedy
drama
thriller
```

Eight rows, four genres. `DISTINCT` drops rows that are the same as an earlier one. It compares the whole row of the answer, so `SELECT DISTINCT genre, year` gives you more lines, not fewer.

### Choose a word for each row

`CASE` is how SQL says if. It goes down the list and stops at the first condition that is true.

```sql run
SELECT title,
       CASE
         WHEN minutes < 90 THEN 'short'
         WHEN minutes < 120 THEN 'normal'
         ELSE 'bring a cushion'
       END AS size
FROM films
ORDER BY minutes;
```

```output
title            size
---------------  ---------------
Small Thunder    short
Paper Moons      short
Two Left Shoes   normal
Night Ferry      normal
Winter Bees      normal
Harbour Lights   normal
The Salt Road    bring a cushion
The Last Signal  bring a cushion
```

The second test doesn’t have to say “and at least 90”. Anything shorter already left at the first line.

### Dates are text here

SQLite has no type for dates. You write them as text, year first, and they sort properly because of that order.

```sql run
SELECT date('2026-03-06', '+7 days') AS next_week,
       strftime('%m', '2026-03-06') AS month,
       '2026-03-06' < '2026-11-01' AS earlier;
```

```output
next_week   month  earlier
----------  -----  -------
2026-03-13  03     1
```

True is shown as 1. PostgreSQL has a real `DATE` type, writes `DATE '2026-03-06' + 7`, and takes out the month with `extract(month FROM day)`. Year, month, day is the right order to write in both.

### Practice

1. What is the first title in `ORDER BY genre, minutes DESC`? Use the table, then run it.
2. Show the two shortest films, with their length written like `79 min`.
3. A colleague wants the three newest films and writes `SELECT title, year FROM films LIMIT 3 ORDER BY year DESC;`. What happens?
4. Show each film’s title and its decade: `1990`, `2000`, and so on. One division and one multiplication will do.
5. List the genres of films made after 2010, each genre once, with the last letter of the alphabet first.

## NULL, the value that isn’t there

Two films have no rating. Ask for the films rated 7 or higher, then for those rated lower, and count.

```sql setup
CREATE TABLE films (id INTEGER PRIMARY KEY, title TEXT, rating REAL);
INSERT INTO films VALUES
  (1, 'The Salt Road', 7.8),   (2, 'Night Ferry', 6.9),
  (3, 'Paper Moons', 7.1),     (4, 'The Last Signal', 8.2),
  (5, 'Winter Bees', NULL),    (6, 'Two Left Shoes', 5.4),
  (7, 'Harbour Lights', 7.1),  (8, 'Small Thunder', NULL);
```

```sql run
SELECT count(*) AS high FROM films WHERE rating >= 7;
SELECT count(*) AS low  FROM films WHERE NOT rating >= 7;
SELECT count(*) AS every_film FROM films;
```

```output
high
----
4
low
---
2
every_film
----------
8
```

Four and two make six, and there are eight films. Winter Bees and Small Thunder are in neither list.

**NULL** means “we don’t know”. Is an unknown rating higher than 7? Unknown. Is it not higher than 7? Also unknown. `WHERE` keeps a row only when the condition is true, and unknown isn’t true.

### Finding the missing ones

The first thing everybody tries:

```sql run
SELECT title FROM films WHERE rating = NULL;
```

No rows and no error. Is one unknown thing equal to another unknown thing? You can’t tell, so the answer is unknown again, for every row. There is a separate question for this:

```sql run
SELECT title FROM films WHERE rating IS NULL;
```

```output
title
-------------
Winter Bees
Small Thunder
```

And `IS NOT NULL` for the others.

### It spreads

Anything you calculate with NULL becomes NULL.

```sql run
.nullvalue (null)
SELECT 5 + NULL AS sum, 'Rated ' || NULL AS words, NULL = NULL AS same;
```

```output
sum     words   same
------  ------  ------
(null)  (null)  (null)
```

The first line tells `sqlite3` to show the word (null), because otherwise you get an empty space, which looks the same as an empty text. An empty text `''` is a value. You know what it is, and it has no letters in it.

`coalesce` takes a list and returns the first thing in it that isn’t NULL. Use it when you show results to people.

```sql run
SELECT title, coalesce(rating, 'not rated yet') AS rating
FROM films WHERE id > 4;
```

```output
title           rating
--------------  -------------
Winter Bees     not rated yet
Two Left Shoes  5.4
Harbour Lights  7.1
Small Thunder   not rated yet
```

PostgreSQL refuses that query, because a number and a text can’t share a column there. You would write `coalesce(rating::text, 'not rated yet')`. SQLite is more relaxed about types than any other database you’ll meet, and that isn’t always a favour.

### Two places where it bites

Sorting has to put the unknown ones somewhere. SQLite treats them as the smallest value. PostgreSQL treats them as the largest, so `ORDER BY rating DESC` puts the unrated films on top. Both understand this:

```sql run
SELECT title, rating FROM films
ORDER BY rating DESC NULLS LAST LIMIT 5;
```

```output
title            rating
---------------  ------
The Last Signal  8.2
The Salt Road    7.8
Paper Moons      7.1
Harbour Lights   7.1
Night Ferry      6.9
```

The other place is `NOT IN`. The cinema keeps a list of films it doesn’t want to show again, and one line in that list is empty.

```sql run
SELECT count(*) AS allowed FROM films
WHERE title NOT IN ('Two Left Shoes', NULL);
```

```output
allowed
-------
0
```

Zero. For each film the database asks “is it different from Two Left Shoes, and different from something unknown?” That second part is never true. One empty cell in a list and `NOT IN` finds nothing, without a word. Later you’ll meet `NOT EXISTS`, which doesn’t have this problem.

### Zero is not unknown

When you design a table, decide what a missing value means. A rating of 0 says “terrible”. NULL says “nobody asked”. If you store 0 for both, your average is wrong and there is no way to repair it afterwards.

### Practice

1. How many rows does `SELECT * FROM films WHERE rating <> 7.1` return? There are eight films and two have a 7.1.
2. Show all films that are not rated 7.1, and this time include the unrated ones.
3. Someone writes `WHERE coalesce(rating, 0) < 6` to find bad films. Which films appear that shouldn’t?
4. What do you expect from `SELECT count(*), count(rating) FROM films;`? Run it. What is the difference between the two?

## Counting and groups

How many films are there of each genre, and how long are they on average? You could write four queries, one per genre. Then somebody adds a western.

```sql setup
CREATE TABLE films (
  id INTEGER PRIMARY KEY, title TEXT, year INTEGER,
  minutes INTEGER, genre TEXT, rating REAL
);
INSERT INTO films VALUES
  (1, 'The Salt Road',   1998, 124, 'drama',     7.8),
  (2, 'Night Ferry',     2011,  97, 'thriller',  6.9),
  (3, 'Paper Moons',     2019,  88, 'comedy',    7.1),
  (4, 'The Last Signal', 2024, 131, 'thriller',  8.2),
  (5, 'Winter Bees',     2007, 102, 'drama',     NULL),
  (6, 'Two Left Shoes',  2015,  93, 'comedy',    5.4),
  (7, 'Harbour Lights',  1998, 110, 'drama',     7.1),
  (8, 'Small Thunder',   2024,  79, 'animation', NULL);
```

```sql run
SELECT genre, count(*) AS films, avg(minutes) AS average
FROM films
GROUP BY genre
ORDER BY films DESC, genre;
```

```output
genre      films  average
---------  -----  -------
drama      3      112.0
comedy     2      90.5
thriller   2      114.0
animation  1      79.0
```

Picture the rows as cards. `GROUP BY genre` sorts them into piles, one pile per genre. After that, every line of the answer describes a whole pile. `count(*)` says how many cards are in it.

Functions that turn many rows into one value are called **aggregate functions**. You need five: `count`, `sum`, `avg`, `min` and `max`. Without `GROUP BY`, the whole table is one pile.

```sql run
SELECT count(*) AS films, sum(minutes) AS total,
       min(year) AS oldest, round(avg(rating), 2) AS rating
FROM films;
```

```output
films  total  oldest  rating
-----  -----  ------  ------
8      824    1998    7.08
```

The average rating skips the two films without one, so it was divided by six.

### One value per pile

Which title belongs to the drama pile? There are three, so the question has no answer. SQLite answers anyway.

```sql run
SELECT genre, title, count(*) FROM films GROUP BY genre;
```

```output
genre      title          count(*)
---------  -------------  --------
animation  Small Thunder  1
comedy     Paper Moons    2
drama      The Salt Road  3
thriller   Night Ferry    2
```

It took a title from somewhere in the pile. PostgreSQL refuses: it says that the column `title` must appear in the `GROUP BY` clause or be used in an aggregate function. Follow that rule in SQLite too. Everything after `SELECT` is either something you grouped by or something inside an aggregate function.

You do sometimes want all the titles. Glue them into one text with `group_concat`. PostgreSQL calls it `string_agg`, and newer versions of SQLite accept that name as well.

```sql run
SELECT genre, group_concat(title, ', ') AS titles
FROM films WHERE year > 2005 GROUP BY genre;
```

```output
genre      titles
---------  ----------------------------
animation  Small Thunder
comedy     Paper Moons, Two Left Shoes
drama      Winter Bees
thriller   Night Ferry, The Last Signal
```

### Before the piles, after the piles

`WHERE` throws out cards before they are sorted. `HAVING` throws out whole piles afterwards.

```sql run
SELECT genre, count(*) AS films, max(rating) AS best
FROM films
WHERE minutes > 85
GROUP BY genre
HAVING count(*) >= 2
ORDER BY genre;
```

```output
genre     films  best
--------  -----  ----
comedy    2      7.1
drama     3      7.8
thriller  2      8.2
```

Small Thunder was too short and left at `WHERE`. No genre with a single film would pass `HAVING`. Put a condition in `WHERE` when it is about one row, and in `HAVING` when it needs a count or a sum.

### Count only some

One line per year, with the number of films and how many of them are rated below 7. A condition can go inside the counting:

```sql run
SELECT year,
       count(*) AS films,
       sum(CASE WHEN rating < 7 THEN 1 ELSE 0 END) AS weak
FROM films GROUP BY year ORDER BY year;
```

```output
year  films  weak
----  -----  ----
1998  2      0
2007  1      0
2011  1      1
2015  1      1
2019  1      0
2024  2      0
```

Each row brings a 1 or a 0, and `sum` adds them. Both databases also have a shorter form, `count(*) FILTER (WHERE rating < 7)`.

`count(DISTINCT genre)` counts different values. It is the usual repair when a count comes out too high.

### Practice

1. Without running it: how many lines does `SELECT year, count(*) FROM films GROUP BY year;` give?
2. Find the longest film in each genre: the genre and the number of minutes.
3. This gives an error. Which word is in the wrong place, and what should it be?

   ```sql
   SELECT genre FROM films WHERE count(*) > 1 GROUP BY genre;
   ```

4. Count the films per decade. You built the decade in the last chapter but one.
5. `SELECT count(rating) * 100 / count(*) FROM films;` should give the percentage of films that have a rating. Is the result exact?

## Two tables, one answer

The Last Signal is shown twice in March. If the list of screenings repeated the film’s title, year and length each time, one of the copies would soon have a typing mistake. So a screening stores only the number of the film.

```sql setup
CREATE TABLE films (
  id INTEGER PRIMARY KEY, title TEXT, minutes INTEGER
);
INSERT INTO films VALUES
  (1, 'The Salt Road', 124),   (2, 'Night Ferry', 97),
  (3, 'Paper Moons', 88),      (4, 'The Last Signal', 131),
  (5, 'Winter Bees', 102),     (6, 'Two Left Shoes', 93),
  (7, 'Harbour Lights', 110),  (8, 'Small Thunder', 79);

CREATE TABLE screenings (
  id INTEGER PRIMARY KEY,
  film_id INTEGER REFERENCES films(id),
  day TEXT, room TEXT, price INTEGER
);
INSERT INTO screenings VALUES
  (1, 4, '2026-03-06', 'Red',  9), (2, 2, '2026-03-07', 'Blue', 8),
  (3, 4, '2026-03-14', 'Red',  9), (4, 3, '2026-04-03', 'Blue', 7),
  (5, 1, '2026-04-10', 'Red',  8), (6, 6, '2026-04-11', 'Blue', 7),
  (7, 3, '2026-04-18', 'Blue', 7);

CREATE TABLE bookings (
  id INTEGER PRIMARY KEY,
  screening_id INTEGER REFERENCES screenings(id),
  name TEXT, seats INTEGER
);
INSERT INTO bookings VALUES
  (1, 1, 'Ines', 2), (2, 1, 'Omar', 1), (3, 2, 'Ines',  2),
  (4, 3, 'Tove', 4), (5, 3, 'Omar', 2), (6, 4, 'Ruben', 3),
  (7, 5, 'Ines', 1), (8, 5, 'Tove', 2), (9, 7, 'Omar',  5);
```

The programme on the door needs the titles again. A **join** puts rows of two tables side by side.

```sql run
SELECT s.day, s.room, f.title
FROM screenings AS s
JOIN films AS f ON f.id = s.film_id
ORDER BY s.day;
```

```output
day         room  title
----------  ----  ---------------
2026-03-06  Red   The Last Signal
2026-03-07  Blue  Night Ferry
2026-03-14  Red   The Last Signal
2026-04-03  Blue  Paper Moons
2026-04-10  Red   The Salt Road
2026-04-11  Blue  Two Left Shoes
2026-04-18  Blue  Paper Moons
```

For each screening, the database looks for the film whose `id` is the same as the screening’s `film_id`, and makes one long row out of the two. `ON` holds the rule for which rows belong together. The letters `s` and `f` are short names for the tables. You need them as soon as two tables have a column with the same name, and here both have an `id`.

### Films nobody shows

Eight films, and only five different titles on that list. A plain `JOIN` keeps a row only when it finds a partner. To keep every film, with or without a screening, use `LEFT JOIN`: everything from the table on the left stays.

```sql run
SELECT f.title, s.day
FROM films AS f
LEFT JOIN screenings AS s ON s.film_id = f.id
WHERE f.id > 3
ORDER BY f.id, s.day;
```

```output
title            day
---------------  ----------
The Last Signal  2026-03-06
The Last Signal  2026-03-14
Winter Bees
Two Left Shoes   2026-04-11
Harbour Lights
Small Thunder
```

A film without a partner gets NULL in the columns of the other table. That gives you a way to find the ones left out. Keep only the rows where the partner is missing:

```sql run
SELECT f.title
FROM films AS f
LEFT JOIN screenings AS s ON s.film_id = f.id
WHERE s.id IS NULL;
```

```output
title
--------------
Winter Bees
Harbour Lights
Small Thunder
```

### A LEFT JOIN that stops working

She wants every film, with its April screenings if it has any.

```sql run
SELECT f.title, s.day
FROM films AS f
LEFT JOIN screenings AS s ON s.film_id = f.id
WHERE s.day >= '2026-04-01';
```

```output
title           day
--------------  ----------
Paper Moons     2026-04-03
The Salt Road   2026-04-10
Two Left Shoes  2026-04-11
Paper Moons     2026-04-18
```

The films without a screening are gone again. Their `day` is NULL, a NULL is never `>=` anything, and `WHERE` throws them out. A condition on the right-hand table belongs in the `ON`:

```sql run
SELECT f.title, s.day
FROM films AS f
LEFT JOIN screenings AS s
  ON s.film_id = f.id AND s.day >= '2026-04-01'
ORDER BY f.id;
```

```output
title            day
---------------  ----------
The Salt Road    2026-04-10
Night Ferry
Paper Moons      2026-04-03
Paper Moons      2026-04-18
The Last Signal
Winter Bees
Two Left Shoes   2026-04-11
Harbour Lights
Small Thunder
```

### Three tables

How much money did each film bring in? The seats are in `bookings`, the price in `screenings`, the title in `films`. Join them one after another.

```sql run
SELECT f.title, sum(b.seats) AS seats,
       sum(b.seats * s.price) AS money
FROM bookings AS b
JOIN screenings AS s ON s.id = b.screening_id
JOIN films AS f ON f.id = s.film_id
GROUP BY f.id, f.title
ORDER BY money DESC;
```

```output
title            seats  money
---------------  -----  -----
The Last Signal  9      81
Paper Moons      8      56
The Salt Road    3      24
Night Ferry      2      16
```

It groups by `f.id` as well as the title. Two films can share a title, and then you’d get one line for both.

The same join, grouped by month, is the report that every small business asks for:

```sql run
SELECT substr(s.day, 1, 7) AS month,
       count(*) AS bookings, sum(b.seats * s.price) AS money
FROM bookings AS b
JOIN screenings AS s ON s.id = b.screening_id
GROUP BY month ORDER BY month;
```

```output
month    bookings  money
-------  --------  -----
2026-03  5         97
2026-04  4         80
```

`substr` takes seven characters from the first one on, so the day is cut off.

### The total that is too big

How many minutes did the projector run? Every screening counts once.

```sql run
SELECT sum(f.minutes) AS minutes
FROM screenings AS s JOIN films AS f ON f.id = s.film_id;
```

```output
minutes
-------
752
```

Now somebody wants the number of seats in the same report, and adds one line.

```sql run
SELECT sum(f.minutes) AS minutes, sum(b.seats) AS seats
FROM screenings AS s
JOIN films AS f ON f.id = s.film_id
JOIN bookings AS b ON b.screening_id = s.id;
```

```output
minutes  seats
-------  -----
1045     22
```

The projector now ran for almost five hours longer. Screening 1 has two bookings, so its row was doubled, and its 131 minutes were added twice. Screening 6 has no bookings, so it disappeared. No error, and a number that looks plausible.

Before you add things up, run the join with `count(*)` and ask yourself how many rows there should be. If there are more than you expected, some row found more than one partner. The cure is to add up each table on its own first. The chapter on queries inside queries does that.

### Practice

1. How many rows does `SELECT * FROM films JOIN screenings` give if you forget the `ON`? Work it out, then check with `count(*)`.
2. Show each booking with the name, the title and the day, for the Red room only.
3. List every screening with the number of seats sold, including the one with none. It should say 0 for that one.
4. In exercise 3, why does `count(*)` give 1 for the screening that nobody booked?
5. Find pairs of screenings that are in the same room. Join the table to itself, and show each pair once.

## Adding, changing, deleting

Omar rings. He booked five seats for Paper Moons and needs four.

```sql setup
CREATE TABLE bookings (
  id INTEGER PRIMARY KEY,
  screening_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  seats INTEGER NOT NULL
);
INSERT INTO bookings VALUES
  (1, 1, 'Ines',  2), (2, 1, 'Omar', 1), (3, 2, 'Ines', 2),
  (4, 4, 'Ruben', 3), (5, 7, 'Omar', 5);
```

```sql run
UPDATE bookings SET seats = 4 WHERE id = 5;
SELECT * FROM bookings WHERE name = 'Omar';
```

```output
id  screening_id  name  seats
--  ------------  ----  -----
2   1             Omar  1
5   7             Omar  4
```

`UPDATE` names the table, `SET` says what changes, and `WHERE` says for which rows. Now leave out the last part.

```sql run
UPDATE bookings SET seats = 4;
SELECT * FROM bookings;
```

```output
id  screening_id  name   seats
--  ------------  -----  -----
1   1             Ines   4
2   1             Omar   4
3   2             Ines   4
4   4             Ruben  4
5   7             Omar   4
```

Everybody has four seats. There was no question whether you were sure, and SQL has no undo button. Any database will do this to you, usually on a Friday afternoon.

A habit protects you. Write the condition in a `SELECT` first and look at the rows it finds. When they are the right ones, change the first line to `UPDATE` or `DELETE` and leave the `WHERE` alone.

```sql run
SELECT * FROM bookings WHERE screening_id = 1;
DELETE FROM bookings WHERE screening_id = 1;
SELECT count(*) AS left_over FROM bookings;
```

```output
id  screening_id  name  seats
--  ------------  ----  -----
1   1             Ines  2
2   1             Omar  1
left_over
---------
3
```

### Adding rows

Name the columns, always. Then the order in the table doesn’t matter, and the statement still works after someone adds a column.

```sql run
INSERT INTO bookings (screening_id, name, seats)
VALUES (7, 'Tove', 2), (7, 'Ines', 1)
RETURNING id, name;
```

```output
id  name
--  ----
6   Tove
7   Ines
```

Nobody gave an `id`, and SQLite handed out the next numbers, because the column is an `INTEGER PRIMARY KEY`. `RETURNING` shows what was stored. PostgreSQL has it too, but there you declare the column as `id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY` to get the numbers.

Rows can also come from a query. This makes a copy of old bookings before they are deleted:

```sql run
CREATE TABLE old_bookings AS
  SELECT * FROM bookings WHERE screening_id < 3;
SELECT count(*) AS copied FROM old_bookings;
```

```output
copied
------
3
```

The new table has the data and the column names. It doesn’t have the rules, such as `NOT NULL`, so it is good for a copy and bad for daily work.

### A change that uses the old value

The right side of `SET` sees the row as it was.

```sql run
UPDATE bookings SET seats = seats + 1
WHERE name = 'Ines'
RETURNING id, name, seats;
```

```output
id  name  seats
--  ----  -----
1   Ines  3
3   Ines  3
```

Run that twice and Ines has four seats. `SET seats = 4` can be run a hundred times and nothing more happens. When a program might repeat a statement after a lost connection, the second kind is safer.

### Add it, or change it

The cinema counts the visits of its regulars. The first time, a row has to be added. After that, it has to be changed. One statement does both:

```sql run
CREATE TABLE regulars (name TEXT PRIMARY KEY, visits INTEGER);

INSERT INTO regulars VALUES ('Ines', 1)
  ON CONFLICT (name) DO UPDATE SET visits = visits + 1;
INSERT INTO regulars VALUES ('Ines', 1)
  ON CONFLICT (name) DO UPDATE SET visits = visits + 1;

SELECT * FROM regulars;
```

```output
name  visits
----  ------
Ines  2
```

The name is the primary key, so a second Ines is a conflict. Instead of an error, the part after `DO UPDATE` runs. People call this an **upsert**. In PostgreSQL, write `regulars.visits + 1` on the right side, because there it wants to know whether you mean the old row or the new one. SQLite accepts that form too, so use it if your SQL has to work in both.

### Practice

1. Ruben wants to come to screening 7 instead of 4. Write the `SELECT` first, then the `UPDATE`.
2. What does `DELETE FROM bookings;` do? How is that different from `DROP TABLE bookings;`?
3. Someone runs `UPDATE bookings SET name = 'Inés' WHERE name = 'ines';`. No error, and nothing changes. Why?
4. Add a booking for a new visitor without naming the seats: `INSERT INTO bookings (screening_id, name) VALUES (2, 'Mara');`. What do you get?
5. Double the seats of every booking with exactly one seat, then of every booking with exactly two. A booking that had one seat now has four. How did that happen, and how do you do it right?

## Tables that refuse nonsense

A booking for minus three seats, at a screening that doesn’t exist, by nobody. If the table accepts it, one day it will be there. A program can check these things, but people also use the command line, and there will be a second program.

Put the rules in the table.

```sql run fail
CREATE TABLE bookings (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  seats INTEGER NOT NULL DEFAULT 1 CHECK (seats BETWEEN 1 AND 10)
);
INSERT INTO bookings (name) VALUES ('Ines');
INSERT INTO bookings (name, seats) VALUES ('Omar', -3);
```

```output
Runtime error near line 7: CHECK constraint failed: seats BETWEEN 1 AND 10 (19)
```

Ines got one seat, the default. Omar’s row was refused, and the message repeats the rule he broke. Such a rule is called a **constraint**.

| Constraint | What it promises |
| --- | --- |
| `NOT NULL` | There is always a value |
| `UNIQUE` | No two rows have the same value |
| `CHECK (...)` | The condition isn’t false |
| `PRIMARY KEY` | This identifies the row |
| `REFERENCES` | The row it points to exists |

`CHECK` lets NULL pass, since an unknown condition isn’t false. Use it together with `NOT NULL`.

### Types, and how loose they are

SQLite treats the type of a column as advice.

```sql run
CREATE TABLE relaxed (seats INTEGER);
INSERT INTO relaxed VALUES (2), ('3'), ('a few');
SELECT seats, typeof(seats) AS type FROM relaxed;
```

```output
seats  type
-----  -------
2      integer
3      integer
a few  text
```

It turned the text `'3'` into a number, which is kind. It also stored `a few`, which isn’t. PostgreSQL would refuse. Ask SQLite to be strict and it does too:

```sql run fail
CREATE TABLE careful (seats INTEGER) STRICT;
INSERT INTO careful VALUES ('a few');
```

```output
Runtime error near line 2: cannot store TEXT value in INTEGER column careful.seats (19)
```

`STRICT` needs SQLite 3.37 or newer. The types you need at first are `INTEGER`, `REAL` for numbers with decimals, and `TEXT`. PostgreSQL has many more, among them `BOOLEAN`, `DATE` and `NUMERIC`.

Never store money as `REAL`. Decimal fractions don’t fit exactly:

```sql run
SELECT 0.1 + 0.2 = 0.3 AS equal;
```

```output
equal
-----
0
```

That 0 means false. Store the cents as whole numbers, or use `NUMERIC(10, 2)` in PostgreSQL, which counts exactly.

### Pointing at another table

A **foreign key** is a column that holds the key of a row in another table.

```sql run fail
PRAGMA foreign_keys = ON;
CREATE TABLE films (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE screenings (
  id INTEGER PRIMARY KEY,
  film_id INTEGER NOT NULL REFERENCES films(id),
  day TEXT NOT NULL
);
INSERT INTO films VALUES (1, 'Night Ferry');
INSERT INTO screenings (film_id, day) VALUES (1, '2026-03-07');
INSERT INTO screenings (film_id, day) VALUES (99, '2026-03-08');
```

```output
Runtime error near line 10: FOREIGN KEY constraint failed (19)
```

There is no film 99, so there can be no screening of it. The rule also works from the other side: `DELETE FROM films WHERE id = 1` fails as long as a screening points at that film. If the screenings should go along with the film, write `REFERENCES films(id) ON DELETE CASCADE`. Think twice about that when the rows are bookings or bills.

The first line is an old habit of SQLite’s. It checks foreign keys only if you switch that on, each time you connect. PostgreSQL always checks.

### How many tables?

Here is how a list usually starts, in a spreadsheet:

| booking | name | phone | film | day |
| --- | --- | --- | --- | --- |
| 1 | Ines | 555-0101 | Night Ferry | 03-07 |
| 2 | Omar | 555-0102 | Night Ferry | 03-07 |
| 3 | Ines | 555-0101 | Paper Moons | 04-03 |

Ines changes her number. You correct row 1, and now the table has two opinions about her phone. When the last booking for a film is deleted, the film is gone as well.

Ask of each column: what is this a fact about? A phone number is a fact about a visitor. A day is a fact about a screening. Give every kind of thing its own table, and store each fact in one place. The long word for this is **normalisation**.

- One film has many screenings, so the screening holds `film_id`. The key goes on the side of the many.
- A film has several actors, and an actor plays in several films. Neither side can hold one number, so a third table in the middle holds the pairs.

```sql run
CREATE TABLE films (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE actors (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE roles (
  film_id INTEGER NOT NULL REFERENCES films(id),
  actor_id INTEGER NOT NULL REFERENCES actors(id),
  PRIMARY KEY (film_id, actor_id)
);
INSERT INTO films VALUES (1, 'Night Ferry'), (2, 'Paper Moons');
INSERT INTO actors VALUES (1, 'Lea Holm'), (2, 'Sam Oduya');
INSERT INTO roles VALUES (1, 1), (1, 2), (2, 2);

SELECT f.title, a.name FROM roles AS r
JOIN films AS f ON f.id = r.film_id
JOIN actors AS a ON a.id = r.actor_id ORDER BY f.id, a.id;
```

```output
title        name
-----------  ---------
Night Ferry  Lea Holm
Night Ferry  Sam Oduya
Paper Moons  Sam Oduya
```

The primary key of `roles` is the pair, so the same actor can’t be entered twice for one film.

Two warnings about this. A list in one cell, such as `'Holm, Oduya'`, looks practical until you want every film with Oduya. And a repeated value is sometimes a different fact: the price paid belongs in the booking, even though the screening has a price, because the price on the door may change tomorrow and the one on the receipt may not.

### Changing a table later

```sql run
CREATE TABLE films (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
INSERT INTO films (title) VALUES ('Night Ferry');
ALTER TABLE films ADD COLUMN language TEXT NOT NULL DEFAULT 'en';
SELECT * FROM films;
```

```output
id  title        language
--  -----------  --------
1   Night Ferry  en
```

The existing row needed a value for the new column, and the default supplied it. SQLite can add, rename and drop columns. For other changes you make a new table and copy the rows. PostgreSQL’s `ALTER TABLE` can do much more.

### Practice

1. Which constraint would you use for each? An e-mail address that nobody else has. A rating between 0 and 10 that may be missing. A visitor who must have a name.
2. `CHECK (seats > 0)` is on a column without `NOT NULL`. Can you store NULL?
3. Design tables for a school: students, courses, and who takes which course, with a mark. Where does the mark go?
4. This table is for a car park. Find two problems.

   ```sql
   CREATE TABLE cars (owner TEXT PRIMARY KEY, plates TEXT, fee REAL);
   ```

5. Two visitors are both called Omar Haddad. What goes wrong if the name is the primary key of `visitors`, and what do you use instead?

## Questions inside questions

Which films are longer than the average? You need one number before you can ask, and you could look it up and type it in. Next week the number is different.

```sql setup
CREATE TABLE films (
  id INTEGER PRIMARY KEY, title TEXT, minutes INTEGER, genre TEXT
);
INSERT INTO films VALUES
  (1, 'The Salt Road',  124, 'drama'),
  (2, 'Night Ferry',     97, 'thriller'),
  (3, 'Paper Moons',     88, 'comedy'),
  (4, 'The Last Signal', 131, 'thriller'),
  (5, 'Winter Bees',    102, 'drama'),
  (6, 'Two Left Shoes',  93, 'comedy');

CREATE TABLE screenings (
  id INTEGER PRIMARY KEY, film_id INTEGER, day TEXT, price INTEGER
);
INSERT INTO screenings VALUES
  (1, 4, '2026-03-06', 9), (2, 2, '2026-03-07', 8),
  (3, 4, '2026-03-14', 9), (4, 3, '2026-04-03', 7),
  (5, 1, '2026-04-10', 8);

CREATE TABLE bookings (
  id INTEGER PRIMARY KEY, screening_id INTEGER, seats INTEGER
);
INSERT INTO bookings VALUES
  (1, 1, 2), (2, 1, 1), (3, 2, 2), (4, 3, 4), (5, 3, 2), (6, 4, 3);
```

```sql run
SELECT title, minutes FROM films
WHERE minutes > (SELECT avg(minutes) FROM films);
```

```output
title            minutes
---------------  -------
The Salt Road    124
The Last Signal  131
```

The query in brackets is a **subquery**. It runs first and leaves one number in its place.

A subquery that returns a column of values works as a list for `IN`. If you want to know whether something exists, ask with `EXISTS`:

```sql run
SELECT title FROM films AS f
WHERE NOT EXISTS (
  SELECT 1 FROM screenings AS s WHERE s.film_id = f.id
);
```

```output
title
--------------
Winter Bees
Two Left Shoes
```

Read it as “films for which there is no screening”. The inner query mentions `f.id`, which belongs to the outer one, so the database asks it afresh for each film. What the inner query selects doesn’t matter, only whether a row comes back. People write `1` to say so. Unlike `NOT IN`, this still works when some `film_id` is NULL.

### Give a step a name

Queries inside queries are hard to read, because you have to start in the middle. `WITH` lets you write the steps from top to bottom and name each one. Such a step is a **common table expression**, or CTE.

This one repairs the report from the join chapter. Seats and minutes are added up on their own first, one row for each screening, and only then joined.

```sql run
WITH sold AS (
  SELECT screening_id, sum(seats) AS seats
  FROM bookings
  GROUP BY screening_id
)
SELECT sum(f.minutes) AS minutes, sum(sold.seats) AS seats
FROM screenings AS s
JOIN films AS f ON f.id = s.film_id
LEFT JOIN sold ON sold.screening_id = s.id;
```

```output
minutes  seats
-------  -----
571      14
```

`sold` exists only while this query runs. It has at most one row for each screening, so the join can’t double anything. Check it: 131 + 97 + 131 + 88 + 124 is 571.

When a query with steps gives a wrong answer, replace the last part with `SELECT * FROM sold` and look at the step.

### Keep a question

A **view** is a query with a name that stays in the database.

```sql run
CREATE VIEW programme AS
  SELECT s.day, f.title, s.price
  FROM screenings AS s JOIN films AS f ON f.id = s.film_id;

SELECT * FROM programme WHERE day >= '2026-04-01';
```

```output
day         title          price
----------  -------------  -----
2026-04-03  Paper Moons    7
2026-04-10  The Salt Road  8
```

It stores no rows. Each time you use it, the query runs again on the data of that moment.

### Practice

1. Find the film or films with the greatest length. Don’t use `LIMIT`. What would `LIMIT 1` do if two films had the same length?
2. Find the films that are longer than the average of their own genre.
3. Rewrite this with `WITH`, so that it reads from top to bottom:

   ```sql
   SELECT avg(n) FROM (SELECT count(*) AS n FROM bookings
                       GROUP BY screening_id);
   ```

4. What does that query from exercise 3 tell you, and which screening is missing from it?

## Rankings and running totals

Grouping has a price. One line per genre, and the titles are gone. Sometimes you want the rows and the totals together: each film, with its place in its genre.

```sql setup
CREATE TABLE films (title TEXT, genre TEXT, minutes INTEGER);
INSERT INTO films VALUES
  ('The Salt Road', 'drama', 124),  ('Night Ferry', 'thriller', 97),
  ('Paper Moons', 'comedy', 88),  ('The Last Signal', 'thriller', 131),
  ('Winter Bees', 'drama', 102),    ('Two Left Shoes', 'comedy', 93),
  ('Harbour Lights', 'drama', 110);

CREATE TABLE takings (day TEXT PRIMARY KEY, money INTEGER);
INSERT INTO takings VALUES
  ('2026-03-06', 27), ('2026-03-07', 16), ('2026-03-14', 54),
  ('2026-04-03', 21), ('2026-04-10', 24), ('2026-04-18', 35);
```

```sql run
SELECT genre, title, minutes,
       rank() OVER (PARTITION BY genre ORDER BY minutes DESC) AS place,
       max(minutes) OVER (PARTITION BY genre) AS longest
FROM films
ORDER BY genre, place;
```

```output
genre     title            minutes  place  longest
--------  ---------------  -------  -----  -------
comedy    Two Left Shoes   93       1      93
comedy    Paper Moons      88       2      93
drama     The Salt Road    124      1      124
drama     Harbour Lights   110      2      124
drama     Winter Bees      102      3      124
thriller  The Last Signal  131      1      131
thriller  Night Ferry      97       2      131
```

Seven films went in and seven came out. A function with `OVER` behind it is a **window function**. For each row it looks at a group of rows, the window, and adds one value to the line without merging anything.

- `PARTITION BY genre` says which rows belong to the window: those of the same genre.
- `ORDER BY` inside the brackets puts the window in order, which a ranking needs.

`rank` gives equal places to ties and then skips, like 1, 2, 2, 4. `dense_rank` doesn’t skip. `row_number` counts 1, 2, 3, 4 whatever happens, and between ties the choice is arbitrary.

### A total that grows

Give `sum` an ordered window, and it adds up everything to the current row.

```sql run
SELECT day, money,
       sum(money) OVER (ORDER BY day) AS so_far,
       money - lag(money) OVER (ORDER BY day) AS change
FROM takings;
```

```output
day         money  so_far  change
----------  -----  ------  ------
2026-03-06  27     27
2026-03-07  16     43      -11
2026-03-14  54     97      38
2026-04-03  21     118     -33
2026-04-10  24     142     3
2026-04-18  35     177     11
```

`lag` fetches a value from the row before. The first day has no row before it, so its change is NULL. `lead` looks at the next row.

Add a partition and the total starts again each month:

```sql run
SELECT day, money,
       sum(money) OVER (
         PARTITION BY substr(day, 1, 7) ORDER BY day
       ) AS this_month
FROM takings;
```

```output
day         money  this_month
----------  -----  ----------
2026-03-06  27     27
2026-03-07  16     43
2026-03-14  54     97
2026-04-03  21     21
2026-04-10  24     45
2026-04-18  35     80
```

### The longest film of each genre, with its title

You have the places now, so ask for the rows where the place is 1.

```sql run fail
SELECT title FROM films
WHERE rank() OVER (ORDER BY minutes DESC) = 1;
```

```output
Parse error near line 15: misuse of window function rank()
  SELECT title FROM films WHERE rank() OVER (ORDER BY minutes DESC) = 1;
                  error here ---^
```

(The line number counts the lines that made the tables, too.) `WHERE` does its work before the windows exist. Calculate the place in one step, and choose in the next.

```sql run
WITH placed AS (
  SELECT genre, title, minutes,
         rank() OVER (
           PARTITION BY genre ORDER BY minutes DESC
         ) AS place
  FROM films
)
SELECT genre, title, minutes FROM placed WHERE place = 1;
```

```output
genre     title            minutes
--------  ---------------  -------
comedy    Two Left Shoes   93
drama     The Salt Road    124
thriller  The Last Signal  131
```

Change the last line to `place <= 2` for the best two. This pattern, rank and then filter, answers every question of the form “the top few of each”.

### Practice

1. Two films in one genre have the same length and share first place. How many rows does the last query show for that genre? And with `row_number`?
2. Show each day’s takings as a percentage of the total of all days, rounded to whole numbers.
3. Show each film with the difference between its length and the average length of its genre.
4. Predict the last column of `SELECT day, sum(money) OVER () FROM takings;`.

## All of it or none of it

Tove gives two of her four seats to Omar. That is two changes: take two away here, add two there. Between the first and the second, the laptop’s battery dies.

A **transaction** ties several statements together. Either all of them happen or none does.

```sql setup
CREATE TABLE bookings (
  id INTEGER PRIMARY KEY, name TEXT,
  seats INTEGER NOT NULL CHECK (seats > 0)
);
INSERT INTO bookings VALUES (1, 'Tove', 4), (2, 'Omar', 1);
```

```sql run
BEGIN;
UPDATE bookings SET seats = seats - 2 WHERE name = 'Tove';
UPDATE bookings SET seats = seats + 2 WHERE name = 'Omar';
COMMIT;
SELECT * FROM bookings;
```

```output
id  name  seats
--  ----  -----
1   Tove  2
2   Omar  3
```

After `COMMIT` the changes are saved. If the power fails before that, the database throws the half-finished work away the next time it is opened.

### Changing your mind

`ROLLBACK` takes back everything since `BEGIN`. So there is an undo after all, if you prepare for it.

```sql run
BEGIN;
UPDATE bookings SET seats = 9;
SELECT name, seats AS during FROM bookings;
ROLLBACK;
SELECT name, seats AS after FROM bookings;
```

```output
name  during
----  ------
Tove  9
Omar  9
name  after
----  -----
Tove  4
Omar  1
```

Before you repair real data by hand, type `BEGIN`. Make the change, look at the result with a `SELECT`, and only then decide between `COMMIT` and `ROLLBACK`.

### When one step fails

Tove has four seats and tries to give away five.

```sql run fail
CREATE TABLE seats (name TEXT, n INTEGER CHECK (n > 0));
INSERT INTO seats VALUES ('Tove', 4), ('Omar', 1);
BEGIN;
UPDATE seats SET n = n + 5 WHERE name = 'Omar';
UPDATE seats SET n = n - 5 WHERE name = 'Tove';
COMMIT;
```

```output
Runtime error near line 13: CHECK constraint failed: n > 0 (19)
```

The rule stopped the second statement. Omar’s five extra seats were already written, but not committed. This program ended at the error, so they were never saved. If you are typing by hand, the transaction is still open: SQLite waits for you to roll back, and PostgreSQL refuses every further statement until you do. Programs should do the same thing whenever a step fails: `ROLLBACK`, then report the problem.

### Two people at once

A transaction also keeps others from seeing half of your work. Until you commit, everyone else still sees the old numbers. SQLite allows only one writer at a time, and a second one gets the message that the database is locked. PostgreSQL lets many people write, as long as they don’t change the same row.

There is one trap that transactions alone won’t catch. Two programs read “3 seats free” at the same moment, and both sell three. Let one statement do the check and the change:

```sql run
CREATE TABLE rooms (room TEXT PRIMARY KEY, free INTEGER);
INSERT INTO rooms VALUES ('Red', 3);

UPDATE rooms SET free = free - 3 WHERE room = 'Red' AND free >= 3;
SELECT changes() AS sold;
UPDATE rooms SET free = free - 3 WHERE room = 'Red' AND free >= 3;
SELECT changes() AS sold;
```

```output
sold
----
1
sold
----
0
```

The second sale changed no row, and the program knows that it came too late. `changes()` belongs to SQLite. In other databases, the program gets that number back from the `UPDATE`.

### Practice

1. You type `BEGIN`, delete a thousand rows, and close the window. How many rows are missing when you open the database again?
2. A shop saves an order and its five lines with six `INSERT`s and no transaction. What can the database contain after a crash?
3. Someone puts `BEGIN` at the start of the day and `COMMIT` at the end, “to be safe”. What do the others in the office notice?

## Making a slow query fast

With eight films, nothing is slow. So this chapter makes a table with 200,000 bookings.

```sql setup
CREATE TABLE bookings (
  id INTEGER PRIMARY KEY, visitor INTEGER, day TEXT, seats INTEGER
);
WITH RECURSIVE n(i) AS (
  SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 200000
)
INSERT INTO bookings
SELECT i, i * 7919 % 50000,
       date('2020-01-01', (i % 2000) || ' days'), i % 6 + 1
FROM n;
```

The `WITH RECURSIVE` part counts from 1 to 200,000. It starts with one row, and keeps adding a row made from the one before. Some arithmetic then invents a visitor, a day and a number of seats for each number.

Which bookings does visitor 4711 have? Put `EXPLAIN QUERY PLAN` in front, and the database tells you how it would find out, without doing it.

```sql run
SELECT count(*) AS found FROM bookings WHERE visitor = 4711;

EXPLAIN QUERY PLAN
SELECT * FROM bookings WHERE visitor = 4711;
```

```output
found
-----
4
QUERY PLAN
`--SCAN bookings
```

`SCAN` is the word to look for. It means reading all 200,000 rows to find four.

### An index

You don’t read a whole cookbook to find the soups. You go to the back, where the words are in alphabetical order with page numbers. An **index** on a column is that list: the values in order, each with the place of its row.

```sql run
CREATE INDEX bookings_visitor ON bookings (visitor);

EXPLAIN QUERY PLAN
SELECT * FROM bookings WHERE visitor = 4711;
```

```output
QUERY PLAN
`--SEARCH bookings USING INDEX bookings_visitor (visitor=?)
```

`SEARCH ... USING INDEX`: it jumps to the right place in the list and fetches four rows. The query didn’t change. To see the time on your own computer, type `.timer on` in `sqlite3` and run the `SELECT` with and without the index.

A primary key always has an index, and so does a `UNIQUE` column. A foreign key gets none by itself, in SQLite or PostgreSQL. Make those by hand, because every join uses them.

### Indexes that don’t help

Hide the column inside a calculation, and the list in the back is useless.

```sql run
CREATE INDEX bookings_day ON bookings (day);

EXPLAIN QUERY PLAN
SELECT * FROM bookings WHERE substr(day, 1, 4) = '2024';

EXPLAIN QUERY PLAN
SELECT * FROM bookings
WHERE day >= '2024-01-01' AND day < '2025-01-01';
```

```output
QUERY PLAN
`--SCAN bookings
QUERY PLAN
`--SEARCH bookings USING INDEX bookings_day (day>? AND day<?)
```

The index is sorted by day. It knows nothing about the result of `substr`. The second form asks for a range of days, and a range is one piece of a sorted list. For the same reason `LIKE '%ferry'` can’t use an ordinary index: nobody can look up a word by its ending.

An index on two columns, `(visitor, day)`, is sorted by visitor first and by day within each visitor. It helps with a visitor, or with a visitor and a day. It seldom helps with a day alone, as a phone book doesn’t help you find everyone called Ines.

### What an index costs

Every `INSERT` has to update every index, and each one takes space. So don’t index each column just in case. Wait until something is slow, look at the plan, add one index, and look again. If the plan didn’t change, drop the index.

A scan isn’t always bad. To read half of a table, going through it from start to end is quicker than jumping back and forth, and a good database knows that.

In PostgreSQL, `EXPLAIN ANALYZE` runs the query and shows the time of each step. It really runs it, so a `DELETE` deletes. Plain `EXPLAIN` only shows the plan. There the scan is called `Seq Scan`.

### Practice

1. Which of these can use an index on `day`: `day = '2024-05-01'`, `day <> '2024-05-01'`, `ORDER BY day LIMIT 10`?
2. There is an index on `(visitor, day)`. Predict `SCAN` or `SEARCH` for `WHERE day = '2024-05-01'`, then check.
3. A query joins `bookings` to `screenings` on `screening_id` and is slow. Which column would you check first?
4. A colleague has put an index on all twelve columns of a table that receives a thousand new rows a minute. What do you tell them?

## A lending shelf, start to finish

The Lantern has a shelf of films on disc. Members borrow them for two weeks. Until now there was a notebook, and three discs that nobody can find.

Say what must always be true, before any `CREATE TABLE`:

- One film can be on the shelf more than once, so a disc is not the same thing as a film.
- A loan is one disc, one member, one day. It ends when the disc comes back.
- A disc can’t be lent to two people at the same time.

### The tables

```sql setup
CREATE TABLE members (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);
CREATE TABLE films (
  id INTEGER PRIMARY KEY, title TEXT NOT NULL
);
CREATE TABLE discs (
  id INTEGER PRIMARY KEY,
  film_id INTEGER NOT NULL REFERENCES films(id)
);
CREATE TABLE loans (
  id INTEGER PRIMARY KEY,
  disc_id INTEGER NOT NULL REFERENCES discs(id),
  member_id INTEGER NOT NULL REFERENCES members(id),
  lent TEXT NOT NULL,
  returned TEXT,
  CHECK (returned >= lent)
);
CREATE UNIQUE INDEX one_open_loan ON loans (disc_id)
  WHERE returned IS NULL;
CREATE INDEX loans_member ON loans (member_id);
```

`returned` may be NULL, and there it has a clear meaning: not back yet. The `CHECK` stops a disc from coming back before it left, and lets NULL through.

`one_open_loan` is the third promise. It is an index on part of the table, only the loans that are still open, and among those each disc may appear once. PostgreSQL understands the same line.

### Some data

```sql setup
INSERT INTO members VALUES
  (1, 'Ines', 'ines@example.org'), (2, 'Omar', 'omar@example.org'),
  (3, 'Tove', 'tove@example.org');
INSERT INTO films VALUES
  (1, 'The Salt Road'), (2, 'Night Ferry'), (3, 'Paper Moons');
INSERT INTO discs VALUES (1, 1), (2, 2), (3, 2), (4, 3);
INSERT INTO loans VALUES
  (1, 1, 1, '2026-01-10', '2026-01-20'),
  (2, 2, 2, '2026-01-15', '2026-02-14'),
  (3, 1, 3, '2026-02-01', '2026-02-09'),
  (4, 4, 1, '2026-02-20', NULL),
  (5, 2, 3, '2026-03-01', NULL),
  (6, 1, 1, '2026-03-05', '2026-03-12');
```

### What is on the shelf?

Discs without an open loan, counted for each film. A film whose discs are all out should show a zero.

```sql run
SELECT f.title, count(d.id) AS discs,
       count(d.id) - count(l.id) AS on_shelf
FROM films AS f
LEFT JOIN discs AS d ON d.film_id = f.id
LEFT JOIN loans AS l ON l.disc_id = d.id AND l.returned IS NULL
GROUP BY f.id, f.title ORDER BY f.title;
```

```output
title          discs  on_shelf
-------------  -----  --------
Night Ferry    2      1
Paper Moons    1      0
The Salt Road  1      1
```

Can the second join double a disc? Only if one disc had two open loans, and the unique index forbids that. A rule in the table makes the query simpler to trust.

### Who is late?

Today is 10 March 2026. In your own database, write `date('now')` in place of the fixed day.

```sql run
SELECT m.name, f.title, l.lent,
       CAST(julianday('2026-03-10') - julianday(l.lent) AS INTEGER)
         - 14 AS days_late
FROM loans AS l
JOIN members AS m ON m.id = l.member_id
JOIN discs AS d ON d.id = l.disc_id
JOIN films AS f ON f.id = d.film_id
WHERE l.returned IS NULL
  AND l.lent < date('2026-03-10', '-14 days')
ORDER BY days_late DESC;
```

```output
name  title        lent        days_late
----  -----------  ----------  ---------
Ines  Paper Moons  2026-02-20  4
```

`julianday` turns a day into a number, so that two days can be subtracted. The condition compares `l.lent` with a calculated day, and leaves the column itself alone. An index on `lent` could be used.

### Lending a disc

Tove still has disc 2. Omar asks for it.

```sql run fail
INSERT INTO loans (disc_id, member_id, lent)
VALUES (2, 2, '2026-03-10');
```

```output
Runtime error near line 40: UNIQUE constraint failed: loans.disc_id (19)
```

Nobody had to remember to check. The disc comes back first, and then the same statement works:

```sql run
BEGIN;
UPDATE loans SET returned = '2026-03-10'
  WHERE disc_id = 2 AND returned IS NULL;
INSERT INTO loans (disc_id, member_id, lent)
  VALUES (2, 2, '2026-03-10');
COMMIT;
SELECT * FROM loans WHERE disc_id = 2;
```

```output
id  disc_id  member_id  lent        returned
--  -------  ---------  ----------  ----------
2   2        2          2026-01-15  2026-02-14
5   2        3          2026-03-01  2026-03-10
7   2        2          2026-03-10
```

### The report

For each month: how many discs went out, and how many since the beginning.

```sql run
WITH per_month AS (
  SELECT substr(lent, 1, 7) AS month, count(*) AS loans
  FROM loans GROUP BY month
)
SELECT month, loans, sum(loans) OVER (ORDER BY month) AS so_far
FROM per_month;
```

```output
month    loans  so_far
-------  -----  ------
2026-01  2      2
2026-02  2      4
2026-03  2      6
```

### Asked from a program

Sooner or later a program sends the SQL, with a name that somebody typed. Here is one in Python, which has SQLite built in. You can follow it without knowing Python. The visitor didn’t type a name.

```python run
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE members (name TEXT, email TEXT)")
db.execute("INSERT INTO members VALUES ('Ines', 'ines@example.org')")
db.execute("INSERT INTO members VALUES ('Omar', 'omar@example.org')")

typed = "x' OR 'a' = 'a"

glued = "SELECT email FROM members WHERE name = '" + typed + "'"
print(glued)
print(db.execute(glued).fetchall())

safe = "SELECT email FROM members WHERE name = ?"
print(db.execute(safe, (typed,)).fetchall())
```

```output
SELECT email FROM members WHERE name = 'x' OR 'a' = 'a'
[('ines@example.org',), ('omar@example.org',)]
[]
```

The first query was built by gluing text together. The quote in the typed text closed the string, the rest became part of the SQL, and the program handed out every address. This is **SQL injection**. The second query has a `?` where the value belongs, and the value travels separately. Whatever someone types there stays a value. Every language has a way to do this, so there is never a reason to glue a value into a query.

### Practice

1. Which films has nobody ever borrowed? Think about what “a film” and “a disc” are here.
2. Show each member with the number of loans so far and the number of discs they have at home now. Members without loans should appear too.
3. The club decides that a member may have at most three discs at home. Can a `CHECK` in `loans` enforce that?
4. Rank the members by the number of days they kept their returned discs, on average, longest first.

## Quick reference

### The order you write, and the order it works

| You write | It runs as | It does |
| --- | --- | --- |
| `SELECT` | 5 | chooses and calculates columns |
| `FROM`, `JOIN` | 1 | puts the rows together |
| `WHERE` | 2 | drops rows |
| `GROUP BY` | 3 | makes piles |
| `HAVING` | 4 | drops piles |
| `ORDER BY` | 6 | sorts the answer |
| `LIMIT` | 7 | cuts it off |

### Conditions

| Write | Means |
| --- | --- |
| `a <> b` | different |
| `a BETWEEN 1 AND 5` | 1 to 5, both included |
| `a IN (1, 2)` | one of these |
| `a LIKE 'The %'` | starts with “The ” |
| `a IS NULL` | unknown or missing |
| `EXISTS (SELECT ...)` | at least one such row |

### Changing things

| Task | Statement |
| --- | --- |
| Add | `INSERT INTO t (a, b) VALUES (1, 2)` |
| Change | `UPDATE t SET a = 1 WHERE id = 7` |
| Remove rows | `DELETE FROM t WHERE id = 7` |
| Remove a table | `DROP TABLE t` |
| Add a column | `ALTER TABLE t ADD COLUMN c TEXT` |
| All or nothing | `BEGIN; ... COMMIT;` or `ROLLBACK;` |

### SQLite and PostgreSQL

| Job | SQLite | PostgreSQL |
| --- | --- | --- |
| Numbered key | `INTEGER PRIMARY KEY` | `GENERATED ALWAYS AS IDENTITY` |
| Text search, any capitals | `LIKE` | `ILIKE` |
| Today | `date('now')` | `CURRENT_DATE` |
| Year of a day | `strftime('%Y', d)` | `extract(year FROM d)` |
| Join texts of a group | `group_concat` | `string_agg` |
| NULLs in `ORDER BY` | first | last |
| Query plan | `EXPLAIN QUERY PLAN` | `EXPLAIN` |
| List the tables | `.tables` | `\dt` in `psql` |

### In the `sqlite3` program

| Type | To |
| --- | --- |
| `.schema films` | see how a table was made |
| `.read file.sql` | run a file |
| `.mode column` | line up the answers |
| `.import --csv list.csv films` | load a spreadsheet file |
| `.timer on` | show how long a query takes |
| `.quit` | leave |

## Answers

Most answers use the cinema’s three tables as they stand here, in full.

```sql setup
CREATE TABLE films (
  id INTEGER PRIMARY KEY, title TEXT, year INTEGER,
  minutes INTEGER, genre TEXT, rating REAL
);
INSERT INTO films VALUES
  (1, 'The Salt Road',   1998, 124, 'drama',     7.8),
  (2, 'Night Ferry',     2011,  97, 'thriller',  6.9),
  (3, 'Paper Moons',     2019,  88, 'comedy',    7.1),
  (4, 'The Last Signal', 2024, 131, 'thriller',  8.2),
  (5, 'Winter Bees',     2007, 102, 'drama',     NULL),
  (6, 'Two Left Shoes',  2015,  93, 'comedy',    5.4),
  (7, 'Harbour Lights',  1998, 110, 'drama',     7.1),
  (8, 'Small Thunder',   2024,  79, 'animation', NULL);

CREATE TABLE screenings (
  id INTEGER PRIMARY KEY,
  film_id INTEGER REFERENCES films(id),
  day TEXT, room TEXT, price INTEGER
);
INSERT INTO screenings VALUES
  (1, 4, '2026-03-06', 'Red',  9), (2, 2, '2026-03-07', 'Blue', 8),
  (3, 4, '2026-03-14', 'Red',  9), (4, 3, '2026-04-03', 'Blue', 7),
  (5, 1, '2026-04-10', 'Red',  8), (6, 6, '2026-04-11', 'Blue', 7),
  (7, 3, '2026-04-18', 'Blue', 7);

CREATE TABLE bookings (
  id INTEGER PRIMARY KEY,
  screening_id INTEGER REFERENCES screenings(id),
  name TEXT, seats INTEGER
);
INSERT INTO bookings VALUES
  (1, 1, 'Ines', 2), (2, 1, 'Omar', 1), (3, 2, 'Ines',  2),
  (4, 3, 'Tove', 4), (5, 3, 'Omar', 2), (6, 4, 'Ruben', 3),
  (7, 5, 'Ines', 1), (8, 5, 'Tove', 2), (9, 7, 'Omar',  5);
```

### Your first query

1. Two rows, 2019 and 2024. The film from 2011 isn’t in the list, because `>` means more than. To include it, write `>=`.
2. A table holds minutes, so you do the conversion. The database doesn’t know that you were thinking in hours.

   ```sql run
   SELECT title, year FROM films WHERE minutes > 120;
   ```

   ```output
   title            year
   ---------------  ----
   The Salt Road    1998
   The Last Signal  2024
   ```

3. It shows one column with the titles in it, under the heading `minutes`. A name after a column, without a comma, renames that column. You asked for two things and got one with the wrong label, and nothing warned you. An error would have sent you looking.
4. The values go in the order in which the table lists its columns: title, year, minutes. If you swapped year and minutes, SQLite accepted it, since both are whole numbers. No message means only that SQLite could store it, so read the row itself.

### Choosing rows

1. One film, Night Ferry. `NOT` applies to `genre = 'drama'` only, and then `AND` adds the second condition. Of the films before 2012, three are dramas, and one is left.
2. A list for the years, and one more condition. If you wrote the years with `OR`, you needed brackets.

   ```sql run
   SELECT title, year, minutes FROM films
   WHERE year IN (1998, 2024) AND minutes > 100;
   ```

   ```output
   title            year  minutes
   ---------------  ----  -------
   The Salt Road    1998  124
   The Last Signal  2024  131
   Harbour Lights   1998  110
   ```

3. Take a comedy. It is not a drama, so the second half is true, and with `OR` one true half is enough. No film can be both genres at once, so every film passes. You want `AND`, or `genre NOT IN ('comedy', 'drama')`, which reads like the sentence in your head.
4. One space means: something, a space, something, and not two spaces. The second pattern throws out The Salt Road and its friends.

   ```sql run
   SELECT title FROM films
   WHERE title LIKE '% %' AND title NOT LIKE '% % %';
   ```

   ```output
   title
   --------------
   Night Ferry
   Paper Moons
   Winter Bees
   Harbour Lights
   Small Thunder
   ```

5. It matches any name that contains 100, so also “Orange 1000 ml”. Both percent signs at the end are wildcards. To look for a real percent sign, choose an escape character: `LIKE '%100!%%' ESCAPE '!'`. The sign after `!` is then an ordinary character.

### Order, limits and sums

1. Small Thunder. Animation comes first in the alphabet, and it is the only film in that genre. After it come the comedies, the longer one first.
2. The number turns into text when you glue text to it.

   ```sql run
   SELECT title, minutes || ' min' AS length
   FROM films ORDER BY minutes LIMIT 2;
   ```

   ```output
   title          length
   -------------  ------
   Small Thunder  79 min
   Paper Moons    88 min
   ```

   Sorting uses `minutes`, the number. Sorted by the text, `102 min` would come before `79 min`, because text is compared character by character.
3. A syntax error near `ORDER`. The parts of a query have a fixed order: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`. It makes sense if you read `LIMIT` as the scissors at the very end.
4. Dividing by 10 throws the last digit away, and multiplying puts a zero in its place.

   ```sql run
   SELECT title, year / 10 * 10 AS decade
   FROM films ORDER BY decade, title;
   ```

   ```output
   title            decade
   ---------------  ------
   Harbour Lights   1990
   The Salt Road    1990
   Winter Bees      2000
   Night Ferry      2010
   Paper Moons      2010
   Two Left Shoes   2010
   Small Thunder    2020
   The Last Signal  2020
   ```

5. Rows are chosen first, then the duplicates go, then the sorting.

   ```sql run
   SELECT DISTINCT genre FROM films
   WHERE year > 2010 ORDER BY genre DESC;
   ```

   ```output
   genre
   ---------
   thriller
   comedy
   animation
   ```

### NULL, the value that isn’t there

1. Four. The two films with a 7.1 fall out because the condition is false, and the two unrated films fall out because it is unknown.
2. Say it out loud: a rating other than 7.1, or no rating at all. The second half needs its own words.

   ```sql run
   SELECT title, rating FROM films
   WHERE rating <> 7.1 OR rating IS NULL;
   ```

   ```output
   title            rating
   ---------------  ------
   The Salt Road    7.8
   Night Ferry      6.9
   The Last Signal  8.2
   Winter Bees
   Two Left Shoes   5.4
   Small Thunder
   ```

   Both databases also know `rating IS DISTINCT FROM 7.1`, which treats NULL as an ordinary value. SQLite learned it in version 3.39, so an old installation may not.
3. Winter Bees and Small Thunder. `coalesce` turned “unknown” into “zero”, and zero is below 6. Replace NULL when you show things, not when you choose them.
4. `count(*)` counts rows, so 8. `count(rating)` counts the rows where the rating is known, so 6. Every counting function skips NULL. `avg(rating)` therefore divides by 6, which is what you want here.

### Counting and groups

1. Six. Two years appear twice, 1998 and 2024, and each of them is one pile.
2. The title isn’t in the answer, because the pile has no single title. A later chapter gets the title as well.

   ```sql run
   SELECT genre, max(minutes) AS longest
   FROM films GROUP BY genre;
   ```

   ```output
   genre      longest
   ---------  -------
   animation  79
   comedy     93
   drama      124
   thriller   131
   ```

3. `count(*) > 1` is about a pile, and at the time of `WHERE` there are no piles. SQLite calls it a misuse of an aggregate. It belongs after `GROUP BY`, with `HAVING`.
4. You can group by a calculation. SQLite and PostgreSQL both let you use its new name in `GROUP BY`.

   ```sql run
   SELECT year / 10 * 10 AS decade, count(*) AS films
   FROM films GROUP BY decade ORDER BY decade;
   ```

   ```output
   decade  films
   ------  -----
   1990    2
   2000    1
   2010    3
   2020    2
   ```

5. Here it is: 6 times 100 is 600, and 600 divided by 8 is 75. With seven films it would be cut off, because whole numbers stay whole. Write `100.0` and it is right every time. The order counts too: `count(rating) / count(*) * 100` would be 0, since 6 / 8 is cut to 0 first.

### Two tables, one answer

1. 56. Each of the 8 films is put next to each of the 7 screenings. This is called a cross join. PostgreSQL insists on an `ON` and reports a syntax error, unless you write `CROSS JOIN` to say that you mean it.
2. Start at the bookings, since you want one row for each, and pick up the rest on the way.

   ```sql run
   SELECT b.name, f.title, s.day
   FROM bookings AS b
   JOIN screenings AS s ON s.id = b.screening_id
   JOIN films AS f ON f.id = s.film_id
   WHERE s.room = 'Red' ORDER BY b.id;
   ```

   ```output
   name  title            day
   ----  ---------------  ----------
   Ines  The Last Signal  2026-03-06
   Omar  The Last Signal  2026-03-06
   Tove  The Last Signal  2026-03-14
   Omar  The Last Signal  2026-03-14
   Ines  The Salt Road    2026-04-10
   Tove  The Salt Road    2026-04-10
   ```

3. The `LEFT JOIN` keeps screening 6. The sum of nothing is NULL, so `coalesce` turns it into the 0 that people expect to read.

   ```sql run
   SELECT s.id, s.day, coalesce(sum(b.seats), 0) AS seats
   FROM screenings AS s
   LEFT JOIN bookings AS b ON b.screening_id = s.id
   GROUP BY s.id, s.day ORDER BY s.id;
   ```

   ```output
   id  day         seats
   --  ----------  -----
   1   2026-03-06  3
   2   2026-03-07  2
   3   2026-03-14  6
   4   2026-04-03  3
   5   2026-04-10  3
   6   2026-04-11  0
   7   2026-04-18  5
   ```

4. The row itself is there, with NULLs where the booking would be, and `count(*)` counts rows. Count a column of the right-hand table instead: `count(b.id)` skips the NULL and gives 0.
5. Give the same table two short names. The `<` does two jobs: a screening can’t be paired with itself, and the pair 1 and 3 doesn’t come back as 3 and 1. The `WHERE` only keeps the output short. Leave it out to see the Blue room too.

   ```sql run
   SELECT a.id AS first, b.id AS second, a.room
   FROM screenings AS a
   JOIN screenings AS b ON b.room = a.room AND a.id < b.id
   WHERE a.room = 'Red';
   ```

   ```output
   first  second  room
   -----  ------  ----
   1      3       Red
   1      5       Red
   3      5       Red
   ```

### Adding, changing, deleting

1. Once the `SELECT` shows one row, and the right one, only the first line changes. If Ruben had two bookings, the name wouldn’t be enough, and you would use the `id`.

   ```sql run
   SELECT * FROM bookings WHERE name = 'Ruben' AND screening_id = 4;
   UPDATE bookings SET screening_id = 7
   WHERE name = 'Ruben' AND screening_id = 4
   RETURNING *;
   ```

   ```output
   id  screening_id  name   seats
   --  ------------  -----  -----
   6   4             Ruben  3
   id  screening_id  name   seats
   --  ------------  -----  -----
   6   7             Ruben  3
   ```

2. `DELETE` without a condition removes every row and leaves an empty table. `DROP TABLE` removes the table too, so the next `INSERT` says there is no such table.
3. Text comparison with `=` cares about capitals, so `'ines'` finds nobody. Changing zero rows isn’t an error. If you expected a change, add `RETURNING *` and look at what comes back.
4. `NOT NULL constraint failed: bookings.seats`. The column must have a value and none was given. The row wasn’t added. If one seat is a sensible guess, the table can say so with `seats INTEGER NOT NULL DEFAULT 1`.
5. The first statement turned 1 into 2, and the second found that 2 and turned it into 4. One statement looks at each row once, so do it in one:

   ```sql run
   UPDATE bookings SET seats = seats * 2 WHERE seats IN (1, 2);
   SELECT name, seats FROM bookings;
   ```

   ```output
   name   seats
   -----  -----
   Ines   4
   Omar   2
   Ines   4
   Tove   4
   Omar   4
   Ruben  3
   Ines   2
   Tove   4
   Omar   5
   ```

### Tables that refuse nonsense

1. `UNIQUE` for the address, and `NOT NULL` too if everyone must have one. `CHECK (rating BETWEEN 0 AND 10)` without `NOT NULL`, so that a missing rating passes. `NOT NULL` for the name. An empty text would still get in, and `CHECK (name <> '')` stops that.
2. Yes. Is NULL more than 0? Unknown, and `CHECK` refuses a row only when the answer is false. `WHERE` does the opposite and keeps a row only when the answer is true. It’s worth remembering that the two differ.
3. The mark is a fact about one student in one course, so it goes in the table in the middle. It may be NULL, since the course isn’t finished yet.

   ```sql run
   CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
   CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
   CREATE TABLE enrolments (
     student_id INTEGER NOT NULL REFERENCES students(id),
     course_id INTEGER NOT NULL REFERENCES courses(id),
     mark INTEGER CHECK (mark BETWEEN 0 AND 100),
     PRIMARY KEY (student_id, course_id)
   );
   ```

4. An owner with two cars can’t be stored, because the owner is the key. The column name `plates` suggests that somebody planned to put a list in it. The number plate is what identifies a car, so make that the key. The second problem is money in a `REAL` column.
5. The second Omar can’t be added, and if the first one marries and changes his name, every booking that points to him has to change too. Use a number that means nothing, `id INTEGER PRIMARY KEY`. It never has a reason to change.

### Questions inside questions

1. `LIMIT 1` would show one of the two and hide the other. Comparing with the maximum shows them all.

   ```sql run
   SELECT title, minutes FROM films
   WHERE minutes = (SELECT max(minutes) FROM films);
   ```

   ```output
   title            minutes
   ---------------  -------
   The Last Signal  131
   ```

2. The inner query needs to know which genre the outer row has. The table appears twice, so both need short names.

   ```sql run
   SELECT f.title, f.genre, f.minutes FROM films AS f
   WHERE f.minutes > (
     SELECT avg(x.minutes) FROM films AS x WHERE x.genre = f.genre
   );
   ```

   ```output
   title            genre     minutes
   ---------------  --------  -------
   The Salt Road    drama     124
   The Last Signal  thriller  131
   Two Left Shoes   comedy    93
   ```

   Small Thunder isn’t there. It is alone in its genre, and nothing is longer than itself.
3. The step gets a name that says what one row of it is.

   ```sql run
   WITH per_screening AS (
     SELECT screening_id, count(*) AS n
     FROM bookings GROUP BY screening_id
   )
   SELECT round(avg(n), 2) AS average FROM per_screening;
   ```

   ```output
   average
   -------
   1.5
   ```

4. The average number of bookings for a screening, among the screenings that have any. In the small tables of the chapter that leaves out number 5, which nobody booked. To count it as zero, start from `screenings` and use a `LEFT JOIN` with `count(b.id)`.

### Rankings and running totals

1. Two with `rank`, because both have place 1. One with `row_number`, and which of the two you get isn’t fixed. To choose on purpose, add another column to the `ORDER BY` in the window.
2. An empty `OVER ()` means that the window is all rows. Use `100.0`, or the division cuts everything down to 0.

   ```sql run
   WITH takings (day, money) AS (
     VALUES ('03-06', 27), ('03-07', 16), ('03-14', 54),
            ('04-03', 21), ('04-10', 24), ('04-18', 35)
   )
   SELECT day, money,
          round(100.0 * money / sum(money) OVER ()) AS percent
   FROM takings;
   ```

   ```output
   day    money  percent
   -----  -----  -------
   03-06  27     15.0
   03-07  16     9.0
   03-14  54     31.0
   04-03  21     12.0
   04-10  24     14.0
   04-18  35     20.0
   ```

   `WITH` can also hold a few fixed rows, as here. That is practical for trying things out.
3. No `ORDER BY` in this window. With one, the average would be a running average.

   ```sql run
   SELECT title, genre,
          round(minutes - avg(minutes) OVER (PARTITION BY genre), 1)
            AS difference
   FROM films ORDER BY genre, difference;
   ```

   ```output
   title            genre      difference
   ---------------  ---------  ----------
   Small Thunder    animation  0.0
   Paper Moons      comedy     -2.5
   Two Left Shoes   comedy     2.5
   Winter Bees      drama      -10.0
   Harbour Lights   drama      -2.0
   The Salt Road    drama      12.0
   Night Ferry      thriller   -17.0
   The Last Signal  thriller   17.0
   ```

4. The same number on every line, the total of 177. Nothing says that the total should stop at the current row.

### All of it or none of it

1. None. A transaction without a `COMMIT` never happened. The same rule bites the other way when you work for an hour, forget the `COMMIT` and go home.
2. An order with zero to four lines, or a complete one, and nothing tells you which orders are damaged. That is worse than losing the whole order, because a customer would notice a lost one.
3. In SQLite, nobody else can write all day: the database is locked. In PostgreSQL, the rows you touched are blocked and the others see yesterday’s values. Keep transactions short, and never leave one open while a person thinks.

### Making a slow query fast

1. The first is a lookup. The third is quick as well, since the index is already in order and the database can stop after ten rows. “Different from” means nearly everything, so an index saves nothing there.
2. A scan. The list is sorted by visitor, and the days are scattered all over it.

   ```sql run
   CREATE TABLE b (id INTEGER PRIMARY KEY, visitor INT, day TEXT,
                   seats INT);
   CREATE INDEX b_both ON b (visitor, day);
   EXPLAIN QUERY PLAN SELECT * FROM b WHERE day = '2024-05-01';
   EXPLAIN QUERY PLAN
   SELECT * FROM b WHERE visitor = 5 AND day = '2024-05-01';
   ```

   ```output
   QUERY PLAN
   `--SCAN b
   QUERY PLAN
   `--SEARCH b USING INDEX b_both (visitor=? AND day=?)
   ```

3. `bookings.screening_id`. The other side, `screenings.id`, is a primary key and has its index. The foreign key has none unless somebody made it.
4. Each new row means twelve extra lists to update. Find out which queries are really used, look at their plans, and keep the indexes that appear in them.

### A lending shelf, start to finish

1. In this data, none: each film was lent at least once. To test the query, add a film and a disc first. It goes from film to disc to loan, and asks for no loan at all, on any of the discs.

   ```sql run
   CREATE TABLE f (id INTEGER, title TEXT);
   CREATE TABLE d (id INTEGER, film_id INTEGER);
   CREATE TABLE l (disc_id INTEGER);
   INSERT INTO f VALUES (1, 'Night Ferry'), (2, 'Winter Bees');
   INSERT INTO d VALUES (1, 1), (2, 1), (3, 2);
   INSERT INTO l VALUES (2);
   SELECT title FROM f WHERE NOT EXISTS (
     SELECT 1 FROM d JOIN l ON l.disc_id = d.id
     WHERE d.film_id = f.id
   );
   ```

   ```output
   title
   -----------
   Winter Bees
   ```

   A `LEFT JOIN` with `IS NULL` would list Night Ferry as well, because its disc 1 was never lent.
2. Two counts from one join. The first counts loans, the second only those that are open.

   ```sql
   SELECT m.name, count(l.id) AS loans,
          count(l.id) FILTER (WHERE l.returned IS NULL) AS at_home
   FROM members AS m
   LEFT JOIN loans AS l ON l.member_id = m.id
   GROUP BY m.id, m.name;
   ```

   `WHERE l.returned IS NULL` after the joins would be wrong, since it throws away the finished loans before they are counted.
3. No. A `CHECK` sees one row at a time, and this rule needs a count of other rows. Do it in the statement that lends: insert the loan only `WHERE (SELECT count(*) FROM loans WHERE member_id = 1 AND returned IS NULL) < 3`. Databases also have triggers, small programs that run at every change. They can do it too, and they are easy to forget about.
4. First the average for each member, then the place. In the data of the chapter it is Omar with 30 days, then Ines with 8.5, then Tove with 8.

   ```sql
   WITH kept AS (
     SELECT member_id,
            avg(julianday(returned) - julianday(lent)) AS days
     FROM loans WHERE returned IS NOT NULL GROUP BY member_id
   )
   SELECT m.name, days, rank() OVER (ORDER BY days DESC) AS place
   FROM kept JOIN members AS m ON m.id = kept.member_id;
   ```
