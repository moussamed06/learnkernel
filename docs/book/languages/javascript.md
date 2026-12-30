# JavaScript

## Your first program

On the second Saturday of the month, people carry broken things into an old bakery. The place is called the Loose Screw. It is a repair café: volunteers mend toasters, lamps and radios, and the owner of the toaster watches and drinks coffee. Last month 34 things came in and 21 left in working order. How many stayed broken?

```javascript run
console.log(34 - 21);
```

```output
13
```

That line is a whole program. `console.log` shows something, and what it shows stands between the round brackets. JavaScript worked out the sum first and then showed the answer. The semicolon ends the instruction, as a full stop ends a sentence.

You can run it in the next minute, because your browser speaks JavaScript. Open a new, empty tab and press F12. On a Mac, press Option, Command and I in Chrome or Firefox. A panel opens. Choose the tab called **Console**, type the line and press Enter.

The console is where you try things out and where your mistakes will be waiting. It answers without being asked, too: type `34 - 21` on its own and it shows the result. If it also prints `undefined` after a `console.log`, that is normal. It means that the instruction itself had no result to hand back.

### Get Node

The console forgets everything when you close the tab. To keep a program you put it in a file, and to run a file without a browser you use **Node.js**. Most people say Node.

Go to nodejs.org and install the version marked LTS, which stands for long-term support. Then open a terminal. On Windows it is called Terminal or PowerShell, on a Mac Terminal. Ask Node for its version:

```console
node --version
```

A `v` and a number should come back. The examples here ran with version 22. If the terminal says that the command was not found, close it, open a new one and try again. A terminal that was open during the installation doesn’t know about Node yet.

### Put it in a file

You also need an editor made for code. Visual Studio Code is free. Make a folder called `loose-screw`, and in it a file called `first.mjs`:

```javascript run
console.log("The Loose Screw");
console.log("Came in:", 34);
console.log("Still broken:", 34 - 21);
```

```output
The Loose Screw
Came in: 34
Still broken: 13
```

Then go to the folder in the terminal and run the file:

```console
cd loose-screw
node first.mjs
```

Node starts at the top and does one instruction after another. Text goes between quotes and is shown as it is. A comma lets you show two things on one line, with a space between them.

The ending `.mjs` says that this is a modern JavaScript file, a *module*. You’ll see plain `.js` as well, and the chapter on modules explains the difference. Until then, use `.mjs` for every file that you run with Node.

What do you expect here?

```javascript run
console.log("34 - 21");
console.log("34" - 21);
```

```output
34 - 21
13
```

The first line has quotes around everything, so the sum is only text. The second one is stranger. A piece of text minus a number should be nonsense, but JavaScript turned `"34"` into a number without telling anybody. It does that a lot. The next chapter shows when it helps and when it bites.

### Put it in a page

JavaScript was made for web pages, and half of these lessons happen there. A page can carry a program in a `<script>` element.

```html run
<!doctype html>
<meta charset="utf-8">
<title>The Loose Screw</title>
<h1>The Loose Screw</h1>
<p id="result">Counting…</p>

<script>
  const line = document.querySelector("#result");
  line.textContent = `Still broken: ${34 - 21}`;
</script>
```

Save this as `first.html` and open it with a double click. The box under the program is a picture of what the browser shows.

The page arrives with the word “Counting…” in it. Then the script runs. It looks for the element whose `id` is `result` and replaces its text. You don’t have to understand each word yet. See that the script stands *after* the paragraph: the browser reads from top to bottom, and it can’t find something that hasn’t arrived.

If you have never written HTML, read the first two or three chapters of the part on HTML and CSS before you get to the chapter called “The page as a tree”. Until then we stay in Node, where there is less to look at.

### When it goes wrong

Sooner or later you’ll lose a quote.

```javascript
console.log("The Loose Screw);
console.log("Open until five");
```

This is what Node says about it:

```text
file:///loose-screw/first.mjs:1
console.log("The Loose Screw);
            ^^^^^^^^^^^^^^^^^^

SyntaxError: Invalid or unexpected token
```

The first line gives the file and, after the colon, the number of the line. Then you see the line itself with marks under the place where Node gave up. The last line names the kind of mistake. A `SyntaxError` means that Node couldn’t read the program at all, so none of it ran, not even the good second line.

On your screen there will be more lines below, all starting with `at` and full of names like `node:internal`. Those are places inside Node. They are cut off here, and you can ignore them too.

A different mistake is a wrong name:

```javascript run fail
Error.stackTraceLimit = 1;
console.log("The Loose Screw");
consol.log("Open until five");
```

```output
The Loose Screw
file://main.mjs:3
consol.log("Open until five");
^

ReferenceError: consol is not defined
    at file://main.mjs:3:1

Node.js v22.24.0
```

This time the first `console.log` did run. Node could read the file, started it, and fell over in the third line, where a letter is missing. A `ReferenceError` means that you used a name nobody has made.

The line with `stackTraceLimit` asks Node for a short report, so that it fits on this page. You don’t need it in your own files.

### Notes to yourself

```javascript run
// Numbers are from the October session
console.log("Came in:", 34);

/* The radio counts as repaired,
   although it only gets one station. */
console.log("Repaired:", 21);
```

```output
Came in: 34
Repaired: 21
```

After `//`, JavaScript ignores the rest of the line. Between `/*` and `*/` it ignores everything, over as many lines as you like. Such notes are **comments**. Use them for what the code can’t say, like that business with the radio.

### Practice

1. Write down what this shows, then run it: `console.log("2 + 2 =", 2 + 2);`
2. There are three mistakes in these two lines. Find them by reading.

   ```javascript
   Console.log("Open from ten);
   console.log("Coffee is free"
   ```

3. Change the page in this chapter so that it says how many of the 34 things were repaired, and give the page your own heading.
4. In `first.html`, move the whole `<script>` above the `<h1>`. Reload the page and look in the console. What does the message say, and why?

## Values and names

A label hangs on everything that comes in. Tove, who runs the desk, wants to print them.

```javascript run
const item = "toaster";
const owner = "Mrs Lind";
let minutes = 40;

console.log(item, "of", owner);
minutes = minutes + 15;
console.log("Time spent:", minutes);
```

```output
toaster of Mrs Lind
Time spent: 55
```

`const` and `let` make a **variable**, a name that holds a value. The `=` puts the value on the right under the name on the left. With `let` you may put in a new value later. With `const` you may not. Start with `const`, and change it to `let` when you find that the value has to change. Then somebody who reads `const` knows at once that this one stays put.

There is an older word, `var`. You will meet it in old code and in old answers on the internet. It has odd rules about where the name exists, and nobody needs it for new programs.

Names can hold letters, digits, `_` and `$`, and can’t begin with a digit. JavaScript programmers write long ones like this: `minutesSpent`. Capital letters count, so `Item` and `item` are two different names.

### When a constant has to change

```javascript run
const chairs = 24;
try {
  chairs = 25;
} catch (error) {
  console.log(error.name + ":", error.message);
}
```

```output
TypeError: Assignment to constant variable.
```

`try` and `catch` keep the program alive and let us print the message. They have a chapter of their own. What matters here is the message, which you’ll see again. Either you wrote `const` for something that does change, or you are about to overwrite something by accident. Find out which before you change the word.

### The kinds of value

```javascript run
console.log(typeof "toaster");
console.log(typeof 40, typeof 2.5);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
```

```output
string
number number
boolean
undefined
object
```

`typeof` tells you what kind of value you have. Text is a **string**. Whole numbers and decimals are both `number`. `true` and `false` are **booleans**, and there are only those two.

`undefined` means that nothing was ever put there. `null` means that somebody put “nothing” there on purpose. And `typeof null` says `"object"`, which is wrong. It’s a mistake from the first version of the language. Too many pages depend on it by now, so it stays.

### Numbers

```javascript run
console.log(7 + 2, 7 - 2, 7 * 2, 7 / 2);
console.log(7 % 2, 2 ** 10);
console.log(3 + 4 * 2, (3 + 4) * 2);

let visitors = 10;
visitors += 5;
visitors++;
console.log(visitors);
```

```output
9 5 14 3.5
1 1024
11 14
16
```

`%` gives what is left over after a division, so `7 % 2` is 1. `**` means “to the power of”. `visitors += 5` is short for `visitors = visitors + 5`, and `visitors++` adds one.

There is no error for dividing by zero.

```javascript run
console.log(5 / 0);
console.log(0 / 0);
console.log("forty" * 2);
console.log(Number.isNaN("forty" * 2));
```

```output
Infinity
NaN
NaN
true
```

`Infinity` is a real value in JavaScript. `NaN` stands for “not a number”, and it’s what you get when a calculation makes no sense. It spreads: any sum with a `NaN` in it gives `NaN`. If one turns up on your page, look for the first place where it appeared. The cause is there, and what you see is only the end of the line.

### Text

Put a string between straight quotes, double or single, as long as both ends match. The third kind of quote, the backtick, is the most useful one.

```javascript run
const item = "kettle";
const minutes = 25;

console.log("The " + item + " took " + minutes + " minutes.");
console.log(`The ${item} took ${minutes} minutes.`);
console.log(`That is ${minutes / 60} of an hour.`);
console.log(`Hours: ${(minutes / 60).toFixed(2)}`);
```

```output
The kettle took 25 minutes.
The kettle took 25 minutes.
That is 0.4166666666666667 of an hour.
Hours: 0.42
```

Text between backticks is a **template literal**. Whatever stands between `${` and `}` is worked out and put in its place. It is easier to read than a row of plus signs, and you can’t forget the spaces. `toFixed(2)` writes a number with two decimals.

The backtick is often in the top left corner of the keyboard. On some keyboards you have to press the space bar after it before it shows up.

### Quiet conversions

Say what each line gives before you look.

```javascript run
console.log("5" + 3);
console.log("5" - 3);
console.log("5" * "3");
console.log(5 + 3 + "5");
console.log(true + 1);
```

```output
53
2
15
85
2
```

A plus between two values means “glue” as soon as one of them is a string. The other signs only make sense for numbers, so JavaScript turns the strings into numbers first. In the fourth line it works from left to right: 5 + 3 is 8, and then `8 + "5"` is glue.

This is where wrong totals come from. Everything a person types into a page arrives as a string, and so does everything that you read from a file. Turn it into a number yourself, right where it comes in:

```javascript run
const typed = "40";
const minutes = Number(typed);
console.log(minutes + 15);

console.log(Number("2.50"), Number(" 7 "));
console.log(Number("40 min"), Number(""));
console.log(parseInt("40 min", 10), parseFloat("2.5 kg"));
console.log(String(40) + "!");
```

```output
55
2.5 7
NaN 0
40 2.5
40!
```

`Number` is strict and gives `NaN` if there is anything else in the text. It has one weak spot: empty text becomes 0. An empty box in a form then counts as a zero that nobody typed. `parseInt` and `parseFloat` read as far as they can and ignore the rest. The 10 tells `parseInt` to use ordinary decimal numbers.

### Practice

1. What does this print? Decide first.

   ```javascript
   let a = 5;
   let b = a;
   a = 8;
   console.log(a, b);
   ```

2. Mrs Lind gave 5 euros and somebody else gave 2.50. This prints `52.50`. Repair it.

   ```javascript run
   const first = "5";
   const second = "2.50";
   console.log(first + second);
   ```

   ```output
   52.50
   ```

3. A repair took 135 minutes. Print it as `2 h 15 min`. You’ll need `%`, and `Math.floor(x)`, which cuts off the decimals.
4. Predict the output of `console.log(1 + "1" - 1)` and explain it step by step.
5. Your program shows `Total: NaN`. It was made from three numbers a visitor typed in. How would you find out which one is to blame?

## Making choices

The desk closes for new things at four, and nobody wants to turn people away with a wrong rule.

```javascript run
const hour = 15;
const waiting = 6;

if (hour < 16 && waiting < 8) {
  console.log("Come in, take a number.");
} else {
  console.log("Sorry, next month.");
}
```

```output
Come in, take a number.
```

`if` is followed by a question in round brackets. When the answer is `true`, the lines between the curly brackets run. Otherwise the lines after `else` do. A piece of code between curly brackets is a **block**.

JavaScript doesn’t care about the spaces at the start of a line. The curly brackets decide what belongs together, and the spaces are for people. Two are usual.

### Asking questions

| Write | It asks |
| --- | --- |
| `a === b` | are they the same? |
| `a !== b` | are they different? |
| `a < b`, `a <= b` | smaller, smaller or the same |
| `p && q` | both? |
| `p \|\| q` | at least one? |
| `!p` | the opposite |

Three equals signs. There is a version with two, and here is why you shouldn’t use it:

```javascript run
console.log(5 === "5");
console.log(5 == "5");
console.log(0 == "");
console.log(null == 0, null >= 0);
```

```output
false
true
true
false true
```

`==` converts the values before it compares them, by rules that hardly anyone knows by heart. Is an empty text the same as zero? For `==` it is. `===` compares what is there. The same goes for `!==` and `!=`.

### More than two ways

```javascript run
const minutes = 95;

if (minutes < 15) {
  console.log("a quick one");
} else if (minutes < 60) {
  console.log("a normal one");
} else if (minutes < 120) {
  console.log("a stubborn one");
} else {
  console.log("a hobby");
}
```

```output
a stubborn one
```

The first question with a yes wins, and the rest are skipped. So the order matters. If the question `minutes < 120` stood at the top, every quick repair would be a stubborn one.

### What counts as yes

An `if` accepts any value, and it need not be a boolean. It treats six of them as a no: `false`, `0`, `""`, `null`, `undefined` and `NaN`. (There are rarer ones, such as the big zero `0n`.) Everything else is a yes.

```javascript run
const note = "";
const phone = "0";

if (note) {
  console.log("Note:", note);
} else {
  console.log("No note.");
}
if (phone) {
  console.log("The text \"0\" is a yes");
}
```

```output
No note.
The text "0" is a yes
```

The values that count as a no are called **falsy**, the others **truthy**. The backslash before a quote says that this quote belongs to the text and doesn’t end it.

`if (note)` is good for asking whether there is any text. It’s a trap with numbers, where 0 can be a perfectly good answer. A repair that cost nothing is not the same as a repair without a price.

### A value for when there is none

```javascript run
const paid = 0;
const table = undefined;

console.log(paid || 5);
console.log(paid ?? 5);
console.log(table ?? "any table");
```

```output
5
0
any table
```

`||` gives the left side if it is truthy, and otherwise the right side. People have used it for default values for years, and it turns a real 0 into 5. `??` steps in only for `null` and `undefined`. That is nearly always what you mean.

### Short forms

For choosing between two values there is a one-line form: the question, a question mark, the value for yes, a colon, the value for no.

```javascript run
const count = 1;
const word = count === 1 ? "lamp" : "lamps";
console.log(`${count} ${word}`);
```

```output
1 lamp
```

And for one value with a list of possible answers there is `switch`:

```javascript run
const item = "lamp";

switch (item) {
  case "toaster":
  case "kettle":
    console.log("Table 1, Idris");
    break;
  case "lamp":
    console.log("Table 2, Marguerite");
    break;
  default:
    console.log("Ask at the desk");
}
```

```output
Table 2, Marguerite
```

Two cases in a row share their lines. `break` leaves the `switch`. Forget it, and JavaScript runs on into the next case and does that one too, down to the next `break` or the end. In the chapter on objects you’ll see a table of answers that can’t go wrong in this way.

### Practice

1. Which of these print something? Decide before you run them.

   ```javascript
   if ("false") console.log("one");
   if (0) console.log("two");
   if (" ") console.log("three");
   if (null ?? "x") console.log("four");
   ```

2. A friend wrote `if (item === "lamp" || "radio")` and says that every item gets in. Explain it to him, and repair the line.
3. This should charge 5 if no price was agreed. For Mrs Lind the agreed price was 0. What goes wrong?

   ```javascript run
   const agreed = 0;
   const price = agreed || 5;
   console.log(price);
   ```

   ```output
   5
   ```

4. Write a `switch` on a month from 1 to 12 that prints the number of days, and ignore leap years. Use the fact that cases can share their lines.

## Doing things again

Five people sit at the tables, and each has a number of minutes on their sheet. What’s the total?

```javascript run
const sheets = [40, 25, 95, 10, 55];
let total = 0;

for (const minutes of sheets) {
  total += minutes;
  console.log(`${minutes} more makes ${total}`);
}
console.log("Total:", total);
```

```output
40 more makes 40
25 more makes 65
95 more makes 160
10 more makes 170
55 more makes 225
Total: 225
```

The square brackets hold a list of values, an **array**, and it gets the whole next chapter. `for (const … of …)` takes them one by one. In each round the next value goes into `minutes` and the block runs.

`total` is made before the loop. If you moved `let total = 0` inside, it would be made new in every round, and the last line would complain that `total` is not defined. A name made inside a block lives only in that block.

### Counting

```javascript run
for (let number = 1; number <= 4; number++) {
  console.log(`Ticket ${number}`);
}
```

```output
Ticket 1
Ticket 2
Ticket 3
Ticket 4
```

This older kind of `for` has three parts, with semicolons between them. The first runs once, before anything else. The second is asked before each round, and a no ends the loop. The third runs after each round. Read it as: start at 1, go on while it is at most 4, add one each time.

Here it has to be `let`, because the number changes. Change `<=` to `<` and you get three tickets. Being one off at the end of a loop is so common that it has a name, the *off-by-one error*. When you write a loop with numbers, check the first and the last round in your head.

### As long as

Use `while` if you can’t say beforehand how many rounds there will be.

```javascript run
let screws = 100;
let days = 0;

while (screws >= 12) {
  screws -= 12;
  days++;
}
console.log(`Enough for ${days} days, ${screws} left over`);
```

```output
Enough for 8 days, 4 left over
```

Something in the block must bring the end nearer. Forget the line `screws -= 12` and the program runs for ever. In the terminal you stop it with Ctrl and C. In a browser tab the page freezes, and you have to close the tab.

### Skip one, or stop

```javascript run
const queue = ["lamp", "", "radio", "STOP", "kettle"];

for (const item of queue) {
  if (item === "") {
    continue;
  }
  if (item === "STOP") {
    break;
  }
  console.log("Next:", item);
}
```

```output
Next: lamp
Next: radio
```

`continue` gives up on this round and goes to the next. `break` leaves the loop for good, so the kettle is never called.

### A loop in a loop

```javascript run
for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let seat = 1; seat <= 5; seat++) {
    line += `${row}${seat} `;
  }
  console.log(line);
}
```

```output
11 12 13 14 15
21 22 23 24 25
31 32 33 34 35
```

The inner loop runs through completely for each round of the outer one, so 3 rows of 5 make 15 rounds. `line` is made new in each row, on purpose this time.

### Make a loop talk

This program should find the longest repair. It’s wrong. Look at it for a moment before you read on.

```javascript run
const sheets = [40, 25, 95, 10, 55];
let longest = 0;

for (const minutes of sheets) {
  if (minutes > longest);
  {
    longest = minutes;
  }
  console.log({ minutes, longest });
}
console.log("Longest:", longest);
```

```output
{ minutes: 40, longest: 40 }
{ minutes: 25, longest: 25 }
{ minutes: 95, longest: 95 }
{ minutes: 10, longest: 10 }
{ minutes: 55, longest: 55 }
Longest: 55
```

`console.log({ minutes, longest })` prints each name with its value, which is what you want when you look for a mistake. Follow the column `longest`. It goes down again after 95, and a longest value can never go down. So the `if` isn’t doing its work.

The culprit is the semicolon after `if (minutes > longest)`. It ends the `if` right there, with nothing to do. The block below then belongs to nobody, and it runs every time. Take the semicolon away and the answer is 95.

### Practice

1. How many lines does this print, and what is the last one?

   ```javascript
   for (let a = 0; a < 3; a++) {
     for (let b = 0; b < a; b++) {
       console.log(a, b);
     }
   }
   ```

2. A jar holds 37 euros. Every month 8 go in and 3 go out for coffee. After how many months are there at least 100 in it? Use `while`.
3. Print the numbers from 1 to 20. For multiples of 3 print `lamp` instead, for multiples of 5 print `radio`, and for multiples of both print `lamp radio`.
4. This never ends. Why? What happens to `n`?

   ```javascript
   for (let n = 0; n !== 10; n += 3) {
     console.log(n);
   }
   ```

## Arrays

The queue at the desk changes all the time. New people join at the end, the first one is called, and now and then somebody goes home.

```javascript run
const queue = ["toaster", "lamp", "radio"];
queue.push("kettle");
console.log(queue);

const next = queue.shift();
console.log("Called:", next);
console.log("Waiting:", queue.length);
```

```output
[ 'toaster', 'lamp', 'radio', 'kettle' ]
Called: toaster
Waiting: 3
```

An **array** keeps values in order between square brackets. `push` adds one at the end, `shift` takes the first one out and hands it to you, and `length` says how many there are. Functions that belong to a value and are called with a dot, like `queue.push`, are **methods**.

`queue` was made with `const`, and we changed it all the same. `const` protects the name, so you can’t put a different array under it. What happens inside the array is not its business.

### Take one by number

```javascript run
const queue = ["toaster", "lamp", "radio", "kettle"];
console.log(queue[0], queue[2]);
console.log(queue[queue.length - 1], queue.at(-1));
console.log(queue[9]);

queue[1] = "desk lamp";
console.log(queue);
```

```output
toaster radio
kettle kettle
undefined
[ 'toaster', 'desk lamp', 'radio', 'kettle' ]
```

Counting starts at 0. The last item is therefore at `length - 1`, or `at(-1)`, which counts from the end. Square brackets don’t understand negative numbers.

`queue[9]` isn’t an error. You get `undefined`, the program goes on, and the trouble starts somewhere later, when you try to use it. This is the most frequent error message in the language:

```javascript run fail
Error.stackTraceLimit = 1;
const queue = ["toaster", "lamp"];
const third = queue[2];
console.log(third.toUpperCase());
```

```output
file://main.mjs:4
console.log(third.toUpperCase());
                  ^

TypeError: Cannot read properties of undefined (reading 'toUpperCase')
    at file://main.mjs:4:19

Node.js v22.24.0
```

Read it as: whatever stands before `.toUpperCase` is `undefined`. The message points at line 4, but line 4 did nothing wrong. Go back to where the value came from, line 3, and ask why there was nothing there.

### Cut, insert, search

| Method | What it does | Changes the array? |
| --- | --- | --- |
| `push(x)`, `pop()` | add or take at the end | yes |
| `unshift(x)`, `shift()` | add or take at the front | yes |
| `splice(at, count, ...new)` | cut out, put in | yes |
| `slice(from, to)` | copy a part, `to` not included | no |
| `includes(x)` | is it in there? | no |
| `indexOf(x)` | at which number, or -1 | no |
| `join(", ")` | glue to one text | no |
| `concat(other)` | a new one from both | no |

```javascript run
const queue = ["toaster", "lamp", "radio", "kettle"];

console.log(queue.slice(1, 3));
console.log(queue.includes("lamp"), queue.indexOf("clock"));

const removed = queue.splice(1, 2, "iron");
console.log("Out:", removed);
console.log("Left:", queue.join(", "));
```

```output
[ 'lamp', 'radio' ]
true -1
Out: [ 'lamp', 'radio' ]
Left: toaster, iron, kettle
```

`slice` and `splice` differ by one letter and do very different things. `slice` copies, `splice` cuts. In `splice(1, 2, "iron")` we go to number 1, take out two and put an iron in their place.

### Walk through it

`for … of` gives you the values. If you want the numbers too, ask for `entries()`.

```javascript run
const queue = ["toaster", "lamp", "radio"];

for (const [index, item] of queue.entries()) {
  console.log(`${index + 1}. ${item}`);
}
```

```output
1. toaster
2. lamp
3. radio
```

Each round hands over a small array with two things in it, and `[index, item]` takes it apart into two names. That is called **destructuring**, and it works anywhere you have an array:

```javascript run
const [first, second, ...others] = ["toaster", "lamp", "radio", "iron"];
console.log(first, second);
console.log(others);

let left = "salt";
let right = "sugar";
[left, right] = [right, left];
console.log(left, right);
```

```output
toaster lamp
[ 'radio', 'iron' ]
sugar salt
```

The three dots collect whatever is left over. The last lines swap two values without a third name to park one of them.

You may also meet `for (const i in queue)`. It walks over the *keys* of an object, and for an array those are the texts `"0"`, `"1"` and so on. `i + 1` is then `"01"`. Use `of` for arrays.

### Two names, one array

What does the last line show?

```javascript run
const october = ["Idris", "Marguerite"];
const november = october;
november.push("Tove");
console.log(october);
```

```output
[ 'Idris', 'Marguerite', 'Tove' ]
```

There is one array here, with two names. `const november = october` copies the way to the array. When you then change the array through one name, you see the change through the other.

If you want a second array, make one:

```javascript run
const october = ["Idris", "Marguerite"];
const november = [...october, "Tove"];
console.log(october);
console.log(november);
console.log([1, 2] === [1, 2]);
```

```output
[ 'Idris', 'Marguerite' ]
[ 'Idris', 'Marguerite', 'Tove' ]
false
```

`...october` spreads the values out between the new brackets. The last line has the same reason behind it. `===` on arrays asks whether it’s the *same* array, and here there are two that look alike.

### Sorting has a surprise

```javascript run
const minutes = [40, 5, 100, 25];
console.log(minutes.sort());
console.log(minutes.sort((a, b) => a - b));
```

```output
[ 100, 25, 40, 5 ]
[ 5, 25, 40, 100 ]
```

Without instructions, `sort` compares everything as text, and in a dictionary “100” comes before “25”. So we hand it a small function that compares two values. When its answer is negative, `a` goes first. For numbers `a - b` does it, and `b - a` sorts from large to small. The arrow is explained in the chapter on functions.

`sort` also changes the array itself. `minutes.toSorted((a, b) => a - b)` gives you a sorted copy and leaves the original in peace. It needs Node 20 or a browser from 2023 or later.

### Practice

1. What do `a` and `b` hold after `const a = [3, 1, 2];` and `const b = a.sort();`?
2. This should empty the queue. It leaves two things behind. Why?

   ```javascript run
   const queue = ["toaster", "lamp", "radio", "iron"];
   for (let i = 0; i < queue.length; i++) {
     queue.shift();
   }
   console.log(queue);
   ```

   ```output
   [ 'radio', 'iron' ]
   ```

3. Write a loop that turns `["lamp", "iron", "radio"]` around into a new array, without `reverse`.
4. You have `const names = ["Ada", "Ben", "Cleo"]` and `const paid = [true, false, true]`. Print the names of the people who haven’t paid.

## Work on whole arrays

Marguerite wants the lamps from the list, only their minutes, and the total. You could write three loops. Most JavaScript programmers would write this:

```javascript run
const jobs = [
  { item: "lamp", minutes: 20 },
  { item: "toaster", minutes: 40 },
  { item: "lamp", minutes: 35 },
];

const lamps = jobs.filter((job) => job.item === "lamp");
const minutes = lamps.map((job) => job.minutes);
const total = minutes.reduce((sum, n) => sum + n, 0);

console.log(lamps);
console.log(minutes, total);
```

```output
[ { item: 'lamp', minutes: 20 }, { item: 'lamp', minutes: 35 } ]
[ 20, 35 ] 55
```

The curly brackets make **objects**, values with named parts. `job.item` reads the part called `item`. They get the next chapter, and that dot is all you need today.

Each of the three methods goes through the array for you and calls the function you give it once per value. `(job) => job.item === "lamp"` is such a function: it takes a job and answers yes or no.

- `filter` keeps the values that get a yes.
- `map` makes a new array with one answer for each value.
- `reduce` boils everything down to one value. Its function gets the result so far and the next value, and what it returns is “so far” in the next round. The 0 at the end is the start. Leave it out, and an empty array gives a `TypeError`.

None of them changes the array they were called on.

### Questions about an array

```javascript run
const jobs = [
  { item: "lamp", minutes: 20, done: true },
  { item: "toaster", minutes: 40, done: false },
  { item: "radio", minutes: 95, done: false },
];

console.log(jobs.find((job) => job.minutes > 30));
console.log(jobs.findIndex((job) => job.item === "radio"));
console.log(jobs.find((job) => job.item === "clock"));
console.log(jobs.some((job) => job.done));
console.log(jobs.every((job) => job.done));
```

```output
{ item: 'toaster', minutes: 40, done: false }
2
undefined
true
false
```

`find` gives the first match itself, not an array, and `undefined` if there is none. `some` asks whether at least one gets a yes, `every` whether all of them do. For an empty array `every` says `true`, because nobody objected. That has let more than one empty form through.

### Arrow functions with and without brackets

```javascript run
const minutes = [20, 40, 95];

const a = minutes.map((n) => n / 60);
const b = minutes.map((n) => { n / 60; });
const c = minutes.map((n) => { return n / 60; });
console.log(a[0].toFixed(2), b, c[0].toFixed(2));
```

```output
0.33 [ undefined, undefined, undefined ] 0.33
```

Without curly brackets, the function hands back what stands after the arrow. With them, it is a block, and you must write `return`. Forget it and you get a row of `undefined`, as in `b`. There’s no error message.

To return an object from the short form, put it in round brackets, `(n) => ({ minutes: n })`. Otherwise JavaScript takes the curly bracket for the start of a block.

### Sort by what you like

```javascript run
const jobs = [
  { item: "toaster", minutes: 40 },
  { item: "écran", minutes: 95 },
  { item: "lamp", minutes: 20 },
  { item: "clock", minutes: 40 },
];

const byTime = jobs.toSorted(
  (a, b) => b.minutes - a.minutes || a.item.localeCompare(b.item));
for (const job of byTime) {
  console.log(job.minutes, job.item);
}

const names = jobs.map((job) => job.item);
console.log(names.toSorted());
console.log(names.toSorted((a, b) => a.localeCompare(b)));
```

```output
95 écran
40 clock
40 toaster
20 lamp
[ 'clock', 'lamp', 'toaster', 'écran' ]
[ 'clock', 'écran', 'lamp', 'toaster' ]
```

The longest job comes first. When two take the same time, the subtraction gives 0, which is falsy, so `||` moves on to the names. `localeCompare` compares text as people do. The plain sort goes by the numbers behind the letters, puts `é` after `z` and every capital before every small letter.

### Group

```javascript run
const jobs = [
  { item: "lamp", table: 2 },
  { item: "toaster", table: 1 },
  { item: "radio", table: 2 },
];

const groups = Object.groupBy(jobs, (job) => `table ${job.table}`);
for (const [table, list] of Object.entries(groups)) {
  console.log(table, list.map((job) => job.item));
}

```

```output
table 2 [ 'lamp', 'radio' ]
table 1 [ 'toaster' ]
```

`Object.groupBy` makes an object with one array for each answer. It is fairly new: Node has it since version 21, and all big browsers since March 2024.

### Build it: the report for October

```javascript run
const jobs = [
  { item: "lamp", by: "Marguerite", minutes: 20, fixed: true },
  { item: "iron", by: "Idris", minutes: 40, fixed: true },
  { item: "radio", by: "Marguerite", minutes: 95, fixed: false },
  { item: "kettle", by: "Idris", minutes: 25, fixed: true },
  { item: "clock", by: "Tove", minutes: 60, fixed: false },
];

const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);

const people = Object.groupBy(jobs, (job) => job.by);
const lines = Object.entries(people)
  .map(([name, list]) => ({
    name,
    fixed: list.filter((job) => job.fixed).length,
    tried: list.length,
    minutes: sum(list.map((job) => job.minutes)),
  }))
  .toSorted((a, b) => b.fixed - a.fixed);

console.log("Name".padEnd(12) + "Fixed".padStart(7)
  + "Min".padStart(6));
for (const { name, fixed, tried, minutes } of lines) {
  const score = `${fixed}/${tried}`;
  console.log(name.padEnd(12) + score.padStart(7)
    + String(minutes).padStart(6));
}
```

```output
Name          Fixed   Min
Idris           2/2    65
Marguerite      1/2   115
Tove            0/1    60
```

The methods stand in a chain, each on its own line, and each works on what the one before it made. Read it from the top: group, turn each group into a line of the report, sort. `padEnd` and `padStart` fill a text with spaces up to a width, and that’s how the columns get straight.

### Practice

1. What does `[1, 2, 3].map((n) => n > 1)` give, and what does `filter` give with the same function?
2. Compute the average of `[20, 40, 95]` with `reduce`. What does your code do with an empty array, and what should it do?
3. This should print the names in capitals, and prints `[ undefined, undefined ]`. Repair it.

   ```javascript run
   const names = ["tove", "idris"];
   const loud = names.map((name) => {
     name.toUpperCase();
   });
   console.log(loud);
   ```

   ```output
   [ undefined, undefined ]
   ```

4. Take `jobs` from the report and print the items that were not repaired, sorted from the shortest to the longest attempt, as one text with commas.

## Objects

Every thing on the tables has a sheet of paper with it. It says what the thing is, who owns it and what’s wrong.

```javascript run
const job = {
  item: "radio",
  owner: "Mr Okafor",
  problem: "hums",
  minutes: 95,
};

console.log(job.owner);
job.minutes += 10;
job.table = 2;
console.log(job);
```

```output
Mr Okafor
{
  item: 'radio',
  owner: 'Mr Okafor',
  problem: 'hums',
  minutes: 105,
  table: 2
}
```

An **object** keeps values under names. A name with its value is a **property**. With the dot you read one, change one, or add one that wasn’t there before.

There’s a second way to write it, with square brackets. You need that when the name is in a variable, or isn’t a proper name at all.

```javascript run
const job = { item: "radio", "spare part": "fuse 2 A" };
console.log(job["spare part"]);

const wanted = "item";
console.log(job[wanted], job.wanted);

job.colour = "red";
delete job.colour;
console.log("colour" in job, Object.keys(job).length);
```

```output
fuse 2 A
radio undefined
false 2
```

`job.wanted` looks for a property with the name “wanted”, and there is none. `job[wanted]` first looks into the variable. As with arrays, a missing property gives `undefined` and no error.

### Take it apart, put it together

```javascript run
const job = { item: "radio", owner: "Mr Okafor", minutes: 95 };

const { item, minutes, table = 1 } = job;
console.log(item, minutes, table);

const done = true;
const updated = { ...job, minutes: 100, done };
console.log(updated);
console.log(job);
```

```output
radio 95 1
{ item: 'radio', owner: 'Mr Okafor', minutes: 100, done: true }
{ item: 'radio', owner: 'Mr Okafor', minutes: 95 }
```

Curly brackets on the left side take properties out into names. `table = 1` gives a default, for when it’s missing.

On the right side, `...job` copies all the properties into a new object. What comes later wins, so `minutes` is 100 in the copy and still 95 in the original. A lone `done` is short for `done: done`.

This copy is **shallow**. It copies the top level only, and an object inside is shared by both.

```javascript run
const job = { item: "radio", owner: { name: "Ada", phone: "12" } };
const copy = { ...job };
copy.owner.phone = "99";
console.log(job.owner.phone);

const real = structuredClone(job);
real.owner.phone = "55";
console.log(job.owner.phone);
```

```output
99
99
```

The first change went through to the original. `structuredClone` copies all the levels.

### Something that may be missing

```javascript run
const jobs = [
  { item: "radio", owner: { name: "Mr Okafor" } },
  { item: "lamp" },
];

for (const job of jobs) {
  console.log(job.item, job.owner?.name ?? "nobody");
}
```

```output
radio Mr Okafor
lamp nobody
```

`?.` stops when the thing to its left is `null` or `undefined`, and the result is `undefined`. Without the question mark the lamp would end the program. Use it where something is allowed to be missing. If every job must have an owner, then an error is useful, and `?.` would hide it from you.

### A table of answers

Remember the `switch`, where a forgotten `break` did damage? An object does the same work.

```javascript run
const TABLES = {
  toaster: "Table 1, Idris",
  kettle: "Table 1, Idris",
  lamp: "Table 2, Marguerite",
};

for (const item of ["lamp", "kettle", "piano"]) {
  console.log(item, "→", TABLES[item] ?? "Ask at the desk");
}
```

```output
lamp → Table 2, Marguerite
kettle → Table 1, Idris
piano → Ask at the desk
```

To add a kind of thing, you add a line of data. The code stays as it is.

### Walk through an object

```javascript run
const stock = { fuse: 12, bulb: 0, wire: 7 };

console.log(Object.keys(stock));
console.log(Object.values(stock));
for (const [part, count] of Object.entries(stock)) {
  if (count === 0) console.log(`Order more: ${part}`);
}

const doubled = Object.fromEntries(
  Object.entries(stock).map(([part, count]) => [part, count * 2]));
console.log(doubled);
```

```output
[ 'fuse', 'bulb', 'wire' ]
[ 12, 0, 7 ]
Order more: bulb
{ fuse: 24, bulb: 0, wire: 14 }
```

You can’t use `for … of` on the object directly. `Object.entries` turns it into an array of pairs, and `Object.fromEntries` goes the other way.

### Map and Set

Objects are good for things with known parts, like a sheet with an item and an owner. When the names themselves are data, a `Map` is the better choice.

```javascript run
const words = ["lamp", "iron", "lamp", "constructor", "lamp"];

const counts = new Map();
for (const word of words) {
  counts.set(word, (counts.get(word) ?? 0) + 1);
}
console.log(counts);
console.log(counts.get("lamp"), counts.has("clock"), counts.size);

const wrong = {};
console.log(typeof wrong["constructor"]);
```

```output
Map(3) { 'lamp' => 3, 'iron' => 1, 'constructor' => 1 }
3 false 3
function
```

A `Map` starts out empty. An object doesn’t quite: it inherits a few things, among them one called `constructor`. A visitor who types that word into your search box would find a function. A `Map` can also have keys that aren’t text, and it keeps a count in `size`.

A `Set` holds each value once.

```javascript run
const monday = new Set(["Tove", "Idris"]);
monday.add("Tove").add("Ada");
console.log(monday.size, monday.has("Ada"));

const doubles = ["lamp", "iron", "lamp"];
console.log([...new Set(doubles)]);
```

```output
3 true
[ 'lamp', 'iron' ]
```

Making a set and spreading it out again is the usual way to get rid of doubles.

### JSON, for the way out

When data leaves your program, for a file or for another computer, it has to become text. The usual form for that is **JSON**, which looks almost like JavaScript.

```javascript run
const job = { item: "radio", minutes: 95, note: undefined,
  started: new Date(Date.UTC(2026, 9, 10, 9, 30)) };

const text = JSON.stringify(job, null, 2);
console.log(text);

const back = JSON.parse(text);
console.log(back.minutes + 5, typeof back.started);
```

```output
{
  "item": "radio",
  "minutes": 95,
  "started": "2026-10-10T09:30:00.000Z"
}
100 string
```

The 2 asks for neat lines with two spaces. Without it everything comes on one line, which is what you want between computers. Look at what got lost: `note` has disappeared, because JSON has no `undefined`, and the date came back as a string. Functions, `Map` and `Set` don’t survive the trip either.

In JSON, names always have double quotes, a comma after the last item is forbidden, and there are no comments. `JSON.parse` throws an error if anything is wrong with the text.

### Practice

1. What does this print?

   ```javascript
   const a = { n: 1 };
   const b = a;
   const c = { ...a };
   b.n = 2;
   console.log(a.n, c.n, a === b, a === c);
   ```

2. From `{ fuse: 12, bulb: 0, wire: 7 }`, make an array with the names of the parts of which there are fewer than 10.
3. This is meant to print the phone number and stops with an error for the second person. Repair it, so that it prints `no phone`.

   ```javascript
   const people = [
     { name: "Ada", contact: { phone: "12" } },
     { name: "Ben" },
   ];
   for (const p of people) {
     console.log(p.name, p.contact.phone);
   }
   ```

4. Change the owner’s phone number in `{ item: "radio", owner: { name: "Ada", phone: "12" } }` without changing the original, and use only spread.

## Functions and closures

The café asks for a small contribution: 5 euros, 2 for members, nothing for children. The rule is in the program for the desk, in the report and on the page. In January the owner raises it to 6. You change two of the three.

```javascript run
function fee(age, member) {
  if (age < 16) {
    return 0;
  }
  return member ? 2 : 5;
}

console.log(fee(40, false));
console.log(fee(40, true), fee(12, false));
```

```output
5
2 0
```

A **function** gives a piece of work a name, so it can live in one place. `age` and `member` are its **parameters**. When you call the function, the values between the brackets go into them in the same order. `return` sends the answer back and ends the function, so nothing after it runs. That’s why there is no `else`.

### Showing is not returning

```javascript run
function double(n) {
  console.log(n * 2);
}

const answer = double(4);
console.log("The answer is", answer);
```

```output
8
The answer is undefined
```

The 8 went to the screen, and the program got nothing. A function without `return` gives back `undefined`. Let functions work something out and return it, and show the result somewhere else. You can always show a value you have. You can’t calculate with one that was only shown.

### Too few, too many

JavaScript doesn’t count your arguments.

```javascript run
function label(item, table) {
  return `${item} → table ${table}`;
}

console.log(label("lamp"));
console.log(label("lamp", 2, "urgent"));
```

```output
lamp → table undefined
lamp → table 2
```

A missing one is `undefined`, an extra one is ignored, and there’s no complaint either way. For values that may be left out, write down what to use instead:

```javascript run
function label(item, table = 1, { urgent = false, copies = 1 } = {}) {
  const mark = urgent ? "!! " : "";
  return `${mark}${item} → table ${table}\n`.repeat(copies).trim();
}

console.log(label("lamp"));
console.log(label("radio", 2, { urgent: true }));
console.log(label("iron", undefined, { copies: 2 }));
```

```output
lamp → table 1
!! radio → table 2
iron → table 1
iron → table 1
```

The last parameter is an object that is taken apart at the door. The caller then writes `{ urgent: true }`, and you can read what that means. Compare it with `label("radio", 2, true, 1)`. The `= {}` at the end is for calls that leave the options away altogether.

### Any number of values

```javascript run
function total(...prices) {
  let sum = 0;
  for (const price of prices) sum += price;
  return sum;
}

console.log(total(5, 2, 2));
const jar = [5, 5, 2];
console.log(total(...jar), Math.max(...jar));
```

```output
9
12 5
```

Three dots in the parameters collect values into an array. Three dots in a call do the opposite and hand the array over one by one. `Math.max` takes loose numbers and not an array, so you’ll need that often.

### Functions are values

You can put a function in a variable, keep it in an object, or hand it to another function.

```javascript run
const shout = (text) => text.toUpperCase() + "!";
const quiet = (text) => text.toLowerCase();

function announce(items, style) {
  for (const item of items) {
    console.log(style(item));
  }
}

announce(["Lamp", "Radio"], shout);
announce(["Lamp"], quiet);
announce(["Lamp"], (text) => `* ${text} *`);
```

```output
LAMP!
RADIO!
lamp
* Lamp *
```

`shout` is an **arrow function**, a shorter way to write a small function. In `announce(…, shout)` there are no brackets after `shout`. With brackets you’d call it on the spot and hand over its answer. Without them you hand over the function itself, and `announce` calls it when it wants to.

A function that you give to somebody else to call is a **callback**. `filter`, `map` and `sort` all take one. In the browser nearly everything works this way: here’s a function, call it when somebody clicks.

With exactly one parameter you may leave out the round brackets: `text => text + "!"`. Both forms are common.

### A function that remembers

Two people want to give out ticket numbers. Each has their own roll, and both start at 1.

```javascript run
function ticketRoll(letter) {
  let last = 0;
  return () => {
    last++;
    return letter + last;
  };
}

const desk = ticketRoll("A");
const garden = ticketRoll("B");
console.log(desk(), desk(), garden(), desk());
```

```output
A1 A2 B1 A3
```

`ticketRoll` makes a function and returns it. Then `ticketRoll` is finished, and its variable `last` should be gone. It isn’t. The small function still uses it, so it stays alive. To see why, you need to know where names exist.

### Where a name exists

```javascript run
const place = "bakery";

function visit() {
  const item = "lamp";
  if (item) {
    const table = 2;
    console.log(place, item, table);
  }
  console.log(typeof table);
}

visit();
console.log(typeof item);
```

```output
bakery lamp 2
undefined
undefined
```

The part of a program where a name exists is its **scope**. A name made with `const` or `let` lives inside the curly brackets around it. From inside you can see out, so the block sees `table`, `item` and `place`. From outside you can’t see in. `typeof` is polite about names it doesn’t know and says `"undefined"`. Any other use would be a `ReferenceError`.

When two names are the same, the nearest one counts:

```javascript run
let count = 1;

function add() {
  let count = 10;
  count++;
  console.log("inside", count);
}

add();
console.log("outside", count);
```

```output
inside 11
outside 1
```

The `let` inside makes a new variable that covers the outer one. Take away that one word and the function changes the outer `count`. Functions that change things outside themselves are hard to follow, because the call doesn’t tell you. Prefer parameters going in and `return` coming out.

### A function takes its surroundings along

A function remembers the scope in which it was made, not the one in which it’s called. Together with the variables it can see there, it is a **closure**. Every call of `ticketRoll` makes a new scope with its own `last`, and so the two rolls don’t get in each other’s way.

Nobody outside can touch `last`. That makes closures a good place for things that must not be changed by accident:

```javascript run
function makeJar() {
  let cents = 0;
  return {
    put(amount) {
      if (amount > 0) cents += amount;
    },
    total: () => cents,
  };
}

const jar = makeJar();
jar.put(500);
jar.put(-9999);
jar.cents = 1_000_000;
console.log(jar.total());
```

```output
500
```

The only way in is `put`, and it has a rule. The line with a million adds a property called `cents` to the object, which has nothing to do with the variable. (You may put a `_` between the digits of a long number. It changes nothing.)

### Later is another moment

```javascript run
let item = "lamp";
const show = () => console.log(item);

item = "radio";
show();
```

```output
radio
```

The closure holds on to the variable and not to the value it had. When `show` runs, it looks at `item` as it is now.

This has caused trouble in loops for a long time, and it’s the reason to stay away from `var`:

```javascript run
const old = [];
for (var i = 1; i <= 3; i++) old.push(() => i);
console.log(old.map((f) => f()));

const good = [];
for (let i = 1; i <= 3; i++) good.push(() => i);
console.log(good.map((f) => f()));
```

```output
[ 4, 4, 4 ]
[ 1, 2, 3 ]
```

`var` knows nothing about blocks. There is one `i` for the whole loop, all three functions look at it, and by then it is 4. With `let`, each round gets an `i` of its own.

### Practice

1. What does this print, and why?

   ```javascript
   function rename(job) { job.item = "clock"; }
   function reset(n) { n = 0; }
   const job = { item: "lamp" };
   let count = 7;
   rename(job);
   reset(count);
   console.log(job.item, count);
   ```

2. Write `clock(minutes)` that turns 95 into `"1:35"` and 125 into `"2:05"`.
3. This returns `undefined`. Look closely at the line breaks.

   ```javascript run
   function card() {
     return
       { item: "lamp" };
   }
   console.log(card());
   ```

   ```output
   undefined
   ```

4. Write `countdown(from)` that returns a function. Each call gives the next lower number, and once it reaches 0 it stays there.
5. This is meant to give every volunteer their own list. Everyone ends up with the same one. Why?

   ```javascript run
   const list = [];
   function makeList(name) {
     list.push(name);
     return list;
   }
   const a = makeList("Tove");
   const b = makeList("Idris");
   console.log(a, b);
   ```

   ```output
   [ 'Tove', 'Idris' ] [ 'Tove', 'Idris' ]
   ```

6. Extend `makeJar` with `take(amount)`, which refuses to take more than there is and says so with `true` or `false`.

## Text and regular expressions

People write on the sheets whatever they like. `" LAMP , desk"` and `"lamp, Desk "` are meant to be the same thing.

```javascript run
const written = " LAMP , desk";

const parts = written.split(",").map((p) => p.trim().toLowerCase());
console.log(parts);
console.log(parts.join(", "));
console.log(written);
```

```output
[ 'lamp', 'desk' ]
lamp, desk
 LAMP , desk
```

`split` cuts a string into an array, `trim` takes the spaces off both ends, and `toLowerCase` makes all letters small. The original is unchanged. Strings never change: every method gives you a new one. If you call `written.trim()` and don’t keep the result, nothing has happened.

| Method | Example | Result |
| --- | --- | --- |
| `includes`, `startsWith`, `endsWith` | `"radio".includes("adi")` | `true` |
| `slice(from, to)` | `"toaster".slice(1, 4)` | `"oas"` |
| `at(n)` | `"radio".at(-1)` | `"o"` |
| `indexOf(text)` | `"radio".indexOf("d")` | `2` |
| `replaceAll(a, b)` | `"a-b-c".replaceAll("-", "+")` | `"a+b+c"` |
| `repeat(n)` | `"=".repeat(5)` | `"====="` |
| `padStart(n, x)` | `"7".padStart(3, "0")` | `"007"` |

`replace` with a plain string changes only the first match. That surprises everyone once. Use `replaceAll`.

### Letters that are more than one

```javascript run
const word = "café 🔧";
console.log(word.length, [...word].length);
console.log(word.split("").at(-1) === "🔧", [...word].at(-1));

const typed = "cafe\u0301";
console.log(typed, typed.length, typed === "café");
console.log(typed.normalize() === "café");
```

```output
7 6
false 🔧
café 5 false
true
```

JavaScript counts in units of 16 bits, and most emoji need two of them or more. Spreading a string keeps such a pair together. Emoji made of several others, such as flags and families, still fall apart. And an é can be stored as one sign or as an e with a separate accent. They look the same on the screen and aren’t equal. `normalize()` brings both to the same form, so use it before you compare names.

### Patterns

On some sheets there is a ticket number somewhere in the text: a capital letter and one to three digits. A **regular expression**, or *regex*, describes what you are looking for.

```javascript run
const note = "Radio of Ada, ticket A17, was B4 in May. Call 555.";

const ticket = /[A-Z]\d{1,3}/;
console.log(ticket.test(note));
console.log(note.match(ticket)[0]);
console.log(note.match(/[A-Z]\d{1,3}/g));
console.log("no number".match(ticket));
```

```output
true
A17
[ 'A17', 'B4' ]
null
```

The pattern stands between two slashes. `[A-Z]` is one capital letter, `\d` is a digit, and `{1,3}` means one to three of what comes before. `test` answers yes or no. `match` gives the first match with some details around it, or all matches as an array if the pattern has a `g` after it. If there is none, you get `null`, so check before you write `[0]`.

| Piece | Matches |
| --- | --- |
| `\d`, `\w`, `\s` | a digit; a letter A to Z, digit or `_`; white space |
| `.` | any character except a new line |
| `[abc]`, `[^abc]` | one of these; anything but these |
| `x?`, `x*`, `x+` | none or one; any number; one or more |
| `x{2}`, `x{2,4}` | exactly 2; 2 to 4 |
| `a\|b` | a or b |
| `^`, `$` | the start, the end |
| `( )`, `(?<name> )` | a group; a group with a name |
| after it: `g`, `i` | all matches; capitals don’t matter |

`\w` only knows the letters a to z. For any letter in any language, write `\p{L}` and put a `u` after the pattern.

### Check a whole text

```javascript run
const loose = /\d{4}/;
const strict = /^\d{4}$/;

for (const code of ["1234", "12345", "a1234", "12 34"]) {
  console.log(code.padEnd(6), loose.test(code), strict.test(code));
}
```

```output
1234   true true
12345  true false
a1234  true false
12 34  false false
```

Without `^` and `$` the pattern is content if it finds four digits *somewhere*. To check what somebody typed, you want both ends tied down.

### Take a line apart

```javascript run
const lines = [
  "2026-10-10 radio 95 min",
  "2026-10-10 desk lamp 20 min",
  "coffee is empty again",
];
const shape = /^(?<day>\S+) (?<item>.+) (?<minutes>\d+) min$/;

for (const line of lines) {
  const found = line.match(shape);
  if (!found) {
    console.log("Skipped:", line);
    continue;
  }
  const { day, item, minutes } = found.groups;
  console.log({ day, item, minutes: Number(minutes) });
}
```

```output
{ day: '2026-10-10', item: 'radio', minutes: 95 }
{ day: '2026-10-10', item: 'desk lamp', minutes: 20 }
Skipped: coffee is empty again
```

A group with a name lands in `found.groups` under that name. `\S+` is one or more characters that aren’t spaces. What a regex finds is always text, so the minutes go through `Number`.

### Replace with a pattern

```javascript run
const text = "Call Ada on 0151 555 017 or Ben on 0160 555 099";

console.log(text.replace(/\d+ \d+ (\d{3})/g, "… $1"));
console.log("perJob".replace(/[A-Z]/g, (c) => "_" + c.toLowerCase()));
console.log("too   many    spaces".replace(/\s+/g, " "));
```

```output
Call Ada on … 017 or Ben on … 099
per_job
too many spaces
```

`$1` in the replacement stands for the first group. Instead of a text you can give a function, which gets the match and returns what to put there.

Don’t use a regex to read HTML or JSON. Those have brackets inside brackets, and a pattern can’t count them. Both have a proper reader: `JSON.parse`, and the browser itself.

### Practice

1. Somebody writes `console.log("lamp".toUpperCase)` and sees `[Function: toUpperCase]`. What is missing? And what does `const s = "lamp"; s.toUpperCase(); console.log(s)` show?
2. Write a pattern that accepts `9:05`, `09:05` and `23:59`, and refuses `24:00` and `9:5`.
3. Count how often each word occurs in `"The lamp, the LAMP and the radio."`, whatever the capitals and commas.
4. Your check for e-mail addresses is a pattern of 200 characters from the internet. Why might `/^\S+@\S+$/` be a better idea?

## Numbers, money and dates

Three people split a bill for spare parts, and the jar has to be right at the end of the day. Here is the first surprise:

```javascript run
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);
console.log(1.15 + 2.30);
```

```output
0.30000000000000004
false
3.4499999999999997
```

This isn’t a fault in JavaScript. Computers store decimals in binary, and 0.1 has no exact binary form, just as a third has no exact decimal one. The error is tiny, and then somebody compares or adds up a thousand of them.

For money there’s a clean way out: count in cents. Whole numbers are exact. Turn them into euros only when a person has to read them.

```javascript run
const prices = [115, 230, 1999];
const total = prices.reduce((a, b) => a + b, 0);

console.log(total);
console.log((total / 100).toFixed(2));
```

```output
2344
23.44
```

### Rounding

```javascript run
console.log(Math.round(2.5), Math.round(-2.5));
console.log(Math.floor(2.7), Math.floor(-2.7));
console.log(Math.trunc(2.7), Math.trunc(-2.7));
console.log(Math.ceil(2.1));

console.log((1.005).toFixed(2));
console.log(typeof (2.5).toFixed(2));
```

```output
3 -2
2 -3
2 -2
3
1.00
string
```

`floor` goes down, `ceil` goes up, and `trunc` cuts off the decimals. Below zero, down and cutting off are different things. `Math.round` sends a half upwards, so -2.5 becomes -2.

`(1.005).toFixed(2)` should be 1.01, you’d think. The number that is stored is a bit smaller than 1.005, so it’s rounded down. And `toFixed` returns a string. Use it for showing and never in the middle of a calculation, or the next plus will glue.

### Read an amount

Somebody types a price. It might be `4.50`, `4,50` or `free`.

```javascript run
function toCents(text) {
  const clean = text.trim().replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  return Math.round(Number(clean) * 100);
}

for (const text of ["4.50", "4,5", "19.99", "free", "1.234", ""]) {
  console.log(JSON.stringify(text), toCents(text));
}
```

```output
"4.50" 450
"4,5" 450
"19.99" 1999
"free" null
"1.234" null
"" null
```

`Math.round` is needed because `19.99 * 100` is 1998.9999999999998. The pattern refuses everything that isn’t clearly an amount, and that includes the empty text, which `Number` would have turned into 0. `null` says “no amount”, and the caller has to decide what to do about it.

### Share it fairly

```javascript run
function share(cents, people) {
  const each = Math.floor(cents / people);
  const rest = cents % people;
  return Array.from({ length: people },
    (_, i) => each + (i < rest ? 1 : 0));
}

const parts = share(1000, 3);
console.log(parts, parts.reduce((a, b) => a + b));
console.log(share(1001, 3));
```

```output
[ 334, 333, 333 ] 1000
[ 334, 334, 333 ]
```

Ten euros don’t divide by three. The first few pay a cent more, and the sum is right. `Array.from({ length: 3 }, …)` makes an array of three by calling the function for each place. It gets a value, which is `undefined` here, and the position. People write `_` for a parameter they don’t use.

### Show it the way people write it

```javascript run
const amount = 1234567.5;

const show = (locale, currency) =>
  new Intl.NumberFormat(locale, { style: "currency", currency })
    .format(amount);

console.log(show("en-GB", "GBP"));
console.log(show("de-DE", "EUR"));
console.log(show("ja-JP", "JPY"));
console.log(new Intl.NumberFormat("en-IN").format(amount));
console.log(new Intl.NumberFormat("en", { style: "percent" })
  .format(0.62));
```

```output
£1,234,567.50
1.234.567,50 €
￥1,234,568
12,34,567.5
62%
```

A **locale** is a language, mostly with a country: `en-GB`, `de-DE`. `Intl` knows where the dots and commas go, and how many decimals a currency has. Yen have none. In a web page you can pass `undefined` for the locale, and visitors get the form that their own browser is set to.

Don’t compare such texts in a program. There’s a special space between the number and the euro sign, which looks like any other space and isn’t equal to it.

### Dates: when is the second Saturday?

The café opens on the second Saturday of each month. People keep asking which day that is.

```javascript run
function secondSaturday(year, month) {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const toSaturday = (6 - first.getUTCDay() + 7) % 7;
  return new Date(Date.UTC(year, month - 1, 1 + toSaturday + 7));
}

for (const month of [1, 2, 3]) {
  console.log(secondSaturday(2027, month).toISOString().slice(0, 10));
}
```

```output
2027-01-09
2027-02-13
2027-03-13
```

There are two traps in this program, and it steps around both. **Months count from 0**, so January is 0 and December is 11. That’s where `month - 1` comes from. Days count from 1. The weekday goes from 0 for Sunday to 6 for Saturday.

The other trap is the time zone. A `Date` is a moment, counted in milliseconds since the start of 1970 in UTC, the world’s reference time. It has no zone of its own. When you ask for the hour or the day, JavaScript uses the zone of the computer it runs on, unless you ask with `UTC` in the name of the method.

### Make one

```javascript run
const a = new Date("2027-03-14T10:00:00Z");
const b = new Date(Date.UTC(2027, 2, 14, 10));
console.log(a.getTime() === b.getTime(), a.getTime());
console.log(a.toISOString());

const wrong = new Date("next Tuesday");
console.log(Number.isNaN(wrong.getTime()));

const overflow = new Date(Date.UTC(2027, 1, 30));
console.log(overflow.toISOString().slice(0, 10));
```

```output
true 1805018400000
2027-03-14T10:00:00.000Z
true
2027-03-02
```

The `Z` at the end means UTC. A text that can’t be read gives an invalid date and no error, and its time is `NaN`. The 30th of February doesn’t exist, so JavaScript counts on into March. That’s useful for calculating, and bad for checking what somebody typed.

A date without a time, `new Date("2027-03-14")`, is read as midnight UTC. With a time but without a `Z`, `new Date("2027-03-14T00:00")` is midnight where you are. In New York the first one is still the evening of the 13th, and that’s how birthdays end up a day early. For a day without a time, like a birthday, keep the text `"2027-03-14"` and don’t make a `Date` until you have to calculate.

### Calculate

```javascript run
const DAY = 24 * 60 * 60 * 1000;
const day = (text) => new Date(text + "T00:00:00Z");

function daysBetween(from, to) {
  return Math.round((day(to) - day(from)) / DAY);
}

function addDays(text, n) {
  const date = day(text);
  date.setUTCDate(date.getUTCDate() + n);
  return date.toISOString().slice(0, 10);
}

console.log(daysBetween("2027-01-09", "2027-03-13"));
console.log(addDays("2027-02-27", 3));
console.log(["2027-03-13", "2026-11-14"].toSorted());
```

```output
63
2027-03-02
[ '2026-11-14', '2027-03-13' ]
```

Subtracting two dates gives milliseconds. The functions take and return days as text in the form year, month, day. That form has one more advantage: sorted as text, it’s sorted by time.

Do such sums in UTC. In a zone with summer time, two days of the year have 23 or 25 hours, and a day count that divides by 24 then goes wrong.

### Show it to people

```javascript run
const start = new Date("2027-03-13T09:00:00Z");

const show = (locale, timeZone) =>
  new Intl.DateTimeFormat(locale, {
    dateStyle: "full", timeStyle: "short", timeZone,
  }).format(start);

console.log(show("en-GB", "Europe/London"));
console.log(show("fr-FR", "Europe/Paris"));
console.log(show("en-GB", "Asia/Tokyo"));

const ago = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
console.log(ago.format(-1, "day"), "/", ago.format(3, "week"));
```

```output
Saturday, 13 March 2027 at 09:00
samedi 13 mars 2027 à 10:00
Saturday, 13 March 2027 at 18:00
yesterday / in 3 weeks
```

One moment, three clocks. Store moments in UTC, and choose the zone at the last second, when you show them. Zones have names like `Europe/Paris`. A fixed `+1` doesn’t know about summer time.

### What is coming

`Date` is old, and you’ve now seen most of its oddities. Its successor is called `Temporal`. It has separate types for a day, a time and a moment with a zone. The newest versions of the big browsers include it, and so does Node from version 26 (last checked: 2026-12-30). Older ones don’t. If you must do serious work with dates today, look at a library such as Luxon or date-fns.

### Practice

1. Someone writes `total = (price * 1.19).toFixed(2) + shipping`. The price is 10 and shipping is 5. What comes out?
2. Draw three different winners from an array of names. Why is it not enough to pick a random name three times? (`Math.random()` gives a number from 0 up to 1, never 1 itself. `Math.floor(Math.random() * 6)` is then one of 0 to 5.)
3. Write `lastDayOf(year, month)` that gives 28, 29, 30 or 31. There’s a trick with day 0.
4. Write `isRealDay(text)`, which accepts `"2027-02-28"` and refuses `"2027-02-30"` and `"soon"`.
5. A colleague stores `"13/03/2027"`. List two reasons for `"2027-03-13"`.

## When things go wrong

On Saturday evening Tove copies the numbers from the paper sheets. One of the sheets has a coffee stain.

```javascript run fail
Error.stackTraceLimit = 3;
function readMinutes(text) {
  const minutes = Number(text);
  if (Number.isNaN(minutes)) {
    throw new Error(`"${text}" is not a number of minutes`);
  }
  return minutes;
}

function total(sheets) {
  return sheets.map(readMinutes).reduce((a, b) => a + b, 0);
}

console.log(total(["40", "9?", "25"]));
```

```output
file://main.mjs:5
    throw new Error(`"${text}" is not a number of minutes`);
          ^

Error: "9?" is not a number of minutes
    at readMinutes (file://main.mjs:5:11)
    at Array.map (<anonymous>)
    at total (file://main.mjs:11:17)

Node.js v22.24.0
```

`throw` stops the function. The error then travels up through everything that called it: `readMinutes`, the `map`, `total`. Nobody catches it, so the program ends and Node shows where it has been.

Read the message first. Then go down the lines that begin with `at`. The top one is the place where it broke, and below it is who called whom. Look for the first line in *your* file.

Why stop at all? JavaScript would have gone on with `NaN`, and the report would have said `NaN minutes`. An error on the spot costs you a minute. A wrong total in the yearly report costs you the evening.

### Catch it

```javascript run
function readMinutes(text) {
  const minutes = Number(text);
  if (Number.isNaN(minutes)) {
    throw new Error(`"${text}" is not a number of minutes`);
  }
  return minutes;
}

let sum = 0;
for (const text of ["40", "9?", "25"]) {
  try {
    sum += readMinutes(text);
  } catch (error) {
    console.log("Skipped:", error.message);
  }
}
console.log("Total:", sum);
```

```output
Skipped: "9?" is not a number of minutes
Total: 65
```

JavaScript tries the first block. When something in it throws, it jumps into the `catch` block with the error in hand, and the program goes on after that. The function finds the problem, and the loop decides that one bad sheet isn’t the end of the world. Those are two different jobs, and often two different places.

An error has a `name`, a `message`, and a `stack` with the lines you saw above.

### Don’t swallow

```javascript run
function average(numbers) {
  try {
    return numbers.reduce((a, b) => a + b, 0) / nubmers.length;
  } catch {
    return 0;
  }
}
console.log(average([40, 20]));
```

```output
0
```

The average of 40 and 20 is 0, says the program, without blushing. The `catch` was meant for an empty list and has caught a typing mistake. An empty `catch`, or one that returns something harmless, hides your own errors too. Put as little as possible in the `try`, and let everything through that you didn’t expect.

### Errors with a name

To tell errors apart, make a kind of your own. The first line is explained in the chapter on classes. For now, take it as a recipe.

```javascript run
class SheetError extends Error {
  name = "SheetError";
}

function readSheet(text) {
  const [item, minutes] = text.split(";");
  if (!minutes) throw new SheetError(`no minutes in "${text}"`);
  return { item: item.trim(), minutes: Number(minutes) };
}

for (const line of ["lamp; 20", "radio"]) {
  try {
    console.log(readSheet(line));
  } catch (error) {
    if (!(error instanceof SheetError)) throw error;
    console.log(error.name, "-", error.message);
  }
}
```

```output
{ item: 'lamp', minutes: 20 }
SheetError - no minutes in "radio"
```

`instanceof` asks what kind of error it is. If it’s one we know how to handle, we handle it. Otherwise `throw error` sends it on its way. Put a `null` into the list and you’ll see that happen: `null` has no `split`, that’s a mistake by the programmer, and the program stops with a `TypeError` as it should.

### In any case

```javascript run
function repair(item) {
  console.log("lamp on");
  try {
    if (item === "piano") throw new Error("does not fit");
    return `${item} repaired`;
  } finally {
    console.log("lamp off");
  }
}

console.log(repair("clock"));
try {
  repair("piano");
} catch (error) {
  console.log("Piano:", error.message);
}
```

```output
lamp on
lamp off
clock repaired
lamp on
lamp off
Piano: does not fit
```

`finally` runs whatever happens, even though the function has already said `return` or `throw`. It’s the place for tidying up: closing a file, hiding the “please wait”.

### The ones you’ll meet

| Error | Usual reason |
| --- | --- |
| `ReferenceError: x is not defined` | misspelt, or out of scope |
| `TypeError: Cannot read properties of undefined` | the thing before the dot is missing |
| `TypeError: x is not a function` | misspelt method, or brackets too many |
| `TypeError: Assignment to constant variable` | `const` that should be `let` |
| `SyntaxError: Unexpected token` | a bracket or comma, or bad JSON |
| `RangeError: Maximum call stack size exceeded` | a function that calls itself for ever |

### Practice

1. What does this print, and in which order?

   ```javascript
   function f() {
     try {
       console.log("a");
       return "b";
     } finally {
       console.log("c");
     }
   }
   console.log(f());
   ```

2. `Number("")` is 0, so `readMinutes("")` accepts an empty sheet. Add a rule for that, and one for negative numbers.
3. A program catches an error and does `console.log("Something went wrong")`. Rewrite the message for the visitor, and say what should be kept for the programmer.
4. Why is `throw "no minutes"` allowed, and why is it a bad idea?

## Modules and npm

The file has 600 lines now. The function for money is somewhere in the middle, and a second program would like to use it. Give it a file of its own.

```javascript file=pay.mjs
const CENTS = 100;

export function show(cents) {
  return (cents / CENTS).toFixed(2) + " €";
}

export function share(cents, people) {
  const each = Math.floor(cents / people);
  return { each, rest: cents % people };
}
```

```javascript run
import { show, share } from "./pay.mjs";

console.log(show(1250));
const { each, rest } = share(1000, 3);
console.log(show(each), "and", rest, "cent left over");
```

```output
12.50 €
3.33 € and 1 cent left over
```

A file with `import` or `export` in it is a **module**. What has `export` in front can be used from outside. Everything else stays private: `CENTS` exists only in `pay.mjs`, and another file may have a `CENTS` of its own. The dot and slash in `"./pay.mjs"` mean “next to this file”. In Node and in the browser you have to write the ending as well.

What if you ask for something that isn’t there?

```javascript file=report.mjs
import { shwo } from "./pay.mjs";
console.log("The report starts");
```

```javascript run
try {
  await import("./report.mjs");
} catch (error) {
  console.log(error.name);
  console.log(error.message.replace(" does not", "\n  does not"));
}
```

```output
SyntaxError
The requested module './pay.mjs'
  does not provide an export named 'shwo'
```

“The report starts” never appeared. Node checks all the imports before it runs anything in a file. (`await import(…)` loads a file in the middle of a program. Here it lets us catch the error, and the `replace` breaks the message in two so that it fits the page.) So a misspelt name shows up at the start and not on the day when somebody needs that function.

### Other ways to import

```javascript file=greet.mjs
export default function greet(name) {
  return `Welcome to the Loose Screw, ${name}!`;
}
export const LANGUAGES = ["en", "fr"];
```

```javascript run
import greet, { LANGUAGES } from "./greet.mjs";
import * as pay from "./pay.mjs";
import { show as euros } from "./pay.mjs";

console.log(greet("Ada"), LANGUAGES.length);
console.log(pay.show(500), euros(500));
```

```output
Welcome to the Loose Screw, Ada! 2
5.00 € 5.00 €
```

A module can have one **default export**. It comes without curly brackets, and the importing file chooses the name. That freedom means that the same thing can have a different name in every file, so many teams use only named exports. `* as pay` takes everything under one name. `as` renames.

### What comes with Node

```javascript run
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";

console.log(path.join("photos", "2027", "radio.jpg"));
console.log(path.extname("radio.jpg"), path.basename("old/radio.jpg"));
const hash = createHash("sha256").update("A17").digest("hex");
console.log(hash.slice(0, 12));
console.log(os.cpus().length > 0);
```

```output
photos/2027/radio.jpg
.jpg radio.jpg
74be068977da
true
```

Names that begin with `node:` belong to Node itself. There are modules for files, for servers, for tests and more. The browser doesn’t have them.

### Other people’s packages

**npm** came with Node. The name stands for a program and for a huge public collection of packages. You begin by telling npm that your folder is a project:

```console
npm init -y
npm pkg set type=module
npm install date-fns
```

This creates a file called `package.json`. With `type=module`, plain `.js` files count as modules too, and you can forget about `.mjs`.

```json
{
  "name": "loose-screw",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "test": "node --test"
  },
  "dependencies": {
    "date-fns": "^4.1.0"
  }
}
```

`npm install` does three things. It downloads the package into the folder `node_modules`. It writes the name under `dependencies`. And it notes the exact version of everything in `package-lock.json`. Give the two JSON files to Git and leave `node_modules` out, by writing its name in a file called `.gitignore`. Whoever gets your project types `npm install` and has the same packages.

The numbers of a version have a meaning: 4.1.0 is change that breaks things, new feature, repair. The `^` allows newer versions as long as the first number stays the same. If that is 0, the second must stay the same too.

The entries under `scripts` are short names for commands. `npm test` and `npm start` work directly, others need a `run`: `npm run check`.

### Before you install

A package is somebody else’s program, and it runs with all your rights. It brings packages of its own, and some of those bring more. Look at its page on npmjs.com first. When was the last version published? Is there a link to the code? Is the name spelled as you meant it? Some people publish harmful packages under names with a letter swapped and wait for typing mistakes.

And ask whether you need it. Putting zeros in front of a number is `padStart`, not a package.

### The older way

In older code, and in many answers on the internet, you’ll find this:

```javascript
const path = require("path");
module.exports = { show };
```

It’s called CommonJS and was Node’s own system before the language had modules. It still works in files ending in `.cjs`, and in `.js` files of projects without `"type": "module"`. Mixing the two in one file gives errors such as `require is not defined in ES module scope`. Write `import` instead.

### In the browser

```html
<script type="module" src="app.js"></script>
```

With `type="module"` the script can use `import`. It also waits until the page has been read, so it may stand in the `<head>`. One thing trips up everybody: modules don’t load when you open the page with a double click, since the browser refuses to import from `file://`. You need a small server on your own computer. Visual Studio Code has extensions for that, or you type `npx serve` in the folder. `npx` runs a package without adding it to your project. In the chapter on fetching data you’ll write a server yourself.

### Practice

1. `pay.mjs` has the line `const CENTS = 100;`. What happens if another file writes `import { CENTS } from "./pay.mjs"`?
2. Move `readMinutes` from the chapter on errors into `sheets.mjs`, and use it from a second file.
3. You find a project on the internet, without a folder `node_modules`. What do you type, and which file tells npm what to do?
4. A friend sends you his project as a zip file of 180 megabytes. What do you tell him?

## Classes and prototypes

A tool has a name, and somebody may have it. You can lend it, and you can’t lend it twice. The data and the rules belong together, and there are 40 tools.

```javascript run
class Tool {
  constructor(name) {
    this.name = name;
    this.holder = null;
  }

  lend(person) {
    if (this.holder) {
      throw new Error(`${this.holder} has the ${this.name}`);
    }
    this.holder = person;
  }

  giveBack() {
    this.holder = null;
  }
}

const iron = new Tool("soldering iron");
const meter = new Tool("multimeter");
iron.lend("Marguerite");
console.log(iron);
console.log(meter);
try {
  iron.lend("Idris");
} catch (error) {
  console.log(error.message);
}
```

```output
Tool { name: 'soldering iron', holder: 'Marguerite' }
Tool { name: 'multimeter', holder: null }
Marguerite has the soldering iron
```

A **class** is a plan, and `new` makes an object after it. The `constructor` runs at that moment and fills in the properties. `lend` and `giveBack` are methods that every tool has.

`this` is the object that the method was called on. In `iron.lend("Marguerite")` it’s the soldering iron. Look at what stands before the dot, and you know what `this` is.

### Losing this

What stands before the dot when there isn’t one?

```javascript run
class Counter {
  count = 0;
  add() {
    this.count++;
    return this.count;
  }
}

const counter = new Counter();
console.log(counter.add());

const add = counter.add;
try {
  add();
} catch (error) {
  console.log(error.message);
}

const safe = () => counter.add();
console.log(safe());
```

```output
1
Cannot read properties of undefined (reading 'count')
2
```

`const add = counter.add` takes the function out of the object. Called on its own, it has no object, and `this` is `undefined`. You’ll run into this as soon as you hand a method to somebody else, for example to a button: `button.addEventListener("click", counter.add)`. There `this` is the button, so you get no error, and the counter stays where it was. Wrap it in an arrow function, as in `safe`, and the dot is back.

Arrow functions have no `this` of their own. They use the one from around them. So they are right for callbacks inside a method and wrong as methods of a plain object.

`count = 0` at the top of the class is a **field**, a property that every new object starts with. It saves a line in the constructor.

### Private, and worked out

```javascript run
class Jar {
  #cents = 0;

  put(cents) {
    if (!Number.isInteger(cents) || cents <= 0) {
      throw new RangeError("put in whole cents, more than 0");
    }
    this.#cents += cents;
    return this;
  }

  get euros() {
    return (this.#cents / 100).toFixed(2);
  }

  static from(amounts) {
    const jar = new Jar();
    for (const amount of amounts) jar.put(amount);
    return jar;
  }
}

const jar = new Jar().put(500).put(250);
console.log(jar.euros, jar);
console.log(Jar.from([100, 20]).euros);
```

```output
7.50 Jar {}
1.20
```

A name with `#` is **private**. Code outside the class can’t read or change it, and trying to is a syntax error. Even `console.log` shows an empty `Jar {}`.

`get` makes a property that’s worked out each time you read it, so there are no brackets after `jar.euros`. A `static` method belongs to the class and not to one jar. `put` returns `this`, and so the calls can be chained.

### A special kind of tool

```javascript run
class Tool {
  constructor(name) { this.name = name; }
  describe() { return `the ${this.name}`; }
}

class PowerTool extends Tool {
  constructor(name, volts) {
    super(name);
    this.volts = volts;
  }
  describe() { return `${super.describe()} (${this.volts} V)`; }
}

const tools = [new Tool("hammer"), new PowerTool("drill", 18)];
for (const tool of tools) console.log(tool.describe());
console.log(tools[1] instanceof Tool, tools[0] instanceof PowerTool);
```

```output
the hammer
the drill (18 V)
true false
```

`extends` starts from another class. `super(name)` calls its constructor, which has to happen before you touch `this`. `super.describe()` calls the older version of a method.

One level of this is fine. With four levels nobody knows any more where a method comes from. If a thing *has* something and isn’t a special kind of it, put an object inside. A workshop has tools. It isn’t a kind of tool.

### What is behind it

Where does `iron` keep its method `lend`? It wasn’t in the output above.

```javascript run
const basic = {
  describe() { return `the ${this.name}`; },
};
const hammer = Object.create(basic);
hammer.name = "hammer";

console.log(Object.keys(hammer), hammer.describe());
console.log(Object.getPrototypeOf(hammer) === basic);

hammer.describe = () => "my favourite";
console.log(hammer.describe());
delete hammer.describe;
console.log(hammer.describe());
```

```output
[ 'name' ] the hammer
true
my favourite
the hammer
```

Every object has a link to another object, its **prototype**. When you read a property that the object doesn’t have, JavaScript looks in the prototype, then in the prototype of that one, until it finds the name or the chain ends. A property of the object’s own covers the one behind it. When you delete it, the other shows again.

Classes are a tidy way to write this. The methods live once, in `Tool.prototype`, and all 40 tools link to it. That’s also where `map` and `push` have been all along: in `Array.prototype`. You could add methods of your own there. Don’t. The next version of JavaScript may bring a method with the same name that behaves differently, and other people’s code will get yours.

### Class, or a plain object?

Much good JavaScript has no classes at all. For data without rules, use an object. For one or two functions that share a secret, a closure will do. A class is worth it when you have many things of one kind, and rules that must hold for each of them.

One more reason to be careful: JSON doesn’t know about classes. An object that went through `JSON.stringify` and back has its data and has lost its methods, so after loading you must make the objects again.

### Practice

1. Write a class `Ticket` with a letter and a number, and a method `text()` that gives `"A07"`.
2. What does this print?

   ```javascript
   class A { name = "a"; hello() { return this.name; } }
   const x = new A();
   const y = { name: "y", hello: x.hello };
   console.log(x.hello(), y.hello());
   ```

3. Give `Tool` a `#history` with everybody who has borrowed it, and a getter that returns a copy. Why a copy?
4. Someone wrote `iron.holder = "Idris"` directly. The rule in `lend` was never asked. Change the class so that this can’t happen.

## The page as a tree

Outside the bakery hangs an old tablet that shows who is next. The page was written once, in HTML. The queue changes all day. So the page has to change while people look at it.

```html run
<!doctype html>
<meta charset="utf-8">
<style>
  body { font: 18px/1.5 system-ui; margin: 20px; }
  li.now { font-weight: bold; }
</style>
<h1>The Loose Screw</h1>
<ul id="queue"></ul>

<script type="module">
  const queue = ["A3 toaster", "A4 lamp", "B1 radio"];
  const list = document.querySelector("#queue");

  for (const text of queue) {
    const li = document.createElement("li");
    li.textContent = text;
    list.append(li);
  }
  list.firstElementChild.classList.add("now");
</script>
```

The HTML has an empty list. The script made the three lines in it.

When a browser reads a page, it builds a tree from it: the document at the top, in it the body, in the body a heading and a list. This tree is called the **DOM**, for Document Object Model. Your script never touches the HTML text. It changes the tree, and the browser redraws what has changed.

Try it on a page of your own. Open the console and type `document.body.append("hello")`.

### Find an element

`document.querySelector` takes a CSS selector and gives you the first element that fits, or `null`. `querySelectorAll` gives you all of them.

```html run
<!doctype html>
<meta charset="utf-8">
<h2>Tables</h2>
<ul>
  <li data-table="1">Idris</li>
  <li data-table="2" class="full">Marguerite</li>
  <li data-table="3">Tove</li>
</ul>
<p id="out"></p>

<script type="module">
  const items = document.querySelectorAll("li");
  const full = document.querySelector("li.full");
  const nothing = document.querySelector(".closed");

  const free = [...items]
    .filter((li) => li !== full)
    .map((li) => `${li.textContent} (table ${li.dataset.table})`);

  document.querySelector("#out").textContent =
    `${items.length} tables. Free: ${free.join(", ")}. ${nothing}`;
</script>
```

The result of `querySelectorAll` looks like an array and isn’t quite one. It has `forEach` and `length`, and for `filter` or `map` you spread it into a real array.

Attributes that begin with `data-` are there for you. The browser ignores them, and your script reads them from `dataset`. Their values are always text.

If you get `Cannot read properties of null`, the search has found nothing. Check three things: the spelling, the `#` or the dot in front, and whether the element existed at that moment.

### Change it

| Write | Does |
| --- | --- |
| `el.textContent = "Hi"` | replaces everything inside with text |
| `el.classList.add("x")`, `.remove`, `.toggle` | changes the CSS classes |
| `el.hidden = true` | takes it off the page for now |
| `el.setAttribute("href", "/a")` | sets any attribute |
| `el.style.width = "40%"` | sets one style |
| `el.dataset.table = "2"` | sets `data-table` |
| `el.append(a, b)`, `.prepend`, `.before` | puts something in or in front |
| `el.replaceChildren(a, b)` | empties it and puts these in |
| `el.remove()` | takes it out |

For looks, change a class and let the CSS decide what it means. Then all the colours are in one place, and the script says “this one is late” and not “this one is red”.

```html run
<!doctype html>
<meta charset="utf-8">
<style>
  body { font: 16px/1.4 system-ui; margin: 20px; }
  .bar { background: #ddd; border-radius: 6px; margin: 4px 0 14px; }
  .bar i { display: block; height: 20px; border-radius: 6px;
           background: #555; }
  .late i { background: repeating-linear-gradient(45deg,
            #111 0 6px, #777 6px 12px); }
</style>
<div id="jobs"></div>

<script type="module">
  const jobs = [["Lamp", 20], ["Toaster", 45], ["Radio", 95]];
  const LIMIT = 60;

  for (const [name, minutes] of jobs) {
    const label = document.createElement("div");
    label.textContent = `${name}, ${minutes} minutes`;

    const bar = document.createElement("div");
    bar.className = "bar";
    bar.classList.toggle("late", minutes > LIMIT);

    const fill = document.createElement("i");
    fill.style.width = Math.min(100, minutes) + "%";
    bar.append(fill);
    document.querySelector("#jobs").append(label, bar);
  }
</script>
```

`toggle` with a second value adds the class if the value is true and takes it away otherwise. The width is different for each bar and comes from the data, so it’s right to set it as a style.

Nothing here is only a colour or a pattern. The label says the minutes as well, for people who can’t see the bar.

### Draw it from the data

When things change often, don’t hunt for the one line that has to be updated. Keep the data in a variable, and write one function that draws all of it.

```html run
<!doctype html>
<meta charset="utf-8">
<style>
  body { font: 16px/1.5 system-ui; margin: 20px; }
  .done { text-decoration: line-through; color: #666; }
</style>
<ol id="list"></ol>
<p id="sum"></p>

<script type="module">
  let jobs = [
    { item: "Toaster", done: true },
    { item: "Lamp", done: false },
  ];

  function draw() {
    const lines = jobs.map((job) => {
      const li = document.createElement("li");
      li.textContent = job.item;
      li.classList.toggle("done", job.done);
      return li;
    });
    document.querySelector("#list").replaceChildren(...lines);
    const open = jobs.filter((job) => !job.done).length;
    document.querySelector("#sum").textContent = `${open} still to do`;
  }

  draw();
  jobs = [...jobs, { item: "Radio", done: false }];
  draw();
</script>
```

Change the data, then call `draw`. The list and the sum can’t disagree, because both come from `jobs`. Frameworks such as React and Vue are built around this idea. They also work out which few elements really need to change. For a list of a few hundred lines you don’t need that.

One thing gets lost when you draw everything again: if somebody was typing in a box inside the list, the box is replaced and the cursor is gone. Keep the boxes outside the part you redraw.

### Move around in the tree

From one element you get to others: `parentElement`, `children`, `firstElementChild`, `nextElementSibling`. The most useful one is `closest`, which goes up until it finds something that fits. `button.closest("li")` is the line that the button is in. You’ll use it in the next chapter.

### Practice

1. You write `document.querySelector("queue").textContent = "empty"` and get an error about `null`. The page has `<ul id="queue">`. What’s missing?
2. Write a page that makes a table with the numbers 1 to 5 and their squares from a loop.
3. A list with 500 lines appears slowly. The code calls `list.append(li)` in a loop and reads `list.offsetHeight` each time. What is slow here?
4. Extend `draw` so that it shows “Nothing to do. Have a coffee.” when the list is empty.

## Events

The tablet gets a button. When the volunteer at the desk presses it, the next number appears.

```html run
<!doctype html>
<meta charset="utf-8">
<style>
  body { font: 18px system-ui; margin: 20px; }
  output { font-size: 60px; font-weight: bold; margin-right: 20px; }
  button { font: inherit; padding: 10px 18px; }
</style>
<output id="now">A1</output>
<button id="next">Next, please</button>

<script type="module">
  const now = document.querySelector("#now");
  const button = document.querySelector("#next");
  let number = 1;

  button.addEventListener("click", () => {
    number++;
    now.textContent = `A${number}`;
  });

  button.click();
  button.click();
</script>
```

Somebody clicks, types, scrolls, or closes the window: the browser calls each of these an **event**. `addEventListener` says which event you care about and hands over a function to call when it happens. This function is often called a **handler**. The script itself is finished long before anybody presses the button.

A book can’t click, so the last two lines press the button twice from the program. That’s why the picture shows A3. Leave them out in your own page.

A common slip is `addEventListener("click", next())`. The brackets call `next` right now, once, and hand over its result. Write the name without brackets.

Use a real `<button>` for things to press. A `<div>` with a click handler looks the same and can’t be reached with the keyboard, and a screen reader doesn’t say that it’s a button.

### What happened?

The handler gets an object that describes the event: `(event) => …`. `event.type` is its name, `event.target` the element where it happened, and `event.key` the key, if it was one.

| Event | Comes when |
| --- | --- |
| `click` | pressed with mouse, finger or keyboard |
| `input`, `change` | a field changes; when it’s left |
| `submit` | a form is sent |
| `keydown` | a key goes down; see `event.key` |
| `focus`, `blur` | a field is entered or left |
| `pointerdown`, `pointermove` | mouse, pen or finger |

On `keydown`, the letter isn’t in the box yet. If you want to know what’s in the box, listen for `input`, which also comes when somebody pastes text or speaks it.

### One listener for a whole list

A list gets a “done” button on each line, and new lines are added all day. Do you add a listener to each new button? You don’t have to. A click on a button is also a click on the line it’s in, on the list and on the page. The event starts at the target and travels up, which is called **bubbling**. So one listener on the list hears all of them.

```html run
<!doctype html>
<meta charset="utf-8">
<style>
  body { font: 17px/2 system-ui; margin: 10px 20px; }
  .done span { text-decoration: line-through; }
  button { margin-left: 10px; }
</style>
<ul id="jobs">
  <li><span>Toaster</span><button>Done</button></li>
  <li><span>Lamp</span><button>Done</button></li>
  <li><span>Radio</span><button>Done</button></li>
</ul>

<script type="module">
  const list = document.querySelector("#jobs");

  list.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const line = button.closest("li");
    const done = line.classList.toggle("done");
    button.textContent = done ? "Undo" : "Done";
  });

  document.querySelectorAll("button")[1].click();
</script>
```

`event.target` may be something inside the button, an icon for example. `closest("button")` finds the button from there, or `null` if somebody clicked beside it. This pattern is called **delegation**, and it also works for lines that didn’t exist when the listener was added.

### Stop the browser from doing its own thing

Some events have a result of their own: a link opens a page, a form is sent, the space bar scrolls. `event.preventDefault()` cancels that, and then it’s up to you.

`event.stopPropagation()` is something else. It stops the bubbling, so that nothing further up hears about the event. You’ll rarely need it, and it makes other people’s code go quiet without a trace.

### Not on every little move

Some events come in floods. `input` comes for every letter, `scroll` many times in a second. If each one starts a search, the page gets slow. So wait until there’s a pause:

```javascript run
function whenQuiet(action, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => action(...args), ms);
  };
}

const search = whenQuiet((text) => console.log("Search:", text), 50);
search("r");
search("ra");
search("radio");
```

```output
Search: radio
```

`setTimeout` calls a function after some milliseconds, and `clearTimeout` cancels it. Each letter cancels the previous plan and makes a new one. Only the last one is left to run. The usual name for this is *debounce*. The closure around `timer` is the same trick as with the ticket rolls.

### Practice

1. The handler runs once when the page loads and never on a click. The line is `button.addEventListener("click", save());`. Explain.
2. Make a page with a number and the buttons “+” and “−”. The number must not go below 0.
3. Extend the page with the three jobs by a “Remove” button on each line, with only one listener in total. How do you tell the two buttons apart?
4. A colleague puts the same `addEventListener` inside `draw()`, which runs after each change. After ten changes, one click does eleven things. Why? What would you do?

## Forms, and remembering

Tove would rather have people write their own sheet, on the tablet, while they wait. A form needs three things from the script: read what was typed, say what’s wrong with it, and do something useful with the rest.

```html run
<!doctype html>
<meta charset="utf-8">
<style>
  body { font: 16px system-ui; margin: 20px; }
  label { display: block; margin-bottom: 10px; }
  input, select, button { font: inherit; padding: 5px; }
</style>
<form id="sheet">
  <label>What is it? <input name="thing" required></label>
  <label>Kind
    <select name="kind">
      <option>electric</option>
      <option>textile</option>
    </select>
  </label>
  <label><input type="checkbox" name="wait"> I’ll wait here</label>
  <button>Take a number</button>
</form>
<p id="answer"></p>

<script type="module">
  const form = document.querySelector("#sheet");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    document.querySelector("#answer").textContent =
      JSON.stringify(data);
  });

  form.elements.thing.value = "Radio";
  form.elements.wait.checked = true;
  form.requestSubmit();
</script>
```

Listen for `submit` on the form, not for `click` on the button. People also send a form by pressing Enter. Without `preventDefault` the browser would send the data to the server and load a new page, and everything in your variables would be gone.

`FormData` collects all the fields that have a `name`. A box that isn’t ticked doesn’t appear in it at all. One that is ticked says `"on"`. Everything except a chosen file is text, numbers included.

The last three lines fill in the form and send it, for the picture. `requestSubmit` does the same as pressing the button. The first field is called `thing` for a reason: `form.elements` already has a method called `item`, and a field with that name can’t be reached with a dot.

### Let the browser check

HTML can do a good part of the checking: `required`, `type="email"`, `min`, `maxlength`, `pattern`. If something doesn’t fit, the browser shows a message and there is no `submit` event. So by the time your handler runs, those rules hold.

For rules that HTML doesn’t know, check in the script and put your message next to the field.

```html run
<!doctype html>
<meta charset="utf-8">
<style>
  body { font: 16px/1.6 system-ui; margin: 20px; }
  input, button { font: inherit; padding: 5px; }
  .error { font-weight: bold; margin: 4px 0 12px; }
  [aria-invalid=true] { border: 3px solid #111; }
</style>
<form novalidate>
  <label for="amount">Your contribution, in euros</label><br>
  <input id="amount" name="amount" aria-describedby="problem">
  <p id="problem" class="error" role="alert"></p>
  <button>Pay</button>
</form>

<script type="module">
  const form = document.querySelector("form");
  const field = form.elements.amount;
  const problem = document.querySelector("#problem");

  function check(text) {
    const value = Number(text.trim().replace(",", "."));
    if (text.trim() === "") return "Please write an amount. 0 is fine.";
    if (Number.isNaN(value)) return `“${text}” is not an amount.`;
    if (value < 0) return "We don’t pay you. Sorry.";
    return "";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = check(field.value);
    problem.textContent = message;
    field.setAttribute("aria-invalid", message !== "");
    if (message) field.focus();
  });

  field.value = "five";
  form.requestSubmit();
</script>
```

`check` knows nothing about the page. A text goes in, a message comes out, and an empty message means that all is well. You can test such a function in Node, without a browser.

`novalidate` switches the browser’s own messages off, because here we show ours. `role="alert"` makes a screen reader read the message when it appears, and `aria-describedby` ties it to the field. Say what to do, and leave in the box what the person typed.

Checks in the page are a kindness to honest people. Anybody can send your server whatever they like, without ever opening your page. The server has to check everything again.

### Text from strangers

There’s a guest book on the tablet. Look at what one visitor wrote as her name, and at what the page does with it.

```html run
<!doctype html>
<meta charset="utf-8">
<style>body { font: 16px/1.5 system-ui; margin: 20px; }</style>
<p id="bad"></p>
<p id="good"></p>

<script type="module">
  const name = `Eve <img src="x" width="0" onerror="
    document.body.append('I am running on your page!')">`;

  document.querySelector("#bad").innerHTML = `Thanks, ${name}`;
  document.querySelector("#good").textContent = `Thanks, ${name}`;
</script>
```

`innerHTML` reads the text as HTML. The picture doesn’t exist, so the browser runs what stands in `onerror`. Eve’s code now runs on your page as if you had written it. It could read what other visitors type and send it anywhere. This attack is called **cross-site scripting**, XSS for short, and it’s among the most common holes in websites.

`textContent` puts the same characters on the page as characters. It looks silly and does no harm.

- Use `textContent`, `append` and `createElement` for everything that comes from people, from an address or from a server.
- Use `innerHTML` only with text that you wrote yourself, with nothing from outside glued in.
- The same hole hides in `insertAdjacentHTML`, `outerHTML` and `document.write`.
- Never give text from outside to `eval` or `new Function`. They run it as a program.

A link is another way in. `javascript:` is a valid beginning of an address, and a click on such a link runs what follows. Check an address before you use it:

```javascript run
function safeLink(text) {
  try {
    const url = new URL(text);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

console.log(safeLink("https://example.com/radio?id=7"));
console.log(safeLink("javascript:alert(1)"));
console.log(safeLink("example"));
```

```output
https://example.com/radio?id=7
null
null
```

The function has a list of what is allowed. A list of what’s forbidden is always one trick behind.

When you build HTML as text, on a server for example, turn the dangerous signs into their harmless spelling:

```javascript run
const SIGNS = { "&": "&amp;", "<": "&lt;", ">": "&gt;",
  '"': "&quot;", "'": "&#39;" };
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (sign) => SIGNS[sign]);

console.log(`<p>${escapeHtml('<b>Eve</b> & "friends"')}</p>`);
```

```output
<p>&lt;b&gt;Eve&lt;/b&gt; &amp; &quot;friends&quot;</p>
```

Escape when you write the text into the page, and store what people really typed. Else you’ll escape twice one day, and show `&amp;amp;` to everybody.

### Remember it

How many people came through the door today? Someone stands there and presses a button. The tablet restarts itself twice a day, and the count has to survive.

```html run
<!doctype html>
<meta charset="utf-8">
<style>
  body { font: 18px system-ui; margin: 20px; text-align: center; }
  output { display: block; font-size: 80px; font-weight: bold; }
  button { font: inherit; padding: 12px 24px; }
</style>
<output id="count">0</output>
<button id="in">One more</button>
<button id="reset">New day</button>

<script type="module">
  const KEY = "loose-screw.door";
  const show = document.querySelector("#count");

  function load() {
    try {
      return Number(localStorage.getItem(KEY)) || 0;
    } catch {
      return 0;
    }
  }

  function save(n) {
    count = n;
    show.textContent = n;
    try {
      localStorage.setItem(KEY, n);
    } catch {
      show.title = "Can't save on this device";
    }
  }

  let count = load();
  save(count);
  document.querySelector("#in")
    .addEventListener("click", () => save(count + 1));
  document.querySelector("#reset")
    .addEventListener("click", () => save(0));

  for (let i = 0; i < 3; i++) document.querySelector("#in").click();
</script>
```

Without the last line, this is a finished little tool. `localStorage` keeps text under a name, in this browser, for this website. It’s still there after a restart. `setItem` writes and `getItem` reads. If there is nothing under a name, you get `null`, and `Number(null)` is 0.

The `try` is there because storage can fail. Some people switch it off, a full one refuses to take more, and the program that made the picture above has none at all. The counter then works until the page is closed, which is better than no counter.

### Things with more than one part

Storage holds text and nothing else. What does this give you?

```javascript run
const job = { item: "radio", minutes: 95 };
console.log(String(job));
console.log(JSON.stringify(job));
```

```output
[object Object]
{"item":"radio","minutes":95}
```

`localStorage.setItem("job", job)` would store the first line, and your radio would be gone. Go through JSON in both directions. And don’t trust what comes back: an older version of your page may have written it, or a curious visitor.

```javascript run
// a stand-in for localStorage, so that this runs in Node
const store = new Map([
  ["good", '[{"item":"radio","done":false}]'],
  ["broken", '[{"item":'],
  ["strange", '"hello"'],
]);
const localStorage = { getItem: (key) => store.get(key) ?? null };

function loadJobs(key) {
  try {
    const found = JSON.parse(localStorage.getItem(key));
    if (!Array.isArray(found)) return [];
    return found.filter((job) => typeof job?.item === "string");
  } catch {
    return [];
  }
}

for (const key of ["good", "broken", "strange", "missing"]) {
  console.log(key, loadJobs(key));
}
```

```output
good [ { item: 'radio', done: false } ]
broken []
strange []
missing []
```

`loadJobs` always returns an array, whatever it finds. The rest of the page can then use it without asking. Here an empty list is the right answer to nonsense. For a tax return it wouldn’t be, and you would tell the person that the data can’t be read.

### Where to keep what

| Place | Lasts | Good for |
| --- | --- | --- |
| a variable | until the page closes | what’s on the screen now |
| `sessionStorage` | until the tab closes | a half-finished form |
| `localStorage` | until somebody clears it | settings, small lists |
| the address, `?table=2` | as long as the link | what people want to share |
| a server | as long as you look after it | what others must see |

`localStorage` belongs to one browser on one device. The phone doesn’t know what the tablet has stored. Browsers allow a few megabytes. For photos or thousands of entries there’s a real database in the browser, called IndexedDB, and most people use it through a small library.

Never put a password or a secret key in there. Any script on your page can read it, and that includes Eve’s, if you let her in.

Cookies are the fourth kind. The browser sends them to the server with every request, so they are mostly the server’s business: it uses them to know who is logged in.

### Practice

1. A form has `<input id="phone">` and `FormData` doesn’t contain the phone. Why?
2. Write `check(password)` that returns a list of everything that’s wrong: at least 12 characters, and not the word “password” in it.
3. Your page shows a search word like this: `` result.innerHTML = `Nothing found for <b>${word}</b>` ``. Make it safe and keep the bold.
4. “My form checks everything with `required`, so my server is safe.” What do you answer?
5. What is stored after `localStorage.setItem("open", false)`? And why is `if (localStorage.getItem("open"))` a trap?
6. In version 2 of your page, a job is no longer `{ item }` but `{ item, table }`. What happens to people who still have the old data, and what do you do in `loadJobs`?

## Waiting

A kettle needs a minute, the toaster three. Nobody at the Loose Screw stands in front of the kettle and waits. They put it on, mend something else, and come back when it clicks. JavaScript works like that too.

```javascript run
console.log("Kettle on");
setTimeout(() => console.log("Kettle has boiled"), 30);
console.log("Meanwhile, the lamp");
```

```output
Kettle on
Meanwhile, the lamp
Kettle has boiled
```

`setTimeout` takes a function and a number of milliseconds. It makes a note and returns at once, so the third line runs before the second message. When the time is up, the function is called.

Now a riddle. What comes first?

```javascript run
setTimeout(() => console.log("timer"), 0);
console.log("one");
console.log("two");
```

```output
one
two
timer
```

The timer is set to zero, and still it comes last. JavaScript does one thing at a time and never interrupts a piece of work. Whatever wants to happen, such as a timer, a click or an answer from a server, joins a queue. When the current piece of code is finished, the next one in the queue gets its turn. That circle of taking the next and running it is the **event loop**.

So the time you give to `setTimeout` is the earliest moment and not an appointment.

```javascript run
const start = Date.now();
setTimeout(() => {
  const late = Date.now() - start;
  console.log("wanted 10 ms, waited at least 100:", late >= 100);
}, 10);

while (Date.now() - start < 100) {
  // busy doing nothing useful
}
console.log("finished being busy");
```

```output
finished being busy
wanted 10 ms, waited at least 100: true
```

In a page, this is what a frozen window is made of. During a long loop, no click is answered and nothing is redrawn. Cut long work into pieces, or give it to a **worker**, a second program next to the page with its own event loop.

`setInterval` works like `setTimeout` and calls the function again and again, until you say `clearInterval`.

### A promise

A function that takes a while can’t return its result, because the result isn’t there yet. It returns a **promise**: an object that stands for a value that will come later.

```javascript run
const wait = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

const tea = wait(30, "a cup of tea");
console.log(tea);

tea.then((value) => console.log("Got", value));
console.log("Still working");
```

```output
Promise { <pending> }
Still working
Got a cup of tea
```

`new Promise` gets a function, and that function receives `resolve`, which it calls when the result is ready. You’ll seldom write this yourself. Nearly always somebody else makes the promise, and you wait for it. With `then` you say what should happen once the value is there.

A promise is *pending*, then either *fulfilled* with a value or *rejected* with an error. After that it never changes.

### async and await

`then` inside `then` gets hard to read. There’s a better way.

```javascript run
const wait = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function serve(guest) {
  const water = await wait(20, "hot water");
  const cup = await wait(10, "a cup");
  return `${guest} gets ${cup} with ${water}`;
}

console.log("before");
const text = await serve("Ada");
console.log(text);
console.log("after");
```

```output
before
Ada gets a cup with hot water
after
```

`await` pauses this function until the promise has its value, and then goes on with it. Only this function waits. Everything else in the program, clicks and timers included, carries on. A function with `await` in it must be marked `async`, and an `async` function always returns a promise. In a module you may also use `await` outside of any function, as in the last lines.

Here is what everybody forgets:

```javascript run
async function price(part) {
  return part === "fuse" ? 40 : 100;
}

const cents = price("fuse");
console.log(cents, cents + 5);
console.log((await price("fuse")) + 5);
```

```output
Promise { 40 } [object Promise]5
45
```

No error, only nonsense. When you see `[object Promise]` or `Promise { … }` where you expected a value, an `await` is missing.

### When it fails

With `await`, a rejected promise becomes an ordinary error, and `try` and `catch` work as you know them.

```javascript run
async function order(part) {
  if (part === "tube") throw new Error("not made since 1974");
  return `${part} ordered`;
}

for (const part of ["fuse", "tube"]) {
  try {
    console.log(await order(part));
  } catch (error) {
    console.log(part, "-", error.message);
  }
}
```

```output
fuse ordered
tube - not made since 1974
```

If nobody waits for the promise and nobody catches the error, Node prints the error and stops the program. A browser only writes a line in the console, and the visitor sees nothing happen. Wait for every promise you start, or give it a `.catch`.

### At the same time

Three parts have to be ordered, and each takes 50 milliseconds.

```javascript run
const wait = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
const order = (part) => wait(50, part.toUpperCase());
const parts = ["fuse", "bulb", "wire"];

let start = performance.now();
for (const part of parts) await order(part);
console.log("one by one:", performance.now() - start > 140);

start = performance.now();
const all = await Promise.all(parts.map(order));
console.log("together:", performance.now() - start < 140);
console.log(all);
```

```output
one by one: true
together: true
[ 'FUSE', 'BULB', 'WIRE' ]
```

The loop waits for the first before it starts the second. `map` starts all three at once and gives an array of promises, and `Promise.all` waits for the lot. The answers come back in the order of the parts, whichever was ready first.

If one of them fails, `Promise.all` fails at once, and you get none of the results. When you’d rather have what did work, use `Promise.allSettled`. It gives you one object for each promise, with a `status` and either a `value` or a `reason`.

`forEach` with an `async` function doesn’t wait for anything. Use `for … of` when things must happen one after another, and `Promise.all` with `map` when they needn’t.

### Practice

1. In which order do the letters appear?

   ```javascript
   async function f() {
     console.log("B");
     await null;
     console.log("D");
   }
   console.log("A");
   f();
   console.log("C");
   ```

2. Write `sleep(ms)`, and use it to print “tick” three times with 20 milliseconds in between.
3. This prints `Total: 0`. Repair it.

   ```javascript run
   const cost = async (part) => part.length * 10;
   let total = 0;
   ["fuse", "wire"].forEach(async (part) => {
     total += await cost(part);
   });
   console.log("Total:", total);
   ```

   ```output
   Total: 0
   ```

4. Write `retry(times, action)`, which calls an async `action` again when it fails, and gives up with the last error.
5. A page freezes for two seconds when it sorts 300,000 lines. The author puts `async` in front of the function. Does it help?

## Getting data with fetch

Nobody at the café knows by heart which fuse fits which radio. A server has the list. To ask it, you send a **request** and get a **response**.

So that this works without the internet, we make a small server first. It lives in the same program and answers questions about spare parts.

```javascript file=server.mjs
import http from "node:http";

const PARTS = [
  { id: 1, name: "fuse 2 A", cents: 40, stock: 12 },
  { id: 2, name: "fuse 5 A", cents: 45, stock: 0 },
  { id: 3, name: "red wire", cents: 90, stock: 7 },
];

function answer(response, status, data) {
  response.writeHead(status, { "content-type": "application/json" });
  response.end(JSON.stringify(data));
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost");
  if (request.method === "GET" && url.pathname === "/parts") {
    const word = url.searchParams.get("search") ?? "";
    return answer(response, 200,
      PARTS.filter((part) => part.name.includes(word)));
  }
  if (request.method === "POST" && url.pathname === "/orders") {
    let body = "";
    for await (const piece of request) body += piece;
    try {
      const { id, count } = JSON.parse(body);
      return answer(response, 201, { ordered: count, id });
    } catch {
      return answer(response, 400, { error: "send me JSON" });
    }
  }
  if (url.pathname === "/slow") return; // never answers
  answer(response, 404, { error: "no such page" });
});

export async function start() {
  await new Promise((ready) => server.listen(0, ready));
  return `http://localhost:${server.address().port}`;
}
export function stop() {
  server.closeAllConnections();
  server.close();
}
```

`createServer` gets a function that is called for every request. It looks at the method and the path and writes an answer. `new URL` takes an address apart, and `searchParams` holds what comes after the question mark. `listen(0)` lets the computer choose a free door, called a **port**. Each program below starts the server, asks its question and stops it again.

```javascript run
import { start, stop } from "./server.mjs";
const base = await start();

const response = await fetch(base + "/parts?search=fuse");
console.log(response.status, response.headers.get("content-type"));

const parts = await response.json();
for (const part of parts) {
  console.log(part.name, part.stock > 0 ? "in stock" : "sold out");
}
stop();
```

```output
200 application/json
fuse 2 A in stock
fuse 5 A sold out
```

`fetch` waits twice. The first `await` ends when the server begins to answer: you have the status and the headers. The body may still be on its way, so `response.json()` returns a promise as well. For plain text there is `response.text()`. You can read the body only once.

### The mistake in most examples

```javascript run
import { start, stop } from "./server.mjs";
const base = await start();

const response = await fetch(base + "/prats");
console.log(response.ok, response.status);
console.log(await response.json());
stop();
```

```output
false 404
{ error: 'no such page' }
```

The page doesn’t exist, and `fetch` didn’t complain. For `fetch`, any answer is a success, “not found” too. It fails only when there is no answer at all. You have to look at `response.ok`, which is true for the numbers from 200 to 299.

| Status | Means |
| --- | --- |
| 200, 201 | fine; fine, and something was made |
| 301, 302 | it has moved; `fetch` follows by itself |
| 400, 422 | your question makes no sense |
| 401, 403 | who are you?; you may not |
| 404 | not there |
| 429 | too many questions, wait a bit |
| 500, 503 | the server broke; it’s busy or down |

### A function you can use everywhere

Put the checks in one place. This is worth keeping.

```javascript file=api.mjs
export async function getJson(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      signal: AbortSignal.timeout(200), ...options });
  } catch (cause) {
    const slow = cause.name === "TimeoutError";
    throw new Error(slow ? "no answer in time" : "can't reach it",
      { cause });
  }
  if (!response.ok) {
    throw new Error(`the server said ${response.status}`);
  }
  return response.json();
}
```

```javascript run
import { start, stop } from "./server.mjs";
import { getJson } from "./api.mjs";
const base = await start();

const urls = [base + "/parts?search=wire", base + "/prats",
  base + "/slow", "http://localhost:1/"];
for (const url of urls) {
  try {
    console.log("ok:", await getJson(url));
  } catch (error) {
    console.log("failed:", error.message);
  }
}
stop();
```

```output
ok: [ { id: 3, name: 'red wire', cents: 90, stock: 7 } ]
failed: the server said 404
failed: no answer in time
failed: can't reach it
```

Four requests, four different endings. `fetch` has no time limit of its own that you’d want to rely on. `AbortSignal.timeout(200)` ends the request after 200 milliseconds. That’s short, because this server is in the same room. For the real internet take something like 8000.

### Send something

```javascript run
import { start, stop } from "./server.mjs";
import { getJson } from "./api.mjs";
const base = await start();

const done = await getJson(base + "/orders", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ id: 1, count: 10 }),
});
console.log(done);
stop();
```

```output
{ ordered: 10, id: 1 }
```

`GET` asks and `POST` sends. The body must be text, hence the `JSON.stringify`, and the header tells the server what kind of text it is. There are also `PUT` and `PATCH` for changing something and `DELETE` for removing it. What each one does is up to the server, so read its documentation.

### In a page

While you wait, tell people that you’re waiting. And have something to say if it fails. A page that loads data has four states: waiting, failed, empty, and filled.

```html run
<!doctype html>
<meta charset="utf-8">
<style>
  body { font: 16px/1.6 system-ui; margin: 20px; }
  td { padding: 2px 24px 2px 0; }
</style>
<h2>Parts</h2>
<p id="state" role="status">Loading…</p>
<table id="parts"></table>

<script type="module">
  const ADDRESS = "data:application/json," + encodeURIComponent(
    '[{"name":"fuse 2 A","stock":12},{"name":"red wire","stock":7}]');
  const state = document.querySelector("#state");

  async function load() {
    try {
      const response = await fetch(ADDRESS);
      if (!response.ok) throw new Error(`status ${response.status}`);
      const parts = await response.json();
      state.textContent = parts.length
        ? `${parts.length} kinds in stock` : "The shelf is empty.";
      for (const { name, stock } of parts) {
        const row = document.querySelector("#parts").insertRow();
        row.insertCell().textContent = name;
        row.insertCell().textContent = stock;
      }
    } catch (error) {
      state.textContent = "The list didn’t load. Try again later.";
      console.error(error);
    }
  }
  load();
</script>
```

An address that begins with `data:` carries its own answer, so this page works without a server. Put the address of a real one there and nothing else changes.

### Blocked by CORS

In a page, sooner or later, you’ll see a red message in the console with the word **CORS** in it. A page may send requests to its own server as it likes. To read answers from a different one, that server has to allow it, with a header called `Access-Control-Allow-Origin`. The rule protects people: without it, any page you visit could read your mail in the next tab.

You can’t switch this off from your page. Either the other server allows it, or your own server asks for you and passes the answer on. In Node there’s no such rule, because there is no visitor to protect.

### Keys

Many services want a key, so that they know who’s asking. A key in the script of a page is public, because everybody can open the developer tools and read it. Keep it on your server, and let the page ask your server. The film search at the end of this part has such a server.

On the server, the key comes from the surroundings of the program and not from the code:

```console
API_KEY=abc123 node server.js
```

In the program it’s `process.env.API_KEY`. That line works on a Mac and on Linux. On every system, Node can read a file with the line `API_KEY=abc123` in it: `node --env-file=.env server.js`. Keep that file out of Git.

### Practice

1. `const data = fetch(url).json()` gives `TypeError: fetch(...).json is not a function`. Why, and what’s the right line?
2. Load `/parts?search=fuse` and `/parts?search=wire` at the same time, and print how many parts there are together.
3. A search box sends a request for each letter. You type “ra” and then “radio”, and in the end the results for “ra” are on the screen. How can that happen? Name one way to prevent it.
4. Extend `getJson`, so that the error message contains what the server sent as `error`, if it sent anything.
5. What’s wrong with `fetch("https://example.com/search?q=" + word)` if somebody searches for `nuts & bolts`?

## Programs on your computer

Every session leaves a text file behind, typed by whoever had the desk. At the end of the year somebody wants to know what came in most often.

```text file=october.txt
lamp;20;yes
toaster;40;yes
radio;95;no

lamp;35;yes
```

```javascript run
import { readFile } from "node:fs/promises";

const text = await readFile("october.txt", "utf8");
const jobs = text.split("\n")
  .filter((line) => line.trim() !== "")
  .map((line) => {
    const [item, minutes, fixed] = line.trim().split(";");
    return { item, minutes: Number(minutes), fixed: fixed === "yes" };
  });

const fixed = jobs.filter((job) => job.fixed);
console.log(`${jobs.length} jobs, ${fixed.length} repaired`);
console.log(jobs[2]);
```

```output
4 jobs, 3 repaired
{ item: 'radio', minutes: 95, fixed: false }
```

`readFile` returns a promise, like `fetch`. The `"utf8"` says that the bytes are text. Leave it out and you get the raw bytes, a `Buffer`. The empty line in the middle would have become a job without a name, so `filter` throws such lines away. `trim` also removes the invisible `\r` that Windows puts at the end of each line.

Older code imports from `node:fs` and hands over a callback, or uses `readFileSync`, which stops everything until the file is there. In a small tool that’s fine. In a server, everybody else waits too.

### Write, and look around

```javascript run
import { appendFile, mkdir, readdir, readFile, writeFile }
  from "node:fs/promises";
import path from "node:path";

await mkdir("reports", { recursive: true });
const file = path.join("reports", "2026.json");
await writeFile(file, JSON.stringify({ jobs: 34, fixed: 21 }));
await appendFile(path.join("reports", "log.txt"), "report made\n");

console.log(await readdir("reports"));
console.log(JSON.parse(await readFile(file, "utf8")).fixed);

try {
  await readFile("november.txt", "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  console.log("No list for November yet.");
}
```

```output
[ '2026.json', 'log.txt' ]
21
No list for November yet.
```

`writeFile` replaces a file that’s already there, without asking. `appendFile` adds at the end. The code `ENOENT` means that there is no such file, and that’s the only problem we have an answer for. A disk that can’t be read should still stop the program.

A path such as `"reports"` starts from the folder you’re in when you type `node`, which need not be the folder of the program. For a file that belongs to the program, write `path.join(import.meta.dirname, "parts.json")`.

### Words after the name

```javascript run args="lamp --limit 30"
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { limit: { type: "string", default: "60" } },
});

const limit = Number(values.limit);
if (positionals.length !== 1 || Number.isNaN(limit)) {
  console.error("Use: node find.mjs <item> [--limit minutes]");
  process.exit(1);
}
console.log(`Looking for ${positionals[0]}, up to ${limit} minutes`);
```

```output
Looking for lamp, up to 30 minutes
```

The raw words are in `process.argv`, after the path of Node and the path of the program. `parseArgs` sorts them for you. `console.error` writes to a second channel, so that a message about a problem doesn’t end up in the file when somebody saves the output. `process.exit(1)` ends the program and tells the terminal that it failed. Zero means it went well.

### Practice

1. Print each kind of thing in `october.txt` with the number of times it came, most frequent first.
2. Two programs add to the same JSON file: each reads it, adds a job and writes it back. One of the jobs is lost now and then. How?
3. Your tool works in its own folder. Called from another one, it says `ENOENT`. What’s the cause, and what’s the cure?
4. What does `node find.mjs` do in the example when you leave out the item? What does the terminal learn from it?

## Tests and debugging

The fee is 5 euros, 2 for members, nothing under 16. You change the rule in January, and it works for you. Does it still work for a member of 15?

```javascript file=fee.mjs
export function fee(age, member = false) {
  if (!Number.isInteger(age) || age < 0) {
    throw new RangeError(`impossible age: ${age}`);
  }
  if (age <= 16) return 0;
  return member ? 2 : 5;
}
```

```javascript file=fee.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { fee } from "./fee.mjs";

test("grown-ups pay 5, members 2", () => {
  assert.equal(fee(40), 5);
  assert.equal(fee(40, true), 2);
});

test("free under 16, and not at 16", () => {
  assert.equal(fee(15), 0);
  assert.equal(fee(16), 5);
});

test("refuses nonsense", () => {
  assert.throws(() => fee(-1), RangeError);
  assert.throws(() => fee("40"), RangeError);
});
```

A **test** is a small program that calls your code and complains when the answer isn’t the expected one. `assert.equal` compares two simple values. For arrays and objects use `assert.deepEqual`, which looks at the contents. Node finds all files that end in `.test.mjs` or `.test.js` by itself:

```console
node --test
```

Its report contains running times, and they are different on every computer. So here we start the same tests from a program and print only what matters.

```javascript run
import { run } from "node:test";
import path from "node:path";

const tests = run({ files: [path.resolve("fee.test.mjs")] });
tests.on("test:pass", ({ name }) => console.log("pass ", name));
tests.on("test:fail", ({ name, details }) => {
  console.log("FAIL ", name);
  const { actual, expected } = details.error.cause;
  if (expected !== undefined) {
    console.log("      got", actual, "and expected", expected);
  }
});
tests.resume();
```

```output
pass  grown-ups pay 5, members 2
FAIL  free under 16, and not at 16
      got 0 and expected 5
pass  refuses nonsense
```

One test fails, and it’s right. `age <= 16` lets people of 16 in for free, and the rule says *under* 16. It should be `<`. Nobody would have noticed it on the page, except a few people of 16, and they wouldn’t have said a word.

Test the edges, since that’s where mistakes live: 15 and 16, the empty list, the value that makes no sense. And when somebody reports a bug, write a test that fails because of it before you repair it. The bug can then never come back unnoticed.

A function that takes values and returns a value is a pleasure to test. One that looks at the clock, reads a file and changes the page is not. Pull the thinking out into the first kind. If you need today’s date, take it as a parameter.

For an `async` function, make the test function `async` and `await` the result. For errors there is `await assert.rejects(…)`.

### Find it

A bug is a difference between what you believe and what is true. Don’t change things at random until it works. Do this instead.

1. **Make it happen again.** Write down the exact input. If you can’t repeat it, you can’t know that you’ve repaired it.
2. **Read the message**, and go to the first line in your own file.
3. **Cut it in half.** Print the value in the middle of the way. Is it still right there? Then the mistake is behind that point, otherwise before it.
4. **Change one thing** at a time.

`console.log` is a fine tool. It has relatives:

```javascript run
const jobs = [
  { item: "lamp", minutes: 20 },
  { item: "radio", minutes: 95 },
];

console.table(jobs);
const total = "20" + 95;
console.log({ total }, typeof total);
console.assert(total === 115, "the total is wrong");
```

```output
┌─────────┬─────────┬─────────┐
│ (index) │ item    │ minutes │
├─────────┼─────────┼─────────┤
│ 0       │ 'lamp'  │ 20      │
│ 1       │ 'radio' │ 95      │
└─────────┴─────────┴─────────┘
{ total: '2095' } string
Assertion failed: the total is wrong
```

Print with quotes and names, as in `{ total }`. A bare `2095` looks like a big number. With the quotes around it, you see at once that somebody glued.

In a browser, `console.log` shows a *live* object: when you open it later, you see its present content, and not what it was when the line ran. Print `structuredClone(job)` if that matters.

### Stop the program and look around

Write the word `debugger;` on a line of its own and reload the page with the developer tools open. The browser stops there. You see all variables, you can go on line by line, and you can try things in the console with the values of that moment. You can also click on a line number in the tab **Sources** (Firefox calls it Debugger) to stop there. For Node, open the file in Visual Studio Code, click to the left of a line number and press F5.

Two more tabs are worth knowing. **Network** lists every request with its status and its answer. **Elements**, or Inspector in Firefox, shows the tree as it is now and not as you wrote it.

### Practice

1. Write three tests for `share(cents, people)` from the chapter on numbers. One of them should check something that must *always* be true.
2. Why does `assert.equal([1], [1])` fail?
3. This test passes, and the function is broken. Why?

   ```javascript
   test("loads the parts", () => {
     loadParts().then((parts) => assert.equal(parts.length, 3));
   });
   ```

4. A total on your page is sometimes `NaN`, and only for some visitors. Write down the first four things you’d do, in order.

## Project: the repair board

You have the parts for something real: a board with three columns that shows what is waiting, what is on a table and what’s done. It runs in the browser and needs no server. It remembers everything on the device.

First the edges. A job has a name and a place in one of three columns. You can add one, move it one step on, and remove it. No accounts, no photos, no dragging with the mouse. Those are good ideas for later, and with all of them you’d never finish.

### Step 1: the rules, without a page

```javascript file=board.mjs
export const STEPS = ["waiting", "on a table", "done"];

export function add(jobs, item) {
  const name = item.trim();
  if (name === "") return jobs;
  const id = Math.max(0, ...jobs.map((job) => job.id)) + 1;
  return [...jobs, { id, item: name, step: 0 }];
}

export const move = (jobs, id) => jobs.map((job) =>
  job.id === id && job.step < STEPS.length - 1
    ? { ...job, step: job.step + 1 } : job);

export const remove = (jobs, id) => jobs.filter((job) => job.id !== id);

export function load(text) {
  try {
    return JSON.parse(text).filter((job) =>
      Number.isInteger(job.id) && typeof job.item === "string"
      && job.step in STEPS);
  } catch {
    return [];
  }
}
```

Each function takes the list and returns a new one, and none of them knows that there’s a page. `Math.max(0, …)` gives the first job the number 1. The `load` function turns whatever it finds into a list that the others can trust.

```javascript run
import assert from "node:assert/strict";
import { add, load, move, remove } from "./board.mjs";

let jobs = add(add([], "Radio"), "  Lamp ");
assert.deepEqual(jobs.map((job) => job.item), ["Radio", "Lamp"]);
assert.equal(add(jobs, "   "), jobs);

for (let i = 0; i < 5; i++) jobs = move(jobs, 1);
assert.equal(jobs[0].step, 2);
assert.equal(jobs[1].step, 0);

assert.deepEqual(load(JSON.stringify(jobs)), jobs);
assert.deepEqual(load(null), []);
assert.deepEqual(load('[{"id":1,"step":9}]'), []);
console.log(remove(jobs, 1));
```

```output
[ { id: 2, item: 'Lamp', step: 0 } ]
```

Every `assert` was quiet, so every rule holds. A job can be moved five times and stops at “done”. Nonsense in the storage gives an empty board.

### Step 2: the page

In your own folder, split this into `index.html`, `board.css`, `board.js` and `app.js`, and start it with `npx serve`. Here it is in one piece, so that you can see all of it at once. The rules from step 1 are in the middle, a bit shorter.

```html run
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Repair board</title>
<style>
  body { font: 15px/1.4 system-ui; margin: 16px; }
  h1 { font-size: 24px; margin: 0 0 10px; }
  input, button { font: inherit; padding: 5px 9px; }
  #board { display: grid; grid-template-columns: repeat(3, 1fr);
           gap: 10px; margin-top: 14px; }
  section { background: #e8e8e8; border-radius: 8px; padding: 8px; }
  h2 { font-size: 15px; margin: 0 0 6px; }
  article { background: #fff; border: 1px solid #999; padding: 8px;
            border-radius: 6px; margin-bottom: 8px; }
  article p { margin: 0 0 6px; overflow-wrap: anywhere; }
</style>
<h1>The Loose Screw</h1>
<form><input name="thing" aria-label="What is it?" maxlength="40"
  required> <button>Add</button></form>
<div id="board"></div>

<script type="module">
const STEPS = ["waiting", "on a table", "done"];
const KEY = "loose-screw.board";

const add = (jobs, item) => [...jobs, { item, step: 0,
  id: Math.max(0, ...jobs.map((job) => job.id)) + 1 }];
const move = (jobs, id) => jobs.map((job) =>
  job.id === id && job.step < 2 ? { ...job, step: job.step + 1 } : job);
const remove = (jobs, id) => jobs.filter((job) => job.id !== id);

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY))
      .filter((job) => job.id && job.item && job.step in STEPS);
  } catch { return []; }
}

function make(tag, text = "", data = {}) {
  const el = document.createElement(tag);
  el.textContent = text;
  Object.assign(el.dataset, data);
  return el;
}

function card(job) {
  const el = make("article", "", { id: job.id });
  el.append(make("p", job.item));
  el.append(job.step < 2 ? make("button", "Next", { action: "move" })
    : make("button", "Remove", { action: "remove" }));
  return el;
}

function change(next) {
  jobs = next;
  try { localStorage.setItem(KEY, JSON.stringify(jobs)); } catch {}
  board.replaceChildren(...STEPS.map((name, step) => {
    const mine = jobs.filter((job) => job.step === step);
    const column = make("section");
    column.append(make("h2", `${name} (${mine.length})`),
      ...mine.map(card));
    return column;
  }));
}

const board = document.querySelector("#board");
const form = document.querySelector("form");
let jobs = [];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = form.elements.thing.value.trim();
  if (item) change(add(jobs, item));
  form.reset();
});

board.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const id = Number(button.closest("article").dataset.id);
  change(button.dataset.action === "move"
    ? move(jobs, id) : remove(jobs, id));
});

change(load());

// a busy morning, for the picture
for (const item of ["Toaster", "Desk lamp", "Radio", "<b>Kettle</b>"]) {
  form.elements.thing.value = item;
  form.requestSubmit();
}
const press = (id) =>
  board.querySelector(`[data-id="${id}"] button`).click();
[1, 1, 2, 3].forEach(press);
</script>
</html>
```

It’s the longest program so far, and there is nothing new in it. Read it from the end. `change(load())` starts it. Two listeners wait for something to happen, one on the form and one on the board. Each works out a new list and gives it to `change`, which stores it and draws it. There is no other way for the list to change, so the screen, the storage and the variable always agree.

`make` is a helper that you could take to your next project. Look at the kettle: somebody typed HTML, and it stands there as text, because `make` uses `textContent`.

Delete the lines after the comment about the busy morning in your own copy, or you’ll get a kettle at every reload.

### Step 3: use it, then change it

Put it on a tablet for one afternoon and watch somebody else use it. Don’t explain anything. Write down each place where they hesitate. That list is worth more than your own ideas.

### Practice

1. Add a “Back” button for things that were moved too far. Which function do you write first, and which rule does it need?
2. The empty `catch {}` in `change` hides that nothing is saved. What would you show, and where?
3. When a card moves on, a person who uses the keyboard loses their place. Why? How do you put the focus back?
4. Two tablets should show the same board. What has to change, and what can stay?

## Project: film night

After closing time, the Loose Screw shows a film. There’s a shelf of 60 old ones, and nobody knows what’s on it. We build a search: a page in the browser, and behind it a small server in Node that knows the shelf. The titles are made up, so don’t go looking for them.

```json file=films.json
[
  { "title": "The Last Kettle", "year": 1961, "minutes": 94 },
  { "title": "Night Train to Lund", "year": 1948, "minutes": 81 },
  { "title": "Kettle Creek", "year": 1975, "minutes": 122 },
  { "title": "Señora Fusible", "year": 1983, "minutes": 103 }
]
```

### Step 1: the search

```javascript file=search.js
const plain = (text) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function search(films, words = "", longest = Infinity) {
  const wanted = plain(words).split(/\s+/).filter(Boolean);
  return films
    .filter((film) => film.minutes <= longest)
    .filter((film) =>
      wanted.every((word) => plain(film.title).includes(word)))
    .toSorted((a, b) => a.title.localeCompare(b.title));
}
```

```json file=package.json
{ "name": "film-night", "version": "1.0.0", "type": "module",
  "scripts": { "start": "node server.js", "test": "node --test" } }
```

```javascript run
import { readFile } from "node:fs/promises";
import { search } from "./search.js";

const films = JSON.parse(await readFile("films.json", "utf8"));
const titles = (...args) => search(films, ...args).map((f) => f.title);

console.log(titles("kettle"));
console.log(titles("KETTLE last"));
console.log(titles("senora"));
console.log(titles("", 100));
console.log(titles("spaceship"));
```

```output
[ 'Kettle Creek', 'The Last Kettle' ]
[ 'The Last Kettle' ]
[ 'Señora Fusible' ]
[ 'Night Train to Lund', 'The Last Kettle' ]
[]
```

`plain` removes the accents, so that a person without an ñ on their keyboard finds the señora. (`normalize("NFD")` splits a letter from its accent, and `\p{M}` matches the loose accents.) Every word must be in the title, in any order. `filter(Boolean)` drops the empty text that `split` leaves when nothing was typed.

### Step 2: the server

```javascript file=server.js
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { search } from "./search.js";

const here = (name) => path.join(import.meta.dirname, name);
const PAGES = { "/": ["index.html", "text/html; charset=utf-8"] };

function send(response, status, type, body) {
  response.writeHead(status, { "content-type": type });
  response.end(body);
}
const sendJson = (response, status, data) =>
  send(response, status, "application/json", JSON.stringify(data));

export async function createApp() {
  const films = JSON.parse(await readFile(here("films.json"), "utf8"));

  return http.createServer(async (request, response) => {
    try {
      const url = new URL(request.url, "http://localhost");
      if (url.pathname === "/api/films") {
        const limit = url.searchParams.get("longest");
        const longest = Number(limit || Infinity);
        if (Number.isNaN(longest)) {
          return sendJson(response, 400, { error: "not a number" });
        }
        const words = url.searchParams.get("search") ?? "";
        return sendJson(response, 200, search(films, words, longest));
      }
      const page = PAGES[url.pathname];
      if (!page) return sendJson(response, 404, { error: "not here" });
      send(response, 200, page[1], await readFile(here(page[0])));
    } catch (error) {
      console.error(error);
      sendJson(response, 500, { error: "our mistake" });
    }
  });
}

if (import.meta.filename === process.argv[1]) {
  const app = await createApp();
  app.listen(3000, () => console.log("http://localhost:3000"));
}
```

- `PAGES` is a list of what may be sent. A server that opens any file whose name comes in the address will one day send somebody your passwords.
- The visitor hears “our mistake”, and the details go to the log.
- The last lines start the server only when this file is the one you ran. The test imports the same file and starts it on a port of its own.

### Step 3: the page

```html run file=index.html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Film night</title>
<style>
  body { font: 16px/1.5 system-ui; margin: 20px; }
  input { font: inherit; padding: 6px; width: 60%; }
  li { padding: 5px 0; border-bottom: 1px solid #bbb; }
  ul { list-style: none; padding: 0; }
</style>
<h1>Film night</h1>
<label>Title <input type="search" id="words"></label>
<p id="state" role="status">Type a word.</p>
<ul id="films"></ul>

<script type="module">
  const find = (selector) => document.querySelector(selector);
  let latest = 0;
  let timer;

  function show(films) {
    find("#state").textContent = films.length
      ? `${films.length} on the shelf` : "Nothing like that.";
    find("#films").replaceChildren(...films.map((film) => {
      const li = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = film.title;
      li.append(title, ` ${film.year}, ${film.minutes} minutes`);
      return li;
    }));
  }

  async function load(words) {
    const mine = ++latest;
    try {
      const response = await fetch(
        "/api/films?" + new URLSearchParams({ search: words }));
      if (!response.ok) throw new Error(`status ${response.status}`);
      const films = await response.json();
      if (mine === latest) show(films);
    } catch (error) {
      console.error(error);
      find("#state").textContent = "The shelf doesn’t answer.";
    }
  }

  find("#words").addEventListener("input", (event) => {
    clearTimeout(timer);
    timer = setTimeout(() => load(event.target.value), 250);
  });

  // only for the picture in this book: there is no server behind it
  if (location.protocol === "about:") {
    find("#words").value = "kettle";
    show([{ title: "Kettle Creek", year: 1975, minutes: 122 },
      { title: "The Last Kettle", year: 1961, minutes: 94 }]);
  }
</script>
</html>
```

Two problems with quick typing are solved here. The timer waits until there’s a pause of a quarter of a second. And each request takes a number: an answer that comes back when a newer question has been asked is thrown away.

### Step 4: ask it for real

```javascript run
import { createApp } from "./server.js";

const app = await createApp();
await new Promise((ready) => app.listen(0, ready));
const base = `http://localhost:${app.address().port}`;

for (const address of ["/api/films?search=kettle&longest=100",
  "/api/films?longest=soon", "/films.json", "/"]) {
  const response = await fetch(base + address);
  const text = await response.text();
  console.log(response.status, address);
  console.log("   ", text.slice(0, 60).split("\n")[0]);
}
app.close();
app.closeAllConnections();
```

```output
200 /api/films?search=kettle&longest=100
    [{"title":"The Last Kettle","year":1961,"minutes":94}]
400 /api/films?longest=soon
    {"error":"not a number"}
404 /films.json
    {"error":"not here"}
200 /
    <!doctype html>
```

The whole way is tested here, from the address to the answer: a search, a bad number, a file that nobody may have, and the page. Turn each of the four into a `test` with an `assert`, and `npm test` will watch over them.

Now type `npm start` and open `http://localhost:3000`. Your phone can open it too, if it’s in the same wireless network: use the address of your computer in place of `localhost`. When you want it on the internet, you need a host that runs Node programs, and it will tell the server which port to use, mostly in `process.env.PORT`.

### Practice

1. Add a box for the longest film people want to sit through. What changes on the server?
2. Somebody opens `/api/films` without `search`. What comes back, and is that what you want with 60,000 films?
3. Swap your own shelf for a real film service that wants a key. Which file changes, and where does the key live?
4. Write the test for `/films.json` with `node:test`. Why is it worth having?

## Quick reference

### Values

| Write | Get |
| --- | --- |
| `Number("2.5")`, `parseInt("40 min", 10)` | 2.5, 40 |
| `(2.567).toFixed(2)` | the text `"2.57"` |
| `Math.floor(x)`, `Math.round(x)`, `7 % 2` | down, nearest, 1 |
| `a ?? b` | `b` if `a` is null or undefined |
| `a?.b` | undefined if there is no `a` |
| `test ? a : b` | one of two values |
| `Number.isNaN(x)` | is it `NaN`? |
| counts as no | `false 0 "" null undefined NaN` |

### Arrays, objects, text

| Write | Get |
| --- | --- |
| `a.map(f)`, `a.filter(f)`, `a.find(f)` | all changed, some, the first |
| `a.reduce((sum, x) => sum + x, 0)` | the total |
| `a.toSorted((x, y) => x - y)` | sorted numbers, in a copy |
| `a.at(-1)`, `a.slice(1, 3)`, `a.includes(x)` | last, a part, is it there |
| `[...new Set(a)]` | without doubles |
| `{ ...o, n: 2 }` | a copy with a change |
| `Object.entries(o)` | pairs of name and value |
| `s.trim()`, `s.split(",")`, `s.replaceAll(x, y)` | a new text, an array, a new text |

### Shapes

```javascript
for (const item of items) { }
for (const [key, value] of Object.entries(table)) { }
for (let i = 0; i < 10; i++) { }

const f = (a, b = 1, ...rest) => a + b;
const { name, table = 1 } = job;

try { } catch (error) { } finally { }
class Tool extends Thing { #secret = 0; constructor() { super(); } }

import { show } from "./money.js";
export function show() { }
```

### The page

| Write | Does |
| --- | --- |
| `document.querySelector("#id")` | finds one, or `null` |
| `el.textContent = text` | safe for text from people |
| `el.classList.toggle("on", yes)` | adds or takes away a class |
| `el.append(x)`, `el.replaceChildren(...xs)` | adds, replaces all |
| `el.addEventListener("click", f)` | calls `f` later, no brackets |
| `event.preventDefault()` | stops the browser’s own action |
| `Object.fromEntries(new FormData(form))` | the fields as an object |
| `localStorage.setItem(k, JSON.stringify(v))` | remembers on this device |

### Waiting, and Node

| Write | Does |
| --- | --- |
| `await Promise.all(items.map(work))` | all at once |
| `const r = await fetch(url)` | then check `r.ok` |
| `await r.json()` | reads the answer |
| `setTimeout(f, 1000)` | after a second, at the earliest |
| `await readFile("a.txt", "utf8")` | from `node:fs/promises` |
| `node --test`, `node --watch a.js` | runs tests; restarts on changes |
| `npm install`, `npm test` | gets packages, runs the tests |

## Answers

### Your first program

1. It shows `2 + 2 = 4`. The quotes protect the first part from being worked out. The second part has none, so JavaScript adds.
2. `Console` has a capital letter, and JavaScript only knows `console`. The first text has no closing quote. The second line has no closing round bracket. Node reports the quote before anything else, because it can’t even tell where the text stops.
3. Only the text in the last line changes: `` `Repaired: ${21} of 34` `` works, and so does plain text without `${}`. The heading is ordinary HTML between `<h1>` and `</h1>`, and the script has nothing to do with it.
4. The console says something like `Cannot set properties of null (setting 'textContent')`. When the script runs, the browser hasn’t read as far as the paragraph. The search finds nothing, which JavaScript calls `null`, and `null` has no text that could be replaced.

### Values and names

1. `8 5`. The line `let b = a` copies the value that `a` has at that moment. Afterwards the two names have nothing to do with each other.
2. Both values are strings, so `+` glues them. Turn each one into a number, and don’t wait until after the plus, when it’s too late.

   ```javascript run
   const first = "5";
   const second = "2.50";
   console.log((Number(first) + Number(second)).toFixed(2));
   ```

   ```output
   7.50
   ```

3. Dividing by 60 gives the hours with a fraction. Cut that off for the hours, and take the remainder for the minutes.

   ```javascript run
   const total = 135;
   const hours = Math.floor(total / 60);
   const minutes = total % 60;
   console.log(`${hours} h ${minutes} min`);
   ```

   ```output
   2 h 15 min
   ```

4. It prints `10`. From the left, `1 + "1"` has a string in it, so it is glued to `"11"`. Then comes a minus, which only works with numbers, so `"11"` turns into 11, and 11 − 1 is 10. Two conversions in one short line, in opposite directions.
5. Print all three right after they are converted, with their names: `console.log({ a, b, c })`. One of them will be `NaN`. Then print the text it was made from, because that shows what the visitor typed. Looking at the total can’t help you, since `NaN` looks the same whoever caused it.

### Making choices

1. `one`, `three` and `four`. The text `"false"` isn’t empty, so it’s a yes, and so is a text with only a space in it. `null ?? "x"` gives `"x"`. Only 0 is a no.
2. JavaScript reads two questions here: is the item a lamp, or is `"radio"` truthy? A text with letters in it always is. The comparison has to be written twice:

   ```javascript run
   const item = "bicycle";
   if (item === "lamp" || item === "radio") {
     console.log("Come in");
   } else {
     console.log("Not today");
   }
   ```

   ```output
   Not today
   ```

3. `||` takes the right side whenever the left one is falsy, and 0 is falsy. So the only person with a free repair pays 5. Use `agreed ?? 5`.
4. Seven months share one answer and four share another.

   ```javascript run
   const month = 9;
   switch (month) {
     case 2:
       console.log(28);
       break;
     case 4: case 6: case 9: case 11:
       console.log(30);
       break;
     default:
       console.log(31);
   }
   ```

   ```output
   30
   ```

   This version also says 31 for month 13. Before you use it for real, check that the month lies between 1 and 12.

### Doing things again

1. Three lines, and the last is `2 1`. The inner loop runs `a` times: not at all, then once, then twice.
2. You don’t know the number of rounds, so this is work for `while`.

   ```javascript run
   let euros = 37;
   let months = 0;
   while (euros < 100) {
     euros += 8 - 3;
     months++;
   }
   console.log(months, "months,", euros, "euros");
   ```

   ```output
   13 months, 102 euros
   ```

3. Ask the question about both first. If the multiples of 3 came first, 15 would be caught there and never reach the other question.

   ```javascript run
   let line = "";
   for (let n = 1; n <= 20; n++) {
     if (n % 15 === 0) {
       line += "lamp radio, ";
     } else if (n % 3 === 0) {
       line += "lamp, ";
     } else if (n % 5 === 0) {
       line += "radio, ";
     } else {
       line += n + ", ";
     }
     if (n % 5 === 0) {
       console.log(line);
       line = "";
     }
   }
   ```

   ```output
   1, 2, lamp, 4, radio,
   lamp, 7, 8, lamp, radio,
   11, lamp, 13, 14, lamp radio,
   16, 17, lamp, 19, radio,
   ```

   A number that can be divided by 3 and by 5 can be divided by 15. The second `if` is there to keep the lines short.

4. `n` goes 0, 3, 6, 9, 12 and jumps over 10. `n !== 10` stays true for ever. Write `n < 10`, which also stops when the number overshoots.

### Arrays

1. Both hold `[1, 2, 3]`. `sort` changes the array and hands back the same array, so `a` and `b` are two names for one thing. With `toSorted`, `a` would still be `[3, 1, 2]`.
2. Two things move at the same time. In each round `i` goes up and `queue.length` goes down, and they meet in the middle after two rounds. Ask about the queue itself: `while (queue.length > 0)`.
3. Walk from the last number down to 0.

   ```javascript run
   const items = ["lamp", "iron", "radio"];
   const turned = [];
   for (let i = items.length - 1; i >= 0; i--) {
     turned.push(items[i]);
   }
   console.log(turned);
   ```

   ```output
   [ 'radio', 'iron', 'lamp' ]
   ```

   The first number is `length - 1` and the loop goes on while `i >= 0`. Get either end wrong and you see an `undefined` or miss an item.

4. The two arrays belong together by position, so you need the number.

   ```javascript run
   const names = ["Ada", "Ben", "Cleo"];
   const paid = [true, false, true];
   for (const [i, name] of names.entries()) {
     if (!paid[i]) console.log(name);
   }
   ```

   ```output
   Ben
   ```

   Two arrays that must stay in step are fragile. One array of objects, each with a name and a payment, can’t get out of order.

### Work on whole arrays

1. `map` gives `[false, true, true]`, one answer for each value. `filter` gives `[2, 3]`, the values that got a yes. The function is the same, and the method decides what the answers are used for.
2. The sum divided by the number of values. With an empty array that is 0 / 0, which is `NaN`, and a report that says `NaN` looks broken. There is no average of nothing, so say that.

   ```javascript run
   function average(numbers) {
     if (numbers.length === 0) return null;
     return numbers.reduce((a, b) => a + b, 0) / numbers.length;
   }
   console.log(average([20, 40, 95]).toFixed(1), average([]));
   ```

   ```output
   51.7 null
   ```

3. The arrow function has curly brackets and no `return`. Either write `return name.toUpperCase();`, or take the brackets and the semicolon away.
4. First choose, then sort, then keep only the names. If you did the `map` first, the minutes would be gone when you want to sort by them.

   ```javascript run
   const jobs = [
     { item: "lamp", minutes: 20, fixed: true },
     { item: "radio", minutes: 95, fixed: false },
     { item: "clock", minutes: 60, fixed: false },
   ];
   console.log(jobs.filter((job) => !job.fixed)
     .toSorted((a, b) => a.minutes - b.minutes)
     .map((job) => job.item)
     .join(", "));
   ```

   ```output
   clock, radio
   ```

### Objects

1. `2 1 true false`. `b` is a second name for the object in `a`, so changing `b.n` changes `a.n`. `c` is a copy that was made before the change.
2. Turn it into pairs, keep the low ones, and take the first half of each pair.

   ```javascript run
   const stock = { fuse: 12, bulb: 0, wire: 7 };
   const low = Object.entries(stock)
     .filter(([, count]) => count < 10)
     .map(([part]) => part);
   console.log(low);
   ```

   ```output
   [ 'bulb', 'wire' ]
   ```

   The empty place before the comma skips a value that isn’t needed.

3. Ben has no `contact`, and you can’t read `phone` from `undefined`. Write `p.contact?.phone ?? "no phone"`. A second question mark, after `phone`, would do nothing useful, because nothing is read from the phone.
4. Copy both levels. The inner spread has to be written out, because the outer one copies only the top.

   ```javascript run
   const job = { item: "radio", owner: { name: "Ada", phone: "12" } };
   const changed = { ...job, owner: { ...job.owner, phone: "99" } };
   console.log(changed.owner, job.owner);
   ```

   ```output
   { name: 'Ada', phone: '99' } { name: 'Ada', phone: '12' }
   ```

### Functions and closures

1. `clock 7`. Both functions get a copy of what the variable holds. For an object, that is the way to the object, so `rename` changes the real thing. For a number it is the number, and `reset` puts 0 into its own `n`, which nobody ever looks at.
2. The minutes need a zero in front when there is only one digit.

   ```javascript run
   function clock(minutes) {
     const rest = String(minutes % 60).padStart(2, "0");
     return `${Math.floor(minutes / 60)}:${rest}`;
   }
   console.log(clock(95), clock(125), clock(7));
   ```

   ```output
   1:35 2:05 0:07
   ```

3. JavaScript adds a semicolon after a lone `return` at the end of a line, so the function returns nothing and the line below is never reached. Put the opening bracket on the same line as `return`. Leaving out semicolons is allowed in most other places. It also hurts when the next line starts with `(` or `[`, because JavaScript then joins the two lines.
4. Each call of `countdown` makes its own `n`, so two countdowns can run side by side.

   ```javascript run
   function countdown(from) {
     let n = from;
     return () => {
       if (n > 0) n--;
       return n;
     };
   }
   const next = countdown(2);
   console.log(next(), next(), next());
   ```

   ```output
   1 0 0
   ```

5. `list` is made once, outside the function. Both calls add to it and return the same array. Move `const list = [];` into the function, and every call makes a new one.
6. The check and the change are both inside, so nobody can do one without the other.

   ```javascript run
   function makeJar() {
     let cents = 0;
     return {
       put(amount) { if (amount > 0) cents += amount; },
       take(amount) {
         if (amount <= 0 || amount > cents) return false;
         cents -= amount;
         return true;
       },
       total: () => cents,
     };
   }
   const jar = makeJar();
   jar.put(500);
   console.log(jar.take(700), jar.take(200), jar.total());
   ```

   ```output
   false true 300
   ```

   `amount <= 0` matters. Without it, taking -100 would put money in.

### Text and regular expressions

1. The round brackets are missing, so the method was never called and you see the function itself. The second one shows `lamp`. The call did make `"LAMP"`, but nobody kept it, and `s` can’t change.
2. The hours come in two kinds: up to 19 with an optional first digit, and 20 to 23.

   ```javascript run
   const time = /^([01]?\d|2[0-3]):[0-5]\d$/;
   for (const t of ["9:05", "09:05", "23:59", "24:00", "9:5"]) {
     console.log(t, time.test(t));
   }
   ```

   ```output
   9:05 true
   09:05 true
   23:59 true
   24:00 false
   9:5 false
   ```

   The round brackets around the hours are needed. Without them the `|` would split the whole pattern in two.

3. Make everything small, then collect the words with a pattern. Splitting at the spaces would keep the comma on `lamp,`.

   ```javascript run
   const text = "The lamp, the LAMP and the radio.";
   const counts = new Map();
   for (const word of text.toLowerCase().match(/\p{L}+/gu) ?? []) {
     counts.set(word, (counts.get(word) ?? 0) + 1);
   }
   console.log(counts);
   ```

   ```output
   Map(4) { 'the' => 3, 'lamp' => 2, 'and' => 1, 'radio' => 1 }
   ```

   The `?? []` is for a text without any words, where `match` gives `null` and the loop would stop with an error.

4. The short pattern asks for something, an at sign, and something. The long one tries to know every address in the world, and you can’t read it, so you’ll never find out which real addresses it refuses. Only a message to that address proves that it works.

### Numbers, money and dates

1. `11.905`. `toFixed` gave the text `"11.90"`, and plus glued the 5 to it. The result even looks like an amount. Calculate first and call `toFixed` once, at the very end.
2. The same name can come up twice. Take each winner out of the hat before you draw again. This version checks itself, because the names are different every time.

   ```javascript run
   function draw(names, count) {
     const hat = [...names];
     const winners = [];
     while (winners.length < count && hat.length > 0) {
       const i = Math.floor(Math.random() * hat.length);
       winners.push(...hat.splice(i, 1));
     }
     return winners;
   }
   const winners = draw(["Ada", "Ben", "Cleo", "Dan"], 3);
   console.log(winners.length, new Set(winners).size);
   ```

   ```output
   3 3
   ```

   Asking about `hat.length` too keeps the loop from running for ever when there are fewer names than prizes.

3. Day 0 is the day before the first. So ask for day 0 of the *next* month, whose number in JavaScript is the ordinary number of this one.

   ```javascript run
   const lastDayOf = (year, month) =>
     new Date(Date.UTC(year, month, 0)).getUTCDate();
   console.log(lastDayOf(2027, 2), lastDayOf(2028, 2), lastDayOf(2027, 4));
   ```

   ```output
   28 29 30
   ```

4. Make a date and see whether the same text comes out again. The 30th of February comes back as the 2nd of March.

   ```javascript run
   function isRealDay(text) {
     const date = new Date(text + "T00:00:00Z");
     if (Number.isNaN(date.getTime())) return false;
     return date.toISOString().slice(0, 10) === text;
   }
   for (const t of ["2027-02-28", "2027-02-30", "soon"]) {
     console.log(t, isRealDay(t));
   }
   ```

   ```output
   2027-02-28 true
   2027-02-30 false
   soon false
   ```

   The question about `NaN` has to come first, because `toISOString` throws an error for an invalid date.

5. Sorted as text, `2027-03-13` is also sorted by time. And nobody has to wonder whether `04/03` is in April or in March, which depends on the country of the reader.

### When things go wrong

1. `a`, `c`, `b`. The function has decided to return `"b"`, but before it leaves, `finally` runs. Only then does `console.log` outside get the value.
2. Check the text before you convert it, since afterwards the empty one can’t be told from a real 0.

   ```javascript run
   function readMinutes(text) {
     if (text.trim() === "") throw new Error("the sheet is empty");
     const minutes = Number(text);
     if (Number.isNaN(minutes)) throw new Error(`"${text}": no number`);
     if (minutes < 0) throw new Error("minutes can't be negative");
     return minutes;
   }
   for (const text of ["", "-5", "x", "0"]) {
     try {
       console.log("ok", readMinutes(text));
     } catch (error) {
       console.log(error.message);
     }
   }
   ```

   ```output
   the sheet is empty
   minutes can't be negative
   "x": no number
   ok 0
   ```

3. Tell the visitor what didn’t happen and what they can do: “Your sheet wasn’t saved. Please try again in a minute.” The programmer needs the whole error with its stack, so also write `console.error(error)`, or send it to a log. Don’t show the stack to the visitor. It helps nobody there, and it tells strangers how your program is built.
4. You may throw any value. But a string has no `stack`, so nobody can see where it came from, and `error.message` is `undefined` for whoever catches it. Always throw an `Error`.

### Modules and npm

1. An error before anything runs: the module `does not provide an export named 'CENTS'`. A name without `export` can’t be seen from outside, even if you know it’s there. That lets you rename or remove it later without asking anybody.
2. Put `export` in front of the function, and import it with its path.

   ```javascript file=sheets.mjs
   export function readMinutes(text) {
     const minutes = Number(text);
     if (Number.isNaN(minutes)) throw new Error(`"${text}": no number`);
     return minutes;
   }
   ```

   ```javascript run
   import { readMinutes } from "./sheets.mjs";
   console.log(readMinutes("40") + readMinutes("25"));
   ```

   ```output
   65
   ```

   Nothing else in the function has to change, because it takes everything it needs as a parameter.

3. `npm install` in the project folder, without a name. npm reads `package.json` for what is needed and `package-lock.json` for the exact versions. Then look at `scripts` in `package.json` to see how the project is started and tested.
4. To leave out `node_modules`. The folder can be made again from the two JSON files with one command. It may even contain parts that were made for his kind of computer and don’t run on yours.

### Classes and prototypes

1. The number gets its zero when it’s shown. Inside, it stays a number, so you can still count with it.

   ```javascript run
   class Ticket {
     constructor(letter, number) {
       this.letter = letter;
       this.number = number;
     }
     text() {
       return this.letter + String(this.number).padStart(2, "0");
     }
   }
   console.log(new Ticket("A", 7).text(), new Ticket("B", 12).text());
   ```

   ```output
   A07 B12
   ```

2. `a y`. It’s the same function both times. `this` is decided by the call, and what stands before the dot is `x` in one case and `y` in the other.
3. If the getter returned the real array, anybody could write `iron.history.push("me")` and change the private data through the back door.

   ```javascript run
   class Tool {
     #history = [];
     constructor(name) { this.name = name; }
     lend(person) { this.#history.push(person); }
     get history() { return [...this.#history]; }
   }
   const iron = new Tool("iron");
   iron.lend("Ada");
   iron.history.push("me");
   console.log(iron.history);
   ```

   ```output
   [ 'Ada' ]
   ```

4. Make the property private and let people read it through a getter. With a getter and no setter, writing to `holder` is an error inside a module.

   ```javascript run
   class Tool {
     #holder = null;
     get holder() { return this.#holder; }
     lend(person) {
       if (this.#holder) throw new Error("already lent");
       this.#holder = person;
     }
   }
   const iron = new Tool();
   iron.lend("Marguerite");
   try {
     iron.holder = "Idris";
   } catch (error) {
     console.log(error.name, "- still with", iron.holder);
   }
   ```

   ```output
   TypeError - still with Marguerite
   ```

### The page as a tree

1. The `#`. Without it the browser looks for an element called `<queue>`, finds none and hands back `null`. The rules are those of CSS: `#` for an id, a dot for a class, nothing for the name of an element.
2. `insertRow` and `insertCell` save you some calls to `createElement`.

   ```html run
   <!doctype html>
   <meta charset="utf-8">
   <style>td, th { border: 1px solid; padding: 4px 14px; }</style>
   <table><tr><th>Number</th><th>Square</th></tr></table>
   <script type="module">
     const table = document.querySelector("table");
     for (let n = 1; n <= 5; n++) {
       const row = table.insertRow();
       row.insertCell().textContent = n;
       row.insertCell().textContent = n * n;
     }
   </script>
   ```

3. Reading `offsetHeight`. To tell you the height, the browser must work out the whole layout, and after each `append` the last answer is out of date. So it does 500 layouts. Make all the lines first, put them in with one `append(...lines)`, and measure once at the end.
4. Do it at the start of `draw`, and leave with `return`, so that the rest of the function can count on having something to show.

   ```javascript
   const list = document.querySelector("#list");
   if (jobs.length === 0) {
     list.replaceChildren("Nothing to do. Have a coffee.");
     document.querySelector("#sum").textContent = "";
     return;
   }
   ```

   Don’t forget the sum. An old “2 still to do” under an empty list is the kind of mistake that drawing everything was meant to prevent.

### Events

1. `save()` with brackets runs at once, while the line is being read. What gets registered is its result, probably `undefined`. Without the brackets you hand over the function itself.
2. Keep the number in a variable and the rule in one place. If each button had its own check, you’d forget one.

   ```html run
   <!doctype html>
   <meta charset="utf-8">
   <style>body { font: 24px system-ui; margin: 16px; }
   button { font: inherit; width: 50px; }</style>
   <button id="minus">−</button> <output>0</output>
   <button id="plus">+</button>
   <script type="module">
     const find = (selector) => document.querySelector(selector);
     let n = 0;
     function change(by) {
       n = Math.max(0, n + by);
       find("output").textContent = n;
     }
     find("#minus").addEventListener("click", () => change(-1));
     find("#plus").addEventListener("click", () => change(1));
     for (const id of ["plus", "minus", "minus", "plus", "plus"]) {
       find("#" + id).click();
     }
   </script>
   ```

   Five clicks: up, down, down (refused), up, up. That makes 2.

3. Give each button a `data-action`, and ask for it in the one listener.

   ```javascript
   const button = event.target.closest("button");
   if (!button) return;
   const line = button.closest("li");
   if (button.dataset.action === "remove") line.remove();
   if (button.dataset.action === "done") line.classList.toggle("done");
   ```

   Looking at the text of the button would work until somebody translates the page.

4. Each `draw` adds one more listener to the same button, and all of them are called. Add listeners once, outside `draw`, on an element that stays. With delegation on the list you never need to add another.

### Forms, and remembering

1. The field has no `name`. An `id` is for finding the element and for its label. `FormData`, and the browser when it sends a form, use only `name`.
2. Collect the messages in an array, so that nobody has to try five times to learn five rules.

   ```javascript run
   function check(password) {
     const problems = [];
     if (password.length < 12) {
       problems.push(`${12 - password.length} characters short`);
     }
     if (password.toLowerCase().includes("password")) {
       problems.push("contains the word “password”");
     }
     return problems;
   }
   console.log(check("Password1"));
   console.log(check("three lamps and a kettle"));
   ```

   ```output
   [ '3 characters short', 'contains the word “password”' ]
   []
   ```

3. Build the bold element and put the word in as text. `append` takes strings and elements in one call.

   ```javascript
   const bold = document.createElement("b");
   bold.textContent = word;
   result.replaceChildren("Nothing found for ", bold);
   ```

4. “Your page isn’t the only thing that can talk to your server. Anyone can send a request with a small program, and then no form was involved. Keep the checks in the page, because they save people time, and do them again on the server.”
5. The text `"false"`. Any text that isn’t empty is truthy, so the `if` always says yes, also when `false` was saved. Compare with a text, `=== "true"`, or go through JSON, which gives you a real `false` back.
6. Their jobs have no `table`, and somewhere the page will show `undefined`. Fill the gap while loading: `found.map((job) => ({ table: 1, ...job }))`. The spread comes second, so a job that has a table keeps it.

### Waiting

1. `A B C D`. An `async` function runs like any other until its first `await`. There it steps aside, even for `null`, and the code after the call goes on. `D` has to wait until the running code is finished.
2. The function returns a promise, and the loop waits for it in each round.

   ```javascript run
   const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
   for (let i = 0; i < 3; i++) {
     console.log("tick");
     await sleep(20);
   }
   ```

   ```output
   tick
   tick
   tick
   ```

3. `forEach` starts the functions and ignores the promises they return, so the last line runs before anything has been added. A `for … of` loop with `await` waits. `Promise.all` is shorter here.

   ```javascript run
   const cost = async (part) => part.length * 10;
   const costs = await Promise.all(["fuse", "wire"].map(cost));
   console.log("Total:", costs.reduce((a, b) => a + b, 0));
   ```

   ```output
   Total: 80
   ```

4. The `return` leaves the loop at the first success. The `await` in front of `action()` matters: without it the promise would leave the function before it failed, and `catch` would never see the error.

   ```javascript run
   async function retry(times, action) {
     let last;
     for (let i = 1; i <= times; i++) {
       try {
         return await action();
       } catch (error) {
         last = error;
       }
     }
     throw last;
   }
   let calls = 0;
   console.log(await retry(3, async () => {
     calls++;
     if (calls < 3) throw new Error("busy");
     return `worked at try ${calls}`;
   }));
   ```

   ```output
   worked at try 3
   ```

5. No. `async` doesn’t make anything run somewhere else. The sorting is still one long piece of work, and while it lasts, no click is answered. Show fewer lines, let the server sort, or move the work to a worker.

### Getting data with fetch

1. `fetch(url)` gives a promise, and a promise has no `json`. Wait first, then read: `const data = await (await fetch(url)).json();`. Two lines are easier to read, and leave room to check `response.ok`.
2. Neither request needs the answer of the other, so start both and wait once. Inside the program with the server: `const lists = await Promise.all(["fuse", "wire"].map((w) => getJson(base + "/parts?search=" + w)));` and then `lists.flat().length`, which is 3. `flat` makes one array out of the two.
3. Answers don’t have to arrive in the order of the questions. The one for “ra” took longer and came last. Give each request a number and ignore an answer that isn’t the newest, as the film project does, or cancel the old request with an `AbortController`.
4. Try to read the body, and don’t rely on it. A server that has broken down often sends a page of HTML.

   ```javascript
   if (!response.ok) {
     const body = await response.json().catch(() => ({}));
     throw new Error(body.error ?? `the server said ${response.status}`);
   }
   ```

5. The `&` starts the next parameter, so the server sees a search for `nuts ` and a strange second one called ` bolts`. Let `new URLSearchParams({ q: word })` write that part, or use `encodeURIComponent(word)`.

### Programs on your computer

1. Count with a `Map`, turn it into pairs, sort by the second value.

   ```text file=october.txt
   lamp;20;yes
   toaster;40;yes
   radio;95;no

   lamp;35;yes
   ```

   ```javascript run
   import { readFile } from "node:fs/promises";
   const counts = new Map();
   const text = await readFile("october.txt", "utf8");
   for (const line of text.split("\n")) {
     const item = line.split(";")[0].trim();
     if (item) counts.set(item, (counts.get(item) ?? 0) + 1);
   }
   const sorted = [...counts].toSorted((a, b) => b[1] - a[1]);
   for (const [item, n] of sorted) console.log(n, item);
   ```

   ```output
   2 lamp
   1 toaster
   1 radio
   ```

2. Both read the old list. The first adds its job and writes. The second, which never saw that job, writes *its* list over it. Reading and writing back are two steps, and something came in between. A database does this as one step. With files, add lines with `appendFile` and never rewrite.
3. The path starts from the folder where the command was typed. Build it from the place of the program with `path.join(import.meta.dirname, "parts.json")`. A file that the *user* names is different: that one should start from the user’s folder.
4. `positionals` is empty, so it prints how to use it and ends with exit code 1. A script that calls the tool can see from the code that it failed, without understanding the sentence.

### Tests and debugging

1. The sum of the parts must be the amount, for any numbers. Such a rule catches mistakes that you didn’t think of.

   ```javascript run
   import assert from "node:assert/strict";
   function share(cents, people) {
     const each = Math.floor(cents / people);
     const rest = cents % people;
     return Array.from({ length: people },
       (_, i) => each + (i < rest ? 1 : 0));
   }
   assert.deepEqual(share(1000, 3), [334, 333, 333]);
   assert.deepEqual(share(2, 3), [1, 1, 0]);
   for (let cents = 0; cents < 500; cents++) {
     const sum = share(cents, 7).reduce((a, b) => a + b, 0);
     assert.equal(sum, cents);
   }
   console.log("all good");
   ```

   ```output
   all good
   ```

2. `equal` asks whether it’s the same array, as `===` does, and there are two. `deepEqual` compares what is inside.
3. The test function returns before the promise is ready, so as far as Node can tell, nothing went wrong in it. Write `async () => { const parts = await loadParts(); … }`. A test you’ve never seen fail proves little, so break the function once on purpose and watch.
4. Ask one of them for the exact input. Try that input yourself until you see the `NaN` too. Print each value right after it’s been turned into a number, with its name. When you’ve found the one, write a test with that input, and only then repair it. A good first suspect is a comma where you expected a point.

### Project: the repair board

1. Write `back(jobs, id)` next to `move`, with a test. It needs the rule `step > 0`, or a waiting job gets the step -1 and vanishes from all three columns. The button comes last: a third `data-action`, and one more line in the listener.
2. A short sentence near the title that stays: “This device can’t save. The board will be empty after a reload.” Show it once, since it’s true for every change. An alert at each click would drive people mad.
3. `replaceChildren` throws the old button away, and the focus goes with it. After drawing, look for the button of the same job, `` board.querySelector(`[data-id="${id}"] button`) ``, and call its `focus()`.
4. The list has to live on a server, and both tablets ask it for the present state, say every ten seconds. The rules, `card` and the drawing stay as they are. `load` and the saving line in `change` turn into calls to `fetch`. And there’s a new question: what if both move the same job at the same moment?

### Project: film night

1. Nothing. The server already understands `longest`. In the page, add a number box and put its value into the `URLSearchParams` next to `search`. An empty box sends an empty text, and the server’s `||` turns that into no limit.
2. All films, because an empty list of words is contained in every title. With 60 that’s pleasant. With 60,000 it’s slow for everybody, so send at most 50 and say how many there are in total.
3. `server.js`, where `search(films, …)` becomes a `fetch` to the service. The key comes from `process.env` on the server, and the page never sees it. The page doesn’t change at all if your server keeps sending `title`, `year` and `minutes`.
4. It guards the list of allowed pages. If someone later makes the server “more flexible” and it begins to send any file in the folder, this test fails before a stranger finds out.

   ```javascript
   test("doesn't give away files", async () => {
     const response = await fetch(base + "/films.json");
     assert.equal(response.status, 404);
   });
   ```
