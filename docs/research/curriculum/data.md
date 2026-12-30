# Data: everything to learn

The full list for the [Data page](../fields/data.md), from the outside in. Start at ring 3.

Last checked: 2026-12-30

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: ask a table

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| Spreadsheets | Learn | You can answer a lot before you write any code | sorting and filtering; formulas; pivot tables; lookups | [support.google.com](https://support.google.com/docs/answer/6000292) |
| What data looks like | Learn | Most confusion starts with what one row means | rows and columns; data types; CSV; JSON; dates and time zones | [datacarpentry.github.io](https://datacarpentry.github.io/spreadsheets-socialsci/) |
| SQL basics | Learn | The skill that nearly every data job asks for | SELECT; WHERE; ORDER BY; GROUP BY; counts and sums; NULL | [postgresql.org](https://www.postgresql.org/docs/current/tutorial-sql.html) |
| Joining tables | Learn | Where correct looking totals go wrong | inner join; left join; keys; repeated rows after a join | [postgresql.org](https://www.postgresql.org/docs/current/tutorial-join.html) |
| Good questions | Learn | A clear question saves a week of charts | the decision behind the question; defining a metric; counting the right thing | [inferentialthinking.com](https://inferentialthinking.com/chapters/01/what-is-data-science.html) |
| Averages and spread | Learn | One average can hide the whole story | mean and median; percentiles; standard deviation; outliers | [openstax.org](https://openstax.org/books/introductory-statistics-2e/pages/2-introduction) |

## Ring 2: see what is in there

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| Python for data | Learn | Enough Python to load, change and save a table | notebooks; lists and dictionaries; functions; installing packages | [docs.python.org](https://docs.python.org/3/tutorial/) |
| Tables in Python | Learn | The everyday tool once a spreadsheet gets slow | pandas; reading files; filtering; grouping; joining; reshaping | [pandas.pydata.org](https://pandas.pydata.org/docs/getting_started/) |
| Cleaning | Learn | Dull, and most of the job on some days | missing values; duplicates; wrong types; messy text; a note of what you changed | [pandas.pydata.org](https://pandas.pydata.org/docs/user_guide/missing_data.html) |
| Exploring | Learn | Look at the data before you trust it | first look; distributions; correlation; surprises worth checking | [itl.nist.gov](https://www.itl.nist.gov/div898/handbook/eda/eda.htm) |
| Charts | Learn | Pick the chart that makes the answer easy to see | choosing a chart; Matplotlib; seaborn; misleading charts; colour blindness | [clauswilke.com](https://clauswilke.com/dataviz/) |
| Harder SQL | Learn | Running totals and rankings without leaving the database | window functions; common table expressions; subqueries; CASE; date functions | [postgresql.org](https://www.postgresql.org/docs/current/tutorial-window.html) |
| Statistics | Learn | So you know when a difference is just luck | sampling; confidence intervals; hypothesis tests; correlation and cause; regression | [openstax.org](https://openstax.org/books/introductory-statistics-2e/pages/1-introduction) |
| Finding data | Learn | Check who made it and whether you may use it | open data portals; Kaggle datasets; APIs; web scraping and its limits; licences | [data.europa.eu](https://data.europa.eu/en) |

## Ring 1: pick your road

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| Choosing a direction | Learn | Pick one road here. The tools differ a lot | analyst; analytics engineer; data engineer; data scientist | [getdbt.com](https://www.getdbt.com/blog/what-is-analytics-engineering) |
| Git | Learn | Know which version made which number | commits; branches; GitHub; keeping data out of Git | [git-scm.com](https://git-scm.com/doc) |
| Dashboards | Learn | Pick the one your local job ads ask for | Power BI; Tableau; Metabase; a dashboard people use | [learn.microsoft.com](https://learn.microsoft.com/en-us/power-bi/fundamentals/) |
| Experiments | Later | When you want to know if a change really worked | A/B tests; sample size; stopping too early | [experimentguide.com](https://experimentguide.com/) |
| First predictions | Later | Beat a simple guess first, then try a model | baseline; train and test split; linear regression; decision trees; scikit-learn; data leakage | [scikit-learn.org](https://scikit-learn.org/stable/getting_started.html) |
| Fast files | Later | When a CSV takes minutes to open | Parquet; DuckDB; Polars; columns instead of rows | [duckdb.org](https://duckdb.org/docs/stable/) |
| Data modelling | Later | Shape tables so questions become easy to ask | facts and dimensions; star schema; changes over time | [kimballgroup.com](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) |
| Pipelines | Later | For data engineers. Work that runs while you sleep | ETL and ELT; scheduling; Airflow; safe reruns; backfills | [airflow.apache.org](https://airflow.apache.org/docs/apache-airflow/stable/index.html) |
| dbt | Later | SQL kept in order, with tests, for teams | models; tests; documentation | [docs.getdbt.com](https://docs.getdbt.com/docs/introduction) |
| Warehouses and lakes | Later | Where a company keeps all of it | data warehouse; data lake; BigQuery; Snowflake; Databricks; Iceberg | [cloud.google.com](https://cloud.google.com/bigquery/docs/introduction) |
| Big and live data | Later | Only when one machine really isn’t enough | Spark; Kafka; batch or streaming | [spark.apache.org](https://spark.apache.org/docs/latest/) |

## Ring 0: make it count

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| Telling the story | Learn | Nobody acts on a chart they don’t understand | one finding first; titles that say the point; a recommendation | [storytellingwithdata.com](https://www.storytellingwithdata.com/) |
| Checking your numbers | Learn | Find the mistake before your reader does | totals against a source; data tests; freshness; lineage | [docs.greatexpectations.io](https://docs.greatexpectations.io/docs/home/) |
| Privacy | Learn | Real rows are often about real people | personal data; why anonymous is hard; GDPR; who may see it | [gdpr.eu](https://gdpr.eu/what-is-gdpr/) |
| Shared meanings | Later | Two teams, one word, two different numbers | metric definitions; data catalogs; data contracts | [docs.getdbt.com](https://docs.getdbt.com/docs/build/about-metricflow) |
| Small data apps | Later | Let people change the question themselves | Streamlit | [docs.streamlit.io](https://docs.streamlit.io/) |
| A portfolio | Learn | Three finished projects beat ten started ones | a public dataset; a clear README; three finished projects | [docs.github.com](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) |
| AI helpers | Learn | Quick at SQL, and quick to be wrong | asking for SQL; checking the query; what not to paste | [survey.stackoverflow.co](https://survey.stackoverflow.co/2026/ai) |
| Hadoop | Skip | Unless your company still runs it | HDFS; MapReduce | [hadoop.apache.org](https://hadoop.apache.org/docs/stable/) |

## Where the topics come from

There is no roadmap for this one. We built it from the official guides linked in each row. The order, verdicts and explanations are ours.
