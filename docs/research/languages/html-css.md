# HTML and CSS

What every web page is made of. Start here for web.

Last checked: 2026-12-29

## What it is

HTML says what is on a page: a heading, a list, a button. CSS says how it looks and where it goes. Neither one makes decisions like a programming language does, and every web page needs both.

**Good for:** Every website, most emails and a surprising number of apps.

**Not for:** They can’t calculate or remember. For that, add JavaScript.

## The same small program

```html-css
<ul>
  <li class="cheap">tea 2</li>
  <li>cake 4</li>
  <li class="cheap">bread 3</li>
</ul>

<style>
  li { display: none }
  .cheap { display: block }
</style>
```

```output
tea 2
bread 3
```

HTML can’t compare prices, so you mark the cheap ones yourself and CSS hides the rest.

## Path

### Ring 3: Put words on a page

Project: A page about something you like

| Stop | Verdict | Why |
| --- | --- | --- |
| [Headings, paragraphs, lists](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax) | Learn | Structure first |
| [Links](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links) | Learn | The web part of the web |
| [Images](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images) | Learn | And words for people who can’t see them |
| [First CSS](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started) | Learn | Colour, size, space |

### Ring 2: Put things where you want them

Project: The same page, good on a phone

| Stop | Verdict | Why |
| --- | --- | --- |
| [The box model](https://web.dev/learn/css/box-model) | Learn | Why it’s wider than you said |
| [Flexbox](https://web.dev/learn/css/flexbox) | Learn | Things in a row |
| [Grid](https://web.dev/learn/css/grid) | Learn | Things in rows and columns |
| [Media queries](https://web.dev/learn/design/media-queries) | Learn | Different screens, one page |

### Ring 1: Let everyone in

Project: A contact form that works with only a keyboard

| Stop | Verdict | Why |
| --- | --- | --- |
| [Semantic HTML](https://web.dev/learn/html/semantic-html) | Learn | Tags that say what they mean |
| [Forms](https://web.dev/learn/forms) | Learn | Labels, fields and errors |
| [Accessibility](https://web.dev/learn/accessibility) | Learn | Test without a mouse |
| [Custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) | Learn | Change a colour once |

### Ring 0: Make it feel finished

Project: Your page, online, light and dark

| Stop | Verdict | Why |
| --- | --- | --- |
| [Dark mode](https://web.dev/articles/prefers-color-scheme) | Learn | Ask what the visitor prefers |
| [Images that load fast](https://web.dev/learn/images) | Learn | The right size for the screen |
| [Container queries](https://web.dev/learn/css/container-queries) | Learn | A part that fits wherever you put it |
| [Animation](https://web.dev/learn/css/animations) | Later | A little goes far |

## What AI gets wrong

- AI likes to build buttons out of div. A keyboard can’t reach those. Use button ([source](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button)).
- Pale grey text looks tasteful in a screenshot and can’t be read outside. Check the contrast ([source](https://webaim.org/articles/contrast/)).

Ask today: Look at my HTML. Without rewriting it, tell me which tag means the wrong thing and what a screen reader would say.

## How much it is used

- 58.2% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages) (HTML and CSS count as one entry).

## Free courses

- [Responsive Web Design, freeCodeCamp](https://www.freecodecamp.org/learn/responsive-web-design-v9/). Best start. Free certificate
- [Learn HTML and CSS, Scrimba](https://scrimba.com/learn-html-and-css-c0p). Interactive, about 6 hours
- [Foundations, The Odin Project](https://www.theodinproject.com/paths/foundations/courses/foundations). Adds Git and real tooling early

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Build Responsive Real-World Websites (Udemy)](https://www.udemy.com/course/design-and-develop-a-killer-website-with-html5-and-css3/) † | Rated 4.7 by 119,385 people | One-time price, often on sale | [onlinecourseing.com](https://onlinecourseing.com/html-css-courses-and-tutorials) |
| [CSS for JavaScript Developers](https://css-for-js.dev/) | Excellent, but only once you know some JavaScript | $149, $279 or $399 | [onlinecourseing.com](https://onlinecourseing.com/best-css-courses) |

## Books

- [HTML for People, Blake Watson](https://htmlforpeople.com/). For people who think this isn’t for them. Free to read
- [Resilient Web Design, Jeremy Keith](https://resilientwebdesign.com/). How to think about pages. Free to read
- [HTML and CSS, Jon Duckett](https://www.htmlandcssbook.com/). Pretty and easy, but from 2011. Paid

## YouTube

- [HTML & CSS Full Course for free 🌎](https://www.youtube.com/watch?v=HGTJBPNC-Gw), Bro Code. Full course from Bro Code
- [Learn HTML5 and CSS3 From Scratch - Full Course](https://www.youtube.com/watch?v=mU6anWqZJcc), freeCodeCamp.org. HTML and CSS from freeCodeCamp
- [CSS Tutorial – Full Course for Beginners](https://www.youtube.com/watch?v=OXGznpKZ_sA), freeCodeCamp.org. A long course on CSS alone

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/Web-Dev-For-Beginners](https://github.com/microsoft/Web-Dev-For-Beginners) | A structured course with lessons and quizzes | 97k | 2026-12-23 |
| [TheOdinProject/curriculum](https://github.com/TheOdinProject/curriculum) | Source of The Odin Project | 13k | 2026-12-25 |
| [AllThingsSmitty/css-protips](https://github.com/AllThingsSmitty/css-protips) | Small CSS tips | 30k | 2026-09-23 |
| [bradtraversy/design-resources-for-developers](https://github.com/bradtraversy/design-resources-for-developers) | Free icons, fonts and images | 68k | 2026-11-26 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | Styling with small ready-made classes | 99k | 2026-12-09 |
| [twbs/bootstrap](https://github.com/twbs/bootstrap) | Ready parts, older style | 176k | 2026-12-28 |
| [sass/dart-sass](https://github.com/sass/dart-sass) | CSS with extras | 4.3k | 2026-12-22 |
| [animate-css/animate.css](https://github.com/animate-css/animate.css) | Ready-made movement | 83k | 2024-07-29 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1991 | A page called “HTML Tags” describes the first 18 | [wikipedia.org](https://en.wikipedia.org/wiki/HTML) |
| 1994 | Håkon Wium Lie proposes CSS | [wikipedia.org](https://en.wikipedia.org/wiki/CSS) |
| 1996 | CSS level 1 becomes official | [wikipedia.org](https://en.wikipedia.org/wiki/CSS) |
| 2010 | “Responsive web design” gets its name | [alistapart.com](https://alistapart.com/article/responsive-web-design/) |
| 2014 | HTML5 becomes a standard | [wikipedia.org](https://en.wikipedia.org/wiki/HTML5) |
| 2017 | Grid layout arrives in the main browsers | [wikipedia.org](https://en.wikipedia.org/wiki/CSS_grid_layout) |

## Official sources

- [MDN Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [web.dev Learn CSS](https://web.dev/learn/css). From Google. Current and free
- [web.dev Learn HTML](https://web.dev/learn/html)

## roadmap.sh

[html](https://roadmap.sh/html), [css](https://roadmap.sh/css)

† The site blocks automated checks, so open this link by hand before publishing.
