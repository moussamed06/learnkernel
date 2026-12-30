# Laravel

Build websites and APIs in PHP with the common parts included.

Last checked: 2026-12-29

## What it is

Laravel is a PHP framework for websites and APIs. You connect an address to a piece of code, and that code sends back a page or data. It comes with tools for databases, forms, logins and testing, so you do not build them from nothing.

**Good for:** Websites with accounts, admin areas, online shops and APIs that save data. A good choice if you want one set of tools that fit together.

**Not for:** For a few plain pages, PHP alone or a site builder is enough. If your team writes Python or JavaScript, look at Django or Next.js.

**Before you start:** Know basic PHP, including arrays, functions and classes, plus a little HTML and SQL.

## The same small program

```php
<?php

use Illuminate\Support\Facades\Route;

Route::get('/cheap', function () {
    $items = ['tea' => 2, 'cake' => 4, 'bread' => 3];

    return collect($items)->filter(fn ($price) => $price <= 3);
});
```

```output
{"tea":2,"bread":3}
```

You return the filtered list from the route, and Laravel turns it into JSON for you.

Tested: yes, in a new project (Laravel 13.50.0, PHP 8.3.6), put in routes/web.php, served with php artisan serve and asked with curl

## Path

### Ring 3: Answer your first request

Project: A page that lists your favourite books from an array

| Stop | Verdict | Why |
| --- | --- | --- |
| [Installing Laravel](https://laravel.com/php/docs/13.x/installation) | Learn | Create your first project and see it run |
| [Folder structure](https://laravel.com/php/docs/13.x/structure) | Learn | Know where each kind of file belongs |
| [Routes](https://laravel.com/php/docs/13.x/routing) | Learn | Connect an address to your code |
| [Blade templates](https://laravel.com/php/docs/13.x/blade) | Learn | Fill HTML pages with your data |

### Ring 2: Forms and a database

Project: A guest book that checks and saves messages

| Stop | Verdict | Why |
| --- | --- | --- |
| [Controllers](https://laravel.com/php/docs/13.x/controllers) | Learn | Keep route files small and tidy |
| [Validation](https://laravel.com/php/docs/13.x/validation) | Learn | Check what people send before using it |
| [Migrations](https://laravel.com/php/docs/13.x/migrations) | Learn | Create and change database tables with code |
| [Eloquent models](https://laravel.com/php/docs/13.x/eloquent) | Learn | Work with database rows as PHP objects |

### Ring 1: Build something real

Project: A to-do app where each person sees only their tasks

| Stop | Verdict | Why |
| --- | --- | --- |
| [Eloquent relationships](https://laravel.com/php/docs/13.x/eloquent-relationships) | Learn | Link users, posts and comments together |
| [Starter kits and logins](https://laravel.com/php/docs/13.x/starter-kits) | Learn | Get sign up and sign in ready made |
| [Authorization](https://laravel.com/php/docs/13.x/authorization) | Learn | Decide who may see or change what |
| [Testing](https://laravel.com/php/docs/13.x/testing) | Learn | Check your app still works after changes |

### Ring 0: Get ready for work

Project: Put your app online with safe settings and logs

| Stop | Verdict | Why |
| --- | --- | --- |
| [Configuration and secrets](https://laravel.com/php/docs/13.x/configuration) | Learn | Keep passwords and keys out of your code |
| [CSRF protection](https://laravel.com/php/docs/13.x/csrf) | Learn | Stop other sites sending forms as your users |
| [Deployment](https://laravel.com/php/docs/13.x/deployment) | Learn | Run your app for real visitors |
| [Logging](https://laravel.com/php/docs/13.x/logging) | Learn | Find out what went wrong afterwards |
| [Queues](https://laravel.com/php/docs/13.x/queues) | Later | Do slow jobs after answering the visitor |
| [Caching](https://laravel.com/php/docs/13.x/cache) | Later | Save answers so pages load faster |

## What AI gets wrong

- AI may tell you to edit app/Http/Kernel.php, which new projects no longer have. Say you use Laravel 13 and ask for the setup in bootstrap/app.php ([source](https://laravel.com/docs/11.x/releases)).
- AI may call env() inside controllers, which stops working once settings are cached. Ask it to read values with config() and keep env() in config files ([source](https://laravel.com/php/docs/13.x/configuration)).
- AI may loop over records and load related data one query at a time. Ask it to eager load with with() and explain the N + 1 problem ([source](https://laravel.com/php/docs/13.x/eloquent-relationships)).

Ask today: Explain what happens, step by step, from typing this address to seeing the answer, using my route file.

## How much it is used

- In the Stack Overflow 2026 survey, 7.6% of those answering about web frameworks had used Laravel. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework))
- In the State of PHP 2026 report, Laravel was the most used framework, at 62%. ([source](https://laravel-news.com/state-of-php-2026))

## Free courses

- [Laravel From Scratch (2026 Edition), Laracasts](https://laracasts.com/series/laravel-from-scratch-2026). Free video series that builds one app step by step
- [Official Laravel documentation](https://laravel.com/php/docs/13.x/installation). Clear, complete and matches the current version
- [Learn Laravel by Building a Medium Clone, freeCodeCamp](https://www.youtube.com/watch?v=MG1kt_wiIz0). One long free project from start to finish

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Laracasts](https://laracasts.com/?modal=join-modal&) | Large video library focused on Laravel and PHP | $13 a month shown in a 50% holiday sale, $25 crossed out | [laracasts.com](https://laracasts.com/?modal=join-modal&) |
| [Laravel Daily Premium](https://laraveldaily.com/pricing) | Project based courses and short lessons | $29 a month or $129 a year | [laraveldaily.com](https://laraveldaily.com/pricing) |

## Books

- [Laravel Handbook, Flavio Copes](https://flaviocopes.com/ebooks/laravel-handbook/). Short Laravel 13 book, free with an email signup. Free
- [Laravel: Up & Running, Matt Stauffer](https://laravelupandrunning.com/). Thorough, but the third edition stops at Laravel 11. Paid

## YouTube

- [NEW Laravel 13 For Beginners: 30-Minute Crash Course](https://www.youtube.com/watch?v=0WulLe5q4Rw), Laravel Daily. Laravel 13 basics in half an hour
- [Laravel 13 Full Course for Beginners: Build a Complete App from Scratch (2026)](https://www.youtube.com/watch?v=D70yH0utUjE), code with SJM. Builds a complete Laravel 13 app
- [Full Laravel 13 Tutorial](https://www.youtube.com/watch?v=uHuZf5Bf0CA), Code With ERaufi. Long, slow Laravel 13 tutorial
- [Laravel 13 REST API Full Course | Authentication, CRUD, Pagination & Search (Beginner to Advanced)](https://www.youtube.com/watch?v=kxPHEeKbLSo), Start Coding Class. Build an API with Laravel 13

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [laravel/laravel](https://github.com/laravel/laravel) | The starting files of every new project | 86k | 2026-12-22 |
| [alexeymezenin/laravel-best-practices](https://github.com/alexeymezenin/laravel-best-practices) | Short do and do not code examples | 12k | 2025-05-10 |
| [koel/koel](https://github.com/koel/koel) | A real music streaming app to read | 17k | 2026-12-25 |
| [monicahq/monica](https://github.com/monicahq/monica) | A real app for keeping up with friends | 26k | 2026-12-23 |
| [BookStackApp/BookStack](https://github.com/BookStackApp/BookStack) | A real documentation site built with Laravel | 19k | 2026-12-27 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [laravel/framework](https://github.com/laravel/framework) | Laravel itself | 35k | 2026-12-29 |
| [livewire/livewire](https://github.com/livewire/livewire) | Pages that react, written mostly in PHP | 24k | 2026-12-21 |
| [inertiajs/inertia-laravel](https://github.com/inertiajs/inertia-laravel) | Use React, Vue or Svelte for the screens | 2.5k | 2026-12-23 |
| [laravel/sanctum](https://github.com/laravel/sanctum) | Logins for APIs and mobile apps | 3k | 2026-12-22 |
| [pestphp/pest](https://github.com/pestphp/pest) | Write tests in a short readable way | 12k | 2026-12-25 |
| [filamentphp/filament](https://github.com/filamentphp/filament) | Build admin screens quickly | 33k | 2026-12-22 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2011 | Taylor Otwell releases the first beta of Laravel | [wikipedia.org](https://en.wikipedia.org/wiki/Laravel) |
| 2013 | Laravel 4 is rebuilt from packages installed with Composer | [wikipedia.org](https://en.wikipedia.org/wiki/Laravel) |
| 2015 | Laravel 5 arrives with task scheduling and more | [wikipedia.org](https://en.wikipedia.org/wiki/Laravel) |
| 2019 | Laravel 6 starts using semantic version numbers | [laravel.com](https://laravel.com/docs/6.x/releases) |
| 2024 | Laravel 11 makes the folder structure of new projects much smaller | [laravel.com](https://laravel.com/docs/11.x/releases) |
| 2025 | Laravel 12 is released | [laravel.com](https://laravel.com/php/docs/13.x/releases) |
| 2026 | Laravel 13 is released and adds an official AI toolkit | [laravel.com](https://laravel.com/php/docs/13.x/releases) |

## Official sources

- [Laravel documentation](https://laravel.com/php/docs/13.x/installation). The official guide for version 13
- [Release notes](https://laravel.com/php/docs/13.x/releases). Versions, support dates and what is new
- [Deployment](https://laravel.com/php/docs/13.x/deployment). What a live app needs
- [Laravel on Packagist](https://packagist.org/packages/laravel/framework). The current released version
