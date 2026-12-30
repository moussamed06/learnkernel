# Next.js

Build whole websites with React, both the pages and the server.

Last checked: 2026-12-29

## What it is

Next.js is a framework built on React. You make folders and files inside an app folder, and they become the addresses of your site. Components run on the server by default, and you mark the ones that need clicks or state to run in the browser too.

**Good for:** Websites and web apps that need several pages, data from a database and to show up well in search, such as shops and blogs.

**Not for:** For an app that lives behind a login and only talks to an existing API, React with Vite is simpler. For a mostly static content site, look at Astro.

**Before you start:** Learn React basics first: components, props and state, plus a little TypeScript.

## The same small program

```ts
const prices = { tea: 2, cake: 4, bread: 3 };

export default function Page() {
  const cheap = Object.entries(prices)
    .filter(([, price]) => price <= 3);

  return (
    <ul>
      {cheap.map(([name, price]) => (
        <li key={name}>{`${name} ${price}`}</li>
      ))}
    </ul>
  );
}
```

```output
• tea 2
• bread 3
```

This file is app/page.tsx: its place in the folders makes it the home page, and it runs on the server.

Tested: yes: built with next build and served with next start on Next.js 16.5.3; the page sent back tea 2 and bread 3 (a two-line layout file sits beside it)

## Path

### Ring 3: Make pages

Project: A small site about a hobby, with three linked pages

| Stop | Verdict | Why |
| --- | --- | --- |
| [Create a project](https://nextjs.org/docs/app/getting-started/installation) | Learn | One command gives you a working site |
| [Layouts and pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) | Learn | Folders and files become your addresses |
| [Links and navigation](https://nextjs.org/docs/app/getting-started/linking-and-navigating) | Learn | Move between pages quickly |
| [Styling](https://nextjs.org/docs/app/getting-started/css) | Learn | Make your pages look right |

### Ring 2: Show real data

Project: A blog that reads posts and gives each one an address

| Stop | Verdict | Why |
| --- | --- | --- |
| [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) | Learn | The most important idea in Next.js |
| [Fetching data](https://nextjs.org/docs/app/getting-started/fetching-data) | Learn | Show data from a database or API |
| [Dynamic routes](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes) | Learn | One file serves many addresses |
| [Error handling](https://nextjs.org/docs/app/getting-started/error-handling) | Learn | Show something helpful when things break |

### Ring 1: Let people change data

Project: A guestbook with sign-in, a form and a database

| Stop | Verdict | Why |
| --- | --- | --- |
| [Changing data](https://nextjs.org/docs/app/getting-started/mutating-data) | Learn | Server Functions save what people send |
| [Forms](https://nextjs.org/docs/app/guides/forms) | Learn | Take input and check it on the server |
| [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) | Learn | Answer requests like a small API |
| [Sign-in](https://nextjs.org/docs/app/guides/authentication) | Learn | Know who is using your site |
| [Caching](https://nextjs.org/docs/app/getting-started/caching) | Learn | Decide what is saved and for how long |

### Ring 0: Ready for work

Project: Check access, add a browser test and publish the guestbook

| Stop | Verdict | Why |
| --- | --- | --- |
| [Data security](https://nextjs.org/docs/app/guides/data-security) | Learn | Keep private data on the server |
| [Browser tests](https://nextjs.org/docs/app/guides/testing/playwright) | Learn | Check the whole site as a visitor would |
| [Titles and share images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) | Learn | Help people find and share your pages |
| [Deploying](https://nextjs.org/docs/app/getting-started/deploying) | Learn | Put your site online |
| [Proxy](https://nextjs.org/docs/app/getting-started/proxy) | Later | Only needed to redirect or rewrite requests |

## What AI gets wrong

- AI may read params or cookies as plain values. Since Next.js 16 you must await them, so ask for the async form ([source](https://nextjs.org/docs/app/guides/upgrading/version-16)).
- AI may create a middleware.ts file. Next.js 16 renamed it to proxy, so ask for proxy.ts ([source](https://nextjs.org/docs/app/guides/upgrading/version-16)).
- AI may rely on an older Next.js than yours. Ask it to read the docs that ship with your installed version first ([source](https://nextjs.org/docs/app/guides/ai-agents)).

Ask today: does this component run on the server or in the browser, and why? What would break if it moved?

## How much it is used

- In the Stack Overflow 2026 survey, 20.6% of those answering about web frameworks had used Next.js. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework.md))

## Free courses

- [Learn Next.js, Vercel](https://nextjs.org/learn). Official course that builds a dashboard app
- [Getting Started, Next.js docs](https://nextjs.org/docs/app/getting-started). Short official pages for each core idea
- [Full Stack Open Next.js, University of Helsinki](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-nextjs). University course, best once you know databases

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [The Road to Next, Robin Wieruch](https://www.road-to-next.com/) | Long course building one full product | $249 | [road-to-next.com](https://www.road-to-next.com/) |

## Books

- [Next.js Handbook, Flavio Copes](https://flaviocopes.com/ebooks/nextjs-handbook). Free for your email address, covers Next.js 16. Free
- [Next.js, The Comprehensive Guide, Florian Wessels](https://leanpub.com/comprehensive-nextjs-guide). One project from start to finish, still being written. Paid

## YouTube

- [Next.js Tutorial 2026 (UPDATED) - Full Course - Start Your Next.js Journey Here](https://www.youtube.com/watch?v=jZInNd6djz4), ByteGrad. Clear overview of Next.js from mid 2026
- [Next.js 16 Full Course | Build and Deploy a Production-Ready Full Stack App](https://www.youtube.com/watch?v=I1V9YWqRIeI), JS Mastery. Build a full app with Next.js 16
- [Next.js 16 Full Stack Course (8+ Hours) | Auth, Caching, Server Actions & Much More](https://www.youtube.com/watch?v=MZbwu3-uz3Y), Jan Marshal. Long course with sign-in and caching
- [Next.js Finally Fixed Caching](https://www.youtube.com/watch?v=nHnw3pusFXw), Web Dev Simplified. Explains the newer way of caching

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [vercel/next-learn](https://github.com/vercel/next-learn) | Code for the official course | 4.8k | 2026-07-29 |
| [unicodeveloper/awesome-nextjs](https://github.com/unicodeveloper/awesome-nextjs) | Long list of Next.js guides and examples | 11k | 2026-11-02 |
| [vercel/platforms](https://github.com/vercel/platforms) | One app serving many sites | 6.7k | 2026-07-08 |
| [ixartz/Next-js-Boilerplate](https://github.com/ixartz/Next-js-Boilerplate) | See how a full project is set up | 13k | 2026-12-19 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [vercel/next.js](https://github.com/vercel/next.js) | The framework itself | 144k | 2026-12-27 |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | Style pages with small class names | 99k | 2026-12-09 |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | Ready components you copy into your project | 132k | 2026-12-29 |
| [prisma/orm](https://github.com/prisma/orm) | Talk to a database with typed code | 48k | 2026-12-28 |
| [better-auth/better-auth](https://github.com/better-auth/better-auth) | Adds sign-in to your app | 31k | 2026-12-29 |
| [colinhacks/zod](https://github.com/colinhacks/zod) | Checks data that people send you | 45k | 2026-12-23 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2016 | Next.js is released as open source | [vercel.com](https://vercel.com/blog/next) |
| 2019 | Next.js 9 added built-in TypeScript support | [nextjs.org](https://nextjs.org/blog/next-9) |
| 2022 | Next.js 13 introduced the new app directory | [nextjs.org](https://nextjs.org/blog/next-13) |
| 2023 | Next.js 13.4 marked the App Router as stable | [nextjs.org](https://nextjs.org/blog/next-13-4) |
| 2024 | Next.js 15 stopped caching GET Route Handlers by default | [nextjs.org](https://nextjs.org/blog/next-15) |
| 2025 | Next.js 16 added Cache Components and made Turbopack the default | [nextjs.org](https://nextjs.org/blog/next-16) |
| 2026 | Next.js 16.5 brought faster builds and Go Route Handlers | [nextjs.org](https://nextjs.org/blog/next-16-5) |

## Official sources

- [Next.js documentation](https://nextjs.org/docs). The official reference
- [Next.js: Upgrading to version 16](https://nextjs.org/docs/app/guides/upgrading/version-16). What changed from older tutorials
- [Next.js: Production checklist](https://nextjs.org/docs/app/guides/production-checklist). Check these before going live
- [Next.js blog](https://nextjs.org/blog). Releases and security notices
