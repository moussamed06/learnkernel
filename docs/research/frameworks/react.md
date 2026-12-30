# React

Build interactive screens for websites out of small, reusable pieces.

Last checked: 2026-12-29

## What it is

React is a JavaScript library for building what people see and click. You write small functions called components that return markup, using a syntax called JSX. When the data changes, React runs the component again and updates the page for you.

**Good for:** Pages that change a lot while people use them, such as dashboards, chats and shops. The same ideas carry over to phone apps with React Native.

**Not for:** For a page that mostly shows text, plain HTML and CSS are enough. If you want routing and server code included, pick a framework such as Next.js.

**Before you start:** Know HTML, CSS and everyday JavaScript, especially functions, objects, arrays, map and filter.

## The same small program

```js
const prices = { tea: 2, cake: 4, bread: 3 };

export default function CheapList() {
  const cheap = Object.entries(prices)
    .filter(([, price]) => price <= 3);

  return (
    <ul>
      {cheap.map(([name, price]) => (
        <li key={name}>{name} {price}</li>
      ))}
    </ul>
  );
}
```

```output
• tea 2
• bread 3
```

The component describes what the list should look like, and React puts it on the page.

Tested: yes: bundled with esbuild and rendered with React 19.3.1 in jsdom under Node 22; the two list items read tea 2 and bread 3

## Path

### Ring 3: Show things on screen

Project: A menu page built from a list of drinks and prices

| Stop | Verdict | Why |
| --- | --- | --- |
| [Components](https://react.dev/learn/your-first-component) | Learn | The building block of every React screen |
| [JSX](https://react.dev/learn/writing-markup-with-jsx) | Learn | How you write markup inside JavaScript |
| [Props](https://react.dev/learn/passing-props-to-a-component) | Learn | Pass information into a component |
| [Lists and keys](https://react.dev/learn/rendering-lists) | Learn | Show many things from one array |

### Ring 2: Make it respond

Project: A shopping list where you add and remove items

| Stop | Verdict | Why |
| --- | --- | --- |
| [Events](https://react.dev/learn/responding-to-events) | Learn | React to clicks and typing |
| [State](https://react.dev/learn/state-a-components-memory) | Learn | Let a component remember things |
| [Form inputs](https://react.dev/reference/react-dom/components/input) | Learn | Read what people type |
| [Sharing state](https://react.dev/learn/sharing-state-between-components) | Learn | Keep two components in step |

### Ring 1: Build a real app

Project: A recipe finder with several pages and data from a free API

| Stop | Verdict | Why |
| --- | --- | --- |
| [Effects](https://react.dev/learn/synchronizing-with-effects) | Learn | Connect to things outside React |
| [When to skip Effects](https://react.dev/learn/you-might-not-need-an-effect) | Learn | Saves you from a very common mistake |
| [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) | Learn | Reuse logic between components |
| [Context](https://react.dev/learn/passing-data-deeply-with-context) | Learn | Share data without passing it through everything |
| [Routing](https://reactrouter.com/start/declarative/routing) | Learn | Give each screen its own address |

### Ring 0: Ready for work

Project: Add types and tests to the recipe finder, then publish it

| Stop | Verdict | Why |
| --- | --- | --- |
| [TypeScript with React](https://react.dev/learn/typescript) | Learn | Many team projects use types |
| [Testing components](https://testing-library.com/docs/react-testing-library/example-intro) | Learn | Check your screens still work |
| [Build tools](https://react.dev/learn/build-a-react-app-from-scratch) | Learn | Set up a project without magic |
| [Server Components](https://react.dev/reference/rsc/server-components) | Later | Arrives through frameworks, learn it with one |
| [React Compiler](https://react.dev/learn/react-compiler/introduction) | Later | Speeds up components for you automatically |

## What AI gets wrong

- AI may add useEffect and extra state for values you can work out while rendering. Ask it to calculate them during render and to justify every Effect ([source](https://react.dev/learn/you-might-not-need-an-effect)).
- AI may start a project with Create React App, which is deprecated. Ask for Vite or a framework instead ([source](https://react.dev/blog/2025/02/14/sunsetting-create-react-app)).
- AI may wrap components in forwardRef. In React 19 function components take ref as a normal prop, so ask for that ([source](https://react.dev/blog/2024/12/05/react-19)).

Ask today: which values here need to be state, and which can be worked out from others? Explain before changing any code.

## How much it is used

- In the Stack Overflow 2026 survey, 42% of those answering about web frameworks had used React. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework))

## Free courses

- [Quick Start and Learn React, React team](https://react.dev/learn). Official, current, with exercises in the browser
- [Learn React, Scrimba](https://scrimba.com/learn-react-c0e). Edit the code inside the lesson itself
- [Full Stack Open, University of Helsinki](https://fullstackopen.com/en/). University course that goes on to servers
- [React Course, The Odin Project](https://www.theodinproject.com/paths/full-stack-javascript/courses/react). Reading and projects you build yourself

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [react.gg, ui.dev](https://react.gg/) | Story-like lessons with many challenges | $245 starter pack | [react.gg](https://react.gg/) |
| [The Road to React course, Robin Wieruch](https://www.roadtoreact.com/) | Book and course around one real app | from $29 | [roadtoreact.com](https://www.roadtoreact.com/) |

## Books

- [React Handbook, Flavio Copes](https://flaviocopes.com/ebooks/react-handbook). Free for your email address, updated December 2026. Free
- [The Road to React, Robin Wieruch](https://www.roadtoreact.com/). Builds one app step by step with React 19. Paid

## YouTube

- [Learn React With This One Project](https://www.youtube.com/watch?v=9aTRnV6g0eQ), Web Dev Simplified. Learn the ideas through one project
- [React JS 19 Full Course 2025 | Build an App and Master React in 2 Hours](https://www.youtube.com/watch?v=dCLhUialKPQ), JS Mastery. Build one app in about two hours
- [ReactJS Full Course 2026 | Build and Deploy a Beginner Ecommerce Website using React](https://www.youtube.com/watch?v=Wt3isV2irrA), PedroTech. Build and publish a small shop
- [React 19.2 Explained in 5 Minutes (it's awesome)](https://www.youtube.com/watch?v=8B1Nw2ajYbM), Better Stack. Five minute tour of React 19.2
- [React 19.3 Explained (5 Features You Need)](https://www.youtube.com/watch?v=VSkwQReRbcY), OrcDev. Short tour of what React 19.3 added

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [reactjs/react.dev](https://github.com/reactjs/react.dev) | The official docs, with all their examples | 12k | 2026-12-07 |
| [alan2207/bulletproof-react](https://github.com/alan2207/bulletproof-react) | Shows how a larger app can be organised | 36k | 2026-05-14 |
| [TheOdinProject/curriculum](https://github.com/TheOdinProject/curriculum) | Free lessons and projects, in the open | 13k | 2026-12-25 |
| [enaqx/awesome-react](https://github.com/enaqx/awesome-react) | Long list of React tools and guides | 76k | 2026-09-04 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [react/react](https://github.com/react/react) | The library itself | 252k | 2026-12-28 |
| [vitejs/vite](https://github.com/vitejs/vite) | Starts and builds your project quickly | 85k | 2026-12-28 |
| [remix-run/react-router](https://github.com/remix-run/react-router) | Moves between pages in your app | 57k | 2026-12-28 |
| [TanStack/query](https://github.com/TanStack/query) | Fetches and caches data from servers | 51k | 2026-12-28 |
| [pmndrs/zustand](https://github.com/pmndrs/zustand) | Small store for state shared widely | 59k | 2026-12-27 |
| [testing-library/react-testing-library](https://github.com/testing-library/react-testing-library) | Tests components the way people use them | 20k | 2026-08-27 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2013 | The React team explained why they built React | [legacy.reactjs.org](https://legacy.reactjs.org/blog/2013/06/05/why-react.html) |
| 2017 | React 16 arrived on a rewritten core called Fiber | [legacy.reactjs.org](https://legacy.reactjs.org/blog/2017/09/26/react-v16.0.html) |
| 2019 | Hooks let function components keep state without classes | [legacy.reactjs.org](https://legacy.reactjs.org/blog/2019/02/06/react-v16.8.0.html) |
| 2022 | React 18 brought a new concurrent renderer | [legacy.reactjs.org](https://legacy.reactjs.org/blog/2022/03/29/react-v18.html) |
| 2024 | React 19 became stable | [react.dev](https://react.dev/blog/2024/12/05/react-19) |
| 2025 | React Compiler reached version 1.0 | [react.dev](https://react.dev/blog/2025/10/07/react-compiler-1) |
| 2026 | React moved from Meta to the new React Foundation | [react.dev](https://react.dev/blog/2026/02/24/the-react-foundation) |
| 2026 | React 19.3 made View Transitions stable for animations | [react.dev](https://react.dev/blog/2026/09/09/react-19-3) |

## Official sources

- [React: Learn](https://react.dev/learn). The official guide
- [React: API reference](https://react.dev/reference/react). Every hook and component explained
- [React: Rules of React](https://react.dev/reference/rules). Rules your components must follow
- [React: Versions](https://react.dev/versions). See what the current version is
- [React: Blog](https://react.dev/blog). Releases and security notices
