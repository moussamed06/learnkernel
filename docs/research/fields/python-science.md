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
| [numpy/numpy](https://github.com/numpy/numpy) | Fast arrays that everything else builds on | 34k | 2026-12-29 |
| [scipy/scipy](https://github.com/scipy/scipy) | Fitting, statistics, equations and signals | 15k | 2026-12-28 |
| [matplotlib/matplotlib](https://github.com/matplotlib/matplotlib) | Charts you can put in a paper | 24k | 2026-12-28 |
| [pandas-dev/pandas](https://github.com/pandas-dev/pandas) | Tables with named columns | 51k | 2026-12-29 |
| [jupyterlab/jupyterlab](https://github.com/jupyterlab/jupyterlab) | Notebooks for code, charts and notes | 15k | 2026-12-23 |
| [astral-sh/uv](https://github.com/astral-sh/uv) | One tool for packages and environments | 94k | 2026-12-24 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | Standard machine learning methods | 69k | 2026-12-28 |
| [statsmodels/statsmodels](https://github.com/statsmodels/statsmodels) | Statistical models with full result tables | 12k | 2026-12-29 |
| [sympy/sympy](https://github.com/sympy/sympy) | Algebra with symbols | 15k | 2026-12-29 |
| [scikit-image/scikit-image](https://github.com/scikit-image/scikit-image) | Measure things in images | 6.7k | 2026-12-24 |
| [pydata/xarray](https://github.com/pydata/xarray) | Arrays whose dimensions have names | 4.3k | 2026-12-28 |
| [hgrecco/pint](https://github.com/hgrecco/pint) | Numbers that carry their units | 2.9k | 2026-12-13 |
| [numba/numba](https://github.com/numba/numba) | Speeds up slow loops | 11k | 2026-12-17 |
| [marimo-team/marimo](https://github.com/marimo-team/marimo) | Notebooks that rerun cells for you | 24k | 2026-12-29 |

## Free courses

- [Programming with Python, Software Carpentry](https://swcarpentry.github.io/python-novice-inflammation/). Starts from zero and uses research data
- [Plotting and Programming in Python, Software Carpentry](https://swcarpentry.github.io/python-novice-gapminder/). Gentle second lesson with tables and plots
- [Python for Scientific Computing, Aalto Scientific Computing](https://aaltoscicomp.github.io/python-for-scicomp/). Next step once you know basic Python
- [Scientific Python Lectures, community authors](https://lectures.scientific-python.org/). Covers NumPy, SciPy and Matplotlib well
- [Python Programming and Numerical Methods, Berkeley](https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/Index.html). Maths methods explained with code
- [Computational and Inferential Thinking, UC Berkeley Data 8](https://inferentialthinking.com/chapters/intro.html). Statistics taught through simulation
- [Scikit-learn course, Inria](https://inria.github.io/scikit-learn-mooc/). Honest model testing from the library team
- [Xarray Tutorial, Xarray project](https://tutorial.xarray.dev/intro.html). For climate, satellite and grid data

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Introduction to Python for Scientific Computing, Coursera](https://www.coursera.org/learn/introduction-python-scientific-computing) | Short beginner course for science | Coursera Plus, $199/year sale price seen | [coursera.org](https://www.coursera.org/learn/introduction-python-scientific-computing) |
| [Just Enough Python for Data Scientists, Talk Python](https://training.talkpython.fm/courses/just-enough-python-for-data-scientists) | Moves notebook users toward cleaner code | $29 plus tax, once | [training.talkpython.fm](https://training.talkpython.fm/courses/just-enough-python-for-data-scientists) |
| [Python Data Visualization, Talk Python](https://training.talkpython.fm/courses/python-data-visualization) | Compares the main plotting libraries | $39 plus tax, once | [training.talkpython.fm](https://training.talkpython.fm/courses/python-data-visualization) |
| [Data Scientist path, Dataquest](https://www.dataquest.io/path/data-scientist/) | Practice in the browser with projects | From $33.25/month | [dataquest.io](https://www.dataquest.io/subscribe/) |

## Books

- [Python for Data Analysis, Wes McKinney](https://wesmckinney.com/book/). NumPy and pandas from the pandas creator. Free to read
- [Python Data Science Handbook, Jake VanderPlas](https://jakevdp.github.io/PythonDataScienceHandbook/). Clear tour of the core libraries, older edition. Free to read
- [Think Stats, Allen B. Downey](https://greenteapress.com/wp/think-stats-3e/). Statistics for people who can program. Free to read
- [Research Software Engineering with Python](https://third-bit.com/py-rse/). Turn research scripts into reliable software. Free to read

## YouTube

- [Python for Beginners - Learn Coding with Python in 1 Hour](https://www.youtube.com/watch?v=kqtD5dpn9C8), Programming with Mosh. One hour of Python basics
- [Jupyter Notebook Tutorial: Introduction, Setup, and Walkthrough](https://www.youtube.com/watch?v=HW29067qVWk), Corey Schafer. How notebooks work, older screens
- [Complete Python NumPy Tutorial (Creating Arrays, Indexing, Math, Statistics, Reshaping)](https://www.youtube.com/watch?v=GB9ByFAIAH4), Keith Galli. NumPy arrays step by step
- [Matplotlib Tutorial (Part 1): Creating and Customizing Our First Plots](https://www.youtube.com/watch?v=UO98lJQ3QGI), Corey Schafer. Your first Matplotlib plots
- [Complete Python Pandas Data Science Tutorial! (2025 Updated Edition)](https://www.youtube.com/watch?v=2uvysYbKdjM), Keith Galli. pandas tables, updated edition
- [Curve Fitting in Python (2022)](https://www.youtube.com/watch?v=peBOquJ3fDo), Mr. P Solver. Fit a curve to data
- [SciPy Tutorial: For Physicists, Engineers, and Mathematicians](https://www.youtube.com/watch?v=jmX4FOUEfgU), Mr. P Solver. SciPy tour for physics and engineering
- [But what is the Fourier Transform?  A visual introduction.](https://www.youtube.com/watch?v=spUNpyF58BY), 3Blue1Brown. See what a Fourier transform does

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [scipy-lectures/scientific-python-lectures](https://github.com/scipy-lectures/scientific-python-lectures) | Source of a full free course | 3.2k | 2026-12-01 |
| [rougier/numpy-100](https://github.com/rougier/numpy-100) | One hundred NumPy exercises with answers | 15k | 2026-10-23 |
| [guipsamora/pandas_exercises](https://github.com/guipsamora/pandas_exercises) | Practice pandas on real tables | 13k | 2025-10-17 |
| [rougier/scientific-visualization-book](https://github.com/rougier/scientific-visualization-book) | Examples of better scientific charts | 12k | 2026-01-04 |
| [AllenDowney/ThinkStats](https://github.com/AllenDowney/ThinkStats) | Learn statistics by running notebooks | 1.4k | 2026-12-28 |
| [AllenDowney/ThinkDSP](https://github.com/AllenDowney/ThinkDSP) | Learn signal processing with sound | 4.7k | 2026-11-29 |
| [AllenDowney/ModSimPy](https://github.com/AllenDowney/ModSimPy) | Practice modelling physical systems | 945 | 2026-10-23 |
| [xarray-contrib/xarray-tutorial](https://github.com/xarray-contrib/xarray-tutorial) | Exercises for labelled multi-dimension data | 205 | 2026-12-15 |
| [dask/dask-tutorial](https://github.com/dask/dask-tutorial) | Exercises for data bigger than memory | 1.9k | 2025-11-04 |
| [scientific-python/cookie](https://github.com/scientific-python/cookie) | Template for a well set up package | 416 | 2026-12-21 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1991 | Guido van Rossum posted Python to USENET | [docs.python.org](https://docs.python.org/3/faq/general.html) |
| 1995 | Jim Hugunin wrote the first message on a new list about Python matrices | [nature.com](https://www.nature.com/articles/s41592-019-0686-2) |
| 2001 | A first SciPy release was announced | [nature.com](https://www.nature.com/articles/s41592-019-0686-2) |
| 2003 | Matplotlib was released | [wikipedia.org](https://en.wikipedia.org/wiki/Matplotlib) |
| 2006 | NumPy 1.0 was released | [nature.com](https://www.nature.com/articles/s41592-019-0686-2) |
| 2009 | pandas had been open sourced by the end of the year | [pandas.pydata.org](https://pandas.pydata.org/about/) |
| 2010 | scikit-learn made its first public release | [scikit-learn.org](https://scikit-learn.org/stable/about.html) |
| 2014 | Project Jupyter was born out of the IPython project | [jupyter.org](https://jupyter.org/about) |
| 2020 | The NumPy team described the library in Nature | [nature.com](https://www.nature.com/articles/s41586-020-2649-2) |
| 2024 | NumPy 2.0.0 was released, the first major release since 2006 | [numpy.org](https://numpy.org/news/) |
| 2025 | Python 3.14 officially supported running without the global lock | [docs.python.org](https://docs.python.org/3/whatsnew/3.14.html) |
| 2026 | pandas 3.0.0 was released | [pandas.pydata.org](https://pandas.pydata.org/community/blog/) |

## How it is adapting to AI

What the numbers say:

- In a survey of 868 scientists who program, AI use was highest among students and less experienced programmers ([source](https://arxiv.org/abs/2512.19644)).
- In 527 accounts from researchers, over half checked AI code by running it, and automated tests were rare ([source](https://arxiv.org/abs/2609.22049)).
- In a 2026 test, AI agents rebuilt real science software. Of the science checks the best agent answered, 16.7% were wrong ([source](https://arxiv.org/abs/2612.26678)).
- In a 2026 test of AI on science tasks, only 26% of the top-scoring model's runs were rated a success ([source](https://arxiv.org/abs/2610.32441)).
- In a 2026 survey of 1,260 social scientists, 81% had tried AI chatbots and 20% had adopted coding agents ([source](https://www.anthropic.com/research/coding-agents-social-sciences)).

Our view:

- **AI helps with:** plot code, remembering function names, turning a formula into a first draft.
- **Still your job:** units, assumptions and error bars. Wrong science code usually runs fine. Test it on a case where you already know the answer.

## Official sources

- [NumPy documentation](https://numpy.org/doc/stable/). Official guide and reference for arrays
- [SciPy user guide](https://docs.scipy.org/doc/scipy/tutorial/). Official guide to each science module
- [Matplotlib tutorials](https://matplotlib.org/stable/tutorials/index.html). Official plotting lessons
- [pandas user guide](https://pandas.pydata.org/docs/user_guide/index.html). Official guide to tables
- [Jupyter documentation](https://docs.jupyter.org/en/latest/). Official notebook help
- [Scientific Python Development Guide](https://learn.scientific-python.org/development/). How maintainers set up good projects
- [SPEC documents, Scientific Python](https://scientific-python.org/specs/). Shared rules the main libraries follow
- [NIST uncertainty guide](https://physics.nist.gov/cuu/Uncertainty/index.html). Standard way to state measurement uncertainty
- [NIST/SEMATECH Statistics Handbook](https://www.itl.nist.gov/div898/handbook/). Trusted reference for statistical methods
- [The Turing Way](https://book.the-turing-way.org/). Guide to reproducible research

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[python](https://roadmap.sh/python), [python-data-analysis](https://roadmap.sh/python-data-analysis), [ai-data-scientist](https://roadmap.sh/ai-data-scientist)

† The site blocks automated checks, so open this link by hand before publishing.
