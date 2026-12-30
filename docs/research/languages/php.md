# PHP

WordPress, Laravel and a lot of paid work nobody brags about.

Last checked: 2026-12-29

## What it is

PHP was made for one job: building web pages on a server. You put a file on a cheap server and it works. People love to joke about it, while a large part of the web quietly runs on it.

**Good for:** WordPress sites, shops, and full web apps with Laravel.

**Not for:** Pick something else for anything that isn’t a website.

## The same small program

```php
<?php
$prices = ["tea" => 2, "cake" => 4, "bread" => 3];

foreach ($prices as $name => $price) {
    if ($price <= 3) {
        echo "$name $price\n";
    }
}
```

```output
tea 2
bread 3
```

Every variable starts with a dollar sign. You stop noticing after a day.

## Path

### Ring 3: First steps

Project: A page that greets you by name

| Stop | Verdict | Why |
| --- | --- | --- |
| [Your first page](https://www.php.net/manual/en/tutorial.firstpage.php) | Learn | HTML with PHP inside |
| [Variables](https://www.php.net/manual/en/language.variables.basics.php) | Learn | They start with $ |
| [Arrays](https://www.php.net/manual/en/language.types.array.php) | Learn | Lists and lookups in one |
| [Forms](https://www.php.net/manual/en/tutorial.forms.php) | Learn | What the visitor typed |

### Ring 2: Talk to a database

Project: A guest book

| Stop | Verdict | Why |
| --- | --- | --- |
| [Functions](https://www.php.net/manual/en/functions.user-defined.php) | Learn | Work with a name |
| [PDO](https://www.php.net/manual/en/book.pdo.php) | Learn | Database access |
| [Prepared statements](https://www.php.net/manual/en/pdo.prepared-statements.php) | Learn | The safe way to use what people type |
| [Sessions](https://www.php.net/manual/en/book.session.php) | Learn | Remember who is logged in |

### Ring 1: Write it like it’s today

Project: The guest book, with logins

| Stop | Verdict | Why |
| --- | --- | --- |
| [Classes](https://www.php.net/manual/en/language.oop5.basic.php) | Learn | Data and its functions |
| [Composer](https://getcomposer.org/doc/01-basic-usage.md) | Learn | Packages |
| [PHP: The Right Way](https://phptherightway.com/) | Learn | Which old advice to ignore |
| [Password hashing](https://www.php.net/manual/en/faq.passwords.php) | Learn | Never store the real one |

### Ring 0: Use a framework

Project: A small shop in Laravel

| Stop | Verdict | Why |
| --- | --- | --- |
| [Laravel routing](https://laravel.com/docs/routing) | Learn | Which address does what |
| [Eloquent](https://laravel.com/docs/eloquent) | Learn | Tables as objects |
| [Tests](https://laravel.com/docs/testing) | Learn | Prove it works |
| [Queues](https://laravel.com/docs/queues) | Later | Slow work, later |

## What AI gets wrong

- Showing what a visitor typed without htmlspecialchars lets them put scripts on your page ([source](https://www.php.net/manual/en/tutorial.forms.php)).
- AI learned from very old PHP. If you see mysql_query, it was removed in PHP 7 ([source](https://www.php.net/manual/en/function.mysql-query.php)).

Ask today: Here is my PHP page. Pretend you’re a rude visitor. What would you type into the form? Don’t fix it yet.

## How much it is used

- 17.7% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 10 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [PHP For Beginners, Laracasts](https://laracasts.com/series/php-for-beginners-2023-edition). Best start. Nearly all of it is free
- [Laravel From Scratch (2026), Laracasts](https://laracasts.com/series/laravel-from-scratch-2026). Do this second
- [PHP track, Exercism](https://exercism.org/tracks/php). Practice with free mentoring

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Laracasts subscription](https://laracasts.com/) | The best PHP library there is | $25/month (half price in a December sale) | [onlinecourseing.com](https://onlinecourseing.com/best-laravel-courses) |

## Books

- [PHP: The Right Way](https://phptherightway.com/). Read this before old tutorials. Free to read
- [PHP & MySQL, Jon Duckett](https://phpandmysql.com/). Pictures on every page. Paid

## YouTube

- [PHP For Beginners -  Complete Laracasts Course](https://www.youtube.com/watch?v=fw5ObX8P6as), Laracasts. Complete Laracasts beginner course
- [PHP Full Course for free 🐘](https://www.youtube.com/watch?v=zZ6vybT1HQs), Bro Code. Full course from Bro Code
- [PHP For Beginners - 3+ Hour Crash Course](https://www.youtube.com/watch?v=BUCiSSyIGGU), Traversy Media. Crash course

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [laravel/laravel](https://github.com/laravel/laravel) | The Laravel starter app | 86k | 2026-12-22 |
| [ziadoz/awesome-php](https://github.com/ziadoz/awesome-php) | PHP directory | 33k | 2026-10-30 |
| [DesignPatternsPHP/DesignPatternsPHP](https://github.com/DesignPatternsPHP/DesignPatternsPHP) | Patterns with code. Quiet since early 2025 | 22k | 2025-02-03 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [laravel/laravel](https://github.com/laravel/laravel) | The framework most new projects pick | 86k | 2026-12-22 |
| [symfony/symfony](https://github.com/symfony/symfony) | Solid parts, also used by Laravel | 32k | 2026-12-28 |
| [WordPress/WordPress](https://github.com/WordPress/WordPress) | Sites people can edit themselves | 22k | 2026-12-27 |
| [composer/composer](https://github.com/composer/composer) | Packages | 30k | 2026-12-29 |
| [phpstan/phpstan](https://github.com/phpstan/phpstan) | Finds bugs without running the code | 14k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1994 | Rasmus Lerdorf writes some tools for his own home page | [php.net](https://www.php.net/manual/en/history.php.php) |
| 1998 | PHP 3 arrives, close to the PHP of today | [php.net](https://www.php.net/manual/en/history.php.php) |
| 2003 | WordPress is released | [wikipedia.org](https://en.wikipedia.org/wiki/WordPress) |
| 2011 | Laravel is released | [wikipedia.org](https://en.wikipedia.org/wiki/Laravel) |
| 2015 | PHP 7 is much faster. Version 6 never came out | [wikipedia.org](https://en.wikipedia.org/wiki/PHP) |
| 2020 | PHP 8 modernises the language | [wikipedia.org](https://en.wikipedia.org/wiki/PHP) |

## Official sources

- [PHP manual](https://www.php.net/manual/en/)
- [Laravel documentation](https://laravel.com/docs)

## roadmap.sh

[php](https://roadmap.sh/php), [laravel](https://roadmap.sh/laravel)
