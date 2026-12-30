# pandas

Load, clean and summarize tables of data with Python.

Last checked: 2026-12-29

## What it is

pandas is a Python library for data in rows and columns, like a spreadsheet you control with code. Its main object is the DataFrame, a table with named columns. You can filter, sort, group and join tables, and read or save files such as CSV and Excel.

**Good for:** Cleaning messy files, answering questions about data and repeating the same report without clicking through a spreadsheet.

**Not for:** For data bigger than your memory, look at Polars, DuckDB or a database. For pure math on number grids, NumPy is enough.

**Before you start:** Know basic Python: lists, dictionaries, functions and how to install a package.

## The same small program

```python
import pandas as pd

items = pd.DataFrame(
    {"name": ["tea", "cake", "bread"], "price": [2, 4, 3]}
)
cheap = items[items["price"] <= 3]
print(cheap.to_string(index=False))
```

```output
 name  price
  tea      2
bread      3
```

items["price"] <= 3 marks each row True or False, and the table keeps only the True rows.

Tested: yes, run as a script with pandas 3.1.2 on Python 3.13

## Path

### Ring 3: Open your first table

Project: Load a small CSV of your spending and filter it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Installing pandas](https://pandas.pydata.org/docs/getting_started/install.html) | Learn | Get it running on your computer |
| [Series and DataFrames](https://pandas.pydata.org/docs/getting_started/intro_tutorials/01_table_oriented.html) | Learn | The two shapes all your data takes |
| [Reading and writing files](https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html) | Learn | Bring real data in and save results |
| [Selecting and filtering](https://pandas.pydata.org/docs/getting_started/intro_tutorials/03_subset_data.html) | Learn | Get just the rows and columns needed |

### Ring 2: Ask questions of data

Project: Add columns, fill gaps and find the average per category

| Stop | Verdict | Why |
| --- | --- | --- |
| [New columns](https://pandas.pydata.org/docs/getting_started/intro_tutorials/05_add_columns.html) | Learn | Calculate from the data you have |
| [Summary statistics](https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html) | Learn | Count, average and compare groups |
| [Missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html) | Learn | Real files nearly always have gaps |
| [Sorting and reshaping](https://pandas.pydata.org/docs/getting_started/intro_tutorials/07_reshape_table_layout.html) | Learn | Turn a table into the layout needed |
| [Plotting](https://pandas.pydata.org/docs/getting_started/intro_tutorials/04_plotting.html) | Later | See the pattern in a chart |

### Ring 1: Build something real

Project: A monthly report that joins two files and groups by date

| Stop | Verdict | Why |
| --- | --- | --- |
| [Group by](https://pandas.pydata.org/docs/user_guide/groupby.html) | Learn | Split data, calculate, then combine |
| [Joining tables](https://pandas.pydata.org/docs/getting_started/intro_tutorials/08_combine_dataframes.html) | Learn | Combine files that share a column |
| [Dates and time series](https://pandas.pydata.org/docs/getting_started/intro_tutorials/09_timeseries.html) | Learn | Work with days, months and years |
| [Cleaning text](https://pandas.pydata.org/docs/getting_started/intro_tutorials/10_text_data.html) | Learn | Fix names and labels typed by people |

### Ring 0: Get ready for work

Project: Clean a large messy file into a script others can rerun

| Stop | Verdict | Why |
| --- | --- | --- |
| [Copy-on-Write](https://pandas.pydata.org/docs/user_guide/migration.html#copy-on-write-cow) | Learn | Know which table your change affects |
| [The new string type](https://pandas.pydata.org/docs/user_guide/migration.html#the-new-string-data-type) | Learn | Text columns behave differently in pandas 3 |
| [Data types](https://pandas.pydata.org/docs/user_guide/basics.html#dtypes) | Learn | Wrong types cause wrong answers |
| [Large datasets](https://pandas.pydata.org/docs/user_guide/scale.html) | Later | Use less memory when files grow |

## What AI gets wrong

- AI may change data in two steps, like df["a"][0] = 1. In pandas 3 this never updates df. Ask for one .loc step ([source](https://pandas.pydata.org/docs/whatsnew/v3.0.0.html)).
- AI may use df.append, which pandas 2.0 removed. Ask for pd.concat instead ([source](https://pandas.pydata.org/docs/whatsnew/v2.0.0.html)).
- AI may check for text columns with dtype == object. pandas 3 uses a str type by default, so ask for a check that works there ([source](https://pandas.pydata.org/docs/whatsnew/v3.0.0.html)).

Ask today: Before writing code, ask me what each column means, then explain what every line does to the number of rows.

## How much it is used

- In the 2026 Python Developers Survey, 76% of people doing data work used pandas, 13 points down from 2024. ([source](https://www.jetbrains.com/lp/python-developers-survey-2026/use-cases))
- pandas was downloaded about 715 million times from PyPI in November 2026, counting automated installs. ([source](https://osscharts.com/pypi/project/pandas/))

## Free courses

- [Getting started tutorials, pandas team](https://pandas.pydata.org/docs/getting_started/index.html). Start here, one question per lesson
- [10 minutes to pandas, pandas team](https://pandas.pydata.org/docs/user_guide/10min.html). A quick tour of the main moves
- [Pandas, Kaggle Learn](https://www.kaggle.com/learn/pandas). Short lessons with exercises in the browser

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Data Manipulation with pandas, DataCamp](https://www.datacamp.com/courses/data-manipulation-with-pandas) † | Short videos and exercises in your browser | Premium plan, $28 per month billed annually | [datacamp.com](https://www.datacamp.com/pricing) |
| [LernerPython + Data, Reuven Lerner](https://lernerpython.com/pricing/) | NumPy and pandas courses with live office hours | $50 per month, or $500 per year | [lernerpython.com](https://lernerpython.com/pricing/) |

## Books

- [Python for Data Analysis, Wes McKinney](https://wesmckinney.com/book/). By the creator of pandas, covers 2.0. Free
- [Python Data Science Handbook, Jake VanderPlas](https://jakevdp.github.io/PythonDataScienceHandbook/). Friendly pandas chapter, free to read online. Free

## YouTube

- [Learn Pandas in 30 Minutes - Python Pandas Tutorial](https://www.youtube.com/watch?v=EXIgjIBu4EU), Tech With Tim. A 30 minute first look
- [Complete Python Pandas Data Science Tutorial](https://www.youtube.com/watch?v=_BA5kFO7w44), Rishabh Mishra. A 2026 walk through the main tasks
- [Complete Python Pandas Data Science Tutorial! (2025 Updated Edition)](https://www.youtube.com/watch?v=2uvysYbKdjM), Keith Galli. Longer practice, recorded before pandas 3
- [SettingWithCopyWarning? Not in pandas 3, thanks to "copy on write"](https://www.youtube.com/watch?v=wITIN2DOXtU), Python and Pandas with Reuven Lerner. Explains the Copy-on-Write change in pandas 3

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [guipsamora/pandas_exercises](https://github.com/guipsamora/pandas_exercises) | Practice exercises on real datasets | 13k | 2025-10-17 |
| [ajcr/100-pandas-puzzles](https://github.com/ajcr/100-pandas-puzzles) | Short puzzles that test what you know | 3.1k | 2024-07-10 |
| [wesm/pydata-book](https://github.com/wesm/pydata-book) | Code and data for Python for Data Analysis | 25k | 2025-10-17 |
| [jakevdp/PythonDataScienceHandbook](https://github.com/jakevdp/PythonDataScienceHandbook) | Notebooks with pandas lessons | 51k | 2024-06-26 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [pandas-dev/pandas](https://github.com/pandas-dev/pandas) | The library itself | 51k | 2026-12-29 |
| [numpy/numpy](https://github.com/numpy/numpy) | Number arrays that pandas works with | 34k | 2026-12-29 |
| [matplotlib/matplotlib](https://github.com/matplotlib/matplotlib) | Draws the charts pandas asks for | 24k | 2026-12-28 |
| [mwaskom/seaborn](https://github.com/mwaskom/seaborn) | Good looking statistical charts from tables | 14k | 2026-12-28 |
| [apache/arrow](https://github.com/apache/arrow) | Its Python package reads Parquet files | 17k | 2026-12-28 |
| [jupyter/notebook](https://github.com/jupyter/notebook) | Explore data one step at a time | 14k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2008 | Work on pandas begins at AQR Capital Management | [pandas.pydata.org](https://pandas.pydata.org/about/) |
| 2009 | pandas becomes open source | [pandas.pydata.org](https://pandas.pydata.org/about/) |
| 2012 | The first edition of Python for Data Analysis is published | [pandas.pydata.org](https://pandas.pydata.org/about/) |
| 2015 | pandas becomes a NumFOCUS sponsored project | [pandas.pydata.org](https://pandas.pydata.org/about/) |
| 2020 | pandas 1.0.0 is released | [pandas.pydata.org](https://pandas.pydata.org/docs/whatsnew/v1.0.0.html) |
| 2023 | pandas 2.0.0 is released | [pandas.pydata.org](https://pandas.pydata.org/docs/whatsnew/v2.0.0.html) |
| 2026 | pandas 3.0 makes Copy-on-Write and a new string type standard | [pandas.pydata.org](https://pandas.pydata.org/docs/whatsnew/v3.0.0.html) |
| 2026 | pandas 3.1.2 is released | [pandas.pydata.org](https://pandas.pydata.org/) |

## Official sources

- [pandas documentation](https://pandas.pydata.org/docs/). The official guide and reference
- [pandas user guide](https://pandas.pydata.org/docs/user_guide/index.html). Each topic explained with examples
- [What's new in pandas 3.0](https://pandas.pydata.org/docs/whatsnew/v3.0.0.html). What changed from older tutorials
- [pandas migration guides](https://pandas.pydata.org/docs/user_guide/migration.html). How to update older code

† The site blocks automated checks, so open this link by hand before publishing.
