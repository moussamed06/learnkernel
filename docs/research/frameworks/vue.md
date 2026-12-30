# Vue

Build interactive web pages from HTML-like templates, one component at a time.

Last checked: 2026-12-29

## What it is

Vue is a JavaScript framework for building what people see and click. You write templates that look like HTML and keep your data beside them. When the data changes, Vue updates the page for you. A .vue file holds one piece of the page: its logic, template and style.

**Good for:** Interactive sites and dashboards, or adding life to one part of an existing page. It is gentle to start and has official tools for routing and shared data.

**Not for:** For a page of mostly text, plain HTML is enough. If the job ads near you ask for React, learn React first.

**Before you start:** Know HTML, CSS and basic JavaScript, including functions, arrays and objects.

## The same small program

```js
<script setup>
import { ref, computed } from 'vue'

const items = ref([
  { name: 'tea', price: 2 },
  { name: 'cake', price: 4 },
  { name: 'bread', price: 3 },
])
const cheap = computed(() =>
  items.value.filter(i => i.price <= 3))
</script>

<template>
  <ul>
    <li v-for="item in cheap" :key="item.name">
      {{ item.name }} {{ item.price }}
    </li>
  </ul>
</template>
```

```output
• tea 2
• bread 3
```

The computed list is worked out again by itself whenever the items change.

Tested: yes, compiled and server rendered to HTML with Vue 3.5.48 on Node 22

## Path

### Ring 3: Put data on the page

Project: A list of your favourite films with a like button

| Stop | Verdict | Why |
| --- | --- | --- |
| [Creating a project](https://vuejs.org/guide/quick-start.html) | Learn | Get a working app on your screen |
| [Template syntax](https://vuejs.org/guide/essentials/template-syntax.html) | Learn | Show your data inside HTML |
| [Reactivity with ref](https://vuejs.org/guide/essentials/reactivity-fundamentals.html) | Learn | Make the page follow your data |
| [Events](https://vuejs.org/guide/essentials/event-handling.html) | Learn | React to clicks and typing |
| [Lists with v-for](https://vuejs.org/guide/essentials/list.html) | Learn | Show one line for every item |

### Ring 2: Split it into components

Project: A to-do list with a form, filters and reusable items

| Stop | Verdict | Why |
| --- | --- | --- |
| [Computed values](https://vuejs.org/guide/essentials/computed.html) | Learn | Work out new values from old ones |
| [Form bindings](https://vuejs.org/guide/essentials/forms.html) | Learn | Keep inputs and data in step |
| [Components and props](https://vuejs.org/guide/essentials/component-basics.html) | Learn | Build pages from small reusable pieces |
| [Component events](https://vuejs.org/guide/components/events.html) | Learn | Let a child tell its parent something |
| [Watchers](https://vuejs.org/guide/essentials/watchers.html) | Later | Run code when a value changes |

### Ring 1: Build a real app

Project: A recipe finder with several pages, loaded from a public API

| Stop | Verdict | Why |
| --- | --- | --- |
| [Lifecycle hooks](https://vuejs.org/guide/essentials/lifecycle.html) | Learn | Run code when a component appears |
| [Composables](https://vuejs.org/guide/reusability/composables.html) | Learn | Share logic between components |
| [Routing](https://vuejs.org/guide/scaling-up/routing.html) | Learn | Give your app several pages |
| [Shared state with Pinia](https://vuejs.org/guide/scaling-up/state-management.html) | Learn | Keep data many components need |

### Ring 0: Get ready for work

Project: Add tests and TypeScript to your app and publish it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Testing](https://vuejs.org/guide/scaling-up/testing.html) | Learn | Check your app still works after changes |
| [TypeScript](https://vuejs.org/guide/typescript/overview.html) | Learn | Catch mistakes before you run the code |
| [Security](https://vuejs.org/guide/best-practices/security.html) | Learn | Never turn untrusted text into page code |
| [Server-side rendering](https://vuejs.org/guide/scaling-up/ssr.html) | Later | Send ready-made pages from the server |

## What AI gets wrong

- AI may reach for Vuex to share data, an older library. Ask it to use Pinia, which Vue recommends for new apps ([source](https://vuejs.org/guide/scaling-up/state-management.html)).
- AI may split a reactive() object into separate variables, and the page stops updating. Ask it to use ref() and keep the link ([source](https://vuejs.org/guide/essentials/reactivity-fundamentals.html)).
- AI may put v-if and v-for on the same tag. Ask it to filter the list with computed() first ([source](https://vuejs.org/style-guide/rules-essential.html)).

Ask today: Explain why this value updates the page and that one does not. Then give me a small exercise and let me try it first.

## How much it is used

- In the Stack Overflow 2026 survey, 17.2% of 10,281 web framework answers included Vue. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework))

## Free courses

- [Vue Tutorial, the Vue team](https://vuejs.org/tutorial/). Practise in the browser, straight from the makers
- [Vue.js 3 Fundamentals, Vue School](https://vueschool.io/courses/vue-js-fundamentals-with-the-composition-api). Free video course using the current style
- [Learn Vue, Scrimba](https://scrimba.com/learn-vuejs-c0jrrpaasr). Short interactive lessons with small projects
- [Vue Guide, the Vue team](https://vuejs.org/guide/introduction.html). The clear reference you will return to

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Vue School](https://vueschool.io/pricing) | Many Vue courses in one subscription | $299 a year | [vueschool.io](https://vueschool.io/pricing) |
| [Vue 3 Fundamentals, Ben Hong, Master.dev (from 2023)](https://master.dev/courses/vue-fundamentals/) | A long workshop by a Vue team member | $39 a month | [master.dev](https://master.dev/join/) |

## Books

- [Vue.js 3 for Beginners, Simone Cuomo](https://leanpub.com/vuejs3forbeginners). Builds one social app step by step. Paid

## YouTube

- [Vue.js Crash Course](https://www.youtube.com/watch?v=VeNfHj6MhgA), Traversy Media. A three hour start with Traversy Media
- [Vue 3 Crash Course - Become a Pro Developer](https://www.youtube.com/watch?v=7YfreYcmFQc), DotNetMastery. A long course with a real project
- [The Ultimate Vue 3 Tutorial (100% Composition API)](https://www.youtube.com/watch?v=I_xLMmNeLDY), Laiture. Three projects using the current writing style
- [Vue 3 Crash Course | Project From Scratch](https://www.youtube.com/watch?v=KTFH4P8unUQ), John Komarnicki. One small project built from scratch

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [vuejs/awesome-vue](https://github.com/vuejs/awesome-vue) | A long list of Vue resources | 73k | 2026-11-03 |
| [mutoe/vue3-realworld-example-app](https://github.com/mutoe/vue3-realworld-example-app) | A complete small blogging app to read | 1.1k | 2026-08-28 |
| [antfu-collective/vitesse](https://github.com/antfu-collective/vitesse) | A starter showing a modern project layout | 9.4k | 2026-10-06 |
| [elk-zone/elk](https://github.com/elk-zone/elk) | A large real app for later reading | 6k | 2026-12-04 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [vuejs/core](https://github.com/vuejs/core) | Vue itself | 56k | 2026-12-28 |
| [vitejs/vite](https://github.com/vitejs/vite) | Runs and builds your project | 85k | 2026-12-28 |
| [vuejs/router](https://github.com/vuejs/router) | The official way to add pages | 4.7k | 2026-12-25 |
| [vuejs/pinia](https://github.com/vuejs/pinia) | The official store for shared data | 15k | 2026-12-29 |
| [vueuse/vueuse](https://github.com/vueuse/vueuse) | Ready-made helpers for common jobs | 22k | 2026-12-29 |
| [nuxt/nuxt](https://github.com/nuxt/nuxt) | A full framework built on Vue | 61k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2014 | Evan You announces Vue to the public | [wikipedia.org](https://en.wikipedia.org/wiki/Vue.js) |
| 2015 | Vue 1.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/Vue.js) |
| 2016 | Vue 2.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/Vue.js) |
| 2020 | Vue 3.0, named One Piece, is released | [blog.vuejs.org](https://blog.vuejs.org/posts/vue-3-one-piece) |
| 2022 | Vue 3 becomes the default version | [blog.vuejs.org](https://blog.vuejs.org/posts/vue-3-as-the-new-default) |
| 2023 | Support for Vue 2 ends | [v2.vuejs.org](https://v2.vuejs.org/lts/) |
| 2024 | Vue 3.5 is released | [blog.vuejs.org](https://blog.vuejs.org/posts/vue-3-5) |

## Official sources

- [Vue Guide](https://vuejs.org/guide/introduction.html). The official lessons on how Vue works
- [Vue API reference](https://vuejs.org/api/). Exact rules for every feature
- [Vue releases](https://vuejs.org/about/releases.html). How versions are numbered and released
- [Vue style guide](https://vuejs.org/style-guide/). Official advice on avoiding common mistakes
