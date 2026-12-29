# Python for science

You use Python to calculate, simulate and plot, for lab work, engineering or research.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/python-science.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Load measurements and plot them | A labelled chart from a spreadsheet |
| Ring 2 | Calculate with arrays instead of loops | The same analysis, ten times shorter |
| Ring 1 | Fit a model and state the error | A curve fit with uncertainty |
| Ring 0 | Make it repeatable | A notebook a colleague can run and get your numbers |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Python | Learn | 58.0% (languages) | The basics only. A few weeks |
| Jupyter | Learn | - | Code, charts and notes in one page |
| NumPy | Learn | - | Arrays. Everything else stands on it |
| Matplotlib | Learn | - | Charts you can publish |
| SciPy | Learn | - | Fitting, statistics, equations, signals |
| pandas | Later | - | When your data is a table, not a grid |
| SymPy | Later | - | Algebra with symbols |
| Xarray | Later | - | Climate, satellite and other many-dimension data |
| Numba or JAX | Later | - | Only when it is measurably too slow |
| MATLAB | Skip | - | Unless your lab already uses it |

## Languages

- [Python](../languages/python.md). All of it
- [R](../languages/r.md). Strong in statistics and biology
- [C](../languages/c.md). How the fast parts are written
- [Bash](../languages/bash.md). Running jobs on shared computers

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [numpy/numpy](https://github.com/numpy/numpy) | Fast arrays | 34k | 2026-12-29 |
| [scipy/scipy](https://github.com/scipy/scipy) | Science routines | 15k | 2026-12-28 |
| [matplotlib/matplotlib](https://github.com/matplotlib/matplotlib) | Charts | 24k | 2026-12-28 |
| [pandas-dev/pandas](https://github.com/pandas-dev/pandas) | Tables | 51k | 2026-12-29 |
| [sympy/sympy](https://github.com/sympy/sympy) | Symbolic maths | 15k | 2026-12-29 |
| [jupyterlab/jupyterlab](https://github.com/jupyterlab/jupyterlab) | Notebooks | 15k | 2026-12-23 |
| [scikit-image/scikit-image](https://github.com/scikit-image/scikit-image) | Image analysis | 6.7k | 2026-12-24 |
| [pydata/xarray](https://github.com/pydata/xarray) | Labelled many-dimension data | 4.3k | 2026-12-28 |
| [astropy/astropy](https://github.com/astropy/astropy) | Astronomy | 5.5k | 2026-12-28 |
| [biopython/biopython](https://github.com/biopython/biopython) | Biology | 5.3k | 2026-12-28 |
| [numba/numba](https://github.com/numba/numba) | Speeds up loops | 11k | 2026-12-17 |
| [jax-ml/jax](https://github.com/jax-ml/jax) | Arrays on graphics cards, with derivatives | 37k | 2026-12-28 |

## Free courses

- [Python for Scientific Computing, Aalto](https://aaltoscicomp.github.io/python-for-scicomp). Best free pick once you know basic Python
- [Scientific Python Lectures](https://lectures.scientific-python.org/). A full free book, beginner to expert
- [Programming with Python, Software Carpentry](https://swcarpentry.github.io/python-novice-inflammation/). Best if you've never coded. Made for researchers
- [NumPy: absolute basics](https://numpy.org/doc/stable/user/absolute_beginners.html). The official start

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Introduction to Python for Scientific Computing (Coursera)](https://www.coursera.org/learn/introduction-python-scientific-computing) | Beginner, about 9 hours | Coursera Plus, $59/month or $399/year | [aicoursesreviewed.com](https://www.aicoursesreviewed.com/best-ai-engineering-courses) |
| [Python for Research and Scientific Computing (Udemy)](https://www.udemy.com/course/python-for-stem) † | Physics-style projects. Few reviews so far | One-time price, often on sale | [udemy.com](https://www.udemy.com/course/python-for-stem) |

## YouTube

- [Complete Python NumPy Tutorial (Creating Arrays, Indexing, Math, Statistics, Reshaping)](https://www.youtube.com/watch?v=GB9ByFAIAH4), Keith Galli. NumPy
- [Python NumPy Tutorial for Beginners](https://www.youtube.com/watch?v=QUT1VHiLmmI), freeCodeCamp.org. NumPy, a second explanation
- [Python for Data Science - Course for Beginners (Learn Python, Pandas, NumPy, Matplotlib)](https://www.youtube.com/watch?v=LHBE6Q9XlzI), freeCodeCamp.org. Python and the main libraries together

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [scipy-lectures/scientific-python-lectures](https://github.com/scipy-lectures/scientific-python-lectures) | Source of the free book | 3.2k | 2026-12-01 |
| [rougier/numpy-100](https://github.com/rougier/numpy-100) | 100 exercises with answers | 15k | 2026-10-23 |
| [rougier/scientific-visualization-book](https://github.com/rougier/scientific-visualization-book) | Free book on better charts | 12k | 2026-01-04 |
| [jakevdp/PythonDataScienceHandbook](https://github.com/jakevdp/PythonDataScienceHandbook) | A full free book. Last updated 2024 | 51k | 2024-06-26 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2001 | SciPy is first released | [nature.com](https://www.nature.com/articles/s41592-019-0686-2) |
| 2003 | Matplotlib is released | [wikipedia.org](https://en.wikipedia.org/wiki/Matplotlib) |
| 2005 | NumPy is created from two older libraries | [numpy.org](https://numpy.org/about/) |
| 2014 | Project Jupyter begins | [wikipedia.org](https://en.wikipedia.org/wiki/Project_Jupyter) |
| 2020 | NumPy is described in Nature | [nature.com](https://www.nature.com/articles/s41586-020-2649-2) |

## How it is adapting to AI

What the numbers say:

- AI was detected in 41.1% of merged Python pull requests on GitHub ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).
- 48% of developers trust AI when the answer is easy to check ([source](https://survey.stackoverflow.co/2026/ai)).

Our view:

- **AI helps with:** plot code, remembering function names, turning a formula into a first draft.
- **Still your job:** units, assumptions and error bars. Wrong science code usually runs fine. Test it on a case where you already know the answer.

## Official sources

- [NumPy: learn](https://numpy.org/learn/). Tutorials picked by the project
- [SciPy user guide](https://docs.scipy.org/doc/scipy/tutorial/)
- [Matplotlib tutorials](https://matplotlib.org/stable/tutorials/index.html)
- [Jupyter](https://jupyter.org/)

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[python](https://roadmap.sh/python), [python-data-analysis](https://roadmap.sh/python-data-analysis), [ai-data-scientist](https://roadmap.sh/ai-data-scientist)

† The site blocks automated checks, so open this link by hand before publishing.
