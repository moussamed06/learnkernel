# Node.js

Run JavaScript outside the browser, mostly for servers and tools.

Last checked: 2026-12-29

## What it is

Node.js is a program that runs JavaScript on your computer or on a server. It gives your code things a web page cannot do, such as reading files and answering web requests. While it waits for a file or the network, it can carry on with other work. It is a runtime rather than a framework, so frameworks such as Express run on top of it.

**Good for:** Web servers, APIs, chat and other live apps, and small command line tools. It lets you use one language for the browser and the server.

**Not for:** For heavy number crunching or data science, Python with its libraries is usually an easier choice. For long calculations inside a server, Go or Rust may suit you better.

**Before you start:** Know everyday JavaScript, especially functions, objects, arrays, promises and async/await.

## The same small program

```js
import { createServer } from 'node:http';

const prices = { tea: 2, cake: 4, bread: 3 };

const server = createServer((req, res) => {
  const cheap = Object.entries(prices)
    .filter(([, price]) => price <= 3);

  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(Object.fromEntries(cheap)));
});

server.listen(3000);
```

```output
{"tea":2,"bread":3}
```

Node.js includes its own web server, so this answers requests with nothing extra installed.

Tested: yes: saved as server.mjs, run with Node.js 26.15.1 and 22.22.0, then asked with curl on port 3000

## Path

### Ring 3: Run your first script

Project: A command line tool that lists the cheap items

| Stop | Verdict | Why |
| --- | --- | --- |
| [Running a script](https://nodejs.org/learn/command-line/run-nodejs-scripts-from-the-command-line) | Learn | Start your program from the terminal |
| [Node and the browser](https://nodejs.org/learn/getting-started/differences-between-nodejs-and-the-browser) | Learn | Know what is missing and what is new |
| [npm packages](https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager) | Learn | Add code other people have shared |
| [Modules](https://nodejs.org/api/esm.html) | Learn | Split code into files with import |

### Ring 2: Files and requests

Project: A tiny server that reads prices from a JSON file

| Stop | Verdict | Why |
| --- | --- | --- |
| [Promises](https://nodejs.org/learn/asynchronous-work/discover-promises-in-nodejs) | Learn | Wait for slow work without freezing |
| [Reading files](https://nodejs.org/learn/manipulating-files/reading-files-with-nodejs) | Learn | Get data from your own disk |
| [HTTP requests and responses](https://nodejs.org/learn/http/anatomy-of-an-http-transaction) | Learn | See what a server really receives |
| [The event loop](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop) | Learn | Why one slow line delays everyone |

### Ring 1: Build a real API

Project: A notes API that saves to a SQLite database

| Stop | Verdict | Why |
| --- | --- | --- |
| [Environment variables](https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs) | Learn | Keep secrets and settings out of code |
| [Calling other APIs](https://nodejs.org/learn/getting-started/fetch) | Learn | Use the built in fetch |
| [SQLite](https://nodejs.org/api/sqlite.html) | Learn | A small database included with Node.js |
| [Debugging](https://nodejs.org/learn/getting-started/debugging) | Learn | Pause your program and look inside |

### Ring 0: Ready for work

Project: Add tests and safety checks to the notes API, then deploy it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Testing](https://nodejs.org/learn/test-runner/using-test-runner) | Learn | The test tool is already included |
| [Security basics](https://nodejs.org/learn/getting-started/security-best-practices) | Learn | Common attacks and how to avoid them |
| [TypeScript](https://nodejs.org/learn/typescript/run-natively) | Learn | Node.js can run many TypeScript files directly |
| [Development and production](https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production) | Learn | Settings change when real people arrive |
| [Streams](https://nodejs.org/learn/modules/how-to-use-streams) | Later | Handle big files piece by piece |

## What AI gets wrong

- AI may add the dotenv package just to read a .env file. Current Node.js can do that with the --env-file flag, so ask for it ([source](https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs)).
- AI may use methods ending in Sync inside a server, which makes everyone wait. Ask for the promise versions in request handlers ([source](https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking)).

Ask today: walk me through what happens, in order, when a request reaches this server, and which line could make others wait.

## How much it is used

- In the Stack Overflow 2026 survey, 46% of those answering about web frameworks had used Node.js. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework))

## Free courses

- [Node.js Learn, Node.js project](https://nodejs.org/learn/getting-started/introduction-to-nodejs). Official, current guide in short pages
- [NodeJS course, The Odin Project](https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs). Reading and projects you build yourself
- [Full Stack Open part 3, University of Helsinki](https://fullstackopen.com/en/part3/). Build a server and put it online
- [Back End Development and APIs, freeCodeCamp](https://www.freecodecamp.org/learn/back-end-development-and-apis-v9/). Practice in small steps

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Introduction to Node.js, Frontend Masters (now Master.dev)](https://frontendmasters.com/courses/node-js-v3/) | Four hour video course from 2023 | $39/month | [frontendmasters.com](https://frontendmasters.com/join/) |

## Books

- [Eloquent JavaScript, Marijn Haverbeke](https://eloquentjavascript.net/20_node.html). Its Node.js chapter is a gentle start. Free
- [Node.js Design Patterns, Casciaro and Mammino](https://nodejsdesignpatterns.com/). Deeper book, 2025 edition, for later. Paid

## YouTube

- [What is Node.js? JavaScript Back-End Tutorial](https://www.youtube.com/watch?v=P-fDVxjSXEw), Coding2GO. Eight minute picture of what Node.js is
- [Node JS Tutorial for Beginners 2026 (Learn Node JS from Scratch)](https://www.youtube.com/watch?v=FPJzYFgexJA), Code Bless You. Beginner lessons from the very start
- [Node.js Crash Course](https://www.youtube.com/watch?v=32M1al-Y6Ag), Traversy Media. Two hours of building with the basics
- [This is how the Node.js Event Loop really works](https://www.youtube.com/watch?v=paI6J8my3Yw), Software Developer Diaries. See how the event loop works
- [Node.js 26 Is Here! 6 Features That Change How You Write JavaScript](https://www.youtube.com/watch?v=9xfcYP8THC4), NodeSource official. Short tour of what Node.js 26 added

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [goldbergyoni/nodebestpractices](https://github.com/goldbergyoni/nodebestpractices) | Long, explained list of good habits | 106k | 2026-06-15 |
| [goldbergyoni/nodejs-testing-best-practices](https://github.com/goldbergyoni/nodejs-testing-best-practices) | Testing advice with examples | 4.4k | 2026-09-24 |
| [sindresorhus/awesome-nodejs](https://github.com/sindresorhus/awesome-nodejs) | Big list of packages and resources | 68k | 2026-09-02 |
| [TheOdinProject/curriculum](https://github.com/TheOdinProject/curriculum) | Free lessons and projects, in the open | 13k | 2026-12-25 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [nodejs/node](https://github.com/nodejs/node) | Node.js itself | 123k | 2026-12-29 |
| [expressjs/express](https://github.com/expressjs/express) | A simple, very common web framework | 70k | 2026-12-29 |
| [fastify/fastify](https://github.com/fastify/fastify) | A newer web framework with input checks | 38k | 2026-12-28 |
| [prisma/orm](https://github.com/prisma/orm) | Talk to databases with typed code | 48k | 2026-12-28 |
| [colinhacks/zod](https://github.com/colinhacks/zod) | Check that incoming data has the right shape | 45k | 2026-12-23 |
| [pinojs/pino](https://github.com/pinojs/pino) | Write logs you can search later | 18k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2009 | Ryan Dahl wrote the first version of Node.js | [wikipedia.org](https://en.wikipedia.org/wiki/Node.js) |
| 2011 | npm, the package manager for Node.js, reached version 1.0 | [nodejs.org](https://nodejs.org/en/blog/npm/npm-1-0-released) |
| 2015 | Node.js 4 joined the code with a split off project, io.js | [nodejs.org](https://nodejs.org/en/blog/announcements/foundation-v4-announce) |
| 2019 | The Node.js Foundation became part of the new OpenJS Foundation | [wikipedia.org](https://en.wikipedia.org/wiki/OpenJS_Foundation) |
| 2022 | Node.js 18 added the fetch function, still experimental then | [nodejs.org](https://nodejs.org/en/blog/announcements/v18-release-announce) |
| 2023 | Node.js 20 marked its built in test tool as stable | [nodejs.org](https://nodejs.org/en/blog/announcements/v20-release-announce) |
| 2025 | Running TypeScript by removing its types became stable | [nodejs.org](https://nodejs.org/en/blog/release/v25.2.0) |
| 2026 | Node.js 26 arrived with the new Temporal date tools switched on | [nodejs.org](https://nodejs.org/en/blog/release/v26.0.0) |

## Official sources

- [Node.js: Learn](https://nodejs.org/learn/getting-started/introduction-to-nodejs). The official beginner guide
- [Node.js: API documentation](https://nodejs.org/api/modules.html). Every built in module explained
- [Node.js: Releases](https://nodejs.org/en/about/previous-releases). See which version to install
- [Node.js: Blog](https://nodejs.org/en/blog). Releases and security notices
