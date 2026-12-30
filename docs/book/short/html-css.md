# HTML and CSS

### The page

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Reed Lake Boats</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>...</header> <main>...</main> <footer>...</footer>
</body>
</html>
```

Use the element that says what the thing is: `h1` for the title, `ul` for a list, `a` to go somewhere, `button` to do something, `label` for the words next to a field. `div` means nothing and is for layout.

### Selectors and boxes

| Write | Picks |
| --- | --- |
| `p` | every paragraph |
| `.note` | `class="note"` |
| `nav a` | links inside `nav` |
| `a:hover` | a link under the mouse |

A box is content, padding, border, margin, from the inside out. The more precise selector wins. If two are equal, the later one wins.

### A small page

```html run
<style>
  * { box-sizing: border-box; }
  :root { --main: #14532d; }
  body { margin: 0; font: 1rem/1.5 system-ui, sans-serif; }
  header { display: flex; justify-content: space-between;
           padding: 12px; background: var(--main); color: white; }
  .boats { display: grid; gap: 12px; padding: 12px;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
  .boats div { border: 2px solid var(--main); padding: 12px; }
</style>
<header><strong>Reed Lake</strong><span>Open 9 to 18</span></header>
<div class="boats">
  <div>Heron<br>12 an hour</div>
  <div>Grebe<br>10 an hour</div>
  <div>Swan<br>15 an hour</div>
</div>
```

`flex` is for one line of things, `grid` for rows and columns. The `auto-fill` line makes as many columns as fit.

### Screens, and light and dark

```css
img { max-width: 100%; height: auto; }

@media (min-width: 40rem) {
  main { display: grid; grid-template-columns: 1fr 2fr; }
}
@media (prefers-color-scheme: dark) {
  :root { --main: #86efac; }
}
```

Write the narrow page first and add rules for wide screens.

### Three mistakes

1. **A `div` as a button.** A keyboard can’t reach it, and a screen reader doesn’t call it a button. Use `button`.
2. **Fields without labels.** Write `<label for="mail">` and give the field `id="mail"`. A placeholder vanishes when you type. Without a `name`, the field isn’t sent at all.
3. **Pale text.** Normal text needs a contrast of at least 4.5 to its background. The colour picker in the browser’s inspector shows the number.
