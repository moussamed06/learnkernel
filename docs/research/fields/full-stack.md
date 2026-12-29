# Full stack

You build the whole thing: page, server and database.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/full-stack.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Build a page and understand a request | A static site, online |
| Ring 2 | Connect a page to a server | A guestbook that remembers |
| Ring 1 | Add logins, a database and tests | A shared shopping list |
| Ring 0 | Ship and maintain it | The list, used by three real people for a month |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| HTML, CSS and JavaScript | Learn | 58.2% and 62.0% (languages) | Half the job |
| Node.js | Learn | 46.4% (web) | One language on both sides |
| PostgreSQL | Learn | 57.9% (databases) | A safe default |
| TypeScript | Later | 43.8% (languages) | Shared types catch mistakes between page and server |
| React with Next.js | Later | 41.5% and 20.6% (web) | A common pairing, once you know each half |
| Supabase | Later | 7.7% (databases) | Postgres with logins included. Good for small projects |
| MongoDB first | Skip | 19.0% (databases) | Learn a relational database before a document one |

## Languages

- [JavaScript](../languages/javascript.md). Both sides
- [HTML and CSS](../languages/html-css.md). The page
- [SQL](../languages/sql.md). The data
- [TypeScript](../languages/typescript.md). When the project grows
- [Python](../languages/python.md). An alternative for the server

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [vercel/next.js](https://github.com/vercel/next.js) | React on both sides | 144k | 2026-12-27 |
| [prisma/orm](https://github.com/prisma/orm) | Talk to a database from TypeScript | 48k | 2026-12-28 |
| [drizzle-team/drizzle-orm](https://github.com/drizzle-team/drizzle-orm) | The same job, closer to SQL | 37k | 2026-12-28 |
| [trpc/trpc](https://github.com/trpc/trpc) | Shared types between page and server | 41k | 2026-12-28 |
| [supabase/supabase](https://github.com/supabase/supabase) | Database, logins and storage in one | 116k | 2026-12-24 |
| [t3-oss/create-t3-app](https://github.com/t3-oss/create-t3-app) | A starter project. Slower updates lately | 29k | 2025-12-13 |

## Free courses

- [Full Stack Open, Helsinki](https://fullstackopen.com/en/). Best free pick if you know some JavaScript
- [The Odin Project: Full Stack JavaScript](https://www.theodinproject.com/paths/full-stack-javascript). Best from zero
- [CS50 Web, Harvard](https://cs50.harvard.edu/web/). Python route, after CS50

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Web Developer path (Zero To Mastery)](https://zerotomastery.io/career-paths/become-a-web-developer/) | About 5 months | $49/month or $299/year | [codingbootcampguides.com](https://codingbootcampguides.com/paths/best-web-development-courses/) |
| [Master.dev, formerly Frontend Masters](https://master.dev/) | Deeper, better as a second step | $39/month or $390/year | [master.dev](https://master.dev/) |

## YouTube

- [Full Stack Web Development for Beginners (Full Course on HTML, CSS, JavaScript, Node.js, MongoDB)](https://www.youtube.com/watch?v=nu_pCVPKzTk), freeCodeCamp.org. One long course, page to database. Uses MongoDB
- [Python FastAPI Tutorial: Full Course for Beginners - Build a Full-Stack Web App](https://www.youtube.com/watch?v=iukOehU5aF4), Corey Schafer. A full app in Python
- [React Tutorial for Beginners](https://www.youtube.com/watch?v=SqcY0GlETPk), Programming with Mosh. React on its own

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [TheOdinProject/curriculum](https://github.com/TheOdinProject/curriculum) | The full free path | 13k | 2026-12-25 |
| [microsoft/Web-Dev-For-Beginners](https://github.com/microsoft/Web-Dev-For-Beginners) | 24 lessons with projects | 97k | 2026-12-23 |
| [public-apis/public-apis](https://github.com/public-apis/public-apis) | Free data for your projects | 507k | 2026-12-27 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1998 | The LAMP name is coined: one free stack for whole websites | [wikipedia.org](https://en.wikipedia.org/wiki/LAMP_(software_bundle)) |
| 2004 | Ruby on Rails is released | [wikipedia.org](https://en.wikipedia.org/wiki/Ruby_on_Rails) |
| 2005 | Django is released | [wikipedia.org](https://en.wikipedia.org/wiki/Django_(web_framework)) |
| 2009 | Node.js puts JavaScript on both sides | [wikipedia.org](https://en.wikipedia.org/wiki/Node.js) |
| 2016 | Next.js is released | [wikipedia.org](https://en.wikipedia.org/wiki/Next.js) |

## How it is adapting to AI

What the numbers say:

- Researchers audited 200 public apps built with AI agents. 91.0% had at least one vulnerability, often broken access control ([source](https://arxiv.org/abs/2606.23130)).
- More than 40% of GitHub pull requests started with an agent as of September 2026 ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).

Our view:

- **AI helps with:** a working first version of a small app, fast. This is the field where AI looks most impressive.
- **Still your job:** logins, permissions and secrets. Check who can open every page and every API route before anyone else uses it.

## Official sources

- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [Next.js: Learn](https://nextjs.org/learn). Official course

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[full-stack](https://roadmap.sh/full-stack), [frontend](https://roadmap.sh/frontend), [backend](https://roadmap.sh/backend), [nextjs](https://roadmap.sh/nextjs), [nodejs](https://roadmap.sh/nodejs)
