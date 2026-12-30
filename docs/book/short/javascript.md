# JavaScript

### Values

```javascript
const item = "radio";             // stays; use let if it changes
`${item} took ${95 / 60} hours`   // text with values in it
Number("2.50")                    // text to number, or NaN
paid ?? 5                         // 5 if paid is null or undefined
job.owner?.name                   // undefined if there is no owner
```

`===` compares. Counted as no: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Everything else is a yes, an empty array too.

### Arrays and objects

```javascript run
const jobs = [
  { item: "lamp", minutes: 20, fixed: true },
  { item: "radio", minutes: 95, fixed: false },
  { item: "kettle", minutes: 25, fixed: true },
];

const fixed = jobs.filter((job) => job.fixed);
console.log(fixed.map((job) => job.item).join(", "));
console.log(jobs.reduce((sum, job) => sum + job.minutes, 0));
console.log(jobs.find((job) => job.minutes > 60)?.item);

for (const { item, minutes } of jobs) {
  if (minutes < 25) console.log(item, "was quick");
}
```

```output
lamp, kettle
140
radio
lamp was quick
```

### A page that answers

```html run
<!doctype html>
<meta charset="utf-8">
<style>body, button { font: 20px system-ui; margin: 8px; }</style>
<output>0</output> <button>One more</button>

<script type="module">
  const show = document.querySelector("output");
  const button = document.querySelector("button");
  let count = 0;

  button.addEventListener("click", () => {
    count++;
    show.textContent = count;
  });
  button.click(); // for the picture
</script>
```

To remember it: `localStorage.setItem("count", count)`, and read it back with `Number(localStorage.getItem("count"))`.

### Things that take time

```javascript
async function load(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`status ${response.status}`);
  return response.json();
}
```

`fetch` is content with a 404, so check `ok`. Call `load` with `await`, inside `try` and `catch`.

### Every day

| Write | For |
| --- | --- |
| `{ ...job, minutes: 30 }`, `[...list, x]` | a copy with a change |
| `list.toSorted((a, b) => a - b)` | numbers in order |
| `Object.entries(table)` | name and value in pairs |
| `JSON.stringify(x)`, `JSON.parse(s)` | to text and back |
| `(cents / 100).toFixed(2)` | money, as text |
| `import { show } from "./money.js"` | another file |
| `node app.js`, `node --test` | run, test |

### Three mistakes

1. **Text from people in `innerHTML`.** It can run as code. Use `textContent`.
2. **Adding before converting.** `"5" + 3` is `"53"`. Everything from a form is text, so use `Number` where it comes in.
3. **A missing `await`.** You get a `Promise` in place of the value, and no error message.
