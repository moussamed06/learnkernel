# Flask

Build small websites and APIs in Python, adding parts as needed.

Last checked: 2026-12-29

## What it is

Flask is a small Python framework for websites and APIs. You write a function and attach an address to it, and whatever the function returns is sent back. It includes templates, but you choose your own database and login tools.

**Good for:** Small sites, APIs, and putting a Python script or model behind a web address. It is also a clear way to see how web servers work.

**Not for:** If you want logins, an admin screen and a database layer included, pick Django. For an API built around type hints, many people pick FastAPI.

**Before you start:** Know basic Python, including functions and dictionaries, plus a little HTML.

## The same small program

```python
from flask import Flask

app = Flask(__name__)
ITEMS = {"tea": 2, "cake": 4, "bread": 3}

@app.get("/cheap")
def cheap():
    return {n: p for n, p in ITEMS.items() if p <= 3}
```

```output
{"bread":3,"tea":2}
```

The line above the function connects an address to it, and a returned dictionary is sent as JSON.

Tested: yes, started with flask run and asked with curl, Flask 3.1.3 on Python 3.13

## Path

### Ring 3: Answer your first request

Project: A page that greets you by the name in the address

| Stop | Verdict | Why |
| --- | --- | --- |
| [Installing in a virtual environment](https://flask.palletsprojects.com/en/stable/installation/) | Learn | Keep each project and its packages separate |
| [Routes](https://flask.palletsprojects.com/en/stable/quickstart/#routing) | Learn | Connect an address to your function |
| [Templates](https://flask.palletsprojects.com/en/stable/quickstart/#rendering-templates) | Learn | Fill HTML pages with your data |
| [Forms and request data](https://flask.palletsprojects.com/en/stable/quickstart/#accessing-request-data) | Learn | Read what people send you |

### Ring 2: Pages, forms and a database

Project: A guest book that saves messages

| Stop | Verdict | Why |
| --- | --- | --- |
| [Application factory](https://flask.palletsprojects.com/en/stable/tutorial/factory/) | Learn | Set up your app so it can grow |
| [Database with SQLite](https://flask.palletsprojects.com/en/stable/tutorial/database/) | Learn | Save data that stays after restarting |
| [Blueprints and views](https://flask.palletsprojects.com/en/stable/tutorial/views/) | Learn | Split a bigger app into parts |
| [Error handling](https://flask.palletsprojects.com/en/stable/errorhandling/) | Learn | Show a helpful page when things fail |

### Ring 1: Build something real

Project: A to-do app with accounts and tests

| Stop | Verdict | Why |
| --- | --- | --- |
| [Flask-SQLAlchemy](https://flask-sqlalchemy.palletsprojects.com/en/stable/quickstart/) | Learn | Work with database rows as Python objects |
| [Database migrations](https://flask-migrate.readthedocs.io/en/latest/) | Learn | Change your tables without losing data |
| [Logins with Flask-Login](https://flask-login.readthedocs.io/en/latest/) | Learn | Remember who is signed in |
| [Testing](https://flask.palletsprojects.com/en/stable/testing/) | Learn | Check your app still works after changes |

### Ring 0: Get ready for work

Project: Put your app online with safe settings and logs

| Stop | Verdict | Why |
| --- | --- | --- |
| [Configuration and secrets](https://flask.palletsprojects.com/en/stable/config/) | Learn | Keep passwords and keys out of your code |
| [Web security](https://flask.palletsprojects.com/en/stable/web-security/) | Learn | Know the common attacks and how to stop them |
| [Deploying](https://flask.palletsprojects.com/en/stable/deploying/) | Learn | Run your app for real visitors |
| [Logging](https://flask.palletsprojects.com/en/stable/logging/) | Later | Find out what went wrong afterwards |
| [Background tasks with Celery](https://flask.palletsprojects.com/en/stable/patterns/celery/) | Later | Do slow work after answering the visitor |

## What AI gets wrong

- AI may use before_first_request, which was removed in Flask 2.3. Ask for setup code that runs when the app is created ([source](https://flask.palletsprojects.com/en/stable/changes/)).
- AI may tell you to run your live site with debug mode or app.run(). Ask how to run it with a production server instead ([source](https://flask.palletsprojects.com/en/stable/deploying/)).

Ask today: Ask it to explain what each line of your smallest app does, then change one line and predict the result.

## How much it is used

- In Stack Overflow's 2026 survey, 12.5% of 10,281 web framework answers included Flask. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework.md))

## Free courses

- [Flask Tutorial, Pallets](https://flask.palletsprojects.com/en/stable/tutorial/layout/). Official, builds a blog with a database and logins
- [The Flask Mega-Tutorial, Miguel Grinberg](https://blog.miguelgrinberg.com/post/the-flask-mega-tutorial-part-i-hello-world). Long, careful course, 2024 edition, free to read
- [CS50x Week 9: Flask, Harvard](https://cs50.harvard.edu/x/weeks/9/). One clear lecture with notes and code

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Developing Web Applications with Python and Flask, TestDriven.io](https://testdriven.io/courses/learn-flask/) | A full app with tests, last updated 2024 | $40 | [testdriven.io](https://testdriven.io/courses/learn-flask/) |
| [Test-Driven Development with Python, Flask, and Docker, TestDriven.io](https://testdriven.io/courses/tdd-flask/) | For later, last updated in 2023 | $30 | [testdriven.io](https://testdriven.io/courses/tdd-flask/) |

## Books

- [The Flask Mega-Tutorial, Miguel Grinberg](https://leanpub.com/flask-mega-tutorial). The popular tutorial in book form. Paid
- [Flask Web Development, Miguel Grinberg](https://www.oreilly.com/library/view/flask-web-development/9781491991725/) †. Thorough, but from 2018, so check newer docs. Paid

## YouTube

- [CS50x - Lecture 9 - Flask](https://www.youtube.com/watch?v=am7POvSZ4GE), CS50. A university lecture that explains the ideas
- [First Flask Project - Flask Tutorial Series #1](https://www.youtube.com/watch?v=o3bCVqF9gI0), NeuralNine. A short first project to copy along
- [Flask Full Course: Build Stunning Web Apps Fast | Python Flask Tutorial](https://www.youtube.com/watch?v=45P3xQPaYxc), Code with Josh. Build a whole small app, made in 2024
- [Full Flask Course For Python - From Basics To Deployment](https://www.youtube.com/watch?v=oQ5UfJqW5Jo), NeuralNine. A longer course that ends with putting it online

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [miguelgrinberg/microblog](https://github.com/miguelgrinberg/microblog) | Code for the Mega-Tutorial, step by step | 4.8k | 2025-04-06 |
| [mjhea0/flaskr-tdd](https://github.com/mjhea0/flaskr-tdd) | Build a small blog while writing tests | 2.3k | 2026-04-13 |
| [humiaozuzu/awesome-flask](https://github.com/humiaozuzu/awesome-flask) | A list of Flask tools and resources | 13k | 2026-08-17 |
| [miguelgrinberg/flasky](https://github.com/miguelgrinberg/flasky) | Code for the Flask Web Development book | 8.7k | 2025-04-06 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [pallets/flask](https://github.com/pallets/flask) | The Flask framework itself | 74k | 2026-10-30 |
| [pallets-eco/flask-sqlalchemy](https://github.com/pallets-eco/flask-sqlalchemy) | Connects your app to a database | 4.3k | 2026-05-18 |
| [miguelgrinberg/Flask-Migrate](https://github.com/miguelgrinberg/Flask-Migrate) | Changes database tables safely | 2.4k | 2026-08-29 |
| [pallets-eco/flask-wtf](https://github.com/pallets-eco/flask-wtf) | Forms with checks and protection | 1.5k | 2026-12-01 |
| [maxcountryman/flask-login](https://github.com/maxcountryman/flask-login) | Keeps track of signed-in users | 3.7k | 2026-11-13 |
| [benoitc/gunicorn](https://github.com/benoitc/gunicorn) | A server often used to run it online | 11k | 2026-11-12 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2010 | Flask 0.1, the first public preview, comes out | [flask.palletsprojects.com](https://flask.palletsprojects.com/en/stable/changes/) |
| 2016 | Flask 0.11 adds the flask command for running your app | [flask.palletsprojects.com](https://flask.palletsprojects.com/en/stable/changes/) |
| 2018 | Flask 1.0 is released | [flask.palletsprojects.com](https://flask.palletsprojects.com/en/stable/changes/) |
| 2021 | Flask 2.0 drops Python 2 | [flask.palletsprojects.com](https://flask.palletsprojects.com/en/stable/changes/) |
| 2023 | Flask 3.0 removes old deprecated code | [flask.palletsprojects.com](https://flask.palletsprojects.com/en/stable/changes/) |
| 2024 | Flask 3.1 is released | [flask.palletsprojects.com](https://flask.palletsprojects.com/en/stable/changes/) |
| 2026 | Flask 3.1.3 fixes a security problem with sessions | [flask.palletsprojects.com](https://flask.palletsprojects.com/en/stable/changes/) |

## Official sources

- [Flask documentation](https://flask.palletsprojects.com/en/stable/). The official guide and reference
- [Flask changes](https://flask.palletsprojects.com/en/stable/changes/). What changes in each version
- [Flask security considerations](https://flask.palletsprojects.com/en/stable/web-security/). Common attacks and what to set
- [Jinja documentation](https://jinja.palletsprojects.com/en/stable/). The template language Flask uses
- [Werkzeug documentation](https://werkzeug.palletsprojects.com/en/stable/). The request and server layer underneath

† The site blocks automated checks, so open this link by hand before publishing.
