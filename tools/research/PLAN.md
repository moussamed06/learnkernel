# Research still to do

Saved on 30 December 2026. The scripts expect to run from a scratch folder, so fix the paths at the top of each one before using them. `COMMON.md` holds the rules for research helpers. Nothing here goes on the live site.

## Order

1. **Software architecture.** Research done, in `pending/`. Use only the list price for the Modular Monolith course ($297), then merge, build, check.
2. **Vibe coding.** First half (topic links) in `pending/`, not reviewed. The shelf (courses, books, videos, history, AI facts) is still missing.
3. **Blockchain.** Only the topic list is ready. Teach building, never investing. Check that each tool is still maintained.
4. **Data.** No roadmap exists. Write the curriculum below, find a link for every topic, then build `data.html` and update the homepage line "Every field except Data has its own page".
5. Check every page, save, update the private preview, then offer one pull request.

## Data, our own roadmap

**Ring 3, answer questions from a table**
- Spreadsheets: sorting and filtering; formulas; pivot tables; lookups
- What data looks like: rows and columns; data types; CSV; JSON; dates and time zones
- SQL basics: SELECT; WHERE; ORDER BY; GROUP BY; counts and sums; NULL
- Joining tables: inner join; left join; keys; repeated rows after a join
- Good questions: the decision behind the question; defining a metric; counting the right thing
- Averages and spread: mean and median; percentiles; standard deviation; outliers

**Ring 2, clean, explore and chart**
- Python for data: notebooks; lists and dictionaries; functions; installing packages
- Tables in Python: pandas; reading files; filtering; grouping; joining; reshaping
- Cleaning: missing values; duplicates; wrong types; messy text; a note of what you changed
- Exploring: first look; distributions; correlation; surprises worth checking
- Charts: choosing a chart; Matplotlib; seaborn; misleading charts; colour blindness
- Harder SQL: window functions; common table expressions; subqueries; CASE; date functions
- Statistics: sampling; confidence intervals; hypothesis tests; correlation and cause; regression
- Finding data: open data portals; Kaggle datasets; APIs; web scraping and its limits; licences

**Ring 1, automate it or predict from it**
- Choosing a direction: analyst; analytics engineer; data engineer; data scientist
- Git: commits; branches; GitHub; keeping data out of Git
- Dashboards: Power BI; Tableau; Metabase; a dashboard people use
- Experiments: A/B tests; sample size; stopping too early
- First predictions: baseline; train and test split; linear regression; decision trees; scikit-learn; data leakage
- Fast files: Parquet; DuckDB; Polars; columns instead of rows
- Data modelling: facts and dimensions; star schema; changes over time
- Pipelines: ETL and ELT; scheduling; Airflow; safe reruns; backfills
- dbt: models; tests; documentation
- Warehouses and lakes: data warehouse; data lake; BigQuery; Snowflake; Databricks; Iceberg
- Big and live data: Spark; Kafka; batch or streaming

**Ring 0, make someone act**
- Telling the story: one finding first; titles that say the point; a recommendation
- Checking your numbers: totals against a source; data tests; freshness; lineage
- Privacy: personal data; why anonymous is hard; GDPR; who may see it
- Shared meanings: metric definitions; data catalogs; data contracts
- Small data apps: Streamlit
- A portfolio: a public dataset; a clear README; three finished projects
- AI helpers: asking for SQL; checking the query; what not to paste
- Hadoop (skip): HDFS; MapReduce
