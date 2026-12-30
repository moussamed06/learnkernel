# Django

Build websites with accounts and a database, with most parts included.

Last checked: 2026-12-29

## What it is

Django is a Python framework for building websites. You describe your data as Python classes, write functions or classes called views that answer requests, and fill HTML templates with the results. It comes with a database layer, user logins and an admin screen already made.

**Good for:** Sites that store data and have users, such as shops, blogs, booking systems and internal tools. The ready-made admin screen saves a lot of work.

**Not for:** For a tiny service with one or two addresses, Flask is lighter. If you only need a fast JSON API, many people pick FastAPI.

**Before you start:** Know basic Python, including functions, dictionaries and classes, plus a little HTML.

## The same small program

```python
# shop/views.py
from django.http import JsonResponse

ITEMS = {"tea": 2, "cake": 4, "bread": 3}

def cheap(request):
    found = {n: p for n, p in ITEMS.items() if p <= 3}
    return JsonResponse(found)

# mysite/urls.py
from django.urls import path
from shop import views

urlpatterns = [
    path("cheap/", views.cheap),
]
```

```output
{"tea": 2, "bread": 3}
```

A view is just a function that takes a request, and urls.py decides which address reaches it.

Tested: yes, in a new project made with startproject and startapp, Django 6.1.4 on Python 3.13, asked with curl

## Path

### Ring 3: Show your first pages

Project: A page that lists your favourite books, stored in the database

| Stop | Verdict | Why |
| --- | --- | --- |
| [Projects, apps and views](https://docs.djangoproject.com/en/6.1/intro/tutorial01/) | Learn | Get your first page running |
| [URLs](https://docs.djangoproject.com/en/6.1/topics/http/urls/) | Learn | Choose which code answers each address |
| [Models](https://docs.djangoproject.com/en/6.1/intro/tutorial02/) | Learn | Describe your data as Python classes |
| [Templates](https://docs.djangoproject.com/en/6.1/intro/tutorial03/) | Learn | Put your data into HTML pages |

### Ring 2: Work with data and forms

Project: A notes app where you add, edit and delete notes

| Stop | Verdict | Why |
| --- | --- | --- |
| [Database queries](https://docs.djangoproject.com/en/6.1/topics/db/queries/) | Learn | Find, filter and save your data |
| [Migrations](https://docs.djangoproject.com/en/6.1/topics/migrations/) | Learn | Change your tables without losing data |
| [Forms](https://docs.djangoproject.com/en/6.1/intro/tutorial04/) | Learn | Take input from people and check it |
| [Admin site](https://docs.djangoproject.com/en/6.1/intro/tutorial07/) | Learn | Edit your data on a ready-made screen |
| [Static files](https://docs.djangoproject.com/en/6.1/intro/tutorial06/) | Learn | Add your styles and images |

### Ring 1: Build something real

Project: A small blog with logins, comments and tests

| Stop | Verdict | Why |
| --- | --- | --- |
| [Users and logins](https://docs.djangoproject.com/en/6.1/topics/auth/default/) | Learn | Let people sign up and sign in |
| [Testing](https://docs.djangoproject.com/en/6.1/intro/tutorial05/) | Learn | Check your app still works after changes |
| [Class-based views](https://docs.djangoproject.com/en/6.1/topics/class-based-views/) | Later | Reuse common page patterns with less code |
| [Django REST framework](https://www.django-rest-framework.org/tutorial/quickstart/) | Later | Send data to apps as an API |

### Ring 0: Get ready for work

Project: Put your blog online safely and make its slow pages faster

| Stop | Verdict | Why |
| --- | --- | --- |
| [Security](https://docs.djangoproject.com/en/6.1/topics/security/) | Learn | Know which attacks Django blocks for you |
| [Deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/) | Learn | Switch off unsafe settings before going online |
| [Query optimisation](https://docs.djangoproject.com/en/6.1/topics/db/optimization/) | Learn | Make slow pages ask the database less |
| [Background tasks](https://docs.djangoproject.com/en/6.1/topics/tasks/) | Later | Do slow work after answering the visitor |

## What AI gets wrong

- AI may write url() for addresses, which was removed in Django 4.0. Ask for path() and tell it your Django version ([source](https://docs.djangoproject.com/en/4.0/releases/4.0/)).
- AI may leave DEBUG on in settings meant for a real site, which shows private details to visitors. Ask it to check against the deployment checklist ([source](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)).
- AI may loop over records in a way that asks the database once per row. Ask whether select_related() or prefetch_related() is needed ([source](https://docs.djangoproject.com/en/6.1/topics/db/optimization/)).

Ask today: Ask it to explain what happens, step by step, between typing an address and seeing your page, using your own files.

## How much it is used

- In Stack Overflow's 2026 survey, 11.3% of 10,281 web framework answers included Django. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework.md))

## Free courses

- [Writing your first Django app, Django docs](https://docs.djangoproject.com/en/6.1/intro/tutorial01/). Official, current and builds one app step by step
- [Django web framework, MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Django). Builds a library site, explained for beginners
- [Django Girls Tutorial, Django Girls](https://tutorial.djangogirls.org/en/). Very gentle, uses the older 5.2 long-support version
- [CS50 Web Programming, Harvard](https://cs50.harvard.edu/web/). University course with projects, after basic programming

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Django for Beginners online book, Will Vincent](https://djangoforbeginners.com/) | Six small websites, updated for Django 6.1 | $49.99 | [djangoforbeginners.com](https://djangoforbeginners.com/) |
| [Developing RESTful APIs with Django REST Framework, TestDriven.io](https://testdriven.io/courses/django-rest-framework/) | For building APIs, after you know the basics | $30 | [testdriven.io](https://testdriven.io/courses/django-rest-framework/) |

## Books

- [Test-Driven Web Development with Python, Harry Percival](https://www.obeythetestinggoat.com/pages/book.html). Build a Django site while learning to test. Free
- [Django 6 By Example, Antonio Melé](https://djangobyexample.com/). Larger projects once you know the basics. Paid
- [Django for Beginners, Will Vincent](https://djangoforbeginners.com/). A first book, some chapters free to read. Paid

## YouTube

- [Django Crash Course – Python Web Framework](https://www.youtube.com/watch?v=0roB7wZMLqI), freeCodeCamp.org. A one hour first look, made with Django 5
- [Python Django Full Course for Beginners | Complete All-in-One Tutorial | 3 Hours](https://www.youtube.com/watch?v=Rp5vd34d-z4), Dave Gray. A longer beginner course, made with Django 5
- [Django Tutorial #1 - Introduction](https://www.youtube.com/watch?v=3EzKBFc9_MQ), Net Ninja. Short lessons in a series, made with Django 5
- [Django 6 Released! Tasks, Content Security Policy (CSP) support and more!](https://www.youtube.com/watch?v=Ek4aweB1GlQ), BugBytes. Shows what was new in Django 6

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [DjangoGirls/tutorial](https://github.com/DjangoGirls/tutorial) | A friendly first tutorial, built step by step | 1.6k | 2026-11-12 |
| [wsvincent/awesome-django](https://github.com/wsvincent/awesome-django) | A long list of Django packages and guides | 11k | 2026-12-20 |
| [wsvincent/djangoforbeginners](https://github.com/wsvincent/djangoforbeginners) | Code for the beginner book projects | 1.4k | 2026-10-13 |
| [django/djangoproject.com](https://github.com/django/djangoproject.com) | The real code behind the Django website | 2k | 2026-12-23 |
| [HackSoftware/Django-Styleguide](https://github.com/HackSoftware/Django-Styleguide) | Advice on organising bigger projects | 6.3k | 2025-09-25 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [django/django](https://github.com/django/django) | The Django framework itself | 90k | 2026-12-29 |
| [encode/django-rest-framework](https://github.com/encode/django-rest-framework) | The usual way to build APIs | 30k | 2026-12-26 |
| [django-commons/django-debug-toolbar](https://github.com/django-commons/django-debug-toolbar) | Shows what each page asks the database | 8.4k | 2026-12-28 |
| [pennersr/django-allauth](https://github.com/pennersr/django-allauth) | Sign in with email or other accounts | 10k | 2026-12-27 |
| [pytest-dev/pytest-django](https://github.com/pytest-dev/pytest-django) | Write Django tests with pytest | 1.6k | 2026-12-01 |
| [celery/celery](https://github.com/celery/celery) | Runs slow jobs in the background | 29k | 2026-12-26 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2003 | Two developers at a newspaper start building their sites with Python | [docs.djangoproject.com](https://docs.djangoproject.com/en/6.1/faq/general/) |
| 2005 | The newspaper company releases Django as open source | [docs.djangoproject.com](https://docs.djangoproject.com/en/6.1/faq/general/) |
| 2008 | Django 1.0, the first stable version, comes out | [djangoproject.com](https://www.djangoproject.com/weblog/2008/sep/03/1/) |
| 2014 | Django 1.7 adds built-in migrations for changing your database | [docs.djangoproject.com](https://docs.djangoproject.com/en/6.1/releases/1.7/) |
| 2017 | Django 2.0 arrives and leaves Python 2 behind | [docs.djangoproject.com](https://docs.djangoproject.com/en/6.1/releases/2.0/) |
| 2019 | Django 3.0 starts adding support for async servers | [docs.djangoproject.com](https://docs.djangoproject.com/en/6.1/releases/3.0/) |
| 2025 | Django 6.0 adds a built-in way to run background tasks | [docs.djangoproject.com](https://docs.djangoproject.com/en/6.1/releases/6.0/) |
| 2026 | Django 6.1 is released | [docs.djangoproject.com](https://docs.djangoproject.com/en/6.1/releases/6.1/) |

## Official sources

- [Django documentation](https://docs.djangoproject.com/en/6.1/). The official guide and reference
- [Django release notes](https://docs.djangoproject.com/en/6.1/releases/). What changes in each version
- [Django security](https://docs.djangoproject.com/en/6.1/topics/security/). The protections and their limits
- [Django deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/). Settings to check before going online
- [Django downloads and supported versions](https://www.djangoproject.com/download/). Which versions still get fixes
