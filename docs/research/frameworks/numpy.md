# NumPy

Fast math on large grids of numbers in Python.

Last checked: 2026-12-29

## What it is

NumPy is a Python library built around the array, a grid of values that usually share one type. You write one operation and it applies to the whole array, so you rarely need your own loop. Many other data and science libraries are built on it.

**Good for:** Math on many numbers at once: measurements, images, simulations and the numbers that go into machine learning.

**Not for:** For tables with named columns and mixed types, pick pandas. For small lists or plain app logic, ordinary Python is enough.

**Before you start:** Know basic Python: lists, loops, functions and how to install a package.

## The same small program

```python
import numpy as np

names = np.array(["tea", "cake", "bread"])
prices = np.array([2, 4, 3])

cheap = prices <= 3
for name, price in zip(names[cheap], prices[cheap]):
    print(name, price)
```

```output
tea 2
bread 3
```

prices <= 3 gives True or False for each price, a mask that picks items.

Tested: yes, run as a script with NumPy 2.6.0 on Python 3.13

## Path

### Ring 3: Make your first arrays

Project: Store a week of temperatures and pick out the warm days

| Stop | Verdict | Why |
| --- | --- | --- |
| [Installing NumPy](https://numpy.org/install/) | Learn | Get it running on your computer |
| [Creating arrays](https://numpy.org/doc/stable/user/basics.creation.html) | Learn | Every NumPy program starts with one |
| [Shape, size and type](https://numpy.org/doc/stable/user/absolute_beginners.html) | Learn | Know what is inside your array |
| [Indexing and slicing](https://numpy.org/doc/stable/user/basics.indexing.html) | Learn | Take out the values you want |

### Ring 2: Work without loops

Project: Turn a table of exam scores into averages per student and per test

| Stop | Verdict | Why |
| --- | --- | --- |
| [Math on whole arrays](https://numpy.org/doc/stable/user/quickstart.html#basic-operations) | Learn | Calculate without writing loops |
| [Boolean masks](https://numpy.org/doc/stable/user/basics.indexing.html#boolean-array-indexing) | Learn | Filter values with a condition |
| [Broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html) | Learn | Combine arrays that have different shapes |
| [Reshaping and stacking](https://numpy.org/doc/stable/user/quickstart.html#shape-manipulation) | Learn | Rearrange data to fit the next step |

### Ring 1: Build something real

Project: Load a small grayscale image as numbers, then brighten and crop it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Copies and views](https://numpy.org/doc/stable/user/basics.copies.html) | Learn | Avoid changing data you meant to keep |
| [Statistics](https://numpy.org/doc/stable/reference/routines.statistics.html) | Learn | Averages, medians and spread |
| [Random numbers](https://numpy.org/doc/stable/reference/random/index.html) | Learn | Make test data and repeatable experiments |
| [Saving and loading data](https://numpy.org/doc/stable/user/how-to-io.html) | Learn | Keep results and read files |

### Ring 0: Get ready for work

Project: Speed up a slow loop, test it, and add type hints

| Stop | Verdict | Why |
| --- | --- | --- |
| [Data types and precision](https://numpy.org/doc/stable/user/basics.types.html) | Learn | Catch overflow and rounding surprises |
| [Universal functions](https://numpy.org/doc/stable/user/basics.ufuncs.html) | Learn | Understand why array math is fast |
| [Testing array code](https://numpy.org/doc/stable/reference/routines.testing.html) | Learn | Compare decimal results the safe way |
| [NumPy 2 changes](https://numpy.org/doc/stable/numpy_2_0_migration_guide.html) | Learn | Read and fix older code |
| [Linear algebra](https://numpy.org/doc/stable/reference/routines.linalg.html) | Later | Needed for graphics, science and machine learning |

## What AI gets wrong

- AI may write old names like np.float_ or np.NaN, which NumPy 2 removed. Ask for np.float64 and np.nan ([source](https://numpy.org/doc/stable/numpy_2_0_migration_guide.html)).
- AI may use older random calls such as np.random.rand. For new code, ask for a generator made with np.random.default_rng() ([source](https://numpy.org/doc/stable/reference/random/index.html)).
- AI may write np.array(x, copy=False), which behaves differently since NumPy 2. Ask for np.asarray(x) ([source](https://numpy.org/doc/stable/numpy_2_0_migration_guide.html)).

Ask today: Show me the shape of every array in this code, one line at a time, then give me a small exercise on the step I find hardest.

## How much it is used

- In the 2024 Python Developers Survey, 75% of those doing data work used NumPy. ([source](https://lp.jetbrains.com/python-developers-survey-2024/))
- NumPy was downloaded about 1.15 billion times from PyPI in November 2026, counting automated installs. ([source](https://osscharts.com/pypi/project/numpy/))

## Free courses

- [NumPy: the absolute basics for beginners, NumPy team](https://numpy.org/doc/stable/user/absolute_beginners.html). Start here, clear and official
- [NumPy quickstart, NumPy team](https://numpy.org/doc/stable/user/quickstart.html). A fast tour once you know the basics
- [Python NumPy Tutorial, Stanford CS231n](https://cs231n.github.io/python-numpy-tutorial/). Short university notes with many examples
- [Scientific Python Lectures, community](https://lectures.scientific-python.org/intro/numpy/index.html). Lessons with exercises, aimed at science

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Introduction to NumPy, DataCamp](https://www.datacamp.com/courses/introduction-to-numpy) † | Short videos and exercises in your browser | Premium plan, $28 per month billed annually | [datacamp.com](https://www.datacamp.com/pricing) |
| [LernerPython + Data, Reuven Lerner](https://lernerpython.com/pricing/) | NumPy and pandas courses with live office hours | $50 per month, or $500 per year | [lernerpython.com](https://lernerpython.com/pricing/) |

## Books

- [From Python to NumPy, Nicolas Rougier](https://www.labri.fr/perso/nrougier/from-python-to-numpy/). Teaches array thinking, written in 2017. Free
- [Python Data Science Handbook, Jake VanderPlas](https://jakevdp.github.io/PythonDataScienceHandbook/). Friendly NumPy chapter, free to read online. Free
- [Python for Data Analysis, Wes McKinney](https://wesmckinney.com/book/). NumPy basics beside real data work. Free

## YouTube

- [Learn NumPy in 1 hour! 🔢](https://www.youtube.com/watch?v=VXU4LSAQDSc), Bro Code. One hour of basics at an easy pace
- [Learn NumPy in 40 Minutes - Python NumPy Tutorial](https://www.youtube.com/watch?v=zI5ducyfyNc), Tech With Tim. A 40 minute tour with clear examples
- [Learn NumPy in 1 Hour (Beginner Tutorial)](https://www.youtube.com/watch?v=8h46xOkWVtI), Indently. A second one hour explanation

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [rougier/numpy-100](https://github.com/rougier/numpy-100) | One hundred practice exercises with answers | 15k | 2026-10-23 |
| [rougier/from-python-to-numpy](https://github.com/rougier/from-python-to-numpy) | Learn to think in arrays, with examples | 2.2k | 2025-05-06 |
| [scipy-lectures/scientific-python-lectures](https://github.com/scipy-lectures/scientific-python-lectures) | Lessons on the whole science toolkit | 3.2k | 2026-12-01 |
| [jakevdp/PythonDataScienceHandbook](https://github.com/jakevdp/PythonDataScienceHandbook) | Notebooks that show NumPy in use | 51k | 2024-06-26 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [numpy/numpy](https://github.com/numpy/numpy) | The library itself | 34k | 2026-12-29 |
| [scipy/scipy](https://github.com/scipy/scipy) | Science tools built on NumPy arrays | 15k | 2026-12-28 |
| [matplotlib/matplotlib](https://github.com/matplotlib/matplotlib) | Draw charts from your arrays | 24k | 2026-12-28 |
| [pandas-dev/pandas](https://github.com/pandas-dev/pandas) | Tables with names for rows and columns | 51k | 2026-12-29 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | Classic machine learning on arrays | 69k | 2026-12-28 |
| [numba/numba](https://github.com/numba/numba) | Compiles number loops to run faster | 11k | 2026-12-17 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1995 | Jim Hugunin and others write Numeric, the library NumPy grew from | [scipy.github.io](https://scipy.github.io/old-wiki/pages/History_of_SciPy) |
| 2005 | NumPy is created, building on Numeric and Numarray | [numpy.org](https://numpy.org/about/) |
| 2006 | NumPy 1.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/NumPy) |
| 2020 | The journal Nature publishes a paper about NumPy | [numpy.org](https://numpy.org/news/) |
| 2024 | NumPy 2.0 arrives, the first major release since 2006 | [numpy.org](https://numpy.org/news/) |
| 2026 | NumPy 2.6.0 is released | [numpy.org](https://numpy.org/news/) |

## Official sources

- [NumPy documentation](https://numpy.org/doc/stable/). The official guide and reference
- [NumPy news](https://numpy.org/news/). See new releases and what changed
- [NumPy 2.0 migration guide](https://numpy.org/doc/stable/numpy_2_0_migration_guide.html). What changed from older code
- [NumPy learn page](https://numpy.org/learn/). More tutorials picked by the project

† The site blocks automated checks, so open this link by hand before publishing.
