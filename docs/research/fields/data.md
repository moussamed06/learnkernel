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
| [numpy/numpy](https://github.com/numpy/numpy) | Number arrays under most Python data tools | 34k | 2026-12-29 |
| [duckdb/duckdb](https://github.com/duckdb/duckdb) | A SQL database that runs inside your program | 45k | 2026-12-28 |
| [pola-rs/polars](https://github.com/pola-rs/polars) | Faster tables, newer than pandas | 41k | 2026-12-28 |
| [matplotlib/matplotlib](https://github.com/matplotlib/matplotlib) | The base Python charting library | 24k | 2026-12-28 |
| [mwaskom/seaborn](https://github.com/mwaskom/seaborn) | Statistical charts with less code | 14k | 2026-12-28 |
| [jupyterlab/jupyterlab](https://github.com/jupyterlab/jupyterlab) | Notebooks for code, charts and notes | 15k | 2026-12-23 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | Classic machine learning | 69k | 2026-12-28 |
| [OpenRefine/OpenRefine](https://github.com/OpenRefine/OpenRefine) | Clean messy tables without writing code | 12k | 2026-12-26 |
| [metabase/metabase](https://github.com/metabase/metabase) | Open source dashboards on your database | 51k | 2026-12-30 |
| [dbt-labs/dbt](https://github.com/dbt-labs/dbt) | Organised and tested SQL for teams | 14k | 2026-12-29 |
| [apache/airflow](https://github.com/apache/airflow) | Schedules data pipelines | 48k | 2026-12-29 |
| [apache/spark](https://github.com/apache/spark) | For data too big for one machine | 45k | 2026-12-29 |
| [streamlit/streamlit](https://github.com/streamlit/streamlit) | Turn a script into a small app | 47k | 2026-12-30 |

## Free courses

- [Data Organization in Spreadsheets, Data Carpentry](https://datacarpentry.org/spreadsheets-socialsci/). No code needed, a gentle first step
- [SQLBolt, SQLBolt](https://sqlbolt.com/). Short SQL lessons you run in the browser
- [Introduction to Databases with SQL, Harvard CS50](https://cs50.harvard.edu/sql/). A full SQL course with problem sets
- [Kaggle Learn, Kaggle](https://www.kaggle.com/learn) †. Short Python and pandas lessons with exercises
- [Data Analysis and Visualization in Python, Data Carpentry](https://datacarpentry.org/python-ecology-lesson/). pandas and charts on a real dataset
- [Training for Data Analysts, Microsoft Learn](https://learn.microsoft.com/en-us/training/career-paths/data-analyst). Analyst lessons built around Power BI
- [Data Engineering Zoomcamp, DataTalksClub](https://github.com/DataTalksClub/data-engineering-zoomcamp). Project course for the engineering side
- [Machine Learning Crash Course, Google](https://developers.google.com/machine-learning/crash-course). Clear first look at prediction
- [Machine learning in Python with scikit-learn, Inria](https://inria.github.io/scikit-learn-mooc/). Careful model building with exercises

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Google Data Analytics Certificate, Coursera](https://www.coursera.org/professional-certificates/google-data-analytics) | A guided start toward an analyst job | $49/month | [coursera.org](https://www.coursera.org/professional-certificates/google-data-analytics) |
| [Data Engineering Certificate, DeepLearning.AI](https://www.coursera.org/professional-certificates/data-engineering) | How data systems fit together | $49/month | [coursera.org](https://www.coursera.org/professional-certificates/data-engineering) |
| [Machine Learning Specialization, DeepLearning.AI](https://www.coursera.org/specializations/machine-learning-introduction) | A patient start on the data science side | $49/month | [coursera.org](https://www.coursera.org/specializations/machine-learning-introduction) |

## Books

- [Python for Data Analysis, Wes McKinney](https://wesmckinney.com/book/). pandas explained by its creator. Free to read
- [Computational and Inferential Thinking, Adhikari, DeNero and Wagner](https://inferentialthinking.com/). Statistics learned through code, from Berkeley. Free to read
- [Introductory Statistics 2e, OpenStax](https://openstax.org/books/introductory-statistics-2e/pages/1-introduction). A standard first statistics textbook. Free to read
- [Think Stats, Allen Downey](https://allendowney.github.io/ThinkStats/). Statistics for people who can program. Free to read
- [Fundamentals of Data Visualization, Claus Wilke](https://clauswilke.com/dataviz/). How to make honest, readable charts. Free to read

## YouTube

- [How to Create Pivot Table in Excel](https://www.youtube.com/watch?v=PdJzy956wo4), Kevin Stratvert. Pivot tables in a spreadsheet
- [SQL for Data Analytics - Learn SQL in 4 Hours](https://www.youtube.com/watch?v=7mz73uXD9DA), Luke Barousse. SQL from the start, aimed at analysts
- [Data Analysis with Python - Full Course for Beginners (Numpy, Pandas, Matplotlib, Seaborn)](https://www.youtube.com/watch?v=r-uOLxNrNk8), freeCodeCamp.org. Python analysis with pandas and charts
- [Complete Python Pandas Data Science Tutorial! (Reading CSV/Excel files, Sorting, Filtering, Groupby)](https://www.youtube.com/watch?v=vmEHCJofslg), Keith Galli. pandas on its own, with real files
- [StatQuest: Histograms, Clearly Explained](https://www.youtube.com/watch?v=qBigTkBLU6g), StatQuest with Josh Starmer. Read a histogram, the first statistics idea
- [Ultimate Data Analyst Bootcamp (24 Hours!) for FREE | SQL, Excel, Tableau, Power BI, Python, Azure](https://www.youtube.com/watch?v=wQQR60KtnFY), Alex The Analyst. One long analyst course covering the main tools
- [Data Engineering Course for Beginners](https://www.youtube.com/watch?v=PHsC_t0j1dU), freeCodeCamp.org. First look at data engineering
- [Machine Learning for Everybody – Full Course](https://www.youtube.com/watch?v=i_LwzRVP7bg), freeCodeCamp.org. First machine learning

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/Data-Science-For-Beginners](https://github.com/microsoft/Data-Science-For-Beginners) | Ten week beginner course with projects | 39k | 2026-12-19 |
| [wesm/pydata-book](https://github.com/wesm/pydata-book) | Code and data for a full pandas book | 25k | 2025-10-17 |
| [guipsamora/pandas_exercises](https://github.com/guipsamora/pandas_exercises) | Practice pandas with real tables | 13k | 2025-10-17 |
| [rfordatascience/tidytuesday](https://github.com/rfordatascience/tidytuesday) | A new real dataset to practise on weekly | 8.6k | 2026-12-21 |
| [lerocha/chinook-database](https://github.com/lerocha/chinook-database) | Sample database for practising SQL | 2.7k | 2025-10-05 |
| [dbt-labs/jaffle-shop](https://github.com/dbt-labs/jaffle-shop) | Small example dbt project to study | 417 | 2026-12-16 |
| [DataExpert-io/data-engineer-handbook](https://github.com/DataExpert-io/data-engineer-handbook) | Links and projects for data engineers | 45k | 2026-11-29 |
| [jakevdp/PythonDataScienceHandbook](https://github.com/jakevdp/PythonDataScienceHandbook) | Book notebooks, last updated 2024 | 51k | 2024-06-26 |
| [microsoft/ML-For-Beginners](https://github.com/microsoft/ML-For-Beginners) | Twelve week machine learning lessons | 93k | 2026-12-23 |
| [DataTalksClub/machine-learning-zoomcamp](https://github.com/DataTalksClub/machine-learning-zoomcamp) | Build and deploy models through projects | 15k | 2026-12-25 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1970 | Edgar Codd published a paper on the relational model | [ibm.com](https://www.ibm.com/history/relational-database) |
| 1977 | John Tukey wrote the book Exploratory Data Analysis | [wikipedia.org](https://en.wikipedia.org/wiki/Exploratory_data_analysis) |
| 1979 | VisiCalc, an early spreadsheet, was released | [wikipedia.org](https://en.wikipedia.org/wiki/VisiCalc) |
| 1986 | SQL became an American national standard | [wikipedia.org](https://en.wikipedia.org/wiki/SQL) |
| 2006 | Hadoop had its first release | [wikipedia.org](https://en.wikipedia.org/wiki/Apache_Hadoop) |
| 2008 | Development of pandas started | [pandas.pydata.org](https://pandas.pydata.org/about/) |
| 2013 | Apache Parquet 1.0 was released | [wikipedia.org](https://en.wikipedia.org/wiki/Apache_Parquet) |
| 2014 | Apache Spark was released | [wikipedia.org](https://en.wikipedia.org/wiki/Apache_Spark) |
| 2014 | Project Jupyter was announced | [wikipedia.org](https://en.wikipedia.org/wiki/Project_Jupyter) |
| 2018 | The GDPR privacy law began to apply | [eur-lex.europa.eu](https://eur-lex.europa.eu/EN/legal-content/summary/general-data-protection-regulation-gdpr.html) |
| 2024 | DuckDB 1.0.0 was announced | [duckdb.org](https://duckdb.org/2024/06/03/announcing-duckdb-100) |
| 2026 | pandas 3.0.0 was released | [pandas.pydata.org](https://pandas.pydata.org/docs/whatsnew/v3.0.0.html) |

## How it is adapting to AI

What the numbers say:

- In a 2026 study, leading AI models got 39.1% and 60.5% of questions right on two SQL tests built to be as messy as a big company’s data ([source](https://aclanthology.org/2026.findings-emnlp.1971/)).
- In a 2026 survey by dbt Labs, which sells data tools, 72% said they prioritize AI-assisted coding, but only 24% prioritize AI help with testing and running pipelines ([source](https://www.prnewswire.com/news-releases/new-dbt-labs-report-finds-ai-driven-acceleration-is-outpacing-trust-and-governance-302741246.html)).
- In the same survey, 71% named wrong AI output reaching the people who use it as a top worry ([source](https://www.prnewswire.com/news-releases/new-dbt-labs-report-finds-ai-driven-acceleration-is-outpacing-trust-and-governance-302741246.html)).
- Alteryx, which sells analysis tools, reports that 85% of analysts say AI insights now shape critical decisions ([source](https://www.alteryx.com/resources/e-book/2026-state-of-the-data-analyst-the-rise-of-business-logic)).
- The same report says analysts spend up to 6 hours a week checking and correcting AI output ([source](https://www.alteryx.com/resources/e-book/2026-state-of-the-data-analyst-the-rise-of-business-logic)).
- In Anaconda’s survey from January 2025, 43% of data science professionals felt unprepared for the challenges of AI ([source](https://www.anaconda.com/newsroom/ai-shortfalls-and-security-risks-demand-open-source-collaboration-anaconda-finds-in-state-of-data-science-report)).

Our view:

- **AI helps with:** writing SQL and chart code, cleaning messy columns, suggesting things to look at.
- **Still your job:** knowing what the numbers mean. A wrong join gives a confident, wrong total and no error. Check totals against a source you trust.

## Official sources

- [PostgreSQL documentation](https://www.postgresql.org/docs/current/). Exact answers about SQL behaviour
- [SQL as understood by SQLite](https://www.sqlite.org/lang.html). Reference for the small database
- [Python tutorial](https://docs.python.org/3/tutorial/). The official first steps in Python
- [pandas user guide](https://pandas.pydata.org/docs/user_guide/index.html). The official guide to every table task
- [scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html). Methods explained, also a good textbook
- [dbt documentation](https://docs.getdbt.com/). Models, tests and project structure
- [Apache Airflow documentation](https://airflow.apache.org/docs/apache-airflow/stable/index.html). Official pipeline scheduling reference
- [Data visualisation service manual, UK ONS](https://service-manual.ons.gov.uk/data-visualisation). Official rules for clear charts
- [GDPR summary, EUR-Lex](https://eur-lex.europa.eu/EN/legal-content/summary/general-data-protection-regulation-gdpr.html). Official summary of the privacy law

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[data-analyst](https://roadmap.sh/data-analyst), [ai-data-scientist](https://roadmap.sh/ai-data-scientist), [data-engineer](https://roadmap.sh/data-engineer), [bi-analyst](https://roadmap.sh/bi-analyst), [sql](https://roadmap.sh/sql), [python-data-analysis](https://roadmap.sh/python-data-analysis), [machine-learning](https://roadmap.sh/machine-learning)

† The site blocks automated checks, so open this link by hand before publishing.
