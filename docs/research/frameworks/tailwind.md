# Tailwind CSS

Style pages with small ready-made classes written in your HTML.

Last checked: 2026-12-29

## What it is

Tailwind is a CSS tool. Instead of writing your own style rules, you add short classes such as p-4 or text-lg to your HTML. It reads your files and creates CSS only for the classes it finds. It changes how things look, not what your program does.

**Good for:** Building your own design quickly and keeping sizes and colours consistent.

**Not for:** If you want finished buttons and menus, try Bootstrap. If you are new to CSS, learn plain CSS first.

**Before you start:** Learn HTML and the basics of CSS, especially spacing, flexbox and grid.

## The same small program

```html
<!-- Tailwind cannot compare. We marked price <= 3 by hand. -->
<script
  src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4">
</script>
<ul>
  <li class="hidden data-cheap:block" data-cheap>tea 2</li>
  <li class="hidden data-cheap:block">cake 4</li>
  <li class="hidden data-cheap:block" data-cheap>bread 3</li>
</ul>
```

```output
tea 2
bread 3
```

Tailwind cannot compare numbers, so a person marked the cheap items and the classes only hide the rest.

Tested: yes, with @tailwindcss/browser 4.3.5 loaded from a local copy instead of the CDN, in headless Chrome, which showed tea 2 and bread 3

## Path

### Ring 3: Style your first page

Project: A profile card with a photo and a name

| Stop | Verdict | Why |
| --- | --- | --- |
| [Try it with the Play CDN](https://tailwindcss.com/docs/installation/play-cdn) | Learn | One script tag and you can start |
| [Utility classes](https://tailwindcss.com/docs/styling-with-utility-classes) | Learn | The one idea everything else builds on |
| [Colors](https://tailwindcss.com/docs/colors) | Learn | Pick shades for text and backgrounds |
| [Padding](https://tailwindcss.com/docs/padding) | Learn | Give things space inside |
| [Font size](https://tailwindcss.com/docs/font-size) | Learn | Make headings and text readable |

### Ring 2: Arrange things on any screen

Project: A price list that looks good on a phone

| Stop | Verdict | Why |
| --- | --- | --- |
| [Flex direction](https://tailwindcss.com/docs/flex-direction) | Learn | Line things up in rows or columns |
| [Grid columns](https://tailwindcss.com/docs/grid-template-columns) | Learn | Lay cards out in columns |
| [Responsive design](https://tailwindcss.com/docs/responsive-design) | Learn | One page for phones and laptops |
| [Hover and focus states](https://tailwindcss.com/docs/hover-focus-and-other-states) | Learn | Show people what they can click |

### Ring 1: Build something real

Project: A landing page with your own colours and dark mode

| Stop | Verdict | Why |
| --- | --- | --- |
| [Install with Vite](https://tailwindcss.com/docs/installation/using-vite) | Learn | The usual setup for a real project |
| [Class detection](https://tailwindcss.com/docs/detecting-classes-in-source-files) | Learn | Why a built class name can vanish |
| [Theme variables](https://tailwindcss.com/docs/theme) | Learn | Set your own colours, fonts and sizes |
| [Dark mode](https://tailwindcss.com/docs/dark-mode) | Learn | Follow the reader’s dark setting |

### Ring 0: Ready for work

Project: Tidy your landing page into reusable pieces and build it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Custom styles](https://tailwindcss.com/docs/adding-custom-styles) | Learn | Add your own CSS where classes run out |
| [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) | Learn | The special commands used in your CSS file |
| [Browser compatibility](https://tailwindcss.com/docs/compatibility) | Learn | Know which browsers version 4 supports |
| [Upgrading from version 3](https://tailwindcss.com/docs/upgrade-guide) | Later | Needed only when you meet older projects |

## What AI gets wrong

- AI may write version 3 setup with @tailwind lines. In version 4, ask for the single @import line ([source](https://tailwindcss.com/docs/upgrade-guide)).
- AI may build class names from pieces, like text- plus a colour. Tailwind cannot find those, so ask for complete class names ([source](https://tailwindcss.com/docs/detecting-classes-in-source-files)).
- AI may use old names such as shadow-sm with the old meaning. Say you use version 4 and check the renamed list ([source](https://tailwindcss.com/docs/upgrade-guide)).

Ask today: For each class on this element, tell me the CSS it makes, then quiz me on three of them.

## How much it is used

- In the State of CSS 2025 survey, 2,041 answers named Tailwind CSS as a CSS framework, ahead of Bootstrap with 1,194. ([source](https://2025.stateofcss.com/en-US/other-tools/))
- npm counted 200,713,689 downloads of tailwindcss from 22 to 28 December 2026. ([source](https://api.npmjs.org/downloads/point/2026-12-22:2026-12-28/tailwindcss))

## Free courses

- [Styling with utility classes, Tailwind docs](https://tailwindcss.com/docs/styling-with-utility-classes). Official and clear, the best place to start
- [Tailwind CSS course, Coddy](https://coddy.tech/landing/tailwind). Short exercises that run in your browser
- [Tailwind CSS Foundations, Stanza](https://stanza.dev/courses/tailwindcss-foundations). Small free lessons with a challenge each

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Tailwind CSS 4+, Steve Kinney, Master.dev](https://master.dev/courses/tailwind-css-v2/) | Video course that covers version 4 | $39/month | [master.dev](https://master.dev/learn/css/) |

## Books

- [Tailwind CSS Handbook, Flavio Copes](https://flaviocopes.com/ebooks/tailwind-css-handbook/). Short free book on version 4, with exercises. Free
- [Refactoring UI, Adam Wathan and Steve Schoger](https://www.refactoringui.com/). Design advice from people behind Tailwind, paid. Paid

## YouTube

- [Tailwind CSS v4 for Beginners | Full Course 2026](https://www.youtube.com/watch?v=9I3JQ1q4IMk), Coder Coder. A beginner course from Coder Coder
- [Tailwind CSS v4 Full Course 2026 | Master Tailwind in One Hour](https://www.youtube.com/watch?v=6biMWgD6_JY), JS Mastery. One hour tour of version 4
- [Tailwind CSS in React Crash Course 2026 | Become a React Tailwind Pro in 1 Hour](https://www.youtube.com/watch?v=bnfhmr1v028), PedroTech. Using it with React, once you know React

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [markmead/hyperui](https://github.com/markmead/hyperui) | Free blocks you can read and copy | 12k | 2026-12-23 |
| [tailwindlabs/tailwindcss.com](https://github.com/tailwindlabs/tailwindcss.com) | The official site, built with Tailwind | 162 | 2026-09-09 |
| [aniftyco/awesome-tailwindcss](https://github.com/aniftyco/awesome-tailwindcss) | A long list of Tailwind resources | 15k | 2026-12-10 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | The tool itself | 99k | 2026-12-09 |
| [tailwindlabs/tailwindcss-typography](https://github.com/tailwindlabs/tailwindcss-typography) | Styles articles and Markdown nicely | 6.5k | 2026-06-08 |
| [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | Adds ready component class names | 43k | 2026-12-10 |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | Copyable components built with Tailwind | 132k | 2026-12-29 |
| [tailwindlabs/prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss) | Sorts your classes into a tidy order | 7.1k | 2026-09-29 |
| [dcastil/tailwind-merge](https://github.com/dcastil/tailwind-merge) | Joins class lists without clashes | 5.7k | 2026-12-21 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2017 | Adam Wathan writes about utility classes, the idea behind Tailwind | [adamwathan.me](https://adamwathan.me/css-utility-classes-and-separation-of-concerns/) |
| 2019 | Tailwind CSS 1.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/Tailwind_CSS) |
| 2020 | Version 2.0 arrives | [tailwindcss.com](https://tailwindcss.com/blog/tailwindcss-v2) |
| 2021 | A new engine creates CSS only as you need it | [tailwindcss.com](https://tailwindcss.com/blog/just-in-time-the-next-generation-of-tailwind-css) |
| 2021 | Version 3.0 makes that engine the standard | [tailwindcss.com](https://tailwindcss.com/blog/tailwindcss-v3) |
| 2025 | Version 4.0 rebuilds the tool and moves setup into CSS | [tailwindcss.com](https://tailwindcss.com/blog/tailwindcss-v4) |
| 2026 | Version 4.3 adds scrollbar styles and new colours | [tailwindcss.com](https://tailwindcss.com/blog/tailwindcss-v4-3) |
| 2026 | The company behind Tailwind, Tailwind Labs, joins Shopify | [tailwindcss.com](https://tailwindcss.com/blog/tailwind-is-joining-shopify) |

## Official sources

- [Tailwind CSS documentation](https://tailwindcss.com/docs/styling-with-utility-classes). The official guide
- [Functions and directives](https://tailwindcss.com/docs/functions-and-directives). Look up each CSS command
- [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide). What changed from version 3
- [Tailwind CSS blog](https://tailwindcss.com/blog). News on each new version
