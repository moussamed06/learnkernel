# Backend

You build the servers and data behind every app.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/backend.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Write small programs and use the terminal | A script that renames your files |
| Ring 2 | Store and query data | A reading list in PostgreSQL |
| Ring 1 | Build an API with logins and tests | An API for that reading list |
| Ring 0 | Run it for real, with logs and backups | Your API online, packaged with Docker |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Python or JavaScript | Learn | 58.0% and 62.0% (languages) | One language, well |
| SQL | Learn | 58.4% (languages) | The data outlives the code |
| PostgreSQL | Learn | 57.9% (databases) | The most used database in the survey |
| Linux and Git | Learn | - | Servers run on one, teams on the other |
| Node.js | Learn | 46.4% (web) | If you chose JavaScript |
| FastAPI | Learn | 18.5% (web) | If you chose Python |
| Docker | Later | - | After you have an app worth packaging |
| Redis | Later | 28.3% (databases) | When something is measurably slow |
| Spring Boot or ASP.NET Core | Later | 12.8% and 19.9% (web) | Common in big companies |
| Kubernetes | Skip | - | You don't need this yet |

## Languages

- [Python](../languages/python.md). Easiest start
- [JavaScript](../languages/javascript.md). Best if you also do frontend
- [SQL](../languages/sql.md). Needed with either
- [Go](../languages/go.md). A good second language
- [Java](../languages/java.md). Large companies
- [C#](../languages/csharp.md). Microsoft shops
- [PHP](../languages/php.md). WordPress and Laravel

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [fastapi/fastapi](https://github.com/fastapi/fastapi) | Python APIs, quick to learn | 106k | 2026-12-28 |
| [django/django](https://github.com/django/django) | Python, with logins and an admin page included | 90k | 2026-12-29 |
| [expressjs/express](https://github.com/expressjs/express) | The classic small Node.js framework | 70k | 2026-12-29 |
| [nestjs/nest](https://github.com/nestjs/nest) | Node.js with more structure | 78k | 2026-12-28 |
| [spring-projects/spring-boot](https://github.com/spring-projects/spring-boot) | The Java standard | 82k | 2026-12-25 |
| [laravel/framework](https://github.com/laravel/framework) | The PHP favourite | 35k | 2026-12-29 |
| [gin-gonic/gin](https://github.com/gin-gonic/gin) | Fast APIs in Go | 90k | 2026-12-27 |
| [redis/redis](https://github.com/redis/redis) | Fast temporary storage | 78k | 2026-12-29 |

## Free courses

- [The Missing Semester, MIT](https://missing.csail.mit.edu/). Terminal and Git. Do this first
- [Full Stack Open, Helsinki](https://fullstackopen.com/en/). Real servers, databases and tests
- [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/). One of the best official tutorials
- [Learn Node.js](https://nodejs.org/en/learn). Official and short

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Boot.dev](https://www.boot.dev/) | Best guided backend path | $59/month or $399/year | [boot.dev](https://www.boot.dev/pricing) |
| [Meta Back-End Developer (Coursera)](https://www.coursera.org/professional-certificates/meta-back-end-developer) | Python and Django, about 8 months, certificate | Coursera Plus, $59/month or $399/year | [aicoursesreviewed.com](https://www.aicoursesreviewed.com/best-ai-engineering-courses) |

## YouTube

- [Python FastAPI Tutorial: Full Course for Beginners - Build a Full-Stack Web App](https://www.youtube.com/watch?v=iukOehU5aF4), Corey Schafer. Python route
- [Node.js and Express.js - Full Course](https://www.youtube.com/watch?v=Oe421EPjeBE), freeCodeCamp.org. JavaScript route
- [Database Design Course - Learn how to design and plan a database for beginners](https://www.youtube.com/watch?v=ztHopE5Wnpc), freeCodeCamp.org. How to plan a database
- [Docker Tutorial for Beginners - A Full DevOps Course on How to Run Applications in Containers](https://www.youtube.com/watch?v=fqMOX6JJhGo), freeCodeCamp.org. Docker, later

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | How large systems fit together | 381k | 2026-09-15 |
| [goldbergyoni/nodebestpractices](https://github.com/goldbergyoni/nodebestpractices) | Node.js advice, for later | 106k | 2026-06-15 |
| [docker/awesome-compose](https://github.com/docker/awesome-compose) | Ready-made Docker examples | 47k | 2026-12-22 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1970 | Edgar Codd publishes the relational model, the idea behind SQL databases | [wikipedia.org](https://en.wikipedia.org/wiki/SQL) |
| 1993 | CGI lets web servers run programs | [wikipedia.org](https://en.wikipedia.org/wiki/Common_Gateway_Interface) |
| 1998 | The LAMP name is coined: Linux, Apache, MySQL, PHP | [wikipedia.org](https://en.wikipedia.org/wiki/LAMP_(software_bundle)) |
| 2004 | Ruby on Rails is released | [wikipedia.org](https://en.wikipedia.org/wiki/Ruby_on_Rails) |
| 2009 | Node.js brings JavaScript to the server | [wikipedia.org](https://en.wikipedia.org/wiki/Node.js) |
| 2013 | Docker is released | [wikipedia.org](https://en.wikipedia.org/wiki/Docker_(software)) |

## How it is adapting to AI

What the numbers say:

- AI was detected in 41.1% of merged Python pull requests on GitHub, and 21.2% of Java ones ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).
- More than 40% of GitHub pull requests started with an agent as of September 2026, up from 17% in March ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).
- 48% of developers trust AI when the answer is easy to check ([source](https://survey.stackoverflow.co/2026/ai)).

Our view:

- **AI helps with:** standard endpoints, test cases, SQL drafts, explaining logs.
- **Still your job:** who may see which data, what happens when two requests arrive together, and what a mistake costs. Those errors pass a quick look.

## Official sources

- [PostgreSQL documentation](https://www.postgresql.org/docs/). Better written than most books
- [Docker: get started](https://docs.docker.com/get-started/)

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[backend-beginner](https://roadmap.sh/backend-beginner), [backend](https://roadmap.sh/backend), [nodejs](https://roadmap.sh/nodejs), [python](https://roadmap.sh/python), [sql](https://roadmap.sh/sql), [postgresql-dba](https://roadmap.sh/postgresql-dba), [docker](https://roadmap.sh/docker), [api-design](https://roadmap.sh/api-design)
