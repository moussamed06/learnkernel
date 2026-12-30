# JavaScript

The language of the browser. No web job avoids it.

Last checked: 2026-12-29

## What it is

JavaScript is the language web pages use to react to you. Every browser runs it, so you need nothing but a browser to start. With Node.js it also runs on servers, which means one language can cover a whole site.

**Good for:** Anything that happens when someone clicks. Also servers, small desktop apps and browser games.

**Not for:** Pick something else for heavy maths and data (Python), or code that must control memory (C, Rust).

## The same small program

```javascript
const prices = { tea: 2, cake: 4, bread: 3 };

for (const [name, price] of Object.entries(prices)) {
  if (price <= 3) {
    console.log(name, price);
  }
}
```

```output
tea 2
bread 3
```

The curly brackets show what belongs together. The spaces are only for you.

## Path

### Ring 3: Make a page answer

Project: A button that counts, and remembers

| Stop | Verdict | Why |
| --- | --- | --- |
| [Variables](https://javascript.info/variables) | Learn | let when it changes, const when it doesn’t |
| [Conditions](https://javascript.info/ifelse) | Learn | Choose what happens |
| [Functions](https://javascript.info/function-basics) | Learn | Work with a name |
| [The console](https://javascript.info/devtools) | Learn | Where your mistakes are waiting |

### Ring 2: Change what people see

Project: A to-do list

| Stop | Verdict | Why |
| --- | --- | --- |
| [Arrays](https://javascript.info/array) | Learn | Lists of things |
| [Objects](https://javascript.info/object) | Learn | Things with properties |
| [The DOM](https://javascript.info/dom-nodes) | Learn | The page, as something you can change |
| [Events](https://javascript.info/introduction-browser-events) | Learn | Clicks, keys and forms |

### Ring 1: Talk to the outside

Project: A film search that uses a real API

| Stop | Verdict | Why |
| --- | --- | --- |
| [Promises](https://javascript.info/promise-basics) | Learn | Something that will be ready later |
| [async and await](https://javascript.info/async-await) | Learn | The same, but readable |
| [Fetch](https://javascript.info/fetch) | Learn | Get data from a server |
| [Modules](https://javascript.info/modules-intro) | Learn | Split the file before it gets scary |

### Ring 0: Run it anywhere

Project: Your film search with its own small server

| Stop | Verdict | Why |
| --- | --- | --- |
| [Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) | Learn | JavaScript without a browser |
| [Error handling](https://javascript.info/try-catch) | Learn | Fail in a way you can read |
| [Tests](https://nodejs.org/en/learn/test-runner/introduction) | Learn | Node has them built in |
| [The event loop](https://javascript.info/event-loop) | Later | Why the page froze |

## What AI gets wrong

- Text from a user put into innerHTML can run as code. Use textContent ([source](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)).
- == quietly converts types before it compares. Ask for === ([source](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness)).

Ask today: Explain what this function does to someone who can read HTML but not JavaScript. Then ask me to predict what happens if the list is empty.

## How much it is used

- 62.0% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 6 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [The Modern JavaScript Tutorial](https://javascript.info/). Best text course for understanding the language
- [The Odin Project](https://www.theodinproject.com/paths/full-stack-javascript). Best full path. Project-based and free
- [JavaScript Certification, freeCodeCamp](https://www.freecodecamp.org/learn/javascript-v9/). Runs in the browser, free certificate
- [Eloquent JavaScript](https://eloquentjavascript.net/). Free book. Harder than it looks

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [The Complete JavaScript Course (Udemy)](https://www.udemy.com/course/the-complete-javascript-course/) † | 71 hours, rated 4.7 | $199.99 list, often far less | [boot.dev](https://www.boot.dev/blog/javascript/best-javascript-courses) |
| [JavaScript: The Hard Parts v3 (Master.dev)](https://master.dev/courses/javascript-hard-parts-v3/) | For after the basics. Master.dev was Frontend Masters | $39/month or $390/year | [boot.dev](https://www.boot.dev/blog/javascript/best-javascript-courses) |

## Books

- [Eloquent JavaScript, Marijn Haverbeke](https://eloquentjavascript.net/). Thorough. Harder than it looks. Free to read
- [You Don’t Know JS, Kyle Simpson](https://github.com/getify/You-Dont-Know-JS). Why it behaves like that. Free to read

## YouTube

- [JavaScript Full Course for free 🌐](https://www.youtube.com/watch?v=lfmg-EJ8gm4), Bro Code. Long single-video course for beginners
- [JavaScript Programming - Full Course](https://www.youtube.com/watch?v=jS4aFq5-91M), freeCodeCamp.org. Exercise-led course from freeCodeCamp
- [JavaScript Full Course 2026 - Master Javascript in 22 Hours](https://www.youtube.com/watch?v=6_NrgoEkjnE), Coder Army. 22 hours, published May 2026

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [getify/You-Dont-Know-JS](https://github.com/getify/You-Dont-Know-JS) | Deep book series. Read it after your first project | 185k | 2026-10-31 |
| [leonardomso/33-js-concepts](https://github.com/leonardomso/33-js-concepts) | A checklist of concepts worth knowing | 67k | 2026-10-21 |
| [trekhleb/javascript-algorithms](https://github.com/trekhleb/javascript-algorithms) | Algorithms with explanations | 197k | 2026-07-26 |
| [airbnb/javascript](https://github.com/airbnb/javascript) | A widely used style guide | 148k | 2026-04-16 |
| [javascript-tutorial/en.javascript.info](https://github.com/javascript-tutorial/en.javascript.info) | Source of javascript.info | 26k | 2026-07-25 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [react/react](https://github.com/react/react) | Interfaces from reusable pieces | 252k | 2026-12-28 |
| [vuejs/core](https://github.com/vuejs/core) | The same idea with a gentler start | 56k | 2026-12-28 |
| [expressjs/express](https://github.com/expressjs/express) | The classic small web server | 70k | 2026-12-29 |
| [vitejs/vite](https://github.com/vitejs/vite) | Starts and builds your project | 85k | 2026-12-28 |
| [vitest-dev/vitest](https://github.com/vitest-dev/vitest) | Tests that run while you type | 18k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1995 | Brendan Eich builds the first version in ten days | [wikipedia.org](https://en.wikipedia.org/wiki/Brendan_Eich) |
| 1997 | It becomes a standard called ECMAScript | [wikipedia.org](https://en.wikipedia.org/wiki/ECMAScript) |
| 2005 | The name Ajax is coined for pages that update without reloading | [wikipedia.org](https://en.wikipedia.org/wiki/Ajax_%28programming%29) |
| 2009 | Node.js takes it out of the browser | [wikipedia.org](https://en.wikipedia.org/wiki/Node.js) |
| 2015 | ES6 brings classes, modules and arrow functions | [wikipedia.org](https://en.wikipedia.org/wiki/ECMAScript_version_history) |

## Official sources

- [MDN: Dynamic scripting with JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting). The reference professionals use
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

## roadmap.sh

[javascript](https://roadmap.sh/javascript)

† The site blocks automated checks, so open this link by hand before publishing.
