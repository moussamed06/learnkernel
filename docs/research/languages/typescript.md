# TypeScript

JavaScript with types. Learn it second, not first.

Last checked: 2026-12-29

## What it is

TypeScript is JavaScript plus labels that say what kind of thing each value is. A checker reads the labels and complains before you run anything. When it is done, the labels are removed and plain JavaScript is left.

**Good for:** Projects that will grow, teams, and code that an AI helps to write, because the checker catches some of the nonsense.

**Not for:** Skip it for your first month. Learn JavaScript, then add this.

## The same small program

```typescript
const prices: Record<string, number> = {
  tea: 2, cake: 4, bread: 3
};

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

Compare it with JavaScript. The only new part says that names are text and prices are numbers.

## Path

### Ring 3: Add labels to code you know

Project: Your to-do list, with types

| Stop | Verdict | Why |
| --- | --- | --- |
| [Why types](https://www.typescriptlang.org/docs/handbook/2/basic-types.html) | Learn | What the checker does for you |
| [Everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) | Learn | Text, numbers, lists |
| [Objects](https://www.typescriptlang.org/docs/handbook/2/objects.html) | Learn | Describe the shape of a thing |
| [Coming from JavaScript](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html) | Learn | What stays the same |

### Ring 2: Say “this or that”

Project: A form that can’t be sent half empty

| Stop | Verdict | Why |
| --- | --- | --- |
| [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) | Learn | Check first, then use |
| [Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html) | Learn | Say what goes in and out |
| [tsconfig](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) | Learn | Turn on strict on day one |

### Ring 1: Types that adapt

Project: Typed answers from a real API

| Stop | Verdict | Why |
| --- | --- | --- |
| [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) | Learn | One function, many types |
| [Utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html) | Learn | Small tools that ship with it |
| [Types for libraries](https://www.typescriptlang.org/docs/handbook/2/type-declarations.html) | Learn | Where they come from |

### Ring 0: Bigger projects

Project: Move one old JavaScript project over

| Stop | Verdict | Why |
| --- | --- | --- |
| [Migrating from JavaScript](https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html) | Learn | File by file |
| [Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html) | Learn | How files find each other |
| [Conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) | Later | Clever. Often too clever |

## What AI gets wrong

- “any” switches the checker off. AI reaches for it when it is stuck ([source](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)).
- Types are gone when the program runs, so data from outside still needs a real check ([source](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)).

Ask today: This code uses “any” in three places. For each one, ask me what the value really is before you suggest a type.

## How much it is used

- 43.8% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 42 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [Beginner's TypeScript, Total TypeScript](https://www.totaltypescript.com/tutorials/beginners-typescript). Best free practice for how types work
- [Full Stack Open, part 9](https://fullstackopen.com/en/part9). TypeScript inside a real app
- [Learn TypeScript, Scrimba](https://scrimba.com/learn-typescript-c03c). Edit the teacher's code as you watch

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Total TypeScript](https://www.totaltypescript.com/) | The deepest option. More than a beginner needs | $250 Essentials, $795 Complete | [boot.dev](https://www.boot.dev/blog/javascript/best-typescript-courses) |
| [Understanding TypeScript (Udemy)](https://www.udemy.com/course/understanding-typescript/) † | The sensible paid pick for beginners | $129.99 list, often far less | [boot.dev](https://www.boot.dev/blog/javascript/best-typescript-courses) |

## Books

- [TypeScript Deep Dive, Basarat Ali Syed](https://basarat.gitbook.io/typescript). Good to look things up in. Free to read
- [Effective TypeScript, Dan Vanderkam](https://effectivetypescript.com/). Better habits, one at a time. Paid

## YouTube

- [Learn TypeScript – Full Tutorial](https://www.youtube.com/watch?v=30LWjhZzg50), freeCodeCamp.org. Full tutorial from freeCodeCamp
- [TypeScript Tutorial for Beginners](https://www.youtube.com/watch?v=d56mG7DezGs), Programming with Mosh. Short introduction

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [total-typescript/beginners-typescript-tutorial](https://github.com/total-typescript/beginners-typescript-tutorial) | Exercises for the free Total TypeScript course | 8.0k | 2026-08-07 |
| [type-challenges/type-challenges](https://github.com/type-challenges/type-challenges) | Puzzles. Fun, but not for beginners | 49k | 2026-10-26 |
| [microsoft/TypeScript](https://github.com/microsoft/TypeScript) | The compiler itself | 112k | 2026-12-28 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [angular/angular](https://github.com/angular/angular) | A full framework, all in TypeScript | 102k | 2026-12-28 |
| [nestjs/nest](https://github.com/nestjs/nest) | Servers with a clear structure | 78k | 2026-12-28 |
| [colinhacks/zod](https://github.com/colinhacks/zod) | Check data while the program runs | 45k | 2026-12-23 |
| [prisma/orm](https://github.com/prisma/orm) | Talk to a database with types | 48k | 2026-12-28 |
| [trpc/trpc](https://github.com/trpc/trpc) | Types shared by page and server | 41k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2012 | Microsoft shows it to the public | [devblogs.microsoft.com](https://devblogs.microsoft.com/typescript/ten-years-of-typescript/) |
| 2014 | Version 1.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/TypeScript) |
| 2016 | Angular 2 arrives, written in TypeScript | [wikipedia.org](https://en.wikipedia.org/wiki/Angular_%28web_framework%29) |
| 2025 | It becomes the most used language on GitHub | [github.blog](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/) |
| 2026 | TypeScript 7 arrives, a much faster version written in Go | [devblogs.microsoft.com](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) |

## Official sources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript Playground](https://www.typescriptlang.org/play/). Try it without installing anything

## roadmap.sh

[typescript](https://roadmap.sh/typescript)

† The site blocks automated checks, so open this link by hand before publishing.
