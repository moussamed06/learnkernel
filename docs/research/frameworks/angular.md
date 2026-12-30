# Angular

A full toolkit for building large web apps with TypeScript.

Last checked: 2026-12-29

## What it is

Angular is a web framework from Google. You build a page out of components, each a TypeScript class with an HTML template. When your data changes, Angular updates the screen. It comes with routing, forms and data loading included.

**Good for:** Large apps that a team keeps for years, such as dashboards and internal business tools.

**Not for:** For a small site or one interactive widget, plain HTML and JavaScript or a lighter library such as Vue or Svelte is easier.

**Before you start:** Learn HTML, CSS, JavaScript and the basics of TypeScript first.

## The same small program

```ts
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  template: `
    @for (item of items; track item.name) {
      @if (item.price <= 3) {
        <p>{{ item.name }} {{ item.price }}</p>
      }
    }
  `,
})
class App {
  items = [
    { name: 'tea', price: 2 },
    { name: 'cake', price: 4 },
    { name: 'bread', price: 3 },
  ];
}

bootstrapApplication(App);
```

```output
tea 2
bread 3
```

The template itself decides what to show, using @for to repeat and @if to choose.

Tested: yes, built with Angular CLI 22 and @angular/core 22.3.4, then opened in headless Chrome, which showed tea 2 and bread 3

## Path

### Ring 3: Show something on screen

Project: A card that shows your name and three hobbies

| Stop | Verdict | Why |
| --- | --- | --- |
| [Setup and the CLI](https://angular.dev/installation) | Learn | One command creates a working project |
| [Components](https://angular.dev/essentials/components) | Learn | Every screen is built from these |
| [Binding data](https://angular.dev/guide/templates/binding) | Learn | Put your values into the page |
| [Control flow](https://angular.dev/guide/templates/control-flow) | Learn | Show and repeat things with @if and @for |
| [Event listeners](https://angular.dev/guide/templates/event-listeners) | Learn | React to clicks and typing |

### Ring 2: Make it react

Project: A to-do list split into small components

| Stop | Verdict | Why |
| --- | --- | --- |
| [Signals](https://angular.dev/essentials/signals) | Learn | Values that tell Angular when they change |
| [Inputs](https://angular.dev/guide/components/inputs) | Learn | Pass data down into a component |
| [Outputs](https://angular.dev/guide/components/outputs) | Learn | Let a child report back to its parent |
| [Services and injection](https://angular.dev/essentials/dependency-injection) | Learn | Share logic between components without copying |
| [Routing](https://angular.dev/guide/routing) | Learn | Give your app more than one page |

### Ring 1: Build something real

Project: A film search with pages, a form and a public API

| Stop | Verdict | Why |
| --- | --- | --- |
| [HTTP client](https://angular.dev/guide/http) | Learn | Get and send data to a server |
| [Signal Forms](https://angular.dev/essentials/signal-forms) | Learn | The current way to build forms |
| [Pipes](https://angular.dev/guide/templates/pipes) | Learn | Format dates and prices in templates |

### Ring 0: Ready for work

Project: Test your film search, check it and put it online

| Stop | Verdict | Why |
| --- | --- | --- |
| [Testing](https://angular.dev/guide/testing) | Learn | Catch breakage before your users do |
| [Security](https://angular.dev/best-practices/security) | Learn | Know what Angular protects and what it does not |
| [Accessibility](https://angular.dev/best-practices/a11y) | Learn | Make the app usable by everyone |
| [Deployment](https://angular.dev/tools/cli/deployment) | Learn | Put your app online |
| [Deferred loading](https://angular.dev/guide/templates/defer) | Later | Load heavy parts only when needed |

## What AI gets wrong

- AI may write the old *ngIf and *ngFor. Ask for the built-in @if, @for and @switch ([source](https://angular.dev/assets/context/best-practices.md)).
- AI may add standalone: true to components, which is already the default. Ask for Angular 22 style ([source](https://angular.dev/assets/context/best-practices.md)).
- AI may use the old @Input and @Output decorators. Ask for the input() and output() functions ([source](https://angular.dev/assets/context/best-practices.md)).

Ask today: Explain this component line by line, then give me one small change to make myself and check my answer.

## How much it is used

- 16% of the 10,281 people who answered the web frameworks question in Stack Overflow's 2026 survey had used Angular. ([source](https://survey.stackoverflow.co/2026/technology/data))
- npm counted 7,564,128 downloads of @angular/core from 22 to 28 December 2026. ([source](https://api.npmjs.org/downloads/point/2026-12-22:2026-12-28/@angular/core))

## Free courses

- [Learn Angular tutorial, Angular team](https://angular.dev/tutorials/learn-angular). Official, hands-on, runs in your browser
- [Your first Angular app, Angular team](https://angular.dev/tutorials/first-app). Build a small app step by step
- [Modern Angular Course, Loiane Groner](https://loiane.com/courses/modern-angular). Free videos that start from zero

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Angular learning path, Master.dev](https://master.dev/learn/angular/) | Video courses in order, one taught by Google | $39/month | [master.dev](https://master.dev/learn/angular/) |

## Books

- [Modern Angular, Armen Vardanyan](https://www.manning.com/books/modern-angular). What changed in recent Angular, explained. Paid
- [Mastering Angular Signals, Muhammad Ahsan Ayaz](https://leanpub.com/mastering-angular-signals). One whole book about signals. Paid

## YouTube

- [Angular Tutorial for Beginners 2026 - Zero to Interview Ready | Angular 21](https://www.youtube.com/watch?v=Bf0SJZwd5Ck), Interview Happy. A full beginner course, made for Angular 21
- [Modern Angular Course 03: Your First Standalone Component](https://www.youtube.com/watch?v=EZXg3ZabHzA), Loiane Groner. Your first component, short and clear
- [Modern Angular Course 07: Effects (Signals)](https://www.youtube.com/watch?v=jjGT7EwdH9o), Loiane Groner. Explains effects, part of signals
- [Angular 22 @Service vs @Injectable (what you need to know)](https://www.youtube.com/watch?v=59J8c3ZBOBQ), Brian Treese. The new way to declare services
- [What’s new in Angular v22](https://www.youtube.com/watch?v=h5OJUSS_8IA), Angular. What is new in Angular 22, from the team

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [realworld-apps/angular-realworld-example-app](https://github.com/realworld-apps/angular-realworld-example-app) | A whole blog app to read through | 5.6k | 2026-11-20 |
| [loiane/modern-angular](https://github.com/loiane/modern-angular) | Code that goes with a free video course | 190 | 2026-05-25 |
| [PatrickJS/awesome-angular](https://github.com/PatrickJS/awesome-angular) | A long list of Angular resources | 10k | 2026-12-27 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [angular/angular](https://github.com/angular/angular) | The framework itself | 102k | 2026-12-28 |
| [angular/angular-cli](https://github.com/angular/angular-cli) | Creates, runs and builds your project | 27k | 2026-12-29 |
| [angular/components](https://github.com/angular/components) | Ready made Material buttons, tables and dialogs | 25k | 2026-12-28 |
| [ngrx/platform](https://github.com/ngrx/platform) | Manages shared state in bigger apps | 8.3k | 2026-12-27 |
| [primefaces/primeng](https://github.com/primefaces/primeng) | A large set of ready components | 12k | 2026-12-03 |
| [jsverse/transloco](https://github.com/jsverse/transloco) | Shows your app in several languages | 2.3k | 2026-12-27 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2010 | Google releases AngularJS, the earlier framework that came before Angular | [wikipedia.org](https://en.wikipedia.org/wiki/AngularJS) |
| 2016 | Angular 2, a new framework written afresh, is released | [wikipedia.org](https://en.wikipedia.org/wiki/Angular_%28web_framework%29) |
| 2017 | Angular 4 follows, staying compatible with Angular 2 | [wikipedia.org](https://en.wikipedia.org/wiki/Angular_%28web_framework%29) |
| 2022 | Standalone components arrive, so small apps need less setup | [wikipedia.org](https://en.wikipedia.org/wiki/Angular_%28web_framework%29) |
| 2023 | Angular 17 adds the new @if and @for syntax | [wikipedia.org](https://en.wikipedia.org/wiki/Angular_%28web_framework%29) |
| 2025 | Angular 21 makes apps run without Zone.js by default | [wikipedia.org](https://en.wikipedia.org/wiki/Angular_%28web_framework%29) |
| 2026 | Angular 22 makes Signal Forms stable | [wikipedia.org](https://en.wikipedia.org/wiki/Angular_%28web_framework%29) |

## Official sources

- [Angular documentation](https://angular.dev/overview). The official guide to everything
- [Angular style guide](https://angular.dev/style-guide). How the team suggests you write code
- [Angular roadmap](https://angular.dev/roadmap). See what is changing next
- [Develop with AI, Angular](https://angular.dev/ai/develop-with-ai). Official instructions to give your AI tool
