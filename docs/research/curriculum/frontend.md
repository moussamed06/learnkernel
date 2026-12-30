# Frontend: everything to learn

The full list for the [Frontend page](../fields/frontend.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: make a page

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| How the web works | Learn | What happens between typing an address and seeing a page | [how the internet works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work); [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview); [domain names](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name); [hosting](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website); [DNS](https://www.freecodecamp.org/news/how-dns-works-the-internets-address-book/); [how browsers work](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work) |
| HTML | Learn | The structure of a page | [the basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax); [semantic HTML (tags that say what they mean)](https://web.dev/learn/html/semantic-html); [forms and validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation); [accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility); [SEO basics](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| CSS | Learn | How it looks | [the basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics); [layouts (flexbox and grid)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout); [responsive design for phones](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) |
| Version control | Learn | Undo, history and teamwork | [Git](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository); [GitHub](https://docs.github.com/en/get-started/using-github/hello-world); [GitLab or Bitbucket if your team uses them](https://docs.gitlab.com/tutorials/make_first_git_commit/) |

## Ring 2: make it react

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| JavaScript | Learn | Behaviour in the browser | [the basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting); [DOM manipulation (changing the page from code)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting); [Fetch API, and Ajax (XHR) in older code](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests) |
| Packages | Learn | Using other people's code | [npm](https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager); [pnpm](https://pnpm.io/motivation); [yarn](https://yarnpkg.com/getting-started) |
| Tidy code | Learn | Let tools argue about style | [ESLint](https://eslint.org/docs/latest/use/getting-started); [Prettier](https://prettier.io/docs/); [linters and formatters](https://prettier.io/docs/comparison) |
| Browser features | Later | Look up when a project needs one | [storage](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API); [WebSockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_client_applications); [Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events); [service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers); [location](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API/Using_the_Geolocation_API); [notifications](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API); [device orientation](https://developer.mozilla.org/en-US/docs/Web/API/Device_orientation_events/Detecting_device_orientation); [payments](https://developer.mozilla.org/en-US/docs/Web/API/Payment_Request_API/Using_the_Payment_Request_API); [credentials](https://developer.mozilla.org/en-US/docs/Web/API/Credential_Management_API) |

## Ring 1: build an app

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| A framework | Learn | Pick one and finish something | [React (our pick)](https://react.dev/learn); [Vue.js](https://vuejs.org/guide/introduction.html); [Angular](https://angular.dev/tutorials/learn-angular); [Svelte](https://svelte.dev/tutorial/svelte/welcome-to-svelte); [Solid JS](https://docs.solidjs.com/getting-started/quick-start); [Qwik](https://qwik.dev/docs/getting-started/) |
| Types | Learn | Catch mistakes before you run the code | [TypeScript as the type checker](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html) |
| Styling at scale | Later | When one CSS file gets messy | [Tailwind](https://tailwindcss.com/docs/styling-with-utility-classes); [BEM naming and CSS architecture](https://css-tricks.com/bem-101/); [Sass](https://sass-lang.com/guide/); [PostCSS](https://postcss.org/); [preprocessors](https://developer.mozilla.org/en-US/docs/Glossary/CSS_preprocessor); [CSS Modules](https://css-tricks.com/css-modules-part-1-need/); [CSS-in-JS](https://css-tricks.com/a-thorough-analysis-of-css-in-js/); [Styled Components](https://styled-components.com/docs/basics); [Panda CSS](https://panda-css.com/docs/get-started/why-panda); [Shadcn UI](https://ui.shadcn.com/docs); [Mantine](https://mantine.dev/getting-started/) |
| Build tools | Later | Vite is enough at first. The rest you will meet at work | [Vite](https://vite.dev/guide/); [esbuild](https://esbuild.github.io/getting-started/); [SWC](https://swc.rs/docs/getting-started); [Rollup](https://rollupjs.org/tutorial/); [Webpack](https://webpack.js.org/guides/getting-started/); [Parcel](https://parceljs.org/getting-started/webapp/); [module bundlers](https://webpack.js.org/concepts/) |
| Testing | Learn | Proof that it still works | [Vitest](https://vitest.dev/guide/); [Jest](https://jestjs.io/docs/getting-started); [Playwright](https://playwright.dev/docs/writing-tests); [Cypress](https://docs.cypress.io/app/end-to-end-testing/writing-your-first-end-to-end-test) |
| Logins | Learn | Who is this user | [JWT](https://www.jwt.io/introduction); [OAuth](https://auth0.com/intro-to-iam/what-is-oauth-2); [SSO](https://auth0.com/docs/authenticate/single-sign-on); [basic auth](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication); [session auth](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Session_management) |
| Web security | Learn | The basics nobody should skip | [HTTPS](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security); [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS); [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP); [OWASP risks](https://top10.owasp.org/2025/) |

## Ring 0: ship and specialise

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Rendering on the server (SSR) | Later | Faster first load, better for search | [React with Next.js, Astro or react-router](https://nextjs.org/learn); [Vue with Nuxt.js](https://nuxt.com/docs/4.x/guide/concepts/rendering); [Svelte with Svelte Kit](https://svelte.dev/tutorial/kit/introducing-sveltekit); [Angular's own](https://angular.dev/guide/ssr) |
| Static site generators | Later | For blogs and docs | [Astro](https://docs.astro.build/en/tutorial/0-introduction/); [Eleventy](https://www.11ty.dev/docs/); [Next.js](https://nextjs.org/docs/app/guides/static-exports); [Nuxt.js](https://nuxt.com/docs/4.x/getting-started/prerendering); [Vuepress](https://vuepress.vuejs.org/guide/getting-started.html) |
| Speed | Learn | Slow pages lose people | [performance metrics](https://web.dev/articles/user-centric-performance-metrics); [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview); [DevTools](https://developer.chrome.com/docs/devtools/overview); [performance best practices](https://web.dev/learn/performance); [PRPL pattern](https://web.dev/articles/apply-instant-loading-with-prpl); [RAIL model](https://web.dev/articles/rail); [measure, then improve](https://web.dev/articles/vitals-measurement-getting-started) |
| GraphQL | Later | Ask an API for exactly the fields you need | [GraphQL](https://graphql.org/learn/); [Apollo](https://www.apollographql.com/docs/react/get-started); [Relay Modern](https://relay.dev/docs/tutorial/intro/) |
| Web components | Later | Components without a framework | [custom elements](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements); [HTML templates](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_templates_and_slots); [Shadow DOM](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM) |
| Beyond the browser | Later | Reuse your skills elsewhere | [PWAs (installable sites)](https://web.dev/learn/pwa); [mobile apps with React Native, Flutter or Ionic](https://reactnative.dev/docs/getting-started); [desktop apps with Electron, Tauri or Flutter](https://www.electronjs.org/docs/latest/tutorial/tutorial-first-app) |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| State and data fetching | Learn | Where data lives, and what to show while it loads | [client state](https://react.dev/learn/managing-state); [server state](https://tanstack.com/query/latest/docs/framework/react/overview); [loading, empty and error screens](https://design-system.agriculture.gov.au/patterns/loading-error-empty-states); [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/guides/queries) | [react.dev](https://react.dev/learn/managing-state) | 1 |
| Core Web Vitals | Learn | How Google measures a slow page | [LCP](https://web.dev/articles/lcp); [INP](https://web.dev/articles/inp); [CLS](https://web.dev/articles/cls) | [web.dev](https://web.dev/articles/vitals) | 0 |
| Server and client components | Later | Which code runs where. Next.js expects you to know | [React Server Components](https://react.dev/reference/rsc/server-components); [hydration](https://react.dev/reference/react-dom/client/hydrateRoot) | [react.dev](https://react.dev/reference/rsc/server-components) | 0 |
| Design systems | Later | Shared parts, so pages match | [design tokens](https://css-tricks.com/what-are-design-tokens/); [Storybook](https://storybook.js.org/tutorials/intro-to-storybook/); [reading a Figma file](https://help.figma.com/hc/en-us/articles/22012921621015-Guide-to-inspecting) | [storybook.js.org](https://storybook.js.org/docs) | 1 |
| Error tracking | Later | Hear about a crash before the complaint | [Sentry](https://docs.sentry.io/platforms/javascript/); [source maps](https://web.dev/articles/source-maps) | [survey.stackoverflow.co](https://survey.stackoverflow.co/2026/technology/data) | 0 |
| Modern CSS | Learn | Newer CSS does jobs that once needed scripts | container queries; nesting; cascade layers; :has() | [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) | 2 |
| Browser support | Learn | Check a feature works before you use it | Baseline; Can I use; progressive enhancement | [web.dev](https://web.dev/baseline) | 2 |
| Package safety | Learn | Installed packages can carry harmful code | lockfiles; checking a package before adding it; trusted publishing | [github.blog](https://github.blog/security/supply-chain-security/our-plan-for-a-more-secure-npm-supply-chain/) | 2 |
| Coding with AI | Learn | Agents write drafts that you must check | asking for code; reading diffs; testing AI output; code review | [github.blog](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/) | 1 |
| Deploying and CI | Learn | Put changes online safely and automatically | continuous integration; preview builds; continuous deployment | [docs.github.com](https://docs.github.com/en/actions/get-started/understand-github-actions) | 0 |
| AI features in pages | Later | Chat boxes and streaming answers are new interface work | streaming replies; calling a model through your server; AI SDK | [ai-sdk.dev](https://ai-sdk.dev/docs/introduction) | 0 |

## Where the topics come from

Topic names were checked against the [roadmap.sh frontend roadmap](https://roadmap.sh/frontend), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
