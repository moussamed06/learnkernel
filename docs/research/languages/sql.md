# SQL

How you ask a database questions. Useful in almost every field.

Last checked: 2026-12-29

## What it is

SQL is how you ask a database for something. You describe what you want and the database works out how to get it. It is old, short and still everywhere, and most fields on this site need some of it.

**Good for:** Finding, counting and combining data that lives in tables.

**Not for:** It is not for building whole programs. You use it next to another language.

## The same small program

```sql
SELECT name, price
FROM products
WHERE price <= 3;
```

```output
tea 2
bread 3
```

Read it out loud. That is nearly all there is to it.

## Path

### Ring 3: Ask one table

Project: Ten questions about a table of films

| Stop | Verdict | Why |
| --- | --- | --- |
| [SELECT](https://sqlbolt.com/lesson/select_queries_introduction) | Learn | Which columns |
| [WHERE](https://sqlbolt.com/lesson/select_queries_with_constraints) | Learn | Which rows |
| [ORDER BY and LIMIT](https://sqlbolt.com/lesson/filtering_sorting_query_results) | Learn | The top ten |
| [NULL](https://sqlbolt.com/lesson/select_queries_with_nulls) | Learn | Unknown is not zero |

### Ring 2: Join and count

Project: A small report: sales per month

| Stop | Verdict | Why |
| --- | --- | --- |
| [JOIN](https://sqlbolt.com/lesson/select_queries_with_joins) | Learn | Two tables, one answer |
| [GROUP BY](https://sqlbolt.com/lesson/select_queries_with_aggregates) | Learn | One line per group |
| [INSERT](https://sqlbolt.com/lesson/inserting_rows) | Learn | Add rows |
| [UPDATE and DELETE](https://sqlbolt.com/lesson/updating_rows) | Learn | Write the WHERE first |

### Ring 1: Shape the data

Project: A database for a library

| Stop | Verdict | Why |
| --- | --- | --- |
| [CREATE TABLE](https://sqlbolt.com/lesson/creating_tables) | Learn | Types and rules |
| [Keys and constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) | Learn | Bad data can’t get in |
| [Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) | Learn | All of it or none of it |
| [WITH](https://www.postgresql.org/docs/current/queries-with.html) | Learn | Give a step a name |

### Ring 0: Make it quick and safe

Project: Make one slow query fast, and prove it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Indexes](https://use-the-index-luke.com/sql/anatomy) | Learn | Like the index in a book |
| [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) | Learn | See what the database plans to do |
| [Window functions](https://www.postgresql.org/docs/current/tutorial-window.html) | Learn | Running totals and rankings |
| [Views](https://www.postgresql.org/docs/current/tutorial-views.html) | Later | A saved question |

## What AI gets wrong

- Never glue user text into a query. That hole is called SQL injection ([source](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)).
- A query can run fine and still be wrong. A join that repeats rows makes your totals too big, so count the rows before and after ([source](https://www.postgresql.org/docs/current/tutorial-join.html)).

Ask today: Here is my query and my two tables. Before you say if it’s right, ask me how many rows I expect.

## How much it is used

- 58.4% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 8 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [SQLBolt](https://sqlbolt.com/). Best first hour. No account needed
- [Intro to SQL, Kaggle](https://www.kaggle.com/learn/intro-to-sql) †. About 3 hours, real data, free certificate
- [PostgreSQL for Everybody](https://www.pg4e.com/). A full university-style course
- [SQLZoo](https://sqlzoo.net/). Extra practice

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Complete SQL + Databases Bootcamp (Zero To Mastery)](https://zerotomastery.io/courses/sql-bootcamp/) | 26 hours, PostgreSQL | $199, or $25/month billed yearly | [boot.dev](https://www.boot.dev/blog/backend/best-sql-courses) |
| [Learn SQL (Boot.dev)](https://www.boot.dev/courses/learn-sql) | Best if you want backend work | $59/month or $399/year | [boot.dev](https://www.boot.dev/blog/backend/best-sql-courses) |

## Books

- [Use The Index, Luke, Markus Winand](https://use-the-index-luke.com/). Why queries are slow. Free to read
- [Learning SQL, Alan Beaulieu](https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/). A steady first book. Paid

## YouTube

- [SQL Full Course for Beginners (30 Hours) – From Zero to Hero](https://www.youtube.com/watch?v=SSKVgrwhzus), Data with Baraa. 30 hours, zero to advanced
- [SQL Tutorial - Full Database Course for Beginners](https://www.youtube.com/watch?v=HXV3zeQKqGY), freeCodeCamp.org. Classic beginner course
- [Learn PostgreSQL Tutorial - Full Course for Beginners](https://www.youtube.com/watch?v=qw--VYLpxG4), freeCodeCamp.org. PostgreSQL from freeCodeCamp

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [lerocha/chinook-database](https://github.com/lerocha/chinook-database) | A sample database to practise on | 2.7k | 2025-10-05 |
| [sqlfluff/sqlfluff](https://github.com/sqlfluff/sqlfluff) | Checks and formats your SQL | 10k | 2026-12-28 |
| [danhuss/awesome-sql](https://github.com/danhuss/awesome-sql) | A small list of tools and resources | 454 | 2026-04-25 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [sqlite/sqlite](https://github.com/sqlite/sqlite) | The easiest one to start with | 11k | 2026-12-24 |
| [postgres/postgres](https://github.com/postgres/postgres) | Our pick for real projects | 23k | 2026-12-28 |
| [dbeaver/dbeaver](https://github.com/dbeaver/dbeaver) | A window for looking at any database | 53k | 2026-12-29 |
| [duckdb/duckdb](https://github.com/duckdb/duckdb) | SQL over files on your own computer | 45k | 2026-12-28 |
| [sqlfluff/sqlfluff](https://github.com/sqlfluff/sqlfluff) | Tidies and checks your SQL | 10k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1970 | Edgar Codd describes data as related tables | [wikipedia.org](https://en.wikipedia.org/wiki/Relational_model) |
| 1974 | Two IBM researchers publish SEQUEL, later called SQL | [wikipedia.org](https://en.wikipedia.org/wiki/SQL) |
| 1979 | The first version you can buy, from the company now called Oracle | [wikipedia.org](https://en.wikipedia.org/wiki/SQL) |
| 1986 | SQL becomes an official standard | [wikipedia.org](https://en.wikipedia.org/wiki/SQL) |
| 2000 | SQLite, a database in one file, is released | [wikipedia.org](https://en.wikipedia.org/wiki/SQLite) |

## Official sources

- [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)
- [SQLite documentation](https://www.sqlite.org/docs.html). The easiest database to install

## roadmap.sh

[sql](https://roadmap.sh/sql), [postgresql-dba](https://roadmap.sh/postgresql-dba)

† The site blocks automated checks, so open this link by hand before publishing.
