# Python for science: everything to learn

The full list for the [Python for science page](../fields/python-science.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: work like a scientist, in Python

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| Python basics | Learn | A few weeks. You don't need classes yet | variables; lists and dictionaries; loops; functions; reading files; imports | [lectures.scientific-python.org](https://lectures.scientific-python.org/intro/language/python_language.html) |
| Notebooks | Learn | Code, charts and notes in one page | Jupyter; cells; Markdown notes; restart and run all | [docs.jupyter.org](https://docs.jupyter.org/en/latest/) |
| A clean setup | Learn | One project, one environment | virtual environments; uv; conda, for packages with heavy parts; a lock file | [docs.astral.sh](https://docs.astral.sh/uv/) |
| Git | Learn | Know which version made which figure | commits; branches; GitHub; keeping big data out of Git | [swcarpentry.github.io](https://swcarpentry.github.io/git-novice/) |

## Ring 2: arrays and charts

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| NumPy arrays | Learn | Everything else stands on this | creating arrays; shape and axes; data types; indexing and slicing; masks | [numpy.org](https://numpy.org/doc/stable/user/absolute_beginners.html) |
| Whole-array thinking | Learn | Replace the loop with one line | broadcasting; vectorized maths; sums along an axis; copies and views | [numpy.org](https://numpy.org/doc/stable/user/basics.broadcasting.html) |
| Random numbers | Learn | Set the seed, so others get your numbers | default_rng; seeds; distributions; simulation | [numpy.org](https://numpy.org/doc/stable/reference/random/index.html) |
| Charts | Learn | A figure is most of the argument | Matplotlib figures and axes; labels with units; error bars; subplots; saving as PDF or SVG | [matplotlib.org](https://matplotlib.org/stable/users/explain/quick_start.html) |
| Honest colours | Learn | Rainbow maps invent edges that aren't there | perceptually uniform maps; colour blindness; diverging and sequential | [matplotlib.org](https://matplotlib.org/stable/users/explain/colors/colormaps.html) |
| Tables | Learn | When your data has named columns | pandas; reading CSV; missing values; grouping; joining | [pandas.pydata.org](https://pandas.pydata.org/docs/user_guide/index.html) |

## Ring 1: answer a real question

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| Curve fitting | Learn | The most used part of SciPy, for many labs | curve_fit; least squares; starting guesses; residuals | [docs.scipy.org](https://docs.scipy.org/doc/scipy/tutorial/optimize.html) |
| Statistics | Learn | Pick the test before you see the answer | distributions; hypothesis tests; confidence intervals; bootstrap | [docs.scipy.org](https://docs.scipy.org/doc/scipy/tutorial/stats.html) |
| Uncertainty and units | Learn | A number without either isn't a result | error propagation; significant figures; unit checking; Pint; uncertainties | [pint.readthedocs.io](https://pint.readthedocs.io/en/stable/) |
| Equations that change over time | Later | Growth, motion, reactions | solve_ivp; initial conditions; numerical integration; stiff problems | [docs.scipy.org](https://docs.scipy.org/doc/scipy/tutorial/integrate.html) |
| Linear algebra | Later | When your problem is a system of equations | solving systems; eigenvalues; decompositions; sparse matrices | [docs.scipy.org](https://docs.scipy.org/doc/scipy/tutorial/linalg.html) |
| Signals | Later | Sound, sensors, anything sampled over time | Fourier transforms; filters; sampling rate; spectra | [docs.scipy.org](https://docs.scipy.org/doc/scipy/tutorial/signal.html) |
| Interpolation | Later | Fill between points, never far beyond them | 1-D interpolation; splines; grids; extrapolation | [docs.scipy.org](https://docs.scipy.org/doc/scipy/tutorial/interpolate.html) |
| Images | Later | Microscopes, telescopes, scans | images as arrays; thresholds; segmentation; measuring objects | [scikit-image.org](https://scikit-image.org/docs/stable/user_guide/) |
| Statistical models | Later | When one simple test isn't enough | regression; mixed models; reading a results table; statsmodels | [statsmodels.org](https://www.statsmodels.org/stable/index.html) |
| Symbolic maths | Later | Algebra, done by the computer | symbols; solving; derivatives and integrals; turning a formula into code | [docs.sympy.org](https://docs.sympy.org/latest/tutorials/intro-tutorial/index.html) |
| Machine learning | Later | After the simple model, and only if it loses | scikit-learn; train and test split; cross-validation; data leakage | [scikit-learn.org](https://scikit-learn.org/stable/common_pitfalls.html) |

## Ring 0: make it trustworthy

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| Testing | Learn | Test against an answer you already know | pytest; comparing decimals; small checks; tests that run on GitHub | [learn.scientific-python.org](https://learn.scientific-python.org/development/guides/pytest/) |
| From notebook to package | Learn | When you copy a cell for the third time | modules; a project layout; docstrings; style checks; packaging | [learn.scientific-python.org](https://learn.scientific-python.org/development/) |
| Repeatable work | Learn | Someone else presses run and gets your figure | raw data stays untouched; one script per figure; a README; sharing code and data; a DOI | [book.the-turing-way.org](https://book.the-turing-way.org/reproducible-research/reproducible-research/) |
| Big data files | Later | When CSV gets slow | HDF5; NetCDF; Zarr; Parquet; labelled data with Xarray | [docs.xarray.dev](https://docs.xarray.dev/en/stable/user-guide/io.html) |
| Making it faster | Later | Measure first. It's rarely where you think | profiling; Numba; JAX; Dask; using a cluster | [numba.readthedocs.io](https://numba.readthedocs.io/en/stable/user/5minguide.html) |
| Your field's library | Later | Someone in your field already wrote it | Astropy; Biopython; RDKit; MetPy; and others | [scientific-python.org](https://scientific-python.org/) |
| AI helpers | Learn | Fast at plots. Confident about wrong statistics | asking for a plot; checking against a known answer; saying where you used it | [survey.stackoverflow.co](https://survey.stackoverflow.co/2026/ai) |
| MATLAB | Skip | Unless your lab already runs on it | translating old scripts; NumPy for MATLAB users | [numpy.org](https://numpy.org/doc/stable/user/numpy-for-matlab-users.html) |

## Where the topics come from

There is no roadmap for this one. We built it from the official guides linked in each row. The order, verdicts and explanations are ours.
