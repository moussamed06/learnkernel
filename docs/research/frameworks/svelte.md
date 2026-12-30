# Svelte

Write small components that a compiler turns into fast web pages.

Last checked: 2026-12-29

## What it is

Svelte is a tool for building what people see and click. You write components in HTML, CSS and JavaScript, plus a few special words such as $state. A compiler turns them into plain JavaScript before anyone visits. SvelteKit, from the same team, adds pages and server code.

**Good for:** Interactive sites and apps where you want little code and light pages. It is a friendly first framework.

**Not for:** If you want what more people use, look at React or Vue. A page of mostly text only needs HTML.

**Before you start:** Know HTML, CSS and basic JavaScript, including functions and arrays.

## The same small program

```js
<script>
  let items = $state([
    { name: 'tea', price: 2 },
    { name: 'cake', price: 4 },
    { name: 'bread', price: 3 }
  ]);
  let cheap = $derived(items.filter((i) => i.price <= 3));
</script>

<ul>
  {#each cheap as item (item.name)}
    <li>{item.name} {item.price}</li>
  {/each}
</ul>
```

```output
• tea 2
• bread 3
```

$derived keeps the cheap list correct without you updating it by hand.

Tested: yes, compiled and server rendered to HTML with Svelte 5.63.1 on Node 22

## Path

### Ring 3: Make a page react

Project: A click counter and a short shopping list

| Stop | Verdict | Why |
| --- | --- | --- |
| [Your first component](https://svelte.dev/tutorial/svelte/your-first-component) | Learn | See how one .svelte file works |
| [State with $state](https://svelte.dev/tutorial/svelte/state) | Learn | Make the page follow your data |
| [Events](https://svelte.dev/tutorial/svelte/dom-events) | Learn | React to clicks and typing |
| [Lists with each](https://svelte.dev/tutorial/svelte/each-blocks) | Learn | Show one line for every item |

### Ring 2: Build with components

Project: A to-do list with a form and reusable items

| Stop | Verdict | Why |
| --- | --- | --- |
| [Derived values](https://svelte.dev/tutorial/svelte/derived-state) | Learn | Work out new values from old ones |
| [Props](https://svelte.dev/tutorial/svelte/declaring-props) | Learn | Pass data into a component |
| [Form bindings](https://svelte.dev/tutorial/svelte/text-inputs) | Learn | Keep inputs and data in step |
| [Snippets](https://svelte.dev/tutorial/svelte/snippets-and-render-tags) | Learn | Reuse pieces of markup |
| [Effects](https://svelte.dev/docs/svelte/$effect) | Later | Only for work outside your data |

### Ring 1: Make an app with SvelteKit

Project: A small blog with several pages and a contact form

| Stop | Verdict | Why |
| --- | --- | --- |
| [SvelteKit routing](https://svelte.dev/docs/kit/routing) | Learn | Each folder can become a page |
| [Loading data](https://svelte.dev/docs/kit/load) | Learn | Fetch what a page needs before showing it |
| [Form actions](https://svelte.dev/docs/kit/form-actions) | Learn | Send forms safely to your server |
| [Shared state](https://svelte.dev/tutorial/svelte/universal-reactivity) | Later | Share data between components and files |

### Ring 0: Get ready for work

Project: Add tests and TypeScript to your app and publish it

| Stop | Verdict | Why |
| --- | --- | --- |
| [TypeScript](https://svelte.dev/docs/svelte/typescript) | Learn | Catch mistakes before you run the code |
| [Testing](https://svelte.dev/docs/svelte/testing) | Learn | Check your app still works after changes |
| [Accessibility](https://svelte.dev/docs/kit/accessibility) | Learn | Make pages everyone can use |
| [Building and deploying](https://svelte.dev/docs/kit/adapters) | Learn | Put your app on the web |

## What AI gets wrong

- AI may write old Svelte 4 code, with export let and $: lines. Ask for Svelte 5 runes such as $state, $derived and $props ([source](https://svelte.dev/docs/svelte/v5-migration-guide)).
- AI may use $effect to copy one value into another. Ask it to use $derived instead ([source](https://svelte.dev/docs/svelte/$effect)).
- AI may set up SvelteKit the old way, with svelte.config.js and $lib. Ask for SvelteKit 3 setup ([source](https://svelte.dev/blog/sveltekit-3-is-here)).

Ask today: Show me where this value changes and why the page updates. Then give me a small exercise and let me try it first.

## How much it is used

- In the Stack Overflow 2026 survey, 7.8% of 10,281 web framework answers included Svelte. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework))

## Free courses

- [Svelte Tutorial, the Svelte team](https://svelte.dev/tutorial/svelte/welcome-to-svelte). Practise in the browser, straight from the makers
- [SvelteKit Tutorial, the Svelte team](https://svelte.dev/tutorial/kit/introducing-sveltekit). The next step, building whole apps
- [The Complete Svelte 5 Course, Joy of Code](https://joyofcode.xyz/learn-svelte). A long free written and video course

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Svelte & SvelteKit v2, Rich Harris, Master.dev](https://master.dev/courses/sveltekit-v2/) | Taught by the creator of Svelte | $39 a month | [master.dev](https://master.dev/join/) |

## Books

- [Mastering Svelte 5 Component Development, Sandeep Kumar Patel](https://leanpub.com/svelte). For later, when you build your own components. Paid

## YouTube

- [Svelte 5 Basics - Complete Svelte 5 Course for Beginners](https://www.youtube.com/watch?v=8DQailPy3q8), Syntax. A clear beginner course from Syntax
- [The Complete Svelte 5 Course For The Most Loved JavaScript Framework](https://www.youtube.com/watch?v=B2MhkPtBWs4), Joy of Code. A long, thorough course from Joy of Code
- [Svelte 5 Runes - How to talk to the compiler ft Rich Harris](https://www.youtube.com/watch?v=_SpO5T96AYY), Prismic. The creator explains the new special words
- [Svelte 5 Complete Course ( 2025 )](https://www.youtube.com/watch?v=I9OL8WaZ8cU), HuXn WebDev. A short tour in under an hour

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [sveltejs/realworld](https://github.com/sveltejs/realworld) | A complete small blogging app to read | 2.4k | 2026-08-11 |
| [joysofcode/learn-svelte](https://github.com/joysofcode/learn-svelte) | Code that goes with a free course | 21 | 2025-09-29 |
| [stolinski/svelte-5-course](https://github.com/stolinski/svelte-5-course) | Code from a beginner video course | 29 | 2024-10-19 |
| [sveltejs/svelte.dev](https://github.com/sveltejs/svelte.dev) | The real site with lessons and docs | 337 | 2026-12-27 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [sveltejs/svelte](https://github.com/sveltejs/svelte) | Svelte itself | 91k | 2026-12-27 |
| [sveltejs/kit](https://github.com/sveltejs/kit) | The official way to build whole apps | 21k | 2026-12-28 |
| [sveltejs/cli](https://github.com/sveltejs/cli) | Creates projects and adds tools | 516 | 2026-12-29 |
| [huntabyte/shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) | Ready-made interface pieces you can edit | 9.3k | 2026-12-28 |
| [huntabyte/bits-ui](https://github.com/huntabyte/bits-ui) | Accessible building blocks for interfaces | 3.7k | 2026-12-28 |
| [ciscoheat/sveltekit-superforms](https://github.com/ciscoheat/sveltekit-superforms) | Makes checking forms easier | 2.8k | 2026-10-29 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2016 | Rich Harris introduces Svelte | [svelte.dev](https://svelte.dev/blog/frameworks-without-the-framework) |
| 2019 | Svelte 3 rethinks how pages react to data | [svelte.dev](https://svelte.dev/blog/svelte-3-rethinking-reactivity) |
| 2022 | SvelteKit 1.0 is released | [svelte.dev](https://svelte.dev/blog/announcing-sveltekit-1.0) |
| 2023 | Svelte 4 is released | [svelte.dev](https://svelte.dev/blog/svelte-4) |
| 2024 | Svelte 5 arrives with runes such as $state | [svelte.dev](https://svelte.dev/blog/svelte-5-is-alive) |
| 2026 | SvelteKit 3 is released | [svelte.dev](https://svelte.dev/blog/sveltekit-3-is-here) |
| 2026 | Svelte marks ten years | [svelte.dev](https://svelte.dev/blog/ten-years-of-svelte) |

## Official sources

- [Svelte docs](https://svelte.dev/docs/svelte/overview). The official reference for every feature
- [SvelteKit docs](https://svelte.dev/docs/kit/introduction). How to build whole apps
- [Svelte 5 migration guide](https://svelte.dev/docs/svelte/v5-migration-guide). Explains old code you will find online
- [Svelte blog](https://svelte.dev/blog). Release news and monthly changes
