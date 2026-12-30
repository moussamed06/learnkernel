# Data

You turn raw data into answers people can use.

Last checked: 2026-12-30

Everything to learn, topic by topic: [curriculum](../curriculum/data.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Answer questions from a table | Ten questions about a public dataset, in SQL |
| Ring 2 | Clean, explore and chart data | A notebook with three honest charts |
| Ring 1 | Automate it, or predict from it | A daily pipeline, or a first model with a baseline |
| Ring 0 | Make someone act on it | One page, one finding, one recommendation |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| SQL | Learn | 58.4% (languages) | The first skill in every data job |
| Python | Learn | 58.0% (languages) | For everything SQL can't do |
| pandas | Learn | - | The everyday tool for tables |
| A spreadsheet | Learn | - | Still where many answers end up |
| scikit-learn | Later | - | After you can clean and explain data |
| Power BI or Tableau | Later | - | If you want an analyst job. Check local job ads |
| DuckDB | Later | 5.7% (databases) | Fast analysis on your own computer |
| Spark and Airflow | Later | - | Data engineering only |
| R | Skip | 4.5% (languages) | Unless your university or field uses it |

## Languages

- [SQL](../languages/sql.md). First
- [Python](../languages/python.md). Second
- [R](../languages/r.md). Statistics and research
- [Bash](../languages/bash.md). Small automation

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [pandas-dev/pandas](https://github.com/pandas-dev/pandas) | Tables in Python | 51k | 2026-12-29 |
| [pola-rs/polars](https://github.com/pola-rs/polars) | Faster tables, newer | 41k | 2026-12-28 |
| [matplotlib/matplotlib](https://github.com/matplotlib/matplotlib) | Charts | 24k | 2026-12-28 |
| [mwaskom/seaborn](https://github.com/mwaskom/seaborn) | Nicer statistical charts | 14k | 2026-12-28 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | Classic machine learning | 69k | 2026-12-28 |
| [duckdb/duckdb](https://github.com/duckdb/duckdb) | A database in one file | 45k | 2026-12-28 |
| [dbt-labs/dbt](https://github.com/dbt-labs/dbt) | Organised SQL for teams | 14k | 2026-12-27 |
| [apache/airflow](https://github.com/apache/airflow) | Schedules pipelines | 48k | 2026-12-28 |
| [apache/spark](https://github.com/apache/spark) | Data too big for one machine | 45k | 2026-12-28 |
| [streamlit/streamlit](https://github.com/streamlit/streamlit) | Turn a script into a small app | 47k | 2026-12-28 |

## Free courses

- [Kaggle Learn](https://www.kaggle.com/learn) †. Best first steps. Short and practical
- [Machine Learning Crash Course, Google](https://developers.google.com/machine-learning/crash-course). Best free introduction to prediction
- [Data Engineering Zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp). Nine weeks, free, for the engineering side

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Google Data Analytics Certificate (Coursera)](https://www.coursera.org/professional-certificates/google-data-analytics) | Best for a first analyst job | $49/month | [coursera.org](https://www.coursera.org/professional-certificates/google-data-analytics) |
| [Data Engineering Certificate (DeepLearning.AI, Coursera)](https://www.coursera.org/professional-certificates/data-engineering) | Best for how data systems fit together | $49/month | [coursera.org](https://www.coursera.org/professional-certificates/data-engineering) |
| [DataCamp Premium](https://www.datacamp.com/pricing) † | Analyst, scientist and engineer tracks with exercises | $35/month list, often on sale | [codingbootcampguides.com](https://codingbootcampguides.com/paths/best-ai-engineering-courses) |
| [Machine Learning Specialization (Coursera)](https://www.coursera.org/specializations/machine-learning-introduction) | Andrew Ng, about 2 months | $49/month | [fruitpunch.ai](https://fruitpunch.ai/best/best-machine-learning-courses) |

## YouTube

- [Data Analysis with Python - Full Course for Beginners (Numpy, Pandas, Matplotlib, Seaborn)](https://www.youtube.com/watch?v=r-uOLxNrNk8), freeCodeCamp.org. Start here
- [Complete Python Pandas Data Science Tutorial! (Reading CSV/Excel files, Sorting, Filtering, Groupby)](https://www.youtube.com/watch?v=vmEHCJofslg), Keith Galli. pandas on its own
- [Machine Learning for Everybody – Full Course](https://www.youtube.com/watch?v=i_LwzRVP7bg), freeCodeCamp.org. First machine learning

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/Data-Science-For-Beginners](https://github.com/microsoft/Data-Science-For-Beginners) | 10-week course | 39k | 2026-12-19 |
| [microsoft/ML-For-Beginners](https://github.com/microsoft/ML-For-Beginners) | 12-week machine learning course | 93k | 2026-12-23 |
| [jakevdp/PythonDataScienceHandbook](https://github.com/jakevdp/PythonDataScienceHandbook) | A full free book. Last updated 2024 | 51k | 2024-06-26 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1970 | Edgar Codd publishes the relational model | [wikipedia.org](https://en.wikipedia.org/wiki/SQL) |
| 2006 | Hadoop makes huge datasets practical on ordinary machines | [wikipedia.org](https://en.wikipedia.org/wiki/Apache_Hadoop) |
| 2008 | Wes McKinney starts pandas | [wikipedia.org](https://en.wikipedia.org/wiki/Pandas_%28software%29) |
| 2014 | Apache Spark 1.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/Apache_Spark) |
| 2014 | Project Jupyter begins | [wikipedia.org](https://en.wikipedia.org/wiki/Project_Jupyter) |

## How it is adapting to AI

What the numbers say:

- AI was detected in 41.1% of merged Python pull requests on GitHub ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).
- 48% of developers trust AI when the answer is easy to check ([source](https://survey.stackoverflow.co/2026/ai)).

Our view:

- **AI helps with:** writing SQL and chart code, cleaning messy columns, suggesting things to look at.
- **Still your job:** knowing what the numbers mean. A wrong join gives a confident, wrong total and no error. Check totals against a source you trust.

## Official sources

- [pandas documentation](https://pandas.pydata.org/docs/)
- [scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html). Also a good textbook
- [dbt documentation](https://docs.getdbt.com/)

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[data-analyst](https://roadmap.sh/data-analyst), [ai-data-scientist](https://roadmap.sh/ai-data-scientist), [data-engineer](https://roadmap.sh/data-engineer), [bi-analyst](https://roadmap.sh/bi-analyst), [sql](https://roadmap.sh/sql), [python-data-analysis](https://roadmap.sh/python-data-analysis), [machine-learning](https://roadmap.sh/machine-learning)

† The site blocks automated checks, so open this link by hand before publishing.
