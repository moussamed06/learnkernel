# FastAPI

Build web APIs in Python, using type hints to check the data.

Last checked: 2026-12-29

## What it is

FastAPI is a Python framework for building APIs, the addresses that apps and websites ask for data. You write a normal function and put a line above it that says which web address runs it. It reads your type hints to check incoming data, and it writes an interactive documentation page for you. A separate server program, Uvicorn, runs your app.

**Good for:** APIs behind a website or phone app, and putting a Python model or script on the web.

**Not for:** If you want a whole website with an admin panel and user accounts built in, look at Django. For a very small server you may prefer Flask.

**Before you start:** Know Python functions, dictionaries and type hints, plus what a web request is.

## The same small program

```python
from fastapi import FastAPI

app = FastAPI()

prices = {"tea": 2, "cake": 4, "bread": 3}


@app.get("/cheap")
def cheap():
    return {name: p for name, p in prices.items() if p <= 3}
```

```output
{"tea":2,"bread":3}
```

The line starting with @app.get turns an ordinary function into a web address.

Tested: yes, with FastAPI 0.170.4 on Python 3.13: fastapi dev served it and a request to /cheap returned the output

## Path

### Ring 3: Answer a request

Project: An API that returns your favourite books

| Stop | Verdict | Why |
| --- | --- | --- |
| [First steps](https://fastapi.tiangolo.com/tutorial/first-steps/) | Learn | Run your first API and see its docs |
| [Python type hints](https://fastapi.tiangolo.com/python-types/) | Learn | FastAPI reads them to check your data |
| [Path parameters](https://fastapi.tiangolo.com/tutorial/path-params/) | Learn | Put a value inside the web address |
| [Query parameters](https://fastapi.tiangolo.com/tutorial/query-params/) | Learn | Filter results from the end of an address |

### Ring 2: Take in data

Project: A to-do API that adds, changes and deletes tasks

| Stop | Verdict | Why |
| --- | --- | --- |
| [Request bodies](https://fastapi.tiangolo.com/tutorial/body/) | Learn | Receive data people send, checked for you |
| [Response models](https://fastapi.tiangolo.com/tutorial/response-model/) | Learn | Control exactly what your API sends back |
| [Handling errors](https://fastapi.tiangolo.com/tutorial/handling-errors/) | Learn | Tell the caller clearly what went wrong |
| [async and def](https://fastapi.tiangolo.com/async/) | Learn | Avoid freezing your server by accident |

### Ring 1: Build a real service

Project: A notes API with a database and user logins

| Stop | Verdict | Why |
| --- | --- | --- |
| [SQL databases](https://fastapi.tiangolo.com/tutorial/sql-databases/) | Learn | Keep data after the server restarts |
| [Dependencies](https://fastapi.tiangolo.com/tutorial/dependencies/) | Learn | Share setup code between many addresses |
| [Bigger applications](https://fastapi.tiangolo.com/tutorial/bigger-applications/) | Learn | Split one file into tidy parts |
| [Logins and tokens](https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/) | Learn | Let only the right people in |
| [CORS](https://fastapi.tiangolo.com/tutorial/cors/) | Later | Needed when a web page calls your API |

### Ring 0: Get ready for work

Project: Test your notes API, put it in a container and deploy it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Testing](https://fastapi.tiangolo.com/tutorial/testing/) | Learn | Check your API still works after changes |
| [Settings and secrets](https://fastapi.tiangolo.com/advanced/settings/) | Learn | Keep passwords out of your code |
| [Docker](https://fastapi.tiangolo.com/deployment/docker/) | Learn | Run your app the same way everywhere |
| [Deployment ideas](https://fastapi.tiangolo.com/deployment/concepts/) | Learn | Know what a live server needs |
| [WebSockets](https://fastapi.tiangolo.com/advanced/websockets/) | Later | For live two-way messages, like chat |

## What AI gets wrong

- AI may write startup code with @app.on_event, which is deprecated. Ask for the current lifespan approach from the docs ([source](https://fastapi.tiangolo.com/advanced/lifespan/)).
- AI may use async def around code that waits without await, which can block the server. Ask it to use plain def there, or an async library ([source](https://fastapi.tiangolo.com/async/)).
- AI may use the old pydantic.v1 imports, which FastAPI no longer supports. Ask for Pydantic 2 code ([source](https://fastapi.tiangolo.com/release-notes/)).

Ask today: Explain what happens, line by line, when a request reaches this endpoint, then give me one change to try myself.

## How much it is used

- In the Stack Overflow 2026 survey, 18.5% of people answering the web frameworks question had used FastAPI. ([source](https://survey.stackoverflow.co/2026/technology/data.md))

## Free courses

- [Tutorial, the FastAPI team](https://fastapi.tiangolo.com/tutorial/). The official path, in small runnable steps
- [Get Started With FastAPI, Real Python](https://realpython.com/get-started-with-fastapi/). A short second explanation of the basics
- [SQLModel Tutorial, the SQLModel team](https://sqlmodel.tiangolo.com/tutorial/). Learn databases the same gentle way

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Test-Driven Development with FastAPI and Docker, TestDriven.io](https://testdriven.io/courses/tdd-fastapi/) | Build and deploy one tested service, updated April 2025 | $30 | [testdriven.io](https://testdriven.io/courses/tdd-fastapi/) |
| [Learn FastAPI, Zero To Mastery](https://zerotomastery.io/courses/learn-fastapi/) | Video course inside a monthly membership | from $25/month | [zerotomastery.io](https://zerotomastery.io/courses/learn-fastapi/) |

## Books

- [FastAPI, Bill Lubanovic](https://www.oreilly.com/library/view/fastapi/9781098135492/) †. A full book from 2023, check details against the docs. Paid

## YouTube

- [FastAPI Crash Course - Modern Python API Development](https://www.youtube.com/watch?v=8TMQcRcBnW8), Traversy Media. Start here: the whole idea in one hour
- [Python FastAPI Tutorial: Full Course for Beginners - Build a Full-Stack Web App](https://www.youtube.com/watch?v=iukOehU5aF4), Corey Schafer. Then build a full web app, step by step
- [FastAPI Full Crash Course - Python’s Fastest Web Framework](https://www.youtube.com/watch?v=rvFsGRvj9jo), NeuralNine. A second fast tour of the features
- [You're Probably Building FASTAPI Apps WRONG (Clean Architecture)](https://www.youtube.com/watch?v=H9Blu0kWdZE), Eric Roby. Later: how to organise a bigger app

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template) | A complete app to read and run | 47k | 2026-12-21 |
| [zhanymkanov/fastapi-best-practices](https://github.com/zhanymkanov/fastapi-best-practices) | Advice on organising a growing project | 18k | 2026-08-27 |
| [Kludex/fastapi-tips](https://github.com/Kludex/fastapi-tips) | Short tips on common traps | 3.7k | 2026-09-14 |
| [mjhea0/awesome-fastapi](https://github.com/mjhea0/awesome-fastapi) | A list of tools and examples | 12k | 2026-12-03 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [fastapi/fastapi](https://github.com/fastapi/fastapi) | The framework itself | 106k | 2026-12-28 |
| [pydantic/pydantic](https://github.com/pydantic/pydantic) | Checks the shape of your data | 31k | 2026-12-28 |
| [Kludex/uvicorn](https://github.com/Kludex/uvicorn) | The server that runs your app | 11k | 2026-12-23 |
| [fastapi/sqlmodel](https://github.com/fastapi/sqlmodel) | Talk to a database with Python classes | 19k | 2026-12-29 |
| [sqlalchemy/alembic](https://github.com/sqlalchemy/alembic) | Change database tables without losing data | 4.5k | 2026-12-27 |
| [pytest-dev/pytest](https://github.com/pytest-dev/pytest) | Write and run your tests | 15k | 2026-12-29 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2018 | The first version, 0.1.0, is published on PyPI | [pypi.org](https://pypi.org/pypi/fastapi/0.1.0/json) |
| 2023 | Version 0.95 starts recommending Annotated for parameters and dependencies | [fastapi.tiangolo.com](https://fastapi.tiangolo.com/release-notes/) |
| 2023 | Version 0.100.0 adds support for Pydantic 2, rewritten in Rust | [fastapi.tiangolo.com](https://fastapi.tiangolo.com/release-notes/) |
| 2024 | Version 0.111.0 adds the fastapi command for running apps | [fastapi.tiangolo.com](https://fastapi.tiangolo.com/release-notes/) |
| 2025 | Version 0.128.0 drops support for the old Pydantic 1 style | [fastapi.tiangolo.com](https://fastapi.tiangolo.com/release-notes/) |
| 2026 | Version 0.130.0 makes JSON responses with a declared model much faster | [fastapi.tiangolo.com](https://fastapi.tiangolo.com/release-notes/) |
| 2026 | Version 0.135.0 adds Server-Sent Events for streaming updates to browsers | [fastapi.tiangolo.com](https://fastapi.tiangolo.com/release-notes/) |
| 2026 | Version 0.170.0 answers HEAD requests automatically for GET routes | [fastapi.tiangolo.com](https://fastapi.tiangolo.com/release-notes/) |

## Official sources

- [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/). The official guide
- [FastAPI reference](https://fastapi.tiangolo.com/reference/). Every class and setting
- [FastAPI release notes](https://fastapi.tiangolo.com/release-notes/). What changed in each version
- [Pydantic docs](https://pydantic.dev/docs/validation/latest/get-started/). How data checking works

† The site blocks automated checks, so open this link by hand before publishing.
