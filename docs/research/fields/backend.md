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
| [postgres/postgres](https://github.com/postgres/postgres) | The database to learn first | 23k | 2026-12-28 |
| [redis/redis](https://github.com/redis/redis) | Fast temporary storage | 78k | 2026-12-29 |
| [sqlalchemy/sqlalchemy](https://github.com/sqlalchemy/sqlalchemy) | Talk to databases from Python | 12k | 2026-12-28 |
| [prisma/orm](https://github.com/prisma/orm) | Talk to databases from TypeScript | 48k | 2026-12-28 |
| [pytest-dev/pytest](https://github.com/pytest-dev/pytest) | Write tests in Python | 15k | 2026-12-29 |
| [astral-sh/uv](https://github.com/astral-sh/uv) | Fast Python installs and project setup | 94k | 2026-12-24 |
| [usebruno/bruno](https://github.com/usebruno/bruno) | Try your API requests by hand | 49k | 2026-12-29 |

## Free courses

- [The Missing Semester, MIT](https://missing.csail.mit.edu/). Terminal and Git, do this first
- [Full Stack Open, University of Helsinki](https://fullstackopen.com/en/). Real servers, databases and tests in JavaScript
- [CS50 SQL, Harvard](https://cs50.harvard.edu/sql/). Databases from the start, with exercises
- [CS50 Web Programming, Harvard](https://cs50.harvard.edu/web/). Python and Django with projects
- [NodeJS course, The Odin Project](https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs). Build a backend with Express and PostgreSQL
- [Server-side website programming, MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side). How servers answer requests, with Django or Express
- [FastAPI tutorial, FastAPI](https://fastapi.tiangolo.com/tutorial/). Clear official steps for Python APIs
- [Writing your first Django app, Django](https://docs.djangoproject.com/en/stable/intro/tutorial01/). Official tutorial that builds a small site
- [SQLBolt](https://sqlbolt.com/). Short SQL exercises in the browser
- [Learn Node.js, Node.js](https://nodejs.org/en/learn). Official and short

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Boot.dev backend path](https://www.boot.dev/) | Guided backend path with hands-on practice | $399/year | [boot.dev](https://www.boot.dev/pricing) |
| [Scrimba Backend Developer Path](https://scrimba.com/backend-path-c0tbi0l98f) | Interactive Node.js, SQL and security lessons | $191.09 for a year, a sale price seen in December 2026 | [scrimba.com](https://scrimba.com/our-pricing) |
| [Frontend Masters](https://frontendmasters.com/join/) | Live-taught workshops, including backend topics | $39/month | [frontendmasters.com](https://frontendmasters.com/join/) |
| [Meta Back-End Developer, Coursera](https://www.coursera.org/professional-certificates/meta-back-end-developer) | Python and Django, about 8 months, certificate | Coursera Plus $59/month | [coursera.org](https://www.coursera.org/courseraplus) |

## Books

- [Automate the Boring Stuff with Python, Al Sweigart](https://automatetheboringstuff.com/). First Python programs that do useful jobs. Free to read
- [The Linux Command Line, William Shotts](https://linuxcommand.org/tlcl.php). Learn the terminal from zero. Free to read
- [Pro Git, Scott Chacon and Ben Straub](https://git-scm.com/book/en/v2). The standard Git book. Free to read
- [Use The Index, Luke, Markus Winand](https://use-the-index-luke.com/). Why queries are slow and how indexes help. Free to read
- [Designing Data-Intensive Applications, 2nd edition, Kleppmann and Riccomini](https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html). How data systems work, read it later. Paid

## YouTube

- [How the Internet Works in 9 Minutes](https://www.youtube.com/watch?v=sMHzfigUxz4), ByteByteGo. See what happens between browser and server
- [Git & GitHub Crash Course for Beginners (2026)](https://www.youtube.com/watch?v=mAFoROnOfHs), freeCodeCamp.org. Save and share your code with Git
- [5. Understanding HTTP for backend engineers, where it all starts](https://www.youtube.com/watch?v=a3C1DMswClQ), Sriniously. The protocol every backend speaks
- [What Is REST API? Examples And How To Use It: Crash Course System Design #3](https://www.youtube.com/watch?v=-mN3VyJuCjM), ByteByteGo. What an API is, in five minutes
- [Learn PostgreSQL Tutorial - Full Course for Beginners](https://www.youtube.com/watch?v=qw--VYLpxG4), freeCodeCamp.org. Store and query data with PostgreSQL
- [Python FastAPI Tutorial: Full Course for Beginners - Build a Full-Stack Web App](https://www.youtube.com/watch?v=iukOehU5aF4), Corey Schafer. Python route: build an app with FastAPI
- [Node.js and Express.js - Full Course](https://www.youtube.com/watch?v=Oe421EPjeBE), freeCodeCamp.org. JavaScript route: build with Node.js and Express
- [Session Vs JWT: The Differences You May Not Know!](https://www.youtube.com/watch?v=fyTxwIa-1U0), ByteByteGo. Two ways to keep users logged in
- [Docker Crash Course for Absolute Beginners (NEW)](https://www.youtube.com/watch?v=pg19Z8LL06w), TechWorld with Nana. Package your app with Docker, later

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template) | A complete project to read and run | 47k | 2026-12-21 |
| [realworld-apps/realworld](https://github.com/realworld-apps/realworld) | The same app built with many backends | 84k | 2026-11-20 |
| [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | Rebuild databases and servers to understand them | 572k | 2026-12-29 |
| [practical-tutorials/project-based-learning](https://github.com/practical-tutorials/project-based-learning) | Project ideas with step by step guides | 293k | 2026-12-28 |
| [docker/awesome-compose](https://github.com/docker/awesome-compose) | Ready-made Docker examples | 47k | 2026-12-22 |
| [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | How large systems fit together | 381k | 2026-09-15 |
| [goldbergyoni/nodebestpractices](https://github.com/goldbergyoni/nodebestpractices) | Node.js advice, for later | 106k | 2026-06-15 |
| [goldbergyoni/nodejs-testing-best-practices](https://github.com/goldbergyoni/nodejs-testing-best-practices) | How to test a Node.js backend | 4.4k | 2026-09-24 |
| [zhanymkanov/fastapi-best-practices](https://github.com/zhanymkanov/fastapi-best-practices) | Habits for tidy FastAPI projects | 18k | 2026-08-27 |
| [TheOdinProject/curriculum](https://github.com/TheOdinProject/curriculum) | Open source lessons with real projects | 13k | 2026-12-25 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1970 | Edgar Codd publishes the relational model, the idea behind SQL databases | [wikipedia.org](https://en.wikipedia.org/wiki/SQL) |
| 1993 | CGI is specified so web servers can run programs | [wikipedia.org](https://en.wikipedia.org/wiki/Common_Gateway_Interface) |
| 1995 | PHP is released and becomes a common way to build websites | [wikipedia.org](https://en.wikipedia.org/wiki/PHP) |
| 1996 | The Postgres database project is renamed PostgreSQL | [wikipedia.org](https://en.wikipedia.org/wiki/PostgreSQL) |
| 2000 | Roy Fielding defines REST, a common style for web APIs | [wikipedia.org](https://en.wikipedia.org/wiki/REST) |
| 2005 | Django is released, a Python framework with much built in | [wikipedia.org](https://en.wikipedia.org/wiki/Django_%28web_framework%29) |
| 2009 | Node.js brings JavaScript to the server | [wikipedia.org](https://en.wikipedia.org/wiki/Node.js) |
| 2013 | Docker is released and makes containers popular | [wikipedia.org](https://en.wikipedia.org/wiki/Docker_%28software%29) |
| 2014 | Google announces Kubernetes for running many containers | [wikipedia.org](https://en.wikipedia.org/wiki/Kubernetes) |
| 2022 | HTTP/3 is published as a standard | [wikipedia.org](https://en.wikipedia.org/wiki/HTTP/3) |
| 2024 | The Model Context Protocol arrives to connect AI models to tools and data | [wikipedia.org](https://en.wikipedia.org/wiki/Model_Context_Protocol) |
| 2026 | PostgreSQL 19 is released | [postgresql.org](https://www.postgresql.org/docs/) |

## How it is adapting to AI

What the numbers say:

- Developers started more than 40% of GitHub pull requests with an agent in September 2026, up from 17% in March ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).
- In May to July 2026, 90% of professional developers used AI coding agents at work at least weekly, JetBrains found ([source](https://blog.jetbrains.com/research/2026/08/ai-coding-agent-adoption-2026/)).
- Developers in the JetBrains 2026 survey said agents fully write about 47% of their code ([source](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/)).
- In Veracode's 2026 tests, about 44% of AI code generation tasks produced code with a known vulnerability ([source](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk)).
- 48% of developers trust AI when they can easily check the answer, in the Stack Overflow 2026 survey ([source](https://survey.stackoverflow.co/2026/ai)).

Our view:

- **AI helps with:** standard endpoints, test cases, SQL drafts, explaining logs.
- **Still your job:** who may see which data, what happens when two requests arrive together, and what a mistake costs. Those errors pass a quick look.

## Official sources

- [PostgreSQL documentation](https://www.postgresql.org/docs/). The full official manual
- [Python documentation](https://docs.python.org/3/). The official reference for Python
- [Git reference](https://git-scm.com/docs). Look up any Git command
- [HTTP, MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP). Readable guide to requests and responses
- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html). The standard behind methods and status codes
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html). The common way to describe an API
- [OWASP Top 10:2025](https://owasp.org/Top10/2025/). The main web security risks to avoid
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/). Short defensive advice for logins and data
- [Docker: get started](https://docs.docker.com/get-started/). Official first steps with containers
- [The Twelve-Factor App](https://12factor.net/). Good habits for apps running online

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[backend-beginner](https://roadmap.sh/backend-beginner), [backend](https://roadmap.sh/backend), [nodejs](https://roadmap.sh/nodejs), [python](https://roadmap.sh/python), [sql](https://roadmap.sh/sql), [postgresql-dba](https://roadmap.sh/postgresql-dba), [docker](https://roadmap.sh/docker), [api-design](https://roadmap.sh/api-design)
