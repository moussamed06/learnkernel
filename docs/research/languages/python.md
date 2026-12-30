# Python

The gentlest first language, and the default for AI and data.

Last checked: 2026-12-29

## What it is

Python is a general language that reads almost like plain English. You write a line, run it, and see what happens. It is slower than C or Go when the work is heavy, so the heavy parts are usually written in those and called from Python.

**Good for:** Data, AI, small tools that save you an hour, and the server side of websites.

**Not for:** Pick something else for things inside a web page (JavaScript), phone apps (Swift, Kotlin) or big 3D games (C#, C++).

## The same small program

```python
prices = {"tea": 2, "cake": 4, "bread": 3}

for name, price in prices.items():
    if price <= 3:
        print(name, price)
```

```output
tea 2
bread 3
```

The spaces matter. Everything pushed to the right belongs to the line above it.

## Path

### Ring 3: Say something to the computer

Project: A quiz that keeps score

| Stop | Verdict | Why |
| --- | --- | --- |
| [Variables and text](https://docs.python.org/3/tutorial/introduction.html) | Learn | Names for things you want to keep |
| [if, for and while](https://docs.python.org/3/tutorial/controlflow.html) | Learn | Choosing and repeating |
| [Input](https://docs.python.org/3/library/functions.html#input) | Learn | Ask the person a question |
| [Reading an error](https://docs.python.org/3/tutorial/errors.html) | Learn | The last line tells you the most |

### Ring 2: Hold more than one thing

Project: A script that sorts your downloads folder

| Stop | Verdict | Why |
| --- | --- | --- |
| [Lists and dictionaries](https://docs.python.org/3/tutorial/datastructures.html) | Learn | You will use these every day |
| [Functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions) | Learn | Give a piece of work a name |
| [Files](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files) | Learn | Read them, write them, close them |
| [Modules](https://docs.python.org/3/tutorial/modules.html) | Learn | Use code someone already wrote |

### Ring 1: Build with other people’s work

Project: A page that shows today’s weather from a free API

| Stop | Verdict | Why |
| --- | --- | --- |
| [Virtual environments and pip](https://docs.python.org/3/tutorial/venv.html) | Learn | One box of packages per project |
| [Classes](https://docs.python.org/3/tutorial/classes.html) | Learn | Data and the functions that belong to it |
| [Tests with pytest](https://docs.pytest.org/en/stable/getting-started.html) | Learn | Find out you broke it before others do |
| [Type hints](https://docs.python.org/3/library/typing.html) | Learn | Notes that tools can check |

### Ring 0: Make it last

Project: A small tool that a friend can install

| Stop | Verdict | Why |
| --- | --- | --- |
| [Packaging](https://packaging.python.org/en/latest/tutorials/packaging-projects/) | Learn | So others can install it |
| [Logging](https://docs.python.org/3/howto/logging.html) | Learn | Know what happened while you slept |
| [asyncio](https://docs.python.org/3/library/asyncio.html) | Later | Many slow waits at once |
| [Profiling](https://docs.python.org/3/library/profile.html) | Later | Measure before you make it faster |

## What AI gets wrong

- A list used as a default value is shared between calls. AI repeats this one because so much old code has it ([source](https://docs.python.org/3/tutorial/controlflow.html)).
- Suggested packages sometimes don’t exist, and someone may have registered the made-up name. Look each one up before you install it ([source](https://en.wikipedia.org/wiki/Slopsquatting)).

Ask today: Here is my Python script. Don’t fix it. Tell me which line you’d worry about first, and ask me one question about it.

## How much it is used

- 58.0% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 1 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [CS50P, Harvard](https://cs50.harvard.edu/python/). Best overall. 10 weeks, real problem sets, free certificate
- [Python for Everybody](https://www.py4e.com/). Slowest and gentlest pace
- [Python Programming MOOC, Helsinki](https://programming-26.mooc.fi/). The most exercises
- [Automate the Boring Stuff](https://automatetheboringstuff.com/). Free book. Best if you want useful scripts fast

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [100 Days of Code (Udemy)](https://www.udemy.com/course/100-days-of-code/) † | 100 projects on video | One-time price, often on sale | [coddy.tech](https://coddy.tech/vs/best-python-courses) |
| [Learn Python 3 (Codecademy)](https://www.codecademy.com/learn/learn-python-3) † | Guided practice in the browser | Plus from $14.99/month, billed yearly | [novnyx.com](https://novnyx.com/blog/best-websites-to-learn-python) |
| [Data Analyst in Python (DataCamp)](https://www.datacamp.com/tracks/data-analyst-with-python) † | Only if you're aiming at data work | $35/month list price | [codingbootcampguides.com](https://codingbootcampguides.com/paths/best-python-courses/) |

## Books

- [Automate the Boring Stuff, Al Sweigart](https://automatetheboringstuff.com/). Useful scripts from chapter one. Free to read
- [Think Python, Allen Downey](https://greenteapress.com/wp/think-python-3rd-edition/). Slow, careful and short. Free to read
- [Fluent Python, Luciano Ramalho](https://www.fluentpython.com/). For your second year, not your first. Paid

## YouTube

- [Learn Python – Interactive Course 2026](https://www.youtube.com/watch?v=kLZgQWjnUz0), freeCodeCamp.org. Published September 2026. Three small projects
- [Python Full Course for Beginners (13 Hours) – From Zero to Hero](https://www.youtube.com/watch?v=Rq5gJVxz55Q), Data with Baraa. 13 hours, published February 2026
- [Harvard CS50’s Introduction to Programming with Python – Full University Course](https://www.youtube.com/watch?v=nLRL_NcnK-4), freeCodeCamp.org. Harvard's CS50P lectures in one video

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [Asabeneh/30-Days-Of-Python](https://github.com/Asabeneh/30-Days-Of-Python) | A day-by-day beginner course | 81k | 2026-09-30 |
| [trekhleb/learn-python](https://github.com/trekhleb/learn-python) | Short, runnable examples by topic | 19k | 2026-04-06 |
| [practical-tutorials/project-based-learning](https://github.com/practical-tutorials/project-based-learning) | Project ideas once you know the basics | 293k | 2026-12-28 |
| [vinta/awesome-python](https://github.com/vinta/awesome-python) | Library directory, for later | 342k | 2026-12-23 |
| [TheAlgorithms/Python](https://github.com/TheAlgorithms/Python) | Readable classic algorithms | 227k | 2026-12-22 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [django/django](https://github.com/django/django) | Whole websites, with a lot decided for you | 90k | 2026-12-29 |
| [fastapi/fastapi](https://github.com/fastapi/fastapi) | Small, quick web APIs | 106k | 2026-12-28 |
| [pallets/flask](https://github.com/pallets/flask) | The smallest way to put Python on the web | 74k | 2026-10-30 |
| [numpy/numpy](https://github.com/numpy/numpy) | Fast arrays of numbers | 34k | 2026-12-29 |
| [pandas-dev/pandas](https://github.com/pandas-dev/pandas) | Tables, like a spreadsheet you can program | 51k | 2026-12-29 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | Building and training neural networks | 107k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1989 | Guido van Rossum starts writing it over Christmas | [wikipedia.org](https://en.wikipedia.org/wiki/History_of_Python) |
| 1991 | The first public version comes out | [wikipedia.org](https://en.wikipedia.org/wiki/History_of_Python) |
| 2000 | Python 2.0 adds list comprehensions | [wikipedia.org](https://en.wikipedia.org/wiki/History_of_Python) |
| 2008 | Python 3.0 breaks old code on purpose, to fix old mistakes | [wikipedia.org](https://en.wikipedia.org/wiki/History_of_Python) |
| 2018 | Van Rossum steps down as the one who decides | [wikipedia.org](https://en.wikipedia.org/wiki/Guido_van_Rossum) |
| 2020 | Python 2 reaches its end | [python.org](https://www.python.org/doc/sunset-python-2/) |

## Official sources

- [Official tutorial](https://docs.python.org/3/tutorial/). Better as a second read than a first
- [Python downloads](https://www.python.org/downloads/)

## roadmap.sh

[python](https://roadmap.sh/python)

† The site blocks automated checks, so open this link by hand before publishing.
