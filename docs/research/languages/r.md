# R

Statistics and research. Pick Python first unless your field uses R.

Last checked: 2026-12-29

## What it is

R was made by statisticians for statistics. It thinks in whole columns instead of single values, and it draws good charts with little effort. Outside data work you’ll rarely meet it.

**Good for:** Statistics, research, medicine, and charts for papers.

**Not for:** Pick Python if you’re unsure, or if the result has to become an app.

## The same small program

```r
prices <- c(tea = 2, cake = 4, bread = 3)

prices[prices <= 3]
```

```output
  tea bread 
    2     3 
```

No loop. You ask the whole list at once, and R answers with the names on top.

## Path

### Ring 3: First steps

Project: One chart about something you count

| Stop | Verdict | Why |
| --- | --- | --- |
| [Data visualization](https://r4ds.hadley.nz/data-visualize.html) | Learn | You start with a chart |
| [Basics](https://r4ds.hadley.nz/workflow-basics.html) | Learn | Names and functions |
| [Scripts and projects](https://r4ds.hadley.nz/workflow-scripts.html) | Learn | Keep your work together |

### Ring 2: Handle data

Project: Clean one ugly spreadsheet

| Stop | Verdict | Why |
| --- | --- | --- |
| [Transform data](https://r4ds.hadley.nz/data-transform.html) | Learn | Filter, sort, sum up |
| [Tidy data](https://r4ds.hadley.nz/data-tidy.html) | Learn | One row, one thing |
| [Import data](https://r4ds.hadley.nz/data-import.html) | Learn | From a file to a table |
| [Missing values](https://r4ds.hadley.nz/missing-values.html) | Learn | Gaps are information |

### Ring 1: Answer questions

Project: A short report with three charts

| Stop | Verdict | Why |
| --- | --- | --- |
| [Exploring data](https://r4ds.hadley.nz/EDA.html) | Learn | Ask, look, ask again |
| [Joins](https://r4ds.hadley.nz/joins.html) | Learn | Two tables, one answer |
| [Charts for other people](https://r4ds.hadley.nz/communication.html) | Learn | Say what they show |
| [Quarto](https://r4ds.hadley.nz/quarto.html) | Learn | Text and code in one report |

### Ring 0: Trust the result

Project: A report that a friend can run again

| Stop | Verdict | Why |
| --- | --- | --- |
| [Writing functions](https://r4ds.hadley.nz/functions.html) | Learn | Stop copying and pasting |
| [Models](https://www.tmwr.org/base-r.html) | Learn | From a chart to a claim |
| [renv](https://rstudio.github.io/renv/articles/renv.html) | Learn | The same packages next year |
| [Shiny](https://shiny.posit.co/r/getstarted/shiny-basics/lesson1/) | Later | A small app around your data |

## What AI gets wrong

- AI will run any test you ask for, right or wrong. Decide the question before you look at the numbers ([source](https://en.wikipedia.org/wiki/Data_dredging)).
- R repeats a short list to fit a long one, sometimes without a word. Check the lengths ([source](https://adv-r.hadley.nz/vectors-chap.html)).

Ask today: Here is my chart and my claim. Argue against me: what else could explain it? One reason at a time.

## How much it is used

- 4.5% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 7 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [R for Data Science](https://r4ds.hadley.nz/). Best overall. Free book
- [Data Science: R Basics, Harvard](https://www.edx.org/learn/r-programming/harvard-university-data-science-r-basics). Free to audit

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [R Programming Fundamentals (DataCamp)](https://www.datacamp.com/tracks/r-programming-fundamentals) † | 22 hours in the browser | $28/month, billed yearly | [datacamp.com](https://www.datacamp.com/blog/best-platforms-to-learn-r) |
| [R Programming (Johns Hopkins, Coursera)](https://www.coursera.org/learn/r-programming) | University certificate | $49-79/month | [datacamp.com](https://www.datacamp.com/blog/best-platforms-to-learn-r) |

## Books

- [R for Data Science, Wickham, Çetinkaya-Rundel and Grolemund](https://r4ds.hadley.nz/). The one to read. Free to read
- [Advanced R, Hadley Wickham](https://adv-r.hadley.nz/). How R really works, for later. Free to read
- [Tidy Modeling with R, Kuhn and Silge](https://www.tmwr.org/). Models, done carefully. Free to read

## YouTube

- [R Programming Tutorial - Learn the Basics of Statistical Computing](https://www.youtube.com/watch?v=_V8eKsto3Ug), freeCodeCamp.org. Full tutorial from freeCodeCamp
- [R programming in one hour - a crash course for beginners](https://www.youtube.com/watch?v=eR-XRSKsuR4), R Programming 101. One-hour crash course
- [Learn R in 39 minutes](https://www.youtube.com/watch?v=yZ0bV2Afkjc), Equitable Equations. R in 39 minutes

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [hadley/r4ds](https://github.com/hadley/r4ds) | Source of R for Data Science | 5.2k | 2026-12-22 |
| [rstudio/cheatsheets](https://github.com/rstudio/cheatsheets) | Printable cheatsheets | 6.5k | 2026-09-10 |
| [qinwf/awesome-R](https://github.com/qinwf/awesome-R) | R directory | 6.5k | 2025-09-18 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [tidyverse/ggplot2](https://github.com/tidyverse/ggplot2) | Charts | 7.0k | 2026-12-04 |
| [tidyverse/dplyr](https://github.com/tidyverse/dplyr) | Filter, sort and sum up tables | 5.1k | 2026-11-02 |
| [rstudio/shiny](https://github.com/rstudio/shiny) | Apps around your data | 5.7k | 2026-12-21 |
| [tidymodels/tidymodels](https://github.com/tidymodels/tidymodels) | Models with one style | 824 | 2026-09-17 |
| [quarto-dev/quarto-cli](https://github.com/quarto-dev/quarto-cli) | Reports from code | 6.3k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1976 | Bell Labs starts S, the language R copies | [wikipedia.org](https://en.wikipedia.org/wiki/S_%28programming_language%29) |
| 1993 | Ross Ihaka and Robert Gentleman show R to others | [wikipedia.org](https://en.wikipedia.org/wiki/R_%28programming_language%29) |
| 1997 | CRAN opens, the library of R packages | [wikipedia.org](https://en.wikipedia.org/wiki/R_%28programming_language%29) |
| 2000 | R 1.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/R_%28programming_language%29) |
| 2011 | RStudio makes it pleasant to use | [wikipedia.org](https://en.wikipedia.org/wiki/RStudio) |

## Official sources

- [An Introduction to R](https://cran.r-project.org/doc/manuals/r-release/R-intro.html). Official but dense
- [Posit cheatsheets](https://rstudio.github.io/cheatsheets/)

## roadmap.sh

[r-programming](https://roadmap.sh/r-programming)

† The site blocks automated checks, so open this link by hand before publishing.
