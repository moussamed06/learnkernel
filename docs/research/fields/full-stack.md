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
| [react/react](https://github.com/react/react) | Builds the interactive parts of pages | 252k | 2026-12-28 |
| [vercel/next.js](https://github.com/vercel/next.js) | React on both sides | 144k | 2026-12-27 |
| [expressjs/express](https://github.com/expressjs/express) | Small, well-known server for Node.js | 70k | 2026-12-29 |
| [honojs/hono](https://github.com/honojs/hono) | Newer lightweight server that runs in many places | 34k | 2026-12-28 |
| [fastify/fastify](https://github.com/fastify/fastify) | Fast Node.js server with built-in validation | 38k | 2026-12-28 |
| [vitejs/vite](https://github.com/vitejs/vite) | Runs and builds your front end quickly | 85k | 2026-12-28 |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | Style pages with small ready-made classes | 99k | 2026-12-09 |
| [colinhacks/zod](https://github.com/colinhacks/zod) | Checks that incoming data has the right shape | 45k | 2026-12-23 |
| [prisma/orm](https://github.com/prisma/orm) | Talk to a database from TypeScript | 48k | 2026-12-28 |
| [drizzle-team/drizzle-orm](https://github.com/drizzle-team/drizzle-orm) | Database queries that stay close to SQL | 37k | 2026-12-28 |
| [better-auth/better-auth](https://github.com/better-auth/better-auth) | Adds logins to your own app | 31k | 2026-12-29 |
| [supabase/supabase](https://github.com/supabase/supabase) | Database, logins and storage in one | 116k | 2026-12-24 |
| [trpc/trpc](https://github.com/trpc/trpc) | Shared types between page and server | 41k | 2026-12-28 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Tests your app in a real browser | 104k | 2026-12-28 |

## Free courses

- [The Odin Project: Full Stack JavaScript](https://www.theodinproject.com/paths/full-stack-javascript). Best from zero
- [Full Stack Open, Helsinki](https://fullstackopen.com/en/). Strong next step if you know some JavaScript
- [CS50 Web, Harvard](https://cs50.harvard.edu/web/). Python route, after CS50
- [Certified Full Stack Developer, freeCodeCamp](https://www.freecodecamp.org/learn/full-stack-developer-v9/). Free path to a certificate, now starts with Python
- [Learn web development, MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development). Clear basics to check anything against
- [Learn Next.js, Vercel](https://nextjs.org/learn). Build one full app step by step
- [The Modern JavaScript Tutorial](https://javascript.info/). Deep and readable JavaScript lessons
- [SQLBolt](https://sqlbolt.com/). Practise SQL in the browser
- [Learn web topics, web.dev](https://web.dev/learn). Short courses on HTML, CSS and more

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Fullstack Developer Path, Scrimba](https://scrimba.com/fullstack-path-c0fullstack) | Code inside the lessons, page to server | $191.09 for a year, a sale price seen in December 2026 | [scrimba.com](https://scrimba.com/our-pricing) |
| [Master.dev, formerly Frontend Masters](https://master.dev/) | Deeper, better as a second step | $39/month or $390/year | [master.dev](https://master.dev/) |
| [Launch School](https://launchschool.com/faq) | Slow mastery path for serious study | $199/month | [launchschool.com](https://launchschool.com/faq) |

## Books

- [Eloquent JavaScript, Marijn Haverbeke](https://eloquentjavascript.net/). Learn the language used on both sides. Free to read
- [Pro Git, Scott Chacon and Ben Straub](https://git-scm.com/book). Save and share your code safely. Free to read
- [Learning Web Design, Jennifer Robbins](http://learningwebdesign.com/). Gentle start with HTML, CSS and JavaScript. Paid
- [You Don't Know JS Yet, Kyle Simpson](https://github.com/getify/You-Dont-Know-JS). How JavaScript really works, read second. Free to read
- [Designing Data-Intensive Applications, 2nd edition, Kleppmann and Riccomini](https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html). For later, when data grows. Paid

## YouTube

- [How the Internet Works in 9 Minutes](https://www.youtube.com/watch?v=sMHzfigUxz4), ByteByteGo. See what happens when a page loads
- [Learn HTML & CSS – Full Course for Beginners](https://www.youtube.com/watch?v=a_iQb1lnAEQ), freeCodeCamp.org. Learn to build and style pages
- [JavaScript Full Course for free 🌐](https://www.youtube.com/watch?v=lfmg-EJ8gm4), Bro Code. Learn the language of both sides
- [Git and GitHub for Beginners - Crash Course](https://www.youtube.com/watch?v=RGOj5yH7evk), freeCodeCamp.org. Save your work with Git and GitHub
- [Node.js Crash Course](https://www.youtube.com/watch?v=32M1al-Y6Ag), Traversy Media. Run JavaScript on a server
- [Express Crash Course](https://www.youtube.com/watch?v=CnH3kAXSrmU), Traversy Media. Build routes and a small API
- [PostgreSQL Tutorial for Beginners](https://www.youtube.com/watch?v=SpfIwlAYaKk), freeCodeCamp.org. Store data with SQL
- [Learn React JS - Full Beginner’s Tutorial & Practice Projects](https://www.youtube.com/watch?v=x4rFhThSX04), freeCodeCamp.org. Add React once the basics work
- [Full Stack Engineering Course | Build and Deploy a Full Stack PERN Admin Dashboard in 2026](https://www.youtube.com/watch?v=ek7hmv5PVV8), JS Mastery. Join page, server and database

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [TheOdinProject/curriculum](https://github.com/TheOdinProject/curriculum) | The full free path | 13k | 2026-12-25 |
| [microsoft/Web-Dev-For-Beginners](https://github.com/microsoft/Web-Dev-For-Beginners) | Beginner web lessons with projects | 97k | 2026-12-23 |
| [realworld-apps/realworld](https://github.com/realworld-apps/realworld) | Same blog app built with many stacks | 84k | 2026-11-20 |
| [fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template) | Complete app with a Python server and React | 47k | 2026-12-21 |
| [sahat/hackathon-starter](https://github.com/sahat/hackathon-starter) | Read how logins work in a Node.js app | 35k | 2026-12-25 |
| [goldbergyoni/nodebestpractices](https://github.com/goldbergyoni/nodebestpractices) | Good habits for Node.js servers | 106k | 2026-06-15 |
| [practical-tutorials/project-based-learning](https://github.com/practical-tutorials/project-based-learning) | Guides where you learn by building | 293k | 2026-12-28 |
| [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | Rebuild tools to see how they work | 572k | 2026-12-29 |
| [public-apis/public-apis](https://github.com/public-apis/public-apis) | Free data for your projects | 507k | 2026-12-27 |
| [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | Short advice on keeping apps safe | 35k | 2026-12-27 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1991 | The World Wide Web software is released by Tim Berners-Lee | [home.cern](https://home.cern/science/computing/the-birth-of-the-web/short-history-web) |
| 1993 | CGI lets web servers run programs to answer requests | [arxiv.org](https://arxiv.org/html/0801.2618v1) |
| 1995 | Netscape and Sun announce JavaScript | [wikipedia.org](https://en.wikipedia.org/wiki/JavaScript) |
| 1995 | Rasmus Lerdorf releases the tools that became PHP | [php.net](https://www.php.net/manual/en/history.php.php) |
| 1998 | The LAMP name is coined: one free stack for whole websites | [wikipedia.org](https://en.wikipedia.org/wiki/LAMP_%28software_bundle%29) |
| 2004 | Ruby on Rails is released | [wikipedia.org](https://en.wikipedia.org/wiki/Ruby_on_Rails) |
| 2005 | The word Ajax is coined for pages that update without reloading | [wikipedia.org](https://en.wikipedia.org/wiki/Ajax_%28programming%29) |
| 2009 | Node.js puts JavaScript on the server | [wikipedia.org](https://en.wikipedia.org/wiki/Node.js) |
| 2016 | Next.js is released | [wikipedia.org](https://en.wikipedia.org/wiki/Next.js) |
| 2022 | Next.js 13 brings React Server Components to its new app router | [nextjs.org](https://nextjs.org/blog/next-13) |
| 2024 | React 19 becomes stable, with server components included | [react.dev](https://react.dev/blog/2024/12/05/react-19) |
| 2025 | TypeScript becomes the most used language on GitHub | [github.blog](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/) |

## How it is adapting to AI

What the numbers say:

- In the 2026 Stack Overflow survey, 73% of respondents use coding assistants and agents daily ([source](https://survey.stackoverflow.co/2026/ai)).
- Only 6.6% of surveyed developers trust AI output for many tasks including important decisions, in 2026 ([source](https://survey.stackoverflow.co/2026/ai/data/ai-trust)).
- Google's 2025 DORA report found 90% of software professionals use AI at work ([source](https://blog.google/innovation-and-ai/technology/developers-tools/dora-report-2025/)).
- Veracode's Fall 2026 test found AI models passed its security checks only 62% of the time ([source](https://www.veracode.com/blog/fall-2026-genai-code-security)).
- An audit of 200 public apps built with AI agents found 91.0% had at least one vulnerability ([source](https://arxiv.org/abs/2606.23130)).
- More than 40% of GitHub pull requests started with an agent as of September 2026 ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).

Our view:

- **AI helps with:** a working first version of a small app, fast. This is the field where AI looks most impressive.
- **Still your job:** logins, permissions and secrets. Check who can open every page and every API route before anyone else uses it.

## Official sources

- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web). Reference for HTML, CSS, JavaScript and HTTP
- [React documentation](https://react.dev/learn). Official React guide
- [Next.js documentation](https://nextjs.org/docs). Official Next.js reference
- [Node.js Learn](https://nodejs.org/en/learn). Official introduction to Node.js
- [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html). Official first steps with the database
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html). Official guide to types
- [OWASP Top Ten](https://owasp.org/www-project-top-ten/). Common security mistakes to avoid
- [HTTP Semantics, RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html). The standard behind every web request
- [Docker: Get started](https://docs.docker.com/get-started/). Official guide to packaging your app

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[full-stack](https://roadmap.sh/full-stack), [frontend](https://roadmap.sh/frontend), [backend](https://roadmap.sh/backend), [nextjs](https://roadmap.sh/nextjs), [nodejs](https://roadmap.sh/nodejs)
