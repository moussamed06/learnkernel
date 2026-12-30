# Express

A small framework for building web servers and APIs on Node.js.

Last checked: 2026-12-29

## What it is

Express is a library that runs on Node.js and helps you answer web requests. You say which address and method you care about, then write a function that sends the reply. Extra steps, called middleware, can check or change a request on the way. It gives you little else, so you choose your own database and folder layout.

**Good for:** APIs, small websites and learning how servers work. Many tutorials and add-ons exist for it.

**Not for:** If you want one tool that covers screens and server together, look at Next.js. If you want more structure for a large team, look at NestJS.

**Before you start:** Know everyday JavaScript, including async/await, and how to run a Node.js script and install a package.

## The same small program

```js
import express from 'express';

const app = express();
const prices = { tea: 2, cake: 4, bread: 3 };

app.get('/', (req, res) => {
  const cheap = Object.entries(prices)
    .filter(([, price]) => price <= 3);

  res.json(Object.fromEntries(cheap));
});

app.listen(3000);
```

```output
{"tea":2,"bread":3}
```

One line says which request to answer, and res.json turns the result into a reply.

Tested: yes: saved as app.mjs, run with Express 5.3.0 on Node.js 26.15.1 and 22.22.0, then asked with curl

## Path

### Ring 3: Answer your first request

Project: A server with three pages of plain text

| Stop | Verdict | Why |
| --- | --- | --- |
| [Installing Express](https://expressjs.com/en/5x/starter/installing/) | Learn | Set up a new project |
| [Hello world](https://expressjs.com/en/5x/starter/hello-world/) | Learn | The smallest server that answers |
| [Basic routing](https://expressjs.com/en/5x/starter/basic-routing/) | Learn | Choose a reply by address and method |
| [Static files](https://expressjs.com/en/5x/starter/static-files/) | Learn | Send pages, images and styles |

### Ring 2: Routes and middleware

Project: A to-do API that keeps items in memory

| Stop | Verdict | Why |
| --- | --- | --- |
| [Routing](https://expressjs.com/en/5x/guide/routing/) | Learn | Read values from the address |
| [The request object](https://expressjs.com/en/5x/api/request/) | Learn | Find what the visitor sent |
| [The response object](https://expressjs.com/en/5x/api/response/) | Learn | Send text, JSON and status codes |
| [Using middleware](https://expressjs.com/en/5x/guide/using-middleware/) | Learn | Add steps that every request passes through |

### Ring 1: Build a real API

Project: A to-do API with a database and clear error messages

| Stop | Verdict | Why |
| --- | --- | --- |
| [Writing middleware](https://expressjs.com/en/5x/guide/writing-middleware/) | Learn | Make your own checking step |
| [Error handling](https://expressjs.com/en/5x/guide/error-handling/) | Learn | Reply sensibly when something breaks |
| [Databases](https://expressjs.com/en/guide/database-integration/) | Learn | Keep data after the server restarts |
| [CORS](https://expressjs.com/en/resources/middleware/cors/) | Learn | Let another website call your API |
| [Templates](https://expressjs.com/en/5x/guide/using-template-engines/) | Later | Build HTML pages on the server |

### Ring 0: Ready for work

Project: Add tests and safety settings to the to-do API, then deploy it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Untrusted input](https://expressjs.com/en/security/untrusted-input/) | Learn | Never trust what visitors send |
| [Security checklist](https://expressjs.com/en/security/) | Learn | Check these before going online |
| [Testing an API](https://fullstackopen.com/en/part4/testing_the_backend) | Learn | Check your routes still work |
| [Health checks and shutdown](https://expressjs.com/en/advanced/healthcheck-graceful-shutdown/) | Learn | Restart without cutting people off |
| [Performance habits](https://expressjs.com/en/advanced/best-practice-performance/) | Learn | Simple things that keep it quick |

## What AI gets wrong

- AI may write Express 4 paths such as app.get('/*'). Express 5 needs the wildcard to have a name, like '/*splat', so say you use Express 5 ([source](https://expressjs.com/en/guide/migrating-5/)).
- AI may wrap every async route in try and catch only to pass errors on. Express 5 does that itself when a promise rejects, so ask for simpler routes ([source](https://expressjs.com/en/5x/guide/error-handling/)).
- AI may use values from req.body without checking them. Ask it to check the type and shape of every value first ([source](https://expressjs.com/en/5x/api/request/)).

Ask today: what could a visitor send that would break this route? Explain each case before changing any code.

## How much it is used

- In the Stack Overflow 2026 survey, 16% of those answering about web frameworks had used Express. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework))

## Free courses

- [Express tutorial, MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs). Builds one complete app, step by step
- [Getting started, Express docs](https://expressjs.com/en/5x/starter/hello-world/). Official and short
- [Full Stack Open part 3, University of Helsinki](https://fullstackopen.com/en/part3/). Build an API and put it online
- [NodeJS course, The Odin Project](https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs). Projects using Express you build yourself

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [API Design in Node.js, Frontend Masters (now Master.dev)](https://frontendmasters.com/courses/api-design-nodejs-v5/) | Video course from 2025 building one API | $39/month | [frontendmasters.com](https://frontendmasters.com/join/) |
| [Learn HTTP Servers in TypeScript, Boot.dev](https://www.boot.dev/courses/learn-http-servers-typescript) | Hands-on lessons using mainly Express, not for beginners | $399/year | [boot.dev](https://www.boot.dev/pricing) |

## Books

- [Express in Action, Evan M. Hahn](https://www.manning.com/books/express-in-action). Clear ideas, but written in 2016 for Express 4. Paid

## YouTube

- [Express JS Crash Course for Beginners (WATCH NOW)](https://www.youtube.com/watch?v=NuyMcxiuaxE), Code Bless You. Short crash course to get the shape
- [Express.js Full Course 2026 🔥 | Complete Backend Course for Beginners](https://www.youtube.com/watch?v=SCbP_P9EMH4), CodeNationX. Long course for going through slowly
- [Node.js REST API Full Course: Express 5, TypeScript, MongoDB, JWT Auth, Testing and 4 Real Projects](https://www.youtube.com/watch?v=hPdvNfboB78), Codesintech. Express 5 with TypeScript, tests and projects
- [🤯 Express.js 5 is here (since a month already, actually)](https://www.youtube.com/watch?v=-MMjFX5UfN4), Academind. What changed in Express 5
- [How To Set Up Express 5 For Production In 2025](https://www.youtube.com/watch?v=Wg2U_kZmJ0Q), Jan Hesters. Setting up Express 5 for real use

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [mdn/express-locallibrary-tutorial](https://github.com/mdn/express-locallibrary-tutorial) | Complete example app from the MDN tutorial | 1.3k | 2026-12-15 |
| [goldbergyoni/nodebestpractices](https://github.com/goldbergyoni/nodebestpractices) | Good habits for Node.js servers | 106k | 2026-06-15 |
| [gothinkster/node-express-realworld-example-app](https://github.com/gothinkster/node-express-realworld-example-app) | A blog style API to read and compare | 3.8k | 2024-05-01 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [expressjs/express](https://github.com/expressjs/express) | The framework itself | 70k | 2026-12-29 |
| [expressjs/cors](https://github.com/expressjs/cors) | Controls which websites may call you | 6.2k | 2026-06-02 |
| [helmetjs/helmet](https://github.com/helmetjs/helmet) | Sets safer response headers | 11k | 2026-12-14 |
| [expressjs/morgan](https://github.com/expressjs/morgan) | Logs each request | 8.2k | 2026-11-01 |
| [colinhacks/zod](https://github.com/colinhacks/zod) | Check that incoming data has the right shape | 45k | 2026-12-23 |
| [forwardemail/supertest](https://github.com/forwardemail/supertest) | Test your routes without a browser | 14k | 2026-12-05 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2010 | The first versions of Express came out | [expressjs.com](https://expressjs.com/en/support/) |
| 2014 | Express 4 was released | [expressjs.com](https://expressjs.com/en/support/) |
| 2014 | The company StrongLoop took over managing the project | [wikipedia.org](https://en.wikipedia.org/wiki/Express.js) |
| 2016 | IBM said it would move Express under the Node.js Foundation | [wikipedia.org](https://en.wikipedia.org/wiki/Express.js) |
| 2024 | Express 5 was released after ten years of work | [expressjs.com](https://expressjs.com/en/blog/2024-10-15-v5-release/) |
| 2025 | Express 5 became the version npm installs by default | [expressjs.com](https://expressjs.com/en/blog/2025-03-31-v5-1-latest-release/) |
| 2026 | The team announced that Express 4 support ends after 2027 | [expressjs.com](https://expressjs.com/en/blog/express-4-end-of-life/) |

## Official sources

- [Express: Getting started](https://expressjs.com/en/5x/starter/installing/). The official first steps
- [Express: API reference](https://expressjs.com/en/5x/api/). Every method explained
- [Express: Moving to Express 5](https://expressjs.com/en/guide/migrating-5/). Spot old code in tutorials
- [Express: Security checklist](https://expressjs.com/en/security/). Read before going online
- [Express: Version support](https://expressjs.com/en/support/). Which versions still get fixes
