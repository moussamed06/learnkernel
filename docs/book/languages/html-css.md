# HTML and CSS

## Your first page

Reed Lake has eleven rowing boats, a wooden hut and a man called Anton who answers the same three questions all day. When are you open? What does it cost? Can I bring the dog? A page on the web could answer them for him.

```html run
<h1>Reed Lake Boats</h1>
<p>Open every day from 9 to 18, May to September.</p>
<p>A boat costs 12 an hour. Dogs are welcome.</p>
```

The words between the angle brackets are **tags**. `<h1>` starts the main heading and `</h1>` ends it. `<p>` starts a paragraph. Everything from the opening tag to the closing one is an **element**.

The tags don’t show up on the page. They tell the browser what each piece of text is, and the browser decides how a heading looks: big and bold, on its own line.

### Make the file

You have the tools already. Any browser shows pages, and any editor for code writes them. Visual Studio Code is free and works on every system.

Make a folder called `reed-lake`, and in it a file called `index.html` with the three lines from above. Then double-click the file. It opens in your browser. When you change something, save the file and reload the page.

The name matters. When somebody visits a site without naming a page, the server looks for `index.html`.

### The parts around it

A real page needs a few lines that visitors never see.

```html run
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Reed Lake Boats</title>
  </head>
  <body>
    <h1>Reed Lake Boats</h1>
    <p>Closed on Mondays in May.</p>
  </body>
</html>
```

`<body>` holds what people see. `<head>` holds facts about the page.

- `<!doctype html>` tells the browser to follow today’s rules. Without it, the browser imitates its own mistakes from the last century.
- `lang="en"` names the language. A screen reader, which reads pages aloud, chooses its pronunciation from it.
- `charset` says how letters are stored. Leave it out and an é may arrive as two strange signs.
- `viewport` tells phones to use their real width. Otherwise they pretend to be a desktop screen and shrink everything.
- `<title>` is the text on the browser tab and in search results.

Elements sit inside each other like boxes, and the spaces at the start of a line show you which is in which. The browser ignores those spaces. They are for you.

`lang="en"` is an **attribute**: extra information inside an opening tag, with a name, an equals sign and a value in quotes. `<meta>` has only attributes and no content, so it has no closing tag.

The examples from here on leave out the parts around the body, to save paper. Your files should have them.

### Spaces and new lines

How many lines does this take on the page?

```html run
<p>Boats   must be back
by six.

The hut closes at seven.</p>
```

One. The browser turns any run of spaces and new lines into a single space. If you want another paragraph, write another `<p>`. There is also `<br>` for a new line inside a paragraph, which is right for a postal address or a poem and wrong for making gaps.

### When it goes wrong

HTML never shows an error message. It does its best with what you wrote, and the result can puzzle you.

```html run
<h2>Prices
<p>One hour: 12</p>
<p>Whole day: 60</p>
```

The heading was never closed, so the browser put both paragraphs inside it, and they came out big and bold. When half a page looks wrong, go to the place where it starts to look wrong and check the tag before it.

For a second opinion, paste your page into the checker at validator.w3.org. It lists tags that are missing or in the wrong place, with line numbers.

A **comment** starts with `<!--` and ends with `-->`. Visitors don’t see it on the page, but anyone can read it in the source. Don’t put a password there.

### Practice

1. What does the browser show for `<p>Two <p>boats`? Think, then try.
2. This page has three mistakes. Find them by reading.

   ```html
   <h1>Reed Lake Boats<h1>
   <p>Open from 9 to 18.</P>
   <p>Call Anton.
   <title>Reed Lake</title>
   ```

3. Write a page about something you like, with the lines around the body, one heading and two paragraphs. You’ll build on it in later chapters.
4. Open any website and choose “View page source”, or press Ctrl+U (on a Mac, Option+Command+U in Chrome and Edge). Find the `<title>` and the `lang`.

## Lists, links and pictures

Anton’s page needs a price list, a way to call him and a picture of a boat.

```html run
<h2>What to bring</h2>
<ul>
  <li>A hat</li>
  <li>Water</li>
</ul>
<h2>How to hire a boat</h2>
<ol>
  <li>Choose a boat at the hut.</li>
  <li>Put on a life jacket.</li>
  <li>Be back before six.</li>
</ol>
```

`<ul>` is an unordered list, with dots. `<ol>` is an ordered one, and the browser counts for you. Put a new step in the middle and the numbers move along. Only `<li>` elements go directly inside a list. Another list can go inside an `<li>`.

### Headings are an outline

There are six levels, `<h1>` to `<h6>`. Use one `<h1>` for the title of the page, `<h2>` for its sections and `<h3>` for parts of a section. Don’t pick a level because of its size. People who use a screen reader jump from heading to heading, and a jump from level 2 to level 4 sounds like a missing page. The size is a matter for CSS.

For a word inside a sentence there are `<strong>`, for something important, and `<em>`, for something you’d stress when speaking.

### Links

```html run
<p>
  Read the <a href="rules.html">rules on the water</a>,
  check the <a href="https://www.example.com/weather">weather</a>
  or <a href="tel:+15550100">call Anton</a>.
</p>
```

`<a>` stands for anchor, and `href` holds the address. There are three kinds here.

- `rules.html` has no `https`, so the browser looks in the same folder as this page. A file in a folder next to it would be `docs/rules.html`, and one folder up is `../rules.html`.
- An address with `https://` goes to another site.
- `tel:` starts a call, and `mailto:` a letter.

`href="#prices"` jumps to the element with `id="prices"` on the same page. An `id` is a name you give to one element, and no two elements on a page may share it.

The linked words should say where the link goes. A screen reader can list all links of a page, and a list of eight times “click here” helps nobody.

### Pictures

```html
<img src="boat.jpg" alt="A green rowing boat tied to a wooden jetty"
     width="560" height="320">
```

`src` is the file. `alt` is the text for everyone who doesn’t get the picture: a blind visitor, or someone on a train with no signal. Here is the page when the file is missing.

```html run
<p>Our newest boat:</p>
<img src="boat.jpg" alt="A green rowing boat tied to a wooden jetty"
     width="400" height="60">
```

Describe what the picture tells the reader. If it tells them nothing, because it is decoration, write `alt=""`, and screen readers skip it. Leaving out `alt` altogether is worse, since some of them then read the file name aloud.

`width` and `height` let the browser keep the space free before the picture arrives. Without them the text jumps while people are reading it.

### Tables

A table is for things that have rows and columns. Prices do.

```html run
<table>
  <caption>Prices</caption>
  <tr><th>Boat</th>  <th>Hour</th> <th>Day</th></tr>
  <tr><td>Rowing boat</td> <td>12</td> <td>60</td></tr>
  <tr><td>Canoe</td>       <td>10</td> <td>50</td></tr>
</table>
```

`<tr>` is a row, `<th>` a heading cell and `<td>` an ordinary cell. It looks bare. CSS will fix that. You may meet old pages that use tables to put a menu on the left and text on the right. That was once the only way.

### Practice

1. The folder `reed-lake` holds `index.html` and a folder `pages` with `rules.html`. What do you write in `rules.html` to link back to `index.html`?
2. Write better text for this link: `To see our prices, click <a href="prices.html">here</a>.`
3. Give an `alt` for each: the logo of the boat hire at the top of the page, a thin wavy line between two sections, and a photo of a sign that says “No swimming”.
4. Write a list of two boats, and inside each one a list of two facts about it.
5. A page has `<h1>Reed Lake</h1>` and then `<h4>Prices</h4>`, “because h2 is too big”. What do you say?

## First CSS

The page says everything Anton wants, and it looks like a letter from 1994. **CSS** describes how it should look.

```html run
<style>
  body { font-family: system-ui, sans-serif; line-height: 1.5; }
  h1   { color: white; background: #14532d; padding: 12px; }
  .note { border-left: 6px solid #14532d; padding-left: 12px; }
</style>

<h1>Reed Lake Boats</h1>
<p>Open every day from 9 to 18.</p>
<p class="note">Closed on Mondays in May.</p>
```

Each line is a **rule**. In front of the braces stands the **selector**, which says which elements are meant. Inside are declarations: a property, a colon, a value and a semicolon.

- `body` and `h1` select elements by their tag.
- `.note` selects every element with `class="note"`. You make up the class name, and as many elements as you like can have it. The dot belongs to the CSS and not to the HTML.

Children get some properties from their parents. The font is set once, on `body`, and the heading and the paragraphs all use it. This is called **inheritance**. Text properties are inherited. Borders, spaces and backgrounds aren’t, or every word would have its own box.

### Put it in its own file

A `<style>` block belongs to one page. For a whole site, write the rules into a file called `style.css`, without the `<style>` tags, and link it in the `<head>` of each page:

```html
<link rel="stylesheet" href="style.css">
```

Change the green there and every page changes. This book uses `<style>` so that you see both halves together.

### Colours and sizes

A colour can be a name such as `white`, a code such as `#14532d`, or `rgb(20 83 45)`. All three describe how much red, green and blue light to mix. Every browser has a colour picker in its developer tools, so nobody has to work out codes by hand.

| Unit | Means | Good for |
| --- | --- | --- |
| `px` | a fixed small step | borders |
| `rem` | the reader’s normal text size | text, spaces |
| `%` | part of the parent’s width | widths |
| `ch` | the width of a zero | length of a line |

People who need bigger letters set that in their browser. Text in `rem` grows with it, and text in `px` doesn’t.

### More ways to select

```html run
<style>
  body { font-family: system-ui, sans-serif; }
  nav a { text-decoration: none; margin-right: 1rem; }
  nav a:hover { text-decoration: underline; }
  li:first-child { font-weight: bold; }
  h2 + p { font-style: italic; }
</style>
<nav><a href="#">Boats</a><a href="#">Prices</a></nav>
<h2>Boats</h2>
<p>All built here at the lake.</p>
<ul><li>Heron</li><li>Coot</li><li>Grebe</li></ul>
```

A space means “somewhere inside”, so `nav a` is any link in the menu and leaves other links alone. A colon asks about a state or a position: `:hover` is a link with the mouse over it, `:first-child` the first element in its parent. `h2 + p` is a paragraph directly after an `<h2>`.

### When two rules disagree

Which colour is the text? Decide before you look.

```html run
<style>
  .warning { color: black; background: gold; }
  p { color: white; background: black; }
</style>
<p class="warning">Strong wind today.</p>
```

The rule for `p` comes later, but it lost. A class is more precise than a tag, and the more precise selector wins. An `id` (written `#name`) beats a class. Only when two selectors are equally precise does the later rule win. This weighing is called **specificity**, and it explains most of the moments when you change a rule and nothing happens.

You will find advice to add `!important`. It wins against almost everything, until two rules have it. Use classes for nearly all your rules and you won’t need it.

### Look inside

Right-click something on a page and choose Inspect. The browser shows the element and every rule that applies to it, with the losing ones crossed out. You can change values there and see the effect at once. Reload, and your changes are gone, so copy the good ones into your file.

CSS doesn’t report mistakes either. A misspelled property is skipped in silence. In the inspector it has a warning sign and is crossed out.

### Practice

1. Which elements does each selector pick: `li`, `.open`, `ul .open`, `ul.open`?
2. The second rule does nothing. Why?

   ```css
   h1 { color: darkgreen }
   h1 { font-size 3rem; }
   ```

3. A rule `.price { color: green; }` works, but `#menu p { color: black; }` turns the prices in the menu black. Repair it without `!important`.
4. Style your own page: a font for everything, a colour for the heading, and a class for one paragraph that deserves attention.

## Boxes

Anton wants two notices next to each other. The page is 560 pixels wide here, so he gives each one half: 280. Look at what he gets.

```html run
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .notice { float: left; width: 280px; padding: 16px;
            border: 2px solid; }
</style>
<div class="notice">Life jackets are free.</div>
<div class="notice">Dogs swim at their own risk.</div>
```

The second one fell to the next line. Every element is a rectangular box with four layers. From the inside out, they are the content, the **padding** (space inside the border), the **border**, and the **margin** (space outside it). The width you write is the width of the content alone. Padding and border come on top: 280 + 2 × 16 + 2 × 2 makes 316, and two of those don’t fit into 560.

Nobody wants to do that sum. One rule changes the meaning of `width`, so that it includes padding and border:

```html run
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .notice { float: left; width: 280px; padding: 16px;
            border: 2px solid; }
</style>
<div class="notice">Life jackets are free.</div>
<div class="notice">Dogs swim at their own risk.</div>
```

The star selects everything. Put this line at the top of every stylesheet you write. (`float` is an old way to put things side by side. The next chapter has a better one.)

`<div>` is a box without a meaning. Use it to hold things together when no other element fits. Its small sister `<span>` does the same inside a line of text.

### Four sides

`padding: 16px` means all four sides. Two values mean top and bottom, then left and right. Four values go round like a clock from the top: top, right, bottom, left. One side has its own property, such as `margin-top`.

```html run
<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; background: #ddd; }
  .card { background: white; border: 2px solid; border-radius: 10px;
          padding: 8px 24px; margin: 24px auto; width: 300px; }
</style>
<div class="card">
  <h3>Heron</h3>
  <p>Seats four. Leaks a little.</p>
</div>
```

`margin: 24px auto` puts 24 pixels above and below, and shares the rest of the width between left and right. That is how you centre a box that has a width.

Use padding when the background should reach into the space, and margin when the space should be empty.

### Margins that melt together

One paragraph has a bottom margin of 30 pixels, and the next has a top margin of 20. How big is the gap?

```html run
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  p { background: gold; }
  .a { margin: 0 0 30px; }
  .b { margin: 20px 0 0; }
</style>
<p class="a">Margin of 30 below</p>
<p class="b">Margin of 20 above</p>
```

It is 30, not 50. Margins above and below each other collapse into the larger one. It is useful for text, because a heading and a paragraph don’t push each other away twice. It happens only between top and bottom, never left and right, and not inside flex or grid.

### Don’t fix the height

```html run
<style>
  body { font-family: system-ui, sans-serif; }
  .fixed { width: 200px; height: 50px; border: 2px solid; }
</style>
<div class="fixed">No boats go out when the red flag is up.
Ask at the hut.</div>
<p>The hut is by the jetty.</p>
```

The text doesn’t fit and runs over what comes next. Someone with larger letters sees this on pages where you saw none of it. Let the content decide the height, and if a box should have a certain size at least, use `min-height`. For widths there is the opposite: `max-width: 65ch` keeps lines short enough to read, and still lets the box shrink on a phone.

### Block and inline

A paragraph or a `<div>` takes the whole width and starts a new line. These are block elements. A link or a `<strong>` flows along in the text, and is inline. An inline element ignores `width` and `height`, unless it is a picture or a form field. If a link should look like a button, give it `display: inline-block`, which stays in the line and accepts sizes.

`display: none` takes an element off the page entirely, for screen readers as well.

### Practice

1. With `box-sizing: content-box`, which is what browsers do unless told otherwise, a box has `width: 200px; padding: 10px 20px; border: 5px solid`. How wide is it on the screen? And with `border-box`?
2. What does `margin: 10px 0 30px` mean? Three values weren’t explained. Guess, then check with the inspector.
3. A colleague centres a card with `margin-left: 130px`. It looks right on her screen. What happens on others, and what do you suggest?
4. Make a card for a boat with a border, rounded corners and space inside, not wider than 20rem, in the middle of the page.

## Things in a row

A name on the left, a menu on the right, everything on one line and in the middle of its height. For years this took tricks. Now it takes three declarations.

```html run
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  header { display: flex; justify-content: space-between;
           align-items: center; padding: 12px; background: #ddd; }
  header strong { font-size: 1.6rem; }
  header a { margin-left: 1rem; }
</style>
<header>
  <strong>Reed Lake</strong>
  <nav><a href="#">Boats</a><a href="#">Prices</a><a href="#">Hut</a>
  </nav>
</header>
```

`display: flex` turns an element into a **flex container**. Its direct children stand in a row, and grandchildren don’t notice. Here the children are the `<strong>` and the `<nav>`.

Two properties place them. `justify-content` works along the row, and `space-between` pushes the first to the start and the last to the end. `align-items` works across the row, so here it is about up and down.

| `justify-content` | Result |
| --- | --- |
| `flex-start` | together at the start |
| `center` | together in the middle |
| `flex-end` | together at the end |
| `space-between` | gaps between, none at the edges |
| `space-evenly` | the same gap everywhere |

### Gaps, and a second line

Three cards and not enough space for them.

```html run
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .boats { display: flex; flex-wrap: wrap; gap: 12px; }
  .boats div { border: 2px solid; padding: 12px; flex: 1 1 200px; }
</style>
<div class="boats">
  <div>Heron<br>rowing boat</div>
  <div>Coot<br>rowing boat</div>
  <div>Grebe<br>canoe</div>
</div>
```

`gap` puts space between the children, and none around the outside. `flex-wrap: wrap` allows a new line when the row is full.

`flex: 1 1 200px` is three answers in one. The first 1 lets the box grow, the second lets it shrink, and 200 pixels is the width it would like. Two fit into 560, so they grow until the row is full. The third is alone on its line and takes all of it.

If you’d rather have the third card the same size as the others, you want a grid. That is the next chapter.

### One that grows

A search field should take whatever space the button leaves.

```html run
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .row { display: flex; gap: 8px; }
  .row .wide { flex: 1; border: 2px solid; padding: 8px; }
  .row .fit { background: black; color: white; padding: 10px; }
</style>
<div class="row">
  <span class="wide">I take the rest</span>
  <span class="fit">Search</span>
</div>
```

`flex: 1` on one child, nothing on the other. You never need to calculate the width.

### In a column

`flex-direction: column` stacks the children from top to bottom. The two properties turn with it: `justify-content` always follows the direction, so it now works up and down, and `align-items` left and right.

The perfect centre, which people once wrote long articles about:

```html run
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .empty { display: flex; justify-content: center; align-items: center;
           height: 120px; background: #ddd; }
</style>
<div class="empty">No boats free right now</div>
```

### Practice

1. A container has `display: flex` and three `<p>` elements, no other rules. Do they stand below each other or side by side? How wide is each?
2. The menu in the first example is a `<nav>` with links that have `margin-left`. Replace the margin with flex and `gap`. On which element do they go?
3. `align-items: center` seems to do nothing in a row where all boxes have the same height. Is it broken?
4. Build a line with the boat’s name on the left, and at the right end two words, “Free” and “12”, close together. Hint: `margin-left: auto` takes up all free space.

## Rows and columns

Six boats, three in a row, all the same size, whatever is written on them. Flexbox looks at one line at a time. **Grid** knows about rows and columns together.

```html run
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .boats { display: grid; grid-template-columns: 1fr 1fr 1fr;
           gap: 12px; }
  .boats div { border: 2px solid; padding: 12px; }
</style>
<div class="boats">
  <div>Heron</div> <div>Coot</div> <div>Grebe, a canoe that turns
  quickly</div>
  <div>Teal</div> <div>Swan</div> <div>Rail</div>
</div>
```

`grid-template-columns` says how many columns there are and how wide. The unit `fr` means a fraction of the free space, so `1fr 1fr 1fr` is three equal parts. The boxes fill the cells from left to right, and new rows appear as they are needed. In the first row, the longest text sets the height for all three.

Units can be mixed. `200px 1fr` gives a fixed column and one that takes the rest. `repeat(3, 1fr)` saves typing.

### As many as fit

This line does more than any other in the chapter:

```html run
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .boats { display: grid; gap: 12px;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
  .boats div { border: 2px solid; padding: 12px; }
</style>
<div class="boats">
  <div>Heron</div> <div>Coot</div> <div>Grebe</div>
  <div>Teal</div> <div>Swan</div>
</div>
```

Read it from the inside. `minmax(150px, 1fr)`: a column is at least 150 pixels wide and may grow. `repeat(auto-fill, ...)`: make as many of them as fit. Three fit into 560 pixels. On a phone it will be two, on a big screen eight, and you wrote no rule for any of them.

### A page layout

Give the areas names and draw the page with words.

```html run
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .page { display: grid; gap: 8px;
          grid-template-columns: 150px 1fr;
          grid-template-areas: "top  top"
                               "menu main"
                               "foot foot"; }
  .page > * { border: 2px solid; padding: 10px; }
  header { grid-area: top; }   nav    { grid-area: menu; }
  main   { grid-area: main; }  footer { grid-area: foot; }
</style>
<div class="page">
  <header>Reed Lake Boats</header>
  <nav>Boats<br>Prices<br>Hut</nav>
  <main>Eleven boats, one lake.</main>
  <footer>Anton, by the jetty</footer>
</div>
```

Each quoted text is a row, each word a column. A name that stands in two cells covers both. To move the menu to the right, you change two words. `.page > *` means the direct children of `.page`, whatever they are.

One box can also be told to cover more: `grid-column: span 2` makes it two columns wide.

### Which one?

Use flexbox for one line of things whose sizes come from their content: a menu, a row of buttons. Use grid when things have to line up in both directions, or when you want to decide the sizes from outside. Mixing is normal, with a grid for the page and a flex row in its header.

The order of the boxes in the HTML should be the order in which people read them. Both flexbox and grid can move things around on the screen, but a keyboard and a screen reader still follow the HTML.

### Practice

1. How many columns and rows does this make with seven boxes: `grid-template-columns: 2fr 1fr`? How is the width divided?
2. In the page layout, make the footer sit only under `main`, with the menu reaching down to the bottom. Change one word.
3. In `repeat(auto-fill, minmax(150px, 1fr))` with a gap of 12 pixels, how many columns fit into 480 pixels? Three times 150 is 450, so three, or not?
4. Show four photos (use `<div>` boxes with a background) in a grid of three columns, where the first is two columns wide.

## Small screens and large ones

Most of Anton’s visitors stand by the lake with a phone. Make the browser window narrow and see what becomes of the page. If you have to scroll sideways, something is wider than the screen.

A **media query** is a block of rules that count only under a condition.

```html run
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .page { display: grid; gap: 8px; }
  .page > * { border: 2px solid; padding: 10px; }

  @media (min-width: 500px) {
    .page { grid-template-columns: 1fr 2fr; }
  }
</style>
<div class="page">
  <nav>Boats, Prices, Hut</nav>
  <main>Eleven boats, one lake.</main>
</div>
```

The first rules are for everyone: one column, one thing below the other. From 500 pixels on, there is room for two columns. The pictures in this book are 560 pixels wide, so you see the wide version here. This is the narrow one, the same page without the last rule:

```html run
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; width: 300px; }
  .page { display: grid; gap: 8px; }
  .page > * { border: 2px solid; padding: 10px; }
</style>
<div class="page">
  <nav>Boats, Prices, Hut</nav>
  <main>Eleven boats, one lake.</main>
</div>
```

Start with the narrow page and add to it. A narrow page needs few rules, since blocks stack up by themselves. Starting from the wide one means taking half of it back.

Where should the limit be? Drag the window wider until the page looks silly, and put it there. Don’t collect the sizes of phones. There are new ones every year.

And test it with the tools you have: in the inspector is a button with a phone and a tablet on it, which shows the page at any size.

### Rules you don’t need to write

The best media query is the one you avoid.

- `max-width: 40rem` keeps a text narrow on a wide screen and lets it shrink on a small one.
- `repeat(auto-fill, minmax(150px, 1fr))` counts columns by itself.
- `font-size: clamp(1.5rem, 6vw, 3rem)` gives a heading that follows the screen and stays between two limits. `vw` is a hundredth of the width of the window.

### Pictures

A photo from a phone is several thousand pixels wide. Put it on the page as it is and it hangs over the edge. This rule belongs in every stylesheet:

```css
img { max-width: 100%; height: auto; }
```

`height: auto` keeps the proportions when the width shrinks.

That solves the looks. The visitor still downloads the full photo, on a phone, by a lake, with one bar of signal. So save the picture in a few widths, and let the browser choose:

```html
<img src="heron-800.jpg"
     srcset="heron-400.jpg 400w, heron-800.jpg 800w,
             heron-1600.jpg 1600w"
     sizes="(min-width: 700px) 50vw, 100vw"
     width="800" height="500"
     loading="lazy"
     alt="Heron, a green rowing boat, on calm water">
```

`srcset` lists the files with their real widths. `sizes` tells how wide the picture will be on the page: half the window on a large screen, the full window otherwise. The browser needs to know that before it has read your CSS. It also knows how sharp the screen is, and picks a file.

`loading="lazy"` waits until the visitor scrolls near the picture. Don’t put it on the big one at the top of the page. That one is needed at once.

The file format counts as well. WebP and AVIF are usually smaller than JPEG at the same quality, and current browsers show them. For logos and icons use SVG, which is drawn from lines and stays sharp at any size.

### Practice

1. What does `@media (min-width: 40rem) and (max-width: 60rem)` cover?
2. The two rules below are in this order. The menu is never in a row, not even on a wide screen. Why?

   ```css
   @media (min-width: 600px) { nav { display: flex; } }
   nav { display: block; }
   ```

3. A page scrolls sideways on a phone. How do you find the element that causes it?
4. Take the page about something you like from the first chapter. Give it one column on a phone and two from the width where it starts to look empty.

## A page for everyone

Turn off your mouse. Press Tab and see where you are. Some people use the web like this all the time, and others hear it instead of seeing it. **Accessibility** means that the page works for them. Most of it is free if you choose the right elements.

```html run
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .fake, button { font: inherit; padding: 8px 14px; border: 0;
                  background: #14532d; color: white; }
  .fake { display: inline-block; }
</style>
<div class="fake">Reserve</div>
<button type="button">Reserve</button>
```

They look the same. The first can’t be reached with the Tab key, does nothing when you press Enter or the space bar, and a screen reader calls it “Reserve”, as if it were a word in a sentence. The second does all that and is announced as a button. If you ever find yourself putting a click on a `<div>`, use a `<button>`.

A `<button>` does something on the page. A link goes somewhere. People open links in new tabs, and nobody can open “Reserve” in a new tab.

### Tags that say what they mean

```html run
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  body > * { border: 2px solid; padding: 6px 10px; margin: 6px; }
  h1, h2, p { margin: 4px 0; }
</style>
<header>Reed Lake Boats</header>
<nav aria-label="Main">Boats, Prices, Hut</nav>
<main>
  <h1>Our boats</h1>
  <section>
    <h2>Rowing boats</h2>
    <p>Eight of them, for four people each.</p>
  </section>
</main>
<footer>By the jetty, Reed Lake</footer>
```

You could build this from five `<div>` elements and it would look no different. But a screen reader offers its user a jump straight to `<main>`, past the menu they have heard on nine pages already. There is one `<main>` on a page. `<section>` is a part with its own heading, and `<article>` something that would make sense alone, such as a news item.

HTML that names the purpose of things is called **semantic HTML**. Where no element fits, there are attributes that begin with `aria-`. `aria-label="Main"` gives the menu a name. Use them last. A wrong label is worse than none, and a `<button>` needs no help.

### Can you read it?

Pale grey on white looks refined on a good screen in a dark room.

```html run
<style>
  body { font-family: system-ui, sans-serif; }
  .pale { color: #aaa; }
  .dark { color: #595959; }
</style>
<p class="pale">Boats must be back by six.</p>
<p class="dark">Boats must be back by six.</p>
```

**Contrast** is measured from 1 (the same colour) to 21 (black on white). The usual rule, from a guideline called WCAG, asks for at least 4.5 for normal text and 3 for large text. The first line has 2.3 and the second 7. The colour picker in the browser’s inspector shows the number for you.

Don’t let colour carry a message alone. “The red boats are taken” says nothing to someone who can’t tell red from green. Write “taken” next to it.

### Where am I?

When you press Tab, the browser draws a ring around the element you’re on. Some stylesheets remove it, because somebody thought it was ugly:

```css
:focus { outline: none; }
```

That is like removing the mouse pointer. If you don’t like the ring, draw a better one:

```html run
<style>
  body { font-family: system-ui, sans-serif; padding: 8px; }
  button { margin-left: 16px; }
  a:focus-visible, button:focus-visible {
    outline: 4px solid #14532d; outline-offset: 3px;
  }
</style>
<a href="#">Boats</a> <button type="button" autofocus>Reserve</button>
```

`:focus-visible` applies when the browser thinks the ring helps, so mostly for people using the keyboard. (`autofocus` is there to show you the ring on paper. Don’t use it on a real page without a good reason.)

### A test of five minutes

1. Unplug the mouse. Reach everything with Tab, go back with Shift+Tab, press buttons with Enter or the space bar. Can you always see where you are? (Safari on a Mac needs Option+Tab for links.)
2. Zoom to 200% with Ctrl and plus, or Command and plus on a Mac. Does anything overlap or disappear?
3. Turn on the screen reader you already have: VoiceOver on a Mac or iPhone, Narrator on Windows, TalkBack on Android. Close your eyes and find the opening hours.
4. Run the Lighthouse check in Chrome’s developer tools. It finds missing labels and low contrast. It can’t tell whether your `alt` texts make sense.

### Practice

1. Which element would you use: a menu of links, a “Show more” control that unfolds text, the date and address at the bottom, a box that exists only so that you can centre something?
2. What is wrong here, for whom, and how do you repair it? `<div class="h2" onclick="open()">Prices</div>`
3. A form marks missing fields by turning their border red. What do you add?
4. Do the five-minute test on a site you use every week. Write down the first thing that stops you.

## Forms

People ring Anton to reserve a boat, and he writes the name on his hand. A form is better.

```html run
<style>
  body { font-family: system-ui, sans-serif; }
  label { display: block; margin-top: 10px; font-weight: 600; }
  input, select, button { font: inherit; padding: 6px; }
  button { margin-top: 14px; }
</style>
<form action="/reserve" method="post">
  <label for="name">Your name</label>
  <input id="name" name="name" autocomplete="name" required>

  <label for="day">Day</label>
  <input id="day" name="day" type="date" required>

  <label for="boat">Boat</label>
  <select id="boat" name="boat">
    <option value="row">Rowing boat</option>
    <option value="canoe">Canoe</option>
  </select>

  <div><button>Reserve</button></div>
</form>
```

Each field has a `<label>`, and `for` has the same value as the field’s `id`. That ties them together: a click on the words puts the cursor in the field, and a screen reader says the words when you get there. The grey hint text you may know, `placeholder`, isn’t a label. It disappears as soon as you type.

`name` is what the server sees. When the form is sent, the browser packs up pairs of names and values:

```text
name=Ines&day=2026-06-14&boat=canoe
```

A field without a `name` isn’t sent. This is the first thing to check when a value doesn’t arrive.

`action` is the address that receives the data. `method="post"` is for sending something that changes things. `get` puts the data into the address, which suits a search, because the result can be bookmarked. HTML can only send. A program on a server has to receive it, and the PHP part of this book has one.

### The right kind of field

`type` chooses the keyboard on a phone, and some checks.

| Type | On a phone, or on a click |
| --- | --- |
| `email` | keyboard with an @ |
| `tel` | number pad |
| `number` | digits, with `min` and `max` |
| `date` | a calendar |
| `password` | dots instead of letters |
| `checkbox` | yes or no |
| `radio` | one of several |

Use `number` for amounts. A postcode or a card number is a text made of digits. For those, use `type="text"` with `inputmode="numeric"`.

### Groups

Radio buttons with the same `name` belong together, and only one can be chosen. `<fieldset>` puts the group in a frame, and `<legend>` asks the question.

```html run
<style>
  body { font-family: system-ui, sans-serif; }
  label { display: block; padding: 4px 0; }
</style>
<form>
  <fieldset>
    <legend>How long?</legend>
    <label><input type="radio" name="time" value="1" checked>
      One hour</label>
    <label><input type="radio" name="time" value="8">
      The whole day</label>
  </fieldset>
  <label><input type="checkbox" name="dog" value="yes">
    We bring a dog</label>
</form>
```

Here the label is wrapped around the field, which ties them together without `for`.

### Errors people can act on

`required`, `type="email"`, `min`, `maxlength` and `pattern` make the browser check before it sends. It stops at the first problem and shows a message in the visitor’s language.

Style the state, and say in words what is expected:

```html run
<style>
  body { font-family: system-ui, sans-serif; }
  label { font-weight: 600; display: block; }
  input { font: inherit; padding: 6px; border: 2px solid #595959; }
  input:user-invalid { border-color: #b00020; }
  .hint { margin: 4px 0; }
</style>
<label for="phone">Phone</label>
<input id="phone" name="phone" type="tel" required
       pattern="[0-9 +]{6,}" aria-describedby="phone-hint">
<p class="hint" id="phone-hint">Digits and spaces, for example
555 0100. Anton rings if the wind is too strong.</p>
```

`:user-invalid` applies only after the visitor has tried. With plain `:invalid`, an empty form is red before anyone has touched it. `aria-describedby` makes a screen reader read the hint together with the field.

These checks are a courtesy to honest visitors. Anyone can send data to your server without your form, so the server has to check everything again.

### Practice

1. A visitor clicks on “Your name” and nothing happens. What did the author forget?
2. What is sent when the checkbox in the second form isn’t ticked?
3. This form has three problems. Repair it.

   ```html
   <form>
     <input type="text" placeholder="E-mail">
     <div class="button">Send</div>
   </form>
   ```

4. Build a contact form with a name, an e-mail address and a message (`<textarea>`), then fill it in and send it without touching the mouse.
5. Why is `<button type="button">` needed for a button inside a form that only shows a price list?

## Themes and parts that fit anywhere

The green is now in eleven rules. Anton paints the hut blue.

A **custom property** is a value with a name. You set it once and use it with `var()`.

```html run
<style>
  :root { --main: #1e3a8a; --paper: white; --space: 12px; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .bar { background: var(--main); color: var(--paper);
         padding: var(--space); }
  .card { border: 3px solid var(--main); padding: var(--space);
          margin: var(--space); }
</style>
<div class="bar">Reed Lake Boats</div>
<div class="card">Rowing boat, 12 an hour</div>
```

The name starts with two hyphens. `:root` is the page itself, so every element inherits the value. One change to `--main` reaches all of them.

Because the values are inherited, a part of the page can have its own:

```html run
<style>
  :root { --ink: black; --paper: white; }
  .card { background: var(--paper); color: var(--ink);
          border: 2px solid; padding: 12px; margin: 8px;
          font-family: system-ui, sans-serif; }
  .night { --ink: white; --paper: #1c1c1c; }
</style>
<div class="card">Day trip</div>
<div class="card night">Lantern trip after dark</div>
```

`.night` says nothing about backgrounds. It changes two values, and the rules that use them follow.

### Dark mode

That is all you need for it. Visitors have told their phone or computer whether they prefer light or dark, and a media query can ask:

```css
:root {
  color-scheme: light dark;
  --ink: #1a1a1a;
  --paper: #ffffff;
  --main: #1e3a8a;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ink: #f0f0f0;
    --paper: #161616;
    --main: #9db7ff;
  }
}
body { color: var(--ink); background: var(--paper); }
```

`color-scheme` lets the browser give you dark scroll bars and form fields too. The blue is lighter in the dark version, because the dark blue on almost black would be unreadable. Check the contrast in both.

To test it without changing your computer, open the inspector in Chrome or Edge, find the Rendering panel, and switch `prefers-color-scheme` there.

### A part that knows its own size

A boat card sits in the wide main column, and the same card in a narrow side column. A media query can’t help, because the window is the same for both. A **container query** asks how wide the box around it is.

```html run
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .page { display: grid; grid-template-columns: 1fr 160px; gap: 12px; }
  .slot { container-type: inline-size; }
  .card { border: 2px solid; padding: 10px; }
  .pic { background: #bbb; height: 60px; }
  @container (min-width: 300px) {
    .card { display: grid; grid-template-columns: 120px 1fr;
            gap: 10px; }
  }
</style>
<div class="page">
  <div class="slot"><div class="card"><div class="pic"></div>
    <div><strong>Heron</strong><br>Seats four</div></div></div>
  <div class="slot"><div class="card"><div class="pic"></div>
    <div><strong>Heron</strong><br>Seats four</div></div></div>
</div>
```

The HTML of the two cards is identical. `container-type: inline-size` marks the box whose width may be asked about, and `@container` asks. The card itself can’t be its own container, so there is a box around it.

### A little movement

`transition` makes a change take time instead of happening at once.

```css
.card { transition: translate 150ms; }
.card:hover { translate: 0 -4px; }

@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; animation: none !important; }
}
```

The last rule respects people who get dizzy from moving pages and have said so in their settings. It is one of the few good uses of `!important`. Longer animations exist, with `@keyframes`, and they can wait.

### Practice

1. What does `color: var(--ink, black)` do if nobody has set `--ink`?
2. A site has light text in dark mode, but the background stays white and the text can’t be read. What did the author probably forget?
3. In the second example, add a third card for a rainy day with grey paper. How many lines of CSS?
4. When do you use a media query, and when a container query? Decide for: the number of columns of the whole page, a card used in three places, bigger text for reading from a distance.

## A finished page

Everything together: one page for Reed Lake, in one HTML file and one stylesheet. It has to work on a phone, with a keyboard, and at night.

### The words first

Write the page without any CSS. If it makes sense like this, it makes sense to a screen reader and a search engine too.

```html file=index.html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Reed Lake Boats: rowing boats and canoes by the hour</title>
  <meta name="description"
        content="Hire a boat on Reed Lake, May to September.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#main">Skip to the content</a>
  <header>
    <strong>Reed Lake</strong>
    <nav aria-label="Main">
      <a href="#boats">Boats</a> <a href="#reserve">Reserve</a>
    </nav>
  </header>
  <main id="main">
    <h1>Hire a boat</h1>
    <p>Open every day from 9 to 18, May to September.</p>
    <!-- boats and form go here -->
  </main>
  <footer>Anton, <a href="tel:+15550100">555 0100</a></footer>
</body>
</html>
```

The first link in the body is for people with a keyboard. It lets them jump over the menu. The description may appear under your title in search results.

### The boats

A list of boats is a list, so `<ul>`, even if it will look like cards. Copy this into the place of the comment.

```html
<h2 id="boats">Boats</h2>
<ul class="boats">
  <li><h3>Heron</h3><p>Rowing boat for four. 12 an hour.</p></li>
  <li><h3>Grebe</h3><p>Canoe for two. 10 an hour.</p></li>
  <li><h3>Swan</h3><p>Pedal boat. Yes, it looks like one. 15.</p></li>
</ul>
```

### The style

```css file=style.css
:root {
  color-scheme: light dark;
  --ink: #1a1a1a; --paper: #fff; --main: #14532d; --on-main: #fff;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ink: #eee; --paper: #161616; --main: #86efac; --on-main: #111;
  }
}
* { box-sizing: border-box; }
body { margin: 0; font: 1rem/1.5 system-ui, sans-serif;
       color: var(--ink); background: var(--paper); }
main { max-width: 50rem; margin: 0 auto; padding: 1rem; }
header, footer { padding: 1rem; background: var(--main);
                 color: var(--on-main); }
header { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem;
         justify-content: space-between; }
header a, footer a { color: inherit; }
.boats { list-style: none; margin: 0; padding: 0; display: grid;
         gap: 1rem;
         grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr)); }
.boats li { border: 2px solid var(--main); border-radius: 0.75rem;
            padding: 0 1rem; }
label { display: block; margin-top: 0.75rem; font-weight: 600; }
input, button { font: inherit; padding: 0.5rem; }
button { margin-top: 1rem; border: 0; border-radius: 0.5rem;
         background: var(--main); color: var(--on-main); }
:focus-visible { outline: 3px solid var(--main); outline-offset: 3px; }
header :focus-visible, footer :focus-visible {
  outline-color: var(--on-main);
}
.skip { position: absolute; left: -999rem; }
.skip:focus { left: 1rem; top: 1rem; background: var(--paper); }
```

`font: 1rem/1.5 system-ui` sets size, line height and font together. `.skip` lies far outside the page and comes back when it gets the focus. `position: absolute` takes an element out of the flow, so that it can be placed by `left` and `top`. Use it for things that lie on top of the page, and flexbox or grid for the rest.

There is one media query, for the colours. The cards count their own columns, and the header wraps by itself.

### The result

This is the page with the form added and the most important rules, as the browser draws it.

```html run
<style>
  :root { --main: #14532d; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 1rem/1.5 system-ui, sans-serif; }
  main { padding: 1rem; }
  header { display: flex; justify-content: space-between;
           padding: 1rem; background: var(--main); color: white; }
  header a { color: inherit; margin-left: 1rem; }
  .boats { list-style: none; margin: 0; padding: 0; display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr)); }
  .boats li { border: 2px solid var(--main); border-radius: 0.75rem;
              padding: 0 1rem; }
  label { display: block; font-weight: 600; }
  input, button { font: inherit; padding: 0.5rem; }
  button { border: 0; border-radius: 0.5rem;
           background: var(--main); color: white; }
</style>
<header><strong>Reed Lake</strong>
  <nav><a href="#b">Boats</a><a href="#r">Reserve</a></nav></header>
<main>
  <h1>Hire a boat</h1>
  <p>Open every day from 9 to 18, May to September.</p>
  <h2 id="b">Boats</h2>
  <ul class="boats">
    <li><h3>Heron</h3><p>Rowing boat for four. 12 an hour.</p></li>
    <li><h3>Grebe</h3><p>Canoe for two. 10 an hour.</p></li>
    <li><h3>Swan</h3><p>Pedal boat. 15 an hour.</p></li>
  </ul>
  <h2 id="r">Reserve</h2>
  <form action="/reserve" method="post">
    <label for="n">Your name</label>
    <input id="n" name="name" required> <button>Reserve</button>
  </form>
</main>
```

### Put it online

A site made of HTML and CSS needs only a place that hands out files. GitHub Pages, Netlify and Cloudflare Pages all do that without charge for a small site (last checked: 2026-12-30). On GitHub’s free plan, the repository has to be public, so everyone can read its files. (Last checked: 2026-12-30.) You upload the folder, and you get an address. Because the first page is called `index.html`, the address works without a file name.

The form won’t work there, since nothing receives it. Until you have a server, a `mailto:` link is honest and works.

Before you send the address to anyone, open the page on a real phone, tab through it with a keyboard, look at it in dark mode, and paste it into validator.w3.org.

### Practice

1. Turn off the stylesheet for a moment by renaming it. Is the page still usable? What does that tell you?
2. Add opening hours as a table under the boats. Which rule stops it from being too wide on a phone?
3. The header’s focus ring has its own colour. Why?
4. Put your own page online, then ask somebody to find one fact on it with their phone while you watch, and say nothing.

## Quick reference

### Elements

| Element | For |
| --- | --- |
| `h1` to `h6`, `p` | headings, paragraphs |
| `ul`, `ol`, `li` | lists |
| `a href` | a link |
| `img src alt` | a picture |
| `table`, `tr`, `th`, `td` | rows and columns of data |
| `header`, `nav`, `main`, `footer` | parts of a page |
| `section`, `article` | a part with a heading, a piece of its own |
| `form`, `label`, `input`, `button` | asking for something |
| `div`, `span` | a box, a piece of text, no meaning |

### Selectors

| Selector | Picks |
| --- | --- |
| `p` | every paragraph |
| `.note` | `class="note"` |
| `#prices` | `id="prices"` |
| `nav a` | links anywhere inside a `nav` |
| `ul > li` | direct children only |
| `a:hover`, `:focus-visible` | a state |
| `li:first-child`, `li:nth-child(2n)` | a position |
| `[type="email"]` | an attribute |

### Layout

| I want | Write |
| --- | --- |
| a sane box | `box-sizing: border-box` |
| a centred column | `max-width: 40rem; margin: 0 auto` |
| things in a row | `display: flex; gap: 1rem` |
| ends pushed apart | `justify-content: space-between` |
| the same height, middle | `align-items: center` |
| equal columns | `grid-template-columns: repeat(3, 1fr)` |
| as many as fit | `repeat(auto-fill, minmax(10rem, 1fr))` |
| wide screens only | `@media (min-width: 40rem) { ... }` |
| pictures that shrink | `img { max-width: 100%; height: auto }` |

### Nothing happens?

| Look for | How |
| --- | --- |
| the wrong file, or not saved | change the text and reload |
| a stylesheet that isn’t found | Network panel, a red 404 |
| a typing mistake | crossed out in the inspector |
| a stronger rule | the inspector shows who won |
| a tag that isn’t closed | validator.w3.org |

## Answers

### Your first page

1. Two paragraphs, “Two” and “boats”. A paragraph can’t contain a paragraph, so the second `<p>` closes the first. The official rules even allow leaving out `</p>`. Write it anyway, because with most other elements you can’t.
2. The second `<h1>` lacks its slash, so it opens another heading. The last paragraph isn’t closed, which the browser repairs. `<title>` belongs in the `<head>`. The capital in `</P>` isn’t a mistake, since HTML ignores capitals in tags, but small letters are the custom.
3. Read the page in the browser, and then the tab above it. If the tab shows a file name instead of your title, the `<title>` is missing or in the wrong place.
4. Large sites have a lot in their source that programs put there. The skeleton is still the same as yours.

### Lists, links and pictures

1. `<a href="../index.html">Back</a>`. The two dots mean “one folder up” from the folder of the page that contains the link.
2. `See our <a href="prices.html">prices</a>.` It is shorter, and it still makes sense when someone reads only the link.
3. The logo: `alt="Reed Lake Boats"`, because that is what it says. The wavy line: `alt=""`. The sign: `alt="Sign: no swimming"`. The words on it are the reason for the photo, so they must be there.
4. The inner list goes inside the `<li>`, before it closes. Put it between two `<li>` elements and browsers will still show it, but a list may only have `<li>` as its children.

   ```html run
   <ul>
     <li>Rowing boat
       <ul><li>Seats four</li><li>12 an hour</li></ul>
     </li>
     <li>Canoe
       <ul><li>Seats two</li><li>10 an hour</li></ul>
     </li>
   </ul>
   ```

5. The level says where the section stands in the outline, and Prices is a main section, so `<h2>`. The size is one line of CSS: `h2 { font-size: 1.2rem; }`.

### First CSS

1. All list items. Everything with the class `open`. Everything with that class inside a `<ul>`. A `<ul>` that itself has the class. One space makes the difference between the last two.
2. The colon after `font-size` is missing, so the browser skips the declaration. The missing semicolon in the first rule does no harm, because it is the last one before the brace. Add a second line there one day, and it does.
3. `#menu p` contains an `id`, which beats a class. Make the menu a class and select `.menu p`. That is a class and a tag, and still beats `.price` alone, so write the price rule as `.menu .price`. Two classes beat a class and a tag.
4. Hover over the paragraph in the inspector and read which rules apply. If your class isn’t in the list, compare the spelling in the HTML and the CSS, and look for a dot that crept into the HTML.

### Boxes

1. 200 + 2 × 20 + 2 × 5 = 250 pixels. The 10 is above and below and doesn’t affect the width. With `border-box` it is 200, and 150 of those are left for the content.
2. Top 10, left and right 0, bottom 30. When a side is missing, it copies the one across from it. The missing left copies right.
3. The space on the left is always 130, and on a wider screen the card hangs to the left. On a phone it may be pushed off the edge. `margin: 0 auto` with a `max-width` is right at every size.
4. `max-width` instead of `width` lets the card shrink on a narrow screen.

   ```html run
   <style>
     * { box-sizing: border-box; }
     body { font-family: system-ui, sans-serif; }
     .card { max-width: 20rem; margin: 1rem auto; padding: 1rem;
             border: 2px solid; border-radius: 12px; }
   </style>
   <div class="card">
     <strong>Grebe</strong><br>A canoe for two. Turns quickly.
   </div>
   ```

### Things in a row

1. Side by side. Each is as wide as its text, until they don’t fit, and then they shrink and their text wraps. Flex children aren’t pushed onto a new line unless you say `flex-wrap`.
2. On the `<nav>`, because the links are its children: `header nav { display: flex; gap: 1rem; }`. An element can be a flex child and a flex container at the same time.
3. No. The boxes already fill the height of the row, so there is no space to move in. Give the container a `min-height`, or one box more text, and you see it work.
4. One auto margin splits the row in two, and everything after it stays together at the end.

   ```html run
   <style>
     body { margin: 0; font-family: system-ui, sans-serif; }
     .boat { display: flex; gap: 12px; padding: 12px;
             border: 2px solid; }
     .state { margin-left: auto; }
   </style>
   <div class="boat">
     <strong>Heron</strong>
     <span class="state">Free</span><span>12</span>
   </div>
   ```

### Rows and columns

1. Two columns and four rows, the last row half empty. The first column gets two thirds and the second one third of the width that is left after the gap.
2. The last row becomes `"menu foot"`. A name may cover several cells as long as they form a rectangle.
3. Three. The gaps count: 3 × 150 + 2 × 12 = 474, which still fits. At 473 pixels it would be two columns. When a grid has one column fewer than you expected, it is usually the gaps.
4. The first box takes two cells, so the second one fills the row, and the other two start a new one.

   ```html run
   <style>
     .photos { display: grid; gap: 8px;
               grid-template-columns: repeat(3, 1fr); }
     .photos div { background: #bbb; height: 60px; }
     .photos div:first-child { grid-column: span 2; background: #777; }
   </style>
   <div class="photos">
     <div></div><div></div><div></div><div></div>
   </div>
   ```

### Small screens and large ones

1. Windows from 40 to 60 rem, both included. With the normal text size of 16 pixels, that is 640 to 960. If a reader has set larger text, the limits move with it, which is what you want.
2. Both selectors are equally precise, so the later one wins, and it applies at every width. A media query adds no weight to a rule. Put the general rule first and the conditions after it.
3. Give everything an outline for a moment: `* { outline: 1px solid red; }`. The box that sticks out is the one. Often it is a picture without `max-width`, a fixed width in pixels, or a long word or address. For the last one, `overflow-wrap: anywhere` helps.
4. If you wrote a rule for the narrow page that you then cancel in the media query, move it. The rules outside the query should hold for both.

### A page for everyone

1. `<nav>`, usually with a list inside. `<button>`, because it does something on this page. `<footer>`. `<div>`, since the box has no meaning.
2. It looks like a heading and isn’t one, so it is missing from the outline. It can be clicked and can’t be reached with the keyboard. If it unfolds something, put a real button inside a real heading: `<h2><button type="button">Prices</button></h2>`. HTML has a ready-made pair for unfolding, `<details>` with a `<summary>`, and it needs no script at all.
3. Words, next to the field: “Please enter your name”. Red alone is invisible to some and unexplained to everyone else.
4. Whatever it was, look for it on your own page next. Common finds are an invisible focus ring, a menu that opens only for a mouse, and a cookie notice you can’t close.

### Forms

1. The link between label and field: `for` is missing, or it doesn’t match the `id`. It has to match the `id`, not the `name`.
2. Nothing. A box without a tick sends neither name nor value. The server has to treat “not there” as no.
3. The field has no label and no `name`, and the wrong type. The button can’t be reached or pressed with a keyboard, and wouldn’t send the form.

   ```html run
   <form action="/contact" method="post">
     <label for="mail">E-mail</label>
     <input id="mail" name="mail" type="email" autocomplete="email"
            required>
     <button>Send</button>
   </form>
   ```

4. Tab moves through the fields in the order of the HTML, and Enter in a one-line field sends the form. In a `<textarea>`, Enter makes a new line, so go on to the button. If you got lost, check the focus ring.
5. A button in a form sends it, unless it says otherwise. Without `type="button"`, a click on “Show prices” would send a half-empty reservation.

### Themes and parts that fit anywhere

1. It is black. The second value is used when the first is missing. Without it, the text would take the inherited colour.
2. The background is written as a fixed colour somewhere, for example `background: white` on `main`. When you introduce custom properties, search the file for leftover colour codes.
3. One: `.rain { --paper: #d4d4d4; }`. The ink stays black, inherited from `:root`.
4. The page depends on the window, so a media query. The card depends on its place, so a container query. The third is neither, since no query knows how far away the reader sits. Use `rem` for text and let them zoom.

### A finished page

1. It should read from top to bottom like a plain letter with links. If something only makes sense with the CSS, such as a price that hangs next to its boat only because of a grid, change the HTML.
2. No rule yet. A small table fits by itself. For a wide one, put a `<div>` around it with `overflow-x: auto`, and then the table scrolls instead of the whole page. If the visitor has to scroll that box with a keyboard, give it `tabindex="0"` and a label.
3. The normal ring has the colour `--main`, and the header’s background has the same one. A green ring on green can’t be seen.
4. Where they hesitate is what you change next. The hardest part of the exercise is keeping quiet.
