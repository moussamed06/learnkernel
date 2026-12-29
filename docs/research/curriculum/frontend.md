# Frontend: everything to learn

The full list for the [Frontend page](../fields/frontend.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: make a page

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| How the web works | Learn | What happens between typing an address and seeing a page | how the internet works; HTTP; domain names; hosting; DNS; how browsers work |
| HTML | Learn | The structure of a page | the basics; semantic HTML (tags that say what they mean); forms and validation; accessibility; SEO basics |
| CSS | Learn | How it looks | the basics; layouts (flexbox and grid); responsive design for phones |
| Version control | Learn | Undo, history and teamwork | Git; GitHub; GitLab or Bitbucket if your team uses them |

## Ring 2: make it react

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| JavaScript | Learn | Behaviour in the browser | the basics; DOM manipulation (changing the page from code); Fetch API, and Ajax (XHR) in older code |
| Packages | Learn | Using other people's code | npm; pnpm; yarn |
| Tidy code | Learn | Let tools argue about style | ESLint; Prettier; linters and formatters |
| Browser features | Later | Look up when a project needs one | storage; WebSockets; Server-Sent Events; service workers; location; notifications; device orientation; payments; credentials |

## Ring 1: build an app

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| A framework | Learn | Pick one and finish something | React (our pick); Vue.js; Angular; Svelte; Solid JS; Qwik |
| Types | Learn | Catch mistakes before you run the code | TypeScript as the type checker |
| Styling at scale | Later | When one CSS file gets messy | Tailwind; BEM naming and CSS architecture; Sass; PostCSS; preprocessors; CSS Modules; CSS-in-JS; Styled Components; Panda CSS; Shadcn UI; Mantine |
| Build tools | Later | Vite is enough at first. The rest you will meet at work | Vite; esbuild; SWC; Rollup; Webpack; Parcel; module bundlers |
| Testing | Learn | Proof that it still works | Vitest; Jest; Playwright; Cypress |
| Logins | Learn | Who is this user | JWT; OAuth; SSO; basic auth; session auth |
| Web security | Learn | The basics nobody should skip | HTTPS; CORS; Content Security Policy; OWASP risks |

## Ring 0: ship and specialise

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Rendering on the server (SSR) | Later | Faster first load, better for search | React with Next.js, Astro or react-router; Vue with Nuxt.js; Svelte with Svelte Kit; Angular's own |
| Static site generators | Later | For blogs and docs | Astro; Eleventy; Next.js; Nuxt.js; Vuepress |
| Speed | Learn | Slow pages lose people | performance metrics; Lighthouse; DevTools; performance best practices; PRPL pattern; RAIL model; measure, then improve |
| GraphQL | Later | Ask an API for exactly the fields you need | GraphQL; Apollo; Relay Modern |
| Web components | Later | Components without a framework | custom elements; HTML templates; Shadow DOM |
| Beyond the browser | Later | Reuse your skills elsewhere | PWAs (installable sites); mobile apps with React Native, Flutter or Ionic; desktop apps with Electron, Tauri or Flutter |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| State and data fetching | Learn | Where data lives, and what to show while it loads | client state; server state; loading, empty and error screens; TanStack Query | [react.dev](https://react.dev/learn/managing-state) |
| Core Web Vitals | Learn | How Google measures a slow page | LCP; INP; CLS | [web.dev](https://web.dev/articles/vitals) |
| Server and client components | Later | Which code runs where. Next.js expects you to know | React Server Components; hydration | [react.dev](https://react.dev/reference/rsc/server-components) |
| Design systems | Later | Shared parts, so pages match | design tokens; Storybook; reading a Figma file | [storybook.js.org](https://storybook.js.org/docs) |
| Error tracking | Later | Hear about a crash before the complaint | Sentry; source maps | [survey.stackoverflow.co](https://survey.stackoverflow.co/2026/technology/data) |

## Where the topics come from

Topic names were checked against the [roadmap.sh frontend roadmap](https://roadmap.sh/frontend), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
