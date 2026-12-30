# TypeScript

## A checker that reads along

At a parcel depot, one bad line cost a morning. Somebody added a weight to a price, and the weight had come out of a form as text. JavaScript didn’t mind.

```javascript run
const price = 5;
const extra = "2";
console.log("To pay:", price + extra);
```

```output
To pay: 52
```

Fifty-two instead of seven. A plus sign with a text on one side glues things together, and nobody was told. Here is the same mistake in TypeScript.

```typescript run fail
const price: number = 5;
const extra: number = "2";
console.log("To pay:", price + extra);
```

```output
main.mts(2,7): error TS2322: Type 'string' is not assignable to type 'number'.
```

The program never ran. TypeScript is JavaScript with notes about what each value is, and a checker that reads those notes first. `: number` is such a note. It says “this is a number”, the checker saw a text there, and it stopped.

Read the message from left to right: the file, then the line and the column in brackets, a code for the mistake, and the reason. `TS2322` is the one you’ll see most. It means that a value doesn’t fit the place you put it in.

### Get the tools

You need **Node.js**, which runs JavaScript outside the browser. Install the version marked LTS from nodejs.org. Then make a folder and set it up:

```console
mkdir depot
cd depot
npm init -y
npm pkg set type=module
npm install -D typescript @types/node
```

The last line downloads TypeScript into this project. Another project can have a different version. Create a file called `tsconfig.json` with these settings. A later chapter explains them.

```json
{
  "compilerOptions": {
    "strict": true,
    "target": "es2024",
    "module": "nodenext",
    "types": ["node"],
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "erasableSyntaxOnly": true,
    "skipLibCheck": true
  }
}
```

### Check, then run

Save this as `depot.ts`:

```typescript run
const place: string = "Depot 7";
const shelves: number = 40;

console.log(place, "has", shelves, "shelves");
```

```output
Depot 7 has 40 shelves
```

There are two commands, and they do different jobs.

```console
npx tsc
node depot.ts
```

`npx tsc` checks every file and prints the mistakes. No news is good news. `node depot.ts` runs the program. Node removes the notes and runs the JavaScript that is left. It doesn’t read them, so it will happily run a program that the checker would refuse. Always do both. (Node can do this since version 22.18. An older one complains about the `.ts`.)

An editor such as Visual Studio Code runs the checker while you type and draws a red line under the mistake. Hold the mouse over any name to see what TypeScript believes it is. Do that often in the next chapters.

### What is new, and what isn’t

If you know JavaScript, you know most of this language. If not, you can start here, because the examples explain the JavaScript they use. The JavaScript part of this book goes further.

Everything in JavaScript works in TypeScript. The notes disappear before the program runs, so they can’t change what it does or slow it down.

### Practice

1. Which of these does the checker refuse? `const a: string = "12";` `const b: number = "12";` `const c: number = 12;`
2. The checker finds nothing, but `node depot.ts` prints the wrong total. How can that be?
3. Change `shelves` to `"forty"` in the program above. Run `npx tsc`, then `node depot.ts`. What does each of them do?
4. What is left of `const shelves: number = 40;` when Node runs it?

## Everyday types

A parcel has a number, a weight and a destination, and it is either paid or it isn’t.

```typescript run
const id = "P-1041";
let weight = 2.5;
const paid = true;

weight = weight + 0.3;
console.log(`${id}: ${weight} kg, paid: ${paid}`);
```

```output
P-1041: 2.8 kg, paid: true
```

There isn’t a single note here, and everything is still checked. TypeScript looked at the values and worked out the types: `string` for text, `number` for all numbers, `boolean` for true and false. This is called **inference**. Write a note where TypeScript can’t know, mostly on the parameters of functions, and let it work out the rest.

`const` is a name that keeps its value, and `let` is one that may change. A text between backticks can hold values in `${ }`.

```typescript run fail
let weight = 2.5;
weight = "three";
```

```output
main.mts(2,1): error TS2322: Type 'string' is not assignable to type 'number'.
```

The type was settled at the first line. Unless you say otherwise, a name holds one kind of thing for its whole life.

### Lists

`number[]` is a list of numbers, an **array**.

```typescript run
const weights = [2.5, 0.4, 11];
weights.push(3);

let total = 0;
for (const w of weights) {
  total += w;
}
console.log(weights.length, "parcels,", total.toFixed(1), "kg");
console.log("First:", weights[0]);
```

```output
4 parcels, 16.9 kg
First: 2.5
```

Counting starts at 0. `for ... of` goes through the list, one value at a time. `toFixed(1)` makes a text with one decimal.

If you start with an empty list, say what will go in it: `const weights: number[] = [];`.

Arrays have methods that do a loop’s work. They take a small function, and `=>` separates what goes in from what comes out.

```typescript run
const weights = [2.5, 0.4, 11, 3];

const heavy = weights.filter(w => w > 2);
const labels = heavy.map(w => `${w} kg`);
console.log(labels.join(", "));
```

```output
2.5 kg, 11 kg, 3 kg
```

Hold the mouse over `heavy` and `labels`. The first is `number[]`, the second `string[]`. TypeScript followed the values through both steps.

### Choices

```typescript run
function band(weight: number) {
  if (weight <= 1) {
    return "letter";
  } else if (weight <= 10) {
    return "standard";
  }
  return "heavy";
}

for (const w of [0.4, 2.5, 11]) {
  console.log(w, band(w));
}
```

```output
0.4 letter
2.5 standard
11 heavy
```

Compare with `===` and `!==`. The two-sign version `==` converts values before it compares, and TypeScript helps you further: it refuses a comparison that can never be true.

```typescript run fail
const weight = 5;
if (weight === "5") {
  console.log("five");
}
```

```output
main.mts(2,5): error TS2367: This comparison appears to be unintentional because the types 'number' and 'string' have no overlap.
```

“No overlap” means that no value could be both a number and a text.

### The type that switches everything off

```typescript run
const parcel: any = "P-1041";
console.log(parcel.weight);
console.log(parcel * 2);
```

```output
undefined
NaN
```

`any` means “don’t check this”. A text has no weight and can’t be doubled, and the program printed two pieces of nonsense without a word. Worse, whatever you make from an `any` is `any` too, so the hole grows. It turns up when you, or an AI helper, get stuck on an error and want it gone. When you really don’t know what something is, use `unknown`. A later chapter shows how.

### Practice

1. Which types does TypeScript work out? `const a = "7";` `const b = [true, false];` `const c = 7 > 3;` `const d = [1, 2].map(n => "x" + n);`
2. Write a loop that finds the heaviest weight in a list.
3. This gives an error. What did the author expect, and what is a better way?

   ```typescript
   let count = "0";
   count = count + 1;
   count = 5;
   ```

4. What is the type of `weights[10]` when the list has four items, and what is the value?

## Functions

The price of a parcel depends on its weight. Say what goes in, and what comes out.

```typescript run
function price(kilos: number, express: boolean = false): number {
  const base = 4 + kilos * 1.5;
  return express ? base * 2 : base;
}

console.log(price(2));
console.log(price(2, true));
```

```output
7
14
```

`kilos` and `express` are parameters. The second has a default, so you can leave it out. After the closing bracket stands the type of the result. TypeScript could work that out, but write it down for any function that others use. Then a mistake inside the function is reported inside the function, and not in ten places that call it.

`a ? b : c` is a short if: `b` when `a` is true, otherwise `c`.

```typescript run fail
function price(kilos: number): number {
  return 4 + kilos * 1.5;
}
price();
price("2");
price(2, true, "fast");
```

```output
main.mts(4,1): error TS2554: Expected 1 arguments, but got 0.
main.mts(5,7): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
main.mts(6,10): error TS2554: Expected 1 arguments, but got 3.
```

Three calls, three messages, each with its line. JavaScript would have run all three.

### Forgetting a case

```typescript run fail
function band(kilos: number): string {
  if (kilos <= 1) {
    return "letter";
  }
  if (kilos <= 10) {
    return "standard";
  }
}
```

```output
main.mts(1,31): error TS2366: Function lacks ending return statement and return type does not include 'undefined'.
```

What about 11 kilos? The function would return nothing, though it promised a text. The checker followed every path to the end and found one without a `return`.

### Parameters you may leave out

A question mark makes a parameter optional. Inside the function, its type is then “a string or undefined”.

```typescript run
function label(id: string, note?: string): string {
  if (note === undefined) {
    return id;
  }
  return `${id} (${note})`;
}

console.log(label("P-1041"));
console.log(label("P-1042", "fragile"));
```

```output
P-1041
P-1042 (fragile)
```

After the `if`, TypeScript knows that `note` is a string. That is a preview of the chapter after next.

### Functions as values

You can hand a function to another function. The type of a function looks like an arrow: `(kilos: number) => number`.

```typescript run
type Rule = (kilos: number) => number;

const normal: Rule = kilos => 4 + kilos * 1.5;
const summer: Rule = kilos => normal(kilos) * 0.8;

function bill(weights: number[], rule: Rule): number {
  let total = 0;
  for (const w of weights) {
    total += rule(w);
  }
  return total;
}

console.log(bill([2, 6], normal), bill([2, 6], summer));
```

```output
20 16
```

`type Rule = ...` gives a type a name. With it, the small functions need no notes of their own, because the name already says what `kilos` is.

A function that returns nothing useful has the result type `void`. `console.log` is one.

### Practice

1. What does `price(2)` return if you change the default of `express` to `true`? Which calls in a large program would change silently?
2. Write `average(numbers: number[]): number`. What should it do with an empty list?
3. Give the type of a function that takes a parcel number and says whether it exists.
4. A function `shout(text: string)` is called with `["a", "b"].map(shout)`. Can that work?

## The shape of a thing

A parcel isn’t a loose weight and a loose address. It is one thing with several parts, and you can describe it.

```typescript run
type Parcel = {
  id: string;
  kilos: number;
  to: string;
  note?: string;
};

const first: Parcel = { id: "P-1041", kilos: 2.5, to: "Oslo" };
const parcels: Parcel[] = [
  first,
  { id: "P-1042", kilos: 0.4, to: "Graz", note: "fragile" },
];

for (const p of parcels) {
  console.log(p.id, p.to, p.note ?? "-");
}
```

```output
P-1041 Oslo -
P-1042 Graz fragile
```

`type Parcel` lists the properties and their types. `note?` may be missing. `??` means “or this, if there is nothing there”.

Now the checker knows the word. Type `p.` in your editor and it offers `id`, `kilos`, `to` and `note`. And it catches the two mistakes everyone makes with objects:

```typescript run fail
type Parcel = { id: string; kilos: number; to: string };

const a: Parcel = { id: "P-1043", kilos: 3 };
const b: Parcel = { id: "P-1044", kilos: 3, to: "Riga" };
console.log(b.kilo);
```

```output
main.mts(3,7): error TS2741: Property 'to' is missing in type '{ id: string; kilos: number; }' but required in type 'Parcel'.
main.mts(5,15): error TS2551: Property 'kilo' does not exist on type 'Parcel'. Did you mean 'kilos'?
```

Something is missing from the first one. In the second, the name is misspelled, and the message even guesses which one you meant. In JavaScript, `b.kilo` would be `undefined`, and the invoice would say `NaN`.

### Fitting is enough

TypeScript doesn’t ask what a value is called. It asks whether the parts are there.

```typescript run
type Weighed = { kilos: number };

function isHeavy(thing: Weighed): boolean {
  return thing.kilos > 10;
}

const parcel = { id: "P-1041", kilos: 12, to: "Oslo" };
const dog = { name: "Bella", kilos: 31 };
console.log(isHeavy(parcel), isHeavy(dog));
```

```output
true true
```

Neither was declared as `Weighed`. Both have `kilos`, and that will do. So ask in your functions for the parts you use and nothing more.

There is one exception, and it is there to help you. If you write an object directly into the call, as in `isHeavy({ kilos: 3, colour: "red" })`, a part that nobody asked for is reported. Usually it is a typing mistake.

### Building on a shape

```typescript run
type Parcel = { id: string; kilos: number };
type Tracked = Parcel & { stops: string[] };

const p: Tracked = { id: "P-1041", kilos: 2, stops: ["Bonn"] };
p.stops.push("Kiel");
console.log(p.id, p.stops.join(" > "));
```

```output
P-1041 Bonn > Kiel
```

`&` means both together. You’ll also see `interface Parcel { ... }`, which describes a shape too, and builds on another with `extends`. The two are nearly the same. Choose one for your project. This book uses `type`, since it can also name the things in the next chapter.

### Hands off

`readonly` stops changes.

```typescript run fail
type Parcel = { readonly id: string; kilos: number };

function round(p: Parcel, all: readonly Parcel[]) {
  p.kilos = Math.ceil(p.kilos);
  p.id = "P-0";
  all.push(p);
}
```

```output
main.mts(5,5): error TS2540: Cannot assign to 'id' because it is a read-only property.
main.mts(6,7): error TS2339: Property 'push' does not exist on type 'readonly Parcel[]'.
```

The weight may be changed, the number may not, and the list can only be read. When a function promises `readonly`, no parcel will be added to your list or taken out. The parcels in it can still be changed.

To make a changed copy, spread the old one: `{ ...p, kilos: 3 }` has everything from `p` and a new weight.

### Lists of things

```typescript run
type Parcel = { id: string; kilos: number; to: string };
const parcels: Parcel[] = [
  { id: "P-1041", kilos: 2.5, to: "Oslo" },
  { id: "P-1042", kilos: 0.4, to: "Graz" },
  { id: "P-1043", kilos: 11, to: "Oslo" },
];

const oslo = parcels.filter(p => p.to === "Oslo");
const kilos = oslo.reduce((sum, p) => sum + p.kilos, 0);
console.log(oslo.length, "to Oslo,", kilos, "kg");

const found = parcels.find(p => p.id === "P-9999");
console.log(found?.to ?? "no such parcel");
```

```output
2 to Oslo, 13.5 kg
no such parcel
```

`reduce` carries a value through the list: it starts at 0, and each step adds a weight. `find` returns the first match, or `undefined`. That is why there is a `?.`, which goes on only if something is there. Leave out the question mark and the checker complains that `found` is possibly undefined.

### Practice

1. Describe a to-do item: a text, whether it is done, and a day that may be missing. Then make a list of two.
2. Does `const x: { kilos: number } = parcel;` work when `parcel` has five more parts? What can you do with `x`?
3. Write `finish(items: readonly Todo[], text: string): Todo[]`, which returns a new list with that item done and leaves the old one alone.
4. What is wrong with typing a parcel’s `to` as `string`, when the depot serves four towns? Think about it, then read the next chapter.

## This or that

A parcel is waiting, on its way, or delivered. With `status: string`, someone will write `"Delivered"` with a capital, and the search for `"delivered"` won’t find it.

```typescript run fail
type Status = "waiting" | "moving" | "delivered";

function isDone(status: Status): boolean {
  return status === "delivered";
}

console.log(isDone("moving"));
console.log(isDone("Delivered"));
```

```output
main.mts(8,20): error TS2345: Argument of type '"Delivered"' is not assignable to parameter of type 'Status'.
```

The bar means “or”. `Status` is one of three exact texts and nothing else. This is a **union**, and it is where TypeScript becomes more than a spelling checker. Your editor offers the three words as soon as you type a quote.

### Check first, then use

A parcel number may arrive as text or as a number. You can’t call `toUpperCase` on a number, so TypeScript won’t let you until you have found out which one it is.

```typescript run
function clean(id: string | number): string {
  if (typeof id === "number") {
    return `P-${id}`;
  }
  return id.trim().toUpperCase();
}

console.log(clean(1041), clean(" p-1042 "));
```

```output
P-1041 P-1042
```

Inside the `if`, `id` is a number. After it, only a string is left, because the number has already returned. The checker follows your program and removes possibilities as it goes. That is called **narrowing**. You don’t have to learn new words for it: `typeof`, `===`, `Array.isArray` and an ordinary `if` all do it.

### Nothing there

`null` and `undefined` are types of their own. If something may be missing, say so, and the checker makes you deal with it.

```typescript run fail
type Parcel = { id: string; to: string };
const parcels: Parcel[] = [{ id: "P-1041", to: "Oslo" }];

const found = parcels.find(p => p.id === "P-1042");
console.log(found.to);
```

```output
main.mts(5,13): error TS18048: 'found' is possibly 'undefined'.
```

In JavaScript, this is the famous “Cannot read properties of undefined”, at night, on a customer’s screen. Here you have to decide now what should happen: `if (found)`, or `found?.to`, or `?? "unknown"`.

You will see people write `found!.to`. The exclamation mark means “trust me, it is there”. The checker does, and nothing makes it true.

### Different shapes for different states

A delivered parcel has a signature. A moving one has a place. Put all of that in one type with question marks, and you allow a waiting parcel with a signature. Describe each state on its own instead.

```typescript run
type Parcel =
  | { status: "waiting"; id: string }
  | { status: "moving"; id: string; place: string }
  | { status: "delivered"; id: string; signedBy: string };

function report(p: Parcel): string {
  switch (p.status) {
    case "waiting":
      return `${p.id} is still here`;
    case "moving":
      return `${p.id} is in ${p.place}`;
    case "delivered":
      return `${p.id} was signed for by ${p.signedBy}`;
  }
}

console.log(report({ status: "moving", id: "P-1", place: "Bonn" }));
console.log(report({ status: "waiting", id: "P-2" }));
```

```output
P-1 is in Bonn
P-2 is still here
```

All three have a `status`, and its text tells them apart. In the branch for `"moving"` there is a `place`, and in the others there isn’t. A type like this is called a **discriminated union**. It is the most useful pattern in this book, so type it once by hand.

### A new state

A month later, parcels can be lost. Add it to the type and run the checker.

```typescript run fail
type Parcel =
  | { status: "waiting"; id: string }
  | { status: "moving"; id: string; place: string }
  | { status: "lost"; id: string };

function report(p: Parcel): string {
  switch (p.status) {
    case "waiting":
      return `${p.id} is still here`;
    case "moving":
      return `${p.id} is in ${p.place}`;
  }
}
```

```output
main.mts(6,29): error TS2366: Function lacks ending return statement and return type does not include 'undefined'.
```

It found the function that doesn’t know about lost parcels. In a large program it finds all of them, and you walk down the list.

That works because `report` promises a string. If a function returns nothing, add a last case that says so yourself:

```typescript
default: {
  const missed: never = p;
  throw new Error(`Unknown: ${missed}`);
}
```

`never` is the type with no values. If every case has been dealt with, nothing is left for `p`, and `never` fits. Forget one, and it doesn’t.

### A form that can’t be sent half empty

Unions can carry an answer or a problem. The caller has to look before using either.

```typescript run
type Draft = { name: string; to: string; kilos: string };
type Order = { name: string; to: string; kilos: number };
type Checked =
  | { ok: true; order: Order }
  | { ok: false; problems: string[] };

function check(draft: Draft): Checked {
  const problems: string[] = [];
  const kilos = Number(draft.kilos);
  if (draft.name.trim() === "") problems.push("Name is missing");
  if (draft.to.trim() === "") problems.push("Town is missing");
  if (!(kilos > 0)) problems.push("Weight must be above 0");
  if (problems.length > 0) return { ok: false, problems };
  return { ok: true, order: { name: draft.name, to: draft.to, kilos } };
}

function send(order: Order): string {
  return `Sent ${order.kilos} kg to ${order.to}`;
}

for (const kilos of ["2.5", "heavy"]) {
  const result = check({ name: "Ines", to: "Oslo", kilos });
  console.log(result.ok ? send(result.order) : result.problems);
}
```

```output
Sent 2.5 kg to Oslo
[ 'Weight must be above 0' ]
```

A draft is what people type, and everything in it is text. An order is what the depot accepts. `send` takes only an order, and the only way to get one is through `check`. Try to write `send(draft)`, or to use `result.order` without looking at `ok`, and the checker stops you.

`Number("heavy")` is `NaN`, and `NaN > 0` is false, as is every comparison with it except `!==` and `!=`. So `!(kilos > 0)` catches it, where `kilos <= 0` would let it through.

### Practice

1. Write a type for the size of a parcel: `"S"`, `"M"` or `"L"`, and a function that gives the price of each: 5, 8 and 12.
2. A function takes `string | string[]` and always returns a list. Write it.
3. Which type is `x` in the last line, and why? `function f(x: string | null) { if (!x) return; x }`. Which text is treated like null here?
4. A type for a payment has `{ method: string; card?: string; iban?: string }`. Rewrite it so that a card payment always has a card and never an IBAN.
5. Add `"returned"` with a `reason` to `Parcel` in the example with `report`. What do you have to change, and who tells you?

## Data from outside

A type is a promise you make. When the data comes from a file, a form or another computer, somebody else would have to keep it.

```typescript run fail
type Parcel = { id: string; kilos: number };

const text = '{"id": "P-1041", "weight": "2.5"}';
const parcel: Parcel = JSON.parse(text);

console.log(parcel.id);
console.log(parcel.kilos.toFixed(1));
```

```output
P-1041
file://main.mts:7
console.log(parcel.kilos.toFixed(1));
                         ^

TypeError: Cannot read properties of undefined (reading 'toFixed')
    at file://main.mts:7:26
    at ModuleJob.run (node:internal/modules/esm/module_job:343:25)
    at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:681:26)
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5)

Node.js v22.24.0
```

The checker was satisfied. `JSON.parse` turns text into a value, and its type is `any`, which fits everywhere. The note `Parcel` was believed without a look at the data. At run time there was no `kilos`, and the program crashed.

Types are gone when the program runs. So data from outside needs a check that is still there: an ordinary `if`.

### Unknown

Give such data the type `unknown`. It accepts any value, like `any`, but lets you do nothing with it until you have found out what it is.

```typescript run
type Parcel = { id: string; kilos: number };

function isParcel(value: unknown): value is Parcel {
  return typeof value === "object" && value !== null
    && "id" in value && typeof value.id === "string"
    && "kilos" in value && typeof value.kilos === "number";
}

const lines = [
  '{"id": "P-1041", "kilos": 2.5}',
  '{"id": "P-1042", "weight": "2.5"}',
];
for (const line of lines) {
  const value: unknown = JSON.parse(line);
  if (isParcel(value)) {
    console.log(value.id, value.kilos.toFixed(1));
  } else {
    console.log("Not a parcel:", line);
  }
}
```

```output
P-1041 2.5
Not a parcel: {"id": "P-1042", "weight": "2.5"}
```

`value is Parcel` is the interesting part. The function returns true or false, and tells the checker what a true means. This is a **type guard**. The checker believes you here, so a guard with a gap in it is a lie that spreads. Keep them short and test them.

`typeof null` is `"object"`, an old mistake in JavaScript that can’t be repaired any more. That is the reason for the second condition.

Guards for large types get long. Libraries such as Zod let you describe the shape once and give you both the check and the type. Write a few by hand first.

### Asking another computer

`fetch` asks a server for something. The answer takes time, so what you get at once is a **promise**: a value that will arrive later. `await` waits for it, and only works in a function marked `async` or at the top of a file.

```typescript run
type Parcel = { id: string; kilos: number };

async function load(url: string): Promise<Parcel[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`The server said ${response.status}`);
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Expected a list");
  }
  return data.filter(isParcel);
}

function isParcel(v: any): v is Parcel {
  return typeof v?.id === "string" && typeof v?.kilos === "number";
}

const url = "data:application/json,"
  + '[{"id":"P-1041","kilos":2.5},{"id":7}]';
console.log(await load(url));
```

```output
[ { id: 'P-1041', kilos: 2.5 } ]
```

The address here is a trick: a `data:` address carries its own answer, so the example works without a network. With `https://` it is the same program.

`fetch` doesn’t treat “404 not found” as an error, so look at `response.ok`. An `async` function always returns a promise, and `Promise<Parcel[]>` says what will be in it.

This guard uses `any`, for once with a reason. It looks at everything it touches, and the `any` doesn’t leave those two lines.

Forget the `await` and TypeScript notices, because a promise of a number is no number:

```typescript run fail
async function count(): Promise<number> {
  return 12;
}
const n = count();
console.log(n + 1);
```

```output
main.mts(5,13): error TS2365: Operator '+' cannot be applied to types 'Promise<number>' and '1'.
```

### When something is thrown

Anything can be thrown in JavaScript, even a plain text. So the type of what you catch is `unknown`, and you ask before you use it.

```typescript run
function parse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (error) {
    const why = error instanceof Error ? error.name : String(error);
    console.log("Bad data:", why);
    return null;
  }
}

console.log(parse('{"id": "P-1"}'));
console.log(parse("{id: P-1}"));
```

```output
{ id: 'P-1' }
Bad data: SyntaxError
null
```

`instanceof` asks whether something was made from a certain class.

A function’s type doesn’t say what it may throw, and the checker won’t remind you. For problems you expect, such as a form that isn’t filled in, return a union with `ok`, as in the last chapter. The caller then can’t overlook it. Throw for things that shouldn’t happen.

### Believe me

`value as Parcel` tells the checker to treat something as a parcel. It never looks at the data, and changes nothing. There are places for it, and data from outside isn’t one of them. When you read code, every `as`, `any` and `!` is a spot where the checker was told to look away. Start there when you’re looking for a fault.

### Practice

1. Why does `const n: number = JSON.parse("true");` pass the checker?
2. Write a guard `isStatus(value: unknown): value is Status` for `"waiting" | "moving" | "delivered"`.
3. The guard `isParcel` accepts `{"id": "", "kilos": -4}`. Is that a mistake?
4. Repair this without `as`:

   ```typescript
   function idOf(value: unknown): string {
     return value.id;
   }
   ```

## One function, many types

Vesna needs the last parcel of a list. The next day she needs the last driver. The code is the same, and only the type differs.

```typescript run
function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

const weight = last([2.5, 0.4, 11]);
const town = last(["Oslo", "Graz"]);
console.log(weight?.toFixed(2), town?.toUpperCase());
```

```output
11.00 GRAZ
```

`<T>` is a gap for a type, and TypeScript fills it in at each call. The list has numbers, so `T` is `number`, and the result is a number or nothing. In the next call it is `string`. A function with such a gap is **generic**.

With `any[]` it would run just as well, and the result would be `any`. The point of `T` is that what goes in and what comes out belong together.

You have used generics already. `Promise<Parcel[]>` is a promise with the gap filled, and `Parcel[]` is a short way to write `Array<Parcel>`.

### At least this much

Inside `last`, nothing is known about `T`, so you can’t use `item.id`. If you need a certain part, ask for it:

```typescript run
function byId<T extends { id: string }>(items: T[], id: string) {
  return items.find(item => item.id === id);
}

const parcels = [{ id: "P-1", kilos: 2 }, { id: "P-2", kilos: 5 }];
const drivers = [{ id: "D-1", name: "Emre" }];

console.log(byId(parcels, "P-2")?.kilos);
console.log(byId(drivers, "D-1")?.name);
```

```output
5
Emre
```

`extends` means “is at least”. The function needs an `id`, and the caller gets back the full thing, with `kilos` or `name`.

### Names of properties

`keyof Parcel` is the union of a type’s property names, here `"id" | "kilos" | "to"`. With it you can write a function that takes the name of a column and still be checked.

```typescript run
type Parcel = { id: string; kilos: number; to: string };

function sortBy<T, K extends keyof T>(items: T[], key: K): T[] {
  return items.toSorted((a, b) =>
    a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0);
}

const parcels: Parcel[] = [
  { id: "P-1", kilos: 5, to: "Riga" },
  { id: "P-2", kilos: 2, to: "Oslo" },
];
console.log(sortBy(parcels, "kilos").map(p => p.id));
console.log(sortBy(parcels, "to").map(p => p.to));
```

```output
[ 'P-2', 'P-1' ]
[ 'Oslo', 'Riga' ]
```

`sortBy(parcels, "weight")` is refused, since there is no such property. `toSorted` makes a sorted copy, while the older `sort` changes the list itself.

### A generic type

The answer-or-problem from the form can carry anything.

```typescript run
type Result<T> =
  | { ok: true; value: T }
  | { ok: false; problem: string };

function toKilos(text: string): Result<number> {
  const kilos = Number(text);
  return kilos > 0
    ? { ok: true, value: kilos }
    : { ok: false, problem: `"${text}" is not a weight` };
}

for (const text of ["2.5", "-1"]) {
  const r = toKilos(text);
  console.log(r.ok ? r.value * 2 : r.problem);
}
```

```output
5
"-1" is not a weight
```

### When not to

If a type parameter appears only once in a function, it connects nothing, and you don’t need it. `function show<T>(x: T): void` says the same as `function show(x: unknown): void`, in a way that takes longer to read.

### Practice

1. What is `T` in `last([])`, and what in `last([1, "a"])`? Hold the mouse over it to check.
2. Write `groupBy<T>(items: T[], key: (item: T) => string): Record<string, T[]>`.
3. Write `first<T>(items: T[], otherwise: T): T`. Does `first([1, 2], "none")` pass?
4. A library offers `getItem<T>(name: string): T`. You call `getItem<Parcel>("a")`. What does it promise, and can it know?

## Types made from types

The depot has a type `Parcel` with four properties. The form for changing a parcel needs the same ones, all optional. A list on the screen needs two of them. If you write three types by hand, one of them will be out of date by Friday.

TypeScript can make them from the first one. These helpers are built in and are called **utility types**.

```typescript run
type Parcel = {
  id: string; to: string; kilos: number; paid: boolean;
};
type Change = Partial<Omit<Parcel, "id">>;
type Row = Pick<Parcel, "id" | "to">;

function update(p: Parcel, change: Change): Parcel {
  return { ...p, ...change };
}

const old: Parcel = { id: "P-1", to: "Oslo", kilos: 2, paid: false };
const now = update(old, { paid: true, kilos: 2.4 });
const row: Row = { id: now.id, to: now.to };
console.log(now);
console.log(row);
```

```output
{ id: 'P-1', to: 'Oslo', kilos: 2.4, paid: true }
{ id: 'P-1', to: 'Oslo' }
```

Read `Change` from the inside: take `Parcel`, leave out `id`, make the rest optional. A number can’t be changed by accident now, because `update(old, { id: "P-9" })` is refused. Add a property to `Parcel` and both other types follow.

| Helper | Gives |
| --- | --- |
| `Partial<T>` | everything optional |
| `Required<T>` | nothing optional |
| `Readonly<T>` | nothing can be changed |
| `Pick<T, "a" \| "b">` | only these properties |
| `Omit<T, "a">` | all but these |
| `Record<K, V>` | a table with keys K and values V |
| `ReturnType<typeof f>` | what a function returns |
| `Awaited<P>` | what is in a promise |
| `NonNullable<T>` | without null and undefined |

### A type from a value

Sometimes the value comes first. `typeof`, used in a type, asks for the type of something that exists.

```typescript run
const prices = { small: 5, medium: 8, large: 12 };

type Size = keyof typeof prices;

function price(size: Size): number {
  return prices[size];
}

console.log(price("medium"));
```

```output
8
```

`typeof prices` is the shape of that object, and `keyof` takes its names: `"small" | "medium" | "large"`. Add `huge: 20` to the object, and `price("huge")` is allowed. The list stands in one place.

### Checked, and still exact

A note on a value makes TypeScript forget details. With `const towns: Record<string, string>`, any key is allowed afterwards. `satisfies` checks without forgetting.

```typescript run fail
type Depot = { town: string; shelves: number };

const depots = {
  north: { town: "Oslo", shelves: 40 },
  south: { town: "Graz", shelves: 25 },
} satisfies Record<string, Depot>;

console.log(depots.north.shelves);
console.log(depots.west.shelves);
```

```output
main.mts(9,20): error TS2339: Property 'west' does not exist on type '{ north: { town: string; shelves: number; }; south: { town: string; shelves: number; }; }'.
```

Each entry was compared with `Depot`, so a missing `shelves` would be reported. And `depots` still knows that it has a north and a south and no west.

### Too clever

Types can contain conditions and loops of their own, and people have built calculators from them. You’ll meet such types inside libraries. In your own program, if a colleague needs five minutes to read a type, write the simpler one twice.

### Practice

1. Make a type for a new parcel, before it has an `id`, from `Parcel`.
2. What is wrong with `Partial<Parcel>` as the parameter of a function that saves a parcel?
3. Write the type of a table that counts parcels for each status, where every status must be there.
4. `const sizes = ["S", "M", "L"];` and you want the type `"S" | "M" | "L"`. What is missing?

## Files, settings and other people’s code

One file of 600 lines is hard to live with. Put the types and rules in one file, and the program in another.

```typescript
// parcel.ts
export type Parcel = { id: string; kilos: number };

export function price(p: Parcel): number {
  return 4 + p.kilos * 1.5;
}
```

```typescript
// main.ts
import { price, type Parcel } from "./parcel.ts";

const p: Parcel = { id: "P-1041", kilos: 2 };
console.log(price(p));
```

What has `export` in front can be used elsewhere, and everything else is private to the file. `import` names what you want, with the path starting at `./`. Write the ending `.ts`, because Node looks for exactly that file. Many projects have a build step, and there you’ll see `./parcel.js` or no ending at all.

`type` in front of `Parcel` tells Node that there is nothing to fetch. Types are erased, so an import of a type without that word fails when the program runs, even though the checker found nothing wrong.

### The settings, line by line

`tsconfig.json` tells the checker how strict to be and which files belong to the project.

| Setting | Meaning |
| --- | --- |
| `strict` | all the important checks. Never off |
| `target` | how modern the JavaScript may be |
| `module` | how files find each other. `nodenext` for Node |
| `types` | which global names exist. `["node"]` for Node |
| `noEmit` | check only, write no files |
| `allowImportingTsExtensions` | allows `./parcel.ts` |
| `erasableSyntaxOnly` | refuses what Node can’t erase |
| `skipLibCheck` | doesn’t check other people’s type files |

`erasableSyntaxOnly` needs an explanation. Most of TypeScript can be rubbed out, and JavaScript is left. A few older features can’t, because they create code. The best known is `enum`. Node refuses those, so this setting makes the checker refuse them too. You lose little, as a union of texts does the job of an `enum`.

If you need JavaScript files, for a browser or an older Node, remove `noEmit`, give an `outDir`, and replace `allowImportingTsExtensions` by `rewriteRelativeImportExtensions`. `tsc` then writes a `.js` file for each `.ts` file.

Two more settings are worth having from the first day of a project. `noUncheckedIndexedAccess` makes `list[0]` possibly undefined, which it is. `noUnusedLocals` reports names you never use.

### Types for libraries

You install a package with `npm install`. Who tells the checker what is in it?

- Many packages bring their types along, in files that end in `.d.ts`. You do nothing.
- For others, volunteers have written the types. They are in packages that start with `@types/`, for example `npm install -D @types/express`. `@types/node`, which you installed on the first day, is one of those.
- For the rest, you write them.

This is what happens when there are none. The file `labels.mjs` is plain JavaScript:

```javascript file=labels.mjs
export function label(id, copies) {
  return `[${id}] x${copies}`;
}
```

```typescript run fail
import { label } from "./labels.mjs";
console.log(label("P-1041", 2));
```

```output
main.mts(1,23): error TS7016: Could not find a declaration file for module './labels.mjs'. 'labels.mjs' implicitly has an 'any' type.
```

The checker found the file and no description of it, so it would have to treat everything in it as `any`. In strict mode it says so. A **declaration file** next to it solves this. It has the types and no code:

```typescript file=labels.d.mts
export function label(id: string, copies: number): string;
```

```typescript run
import { label } from "./labels.mjs";
console.log(label("P-1041", 2));
```

```output
[P-1041] x2
```

The ending is `.d.ts` for a `.js` file, and `.d.mts` for an `.mjs` file. Nobody checks whether the description is true. If a library behaves differently from its types, believe the library.

### Move an old project over

Don’t rewrite it. TypeScript is made for moving one file at a time.

1. Install `typescript`, make a `tsconfig.json` and add `"allowJs": true`. Your JavaScript files are now part of the project, and nothing has to change yet.
2. Add `"checkJs": true` for a day and read the mistakes it finds in your old code. Some will be real ones. Then switch it off.
3. Rename one file to `.ts`. Start with one that imports no others, such as the helpers.
4. Write types for the parameters. Where you don’t know, print the value in the running program and look. Don’t write `any` to get finished.
5. Run the program, commit, take the next file.

Turn on `strict` at the start and convert few files, not the other way round. Afterwards nobody wants to do it.

You can profit without renaming anything. The checker reads comments in JavaScript files:

```javascript
// @ts-check
/** @param {number} kilos */
function price(kilos) {
  return 4 + kilos * 1.5;
}
```

### Practice

1. `import { Parcel } from "./parcel.ts"` passes the checker, and Node says that the file doesn’t provide an export named `Parcel`. Why, and what is the repair?
2. The checker says it can’t find a name `process`, although your program runs. What is missing?
3. In the step-by-step plan, why start with files that import no others?
4. A colleague sets `"strict": false` because there are 300 errors. What do you suggest?

## A parcel tracker, tested

The last program follows parcels through the depot. It reads events from text, one on each line, works out where each parcel is, and complains about impossible events. Start with the rules, in words:

- A parcel arrives, travels to places, and is delivered.
- Something that was delivered can’t move again.
- A line that can’t be read is reported with its number, and the rest goes on.

### Say it in types

```typescript
type Event =
  | { kind: "arrived"; id: string }
  | { kind: "moved"; id: string; place: string }
  | { kind: "delivered"; id: string; signedBy: string };

type State =
  | { status: "waiting" }
  | { status: "moving"; stops: string[] }
  | { status: "delivered"; signedBy: string };

type Result<T> =
  | { ok: true; value: T }
  | { ok: false; problem: string };
```

These lines answer questions that would otherwise come up in the middle of the work. Can a waiting parcel have a signature? What does a function return when it can’t do its job?

### Read a line

Text comes in, and an event comes out, or a problem.

```typescript run
type Event =
  | { kind: "arrived"; id: string }
  | { kind: "moved"; id: string; place: string }
  | { kind: "delivered"; id: string; signedBy: string };
type Result<T> =
  { ok: true; value: T } | { ok: false; problem: string };

function parse(line: string): Result<Event> {
  const [kind, id, detail] = line.split(",").map(s => s.trim());
  if (!id) return { ok: false, problem: "no parcel number" };
  if (kind === "arrived") {
    return { ok: true, value: { kind, id } };
  }
  if (!detail) return { ok: false, problem: "detail is missing" };
  if (kind === "moved") {
    return { ok: true, value: { kind, id, place: detail } };
  }
  if (kind === "delivered") {
    return { ok: true, value: { kind, id, signedBy: detail } };
  }
  return { ok: false, problem: `unknown event "${kind}"` };
}

console.log(parse("moved, P-1, Bonn"));
console.log(parse("moved, P-1"));
console.log(parse("eaten, P-1, by the dog"));
```

```output
{ ok: true, value: { kind: 'moved', id: 'P-1', place: 'Bonn' } }
{ ok: false, problem: 'detail is missing' }
{ ok: false, problem: 'unknown event "eaten"' }
```

After `kind === "arrived"`, the checker knows the exact text in `kind`, so it fits into the event without a conversion.

### Apply an event

One function holds the rules. It takes the old state and an event, and returns the new state. It changes nothing and prints nothing, which makes it easy to test.

```typescript
function apply(old: State | undefined, e: Event): Result<State> {
  if (old?.status === "delivered") {
    return { ok: false, problem: `${e.id} was already delivered` };
  }
  switch (e.kind) {
    case "arrived":
      return old
        ? { ok: false, problem: `${e.id} is already here` }
        : { ok: true, value: { status: "waiting" } };
    case "moved": {
      if (!old) return { ok: false, problem: `${e.id} is unknown` };
      const stops = old.status === "moving" ? old.stops : [];
      return { ok: true, value:
        { status: "moving", stops: [...stops, e.place] } };
    }
    case "delivered":
      return old
        ? { ok: true, value:
            { status: "delivered", signedBy: e.signedBy } }
        : { ok: false, problem: `${e.id} is unknown` };
  }
}
```

After the first `if`, a delivered parcel is ruled out for the rest of the function. In the case for `"moved"`, only a moving parcel has `stops`, so there is a question before they are used.

### Keep them all

A `Map` is a table from keys to values. Here is the whole thing at work, with `parse` and `apply` in the file `tracker.ts` next to it:

```typescript
import { parse, apply, type State } from "./tracker.ts";

const states = new Map<string, State>();

function handle(text: string): string[] {
  const problems: string[] = [];
  text.trim().split("\n").forEach((line, i) => {
    const event = parse(line);
    if (!event.ok) {
      problems.push(`line ${i + 1}: ${event.problem}`);
      return;
    }
    const id = event.value.id;
    const next = apply(states.get(id), event.value);
    if (next.ok) states.set(id, next.value);
    else problems.push(`line ${i + 1}: ${next.problem}`);
  });
  return problems;
}
```

`states.get(id)` is a state or undefined, and `apply` accepts exactly that.

### Test it

Node has a test runner built in. A test says what should come out, and `assert` compares.

```typescript run
import assert from "node:assert/strict";

type Event = { kind: "moved"; place: string } | { kind: "delivered" };
type State = { status: "moving"; stops: string[] }
           | { status: "delivered" };

function apply(old: State, e: Event): State | string {
  if (old.status === "delivered") return "already delivered";
  return e.kind === "moved"
    ? { ...old, stops: [...old.stops, e.place] }
    : { status: "delivered" };
}

const start: State = { status: "moving", stops: ["Bonn"] };

assert.deepEqual(apply(start, { kind: "moved", place: "Kiel" }),
  { status: "moving", stops: ["Bonn", "Kiel"] });
assert.deepEqual(start.stops, ["Bonn"]);
assert.equal(apply({ status: "delivered" }, { kind: "delivered" }),
  "already delivered");
console.log("3 checks passed");
```

```output
3 checks passed
```

This is a short version of `apply`, to fit on the page. The second check makes sure that the old state wasn’t changed. `deepEqual` compares the contents, since `===` on two objects asks only whether they are the same object.

In a project, put tests into files ending in `.test.ts` and give each one a name:

```typescript
import { test } from "node:test";
import assert from "node:assert/strict";
import { parse } from "./tracker.ts";

test("a line without a number is refused", () => {
  assert.equal(parse("moved").ok, false);
});
```

`node --test` finds and runs them. It doesn’t check types, so run `npx tsc` as well. The checker covers what kind of thing goes where. Tests cover whether it is the right one.

### When you’re stuck on an error

1. Read the last line of a long message first. TypeScript explains from the outside in, and the actual reason comes at the end.
2. Hold the mouse over each name in the line. Which one isn’t what you thought?
3. Give a step in the middle its own name and its own type note. The error moves to the step that is wrong.
4. Look at the running program too: `console.log(value)`. The type may be wrong about the data.

### Practice

1. Put the parts together in two files, feed it five lines, and make two of them impossible. Compare the reported line numbers.
2. Add the event `"lost"`. What does the checker make you change?
3. Write a function `where(s: State): string` for the customer: “waiting at the depot”, “last seen in Kiel”, “signed for by Ines”.
4. Why does `apply` return a problem instead of throwing an error?

## Quick reference

### Types

| Write | Means |
| --- | --- |
| `string`, `number`, `boolean` | the basic ones |
| `string[]` | a list of texts |
| `[string, number]` | exactly two, in this order |
| `{ id: string; note?: string }` | a shape, `note` may be missing |
| `"a" \| "b"` | one of these |
| `A & B` | both together |
| `(n: number) => string` | a function |
| `Promise<number>` | a number, later |
| `unknown` | anything, look before you use it |
| `any` | no checking |
| `never` | nothing can be here |

### Finding out what it is

| Question | Write |
| --- | --- |
| text, number, true or false? | `typeof x === "string"` |
| a list? | `Array.isArray(x)` |
| there at all? | `x !== undefined` |
| has it this part? | `"id" in x` |
| made from this class? | `x instanceof Error` |
| which of the shapes? | `x.status === "moving"` |

### Missing values

| Write | Does |
| --- | --- |
| `p?.to` | `to`, or undefined if there is no `p` |
| `x ?? "none"` | `x`, or this if null or undefined |
| `x ??= []` | sets `x` if it is null or undefined |

### Common messages

| Code | It means |
| --- | --- |
| `TS2322` | this value doesn’t fit there |
| `TS2345` | this argument doesn’t fit |
| `TS2339` | there is no such property |
| `TS2304` | unknown name |
| `TS2532`, `TS18048` | it may be undefined |
| `TS2366` | a path without `return` |
| `TS7006` | a parameter needs a type |
| `TS7016` | a library without types |

### Commands

| Type | To |
| --- | --- |
| `npx tsc` | check everything |
| `npx tsc --watch` | check after each save |
| `node file.ts` | run |
| `node --test` | run the tests |

## Answers

### A checker that reads along

1. Only the second. Quotes make a text, whatever is between them, and `b` promises a number.
2. The checker knows about kinds of values, not about your intentions. If you multiply where you should add, both are numbers and it is content. You still need to look at results, and to write tests.
3. `tsc` reports TS2322. Node prints `Depot 7 has forty shelves`, because it threw the note away without reading it.
4. `const shelves = 40;`, with a gap of spaces before the equals sign. Node puts them where the note was, so that line and column numbers stay the same.

### Everyday types

1. `string`, `boolean[]`, `boolean`, `string[]`. In the last one, a number goes into the small function and a text comes out.
2. Start with the first one, or with 0 if you know that no weight is below it. `Math.max(...weights)` does it in one call, and gives `-Infinity` for an empty list.

   ```typescript run
   const weights = [2.5, 0.4, 11, 3];
   let heaviest = 0;
   for (const w of weights) {
     if (w > heaviest) {
       heaviest = w;
     }
   }
   console.log(heaviest);
   ```

   ```output
   11
   ```

3. They wanted a counter and made a text. `count + 1` gives `"01"`, which is still a text, so the second line passes. Only the third is refused. Start with `let count = 0`.
4. The type says `number` and the value is `undefined`, JavaScript’s word for “nothing there”. It’s one of the few places where the checker is too trusting. The setting `noUncheckedIndexedAccess` makes the type `number | undefined`, and `npx tsc --init` switches it on in the file it makes.

### Functions

1. 14 instead of 7. Every call that leaves out the second argument changes, and the checker says nothing, because all types still fit. Defaults are part of what you promised.
2. Dividing 0 by 0 gives `NaN`, “not a number”, and it spreads into everything you calculate with it. Decide on purpose. Here an empty list is treated as a mistake by the caller.

   ```typescript run
   function average(numbers: number[]): number {
     if (numbers.length === 0) {
       throw new Error("No numbers to average");
     }
     let total = 0;
     for (const n of numbers) {
       total += n;
     }
     return total / numbers.length;
   }
   console.log(average([2, 4, 9]));
   ```

   ```output
   5
   ```

3. `(id: string) => boolean`. The name of the parameter is only for the reader, and any name will do.
4. Yes. `map` calls the function for each text and passes the position as a second argument, too. A function may take fewer arguments than it is offered, so TypeScript allows it.

### The shape of a thing

1. The question mark belongs to the name, and TypeScript then doesn’t mind that the second item has no day.

   ```typescript run
   type Todo = { text: string; done: boolean; day?: string };
   const todos: Todo[] = [
     { text: "Call Oslo", done: false, day: "2026-05-04" },
     { text: "Buy tape", done: true },
   ];
   console.log(todos.filter(t => !t.done).length, "open");
   ```

   ```output
   1 open
   ```

2. It works, since the needed part is there. Through `x` you can only reach `kilos`. The other parts still exist, but the note on `x` doesn’t mention them.
3. `map` makes a new list. The item that matches is copied with one change, and the others are passed on as they are.

   ```typescript run
   type Todo = { text: string; done: boolean };

   function finish(items: readonly Todo[], text: string): Todo[] {
     return items.map(t => t.text === text ? { ...t, done: true } : t);
   }

   const before = [{ text: "Buy tape", done: false }];
   const after = finish(before, "Buy tape");
   console.log(before[0].done, after[0].done);
   ```

   ```output
   false true
   ```

4. `"Olso"` is a string as well. The type is right and says too little.

### This or that

1. A lookup table with `Record<Size, number>` must have all three sizes, or it is refused.

   ```typescript run
   type Size = "S" | "M" | "L";
   const prices: Record<Size, number> = { S: 5, M: 8, L: 12 };

   function price(size: Size): number {
     return prices[size];
   }
   console.log(price("M"));
   ```

   ```output
   8
   ```

2. Both branches return the same type, so the caller doesn’t have to think about it any more.

   ```typescript run
   function toList(value: string | string[]): string[] {
     return Array.isArray(value) ? value : [value];
   }
   console.log(toList("Oslo"), toList(["Graz", "Riga"]));
   ```

   ```output
   [ 'Oslo' ] [ 'Graz', 'Riga' ]
   ```

3. `string`. If it were null, the function would have returned. An empty text counts as false too, so it returns for `""` as well. If an empty text is a valid value, write `x === null`.
4. One shape for each method. `{ method: "card"; card: string } | { method: "bank"; iban: string }`. With the question marks, a payment with neither or both was allowed, and somebody would have had to check for it everywhere.
5. Add the shape to the type, and the checker points at `report`, which then lacks a `return` for that case. Add `case "returned"`. You didn’t have to search for the place.

### Data from outside

1. The result of `JSON.parse` is `any`, and `any` fits everywhere. At run time `n` is `true`. Write `const n: unknown` and you’re forced to look.
2. Keep the texts in one list and make the type from it. `as const` tells TypeScript that the list never changes, so it remembers the exact texts.

   ```typescript run
   const statuses = ["waiting", "moving", "delivered"] as const;
   type Status = typeof statuses[number];

   function isStatus(value: unknown): value is Status {
     return statuses.some(s => s === value);
   }
   console.log(isStatus("moving"), isStatus("Moving"), isStatus(3));
   ```

   ```output
   true false false
   ```

   Here `as const` is harmless. It makes the type more exact, and doesn’t claim anything that isn’t so.
3. The types are right, and the values are nonsense. A guard for the shape doesn’t replace rules about the content. Add `value.kilos > 0` if every parcel in your program should have a real weight.
4. Ask, and decide what happens if the answer is no.

   ```typescript run
   function idOf(value: unknown): string {
     if (typeof value === "object" && value !== null
         && "id" in value && typeof value.id === "string") {
       return value.id;
     }
     throw new Error("No id");
   }
   console.log(idOf({ id: "P-1041" }));
   ```

   ```output
   P-1041
   ```

### One function, many types

1. `never` for the empty list, because there isn’t anything in it, so the result can only be `undefined`. In the other, `string | number`.
2. The caller says how to find the group. TypeScript works out that `p` is a parcel from the first argument.

   ```typescript run
   function groupBy<T>(
     items: T[], key: (item: T) => string,
   ): Record<string, T[]> {
     const groups: Record<string, T[]> = {};
     for (const item of items) {
       (groups[key(item)] ??= []).push(item);
     }
     return groups;
   }
   const parcels = [{ to: "Oslo", n: 1 }, { to: "Riga", n: 2 },
                    { to: "Oslo", n: 3 }];
   console.log(groupBy(parcels, p => p.to));
   ```

   ```output
   {
     Oslo: [ { to: 'Oslo', n: 1 }, { to: 'Oslo', n: 3 } ],
     Riga: [ { to: 'Riga', n: 2 } ]
   }
   ```

   `??=` puts an empty list there if the group is new.
3. No. The list says that `T` is a number, and `"none"` isn’t. If you want to allow it, use two gaps: `first<T, U>(items: T[], otherwise: U): T | U`.
4. It promises a parcel, and it can’t know. `T` appears once, only in the result, so it is a hidden `as`. Treat the result like data from outside.

### Types made from types

1. `type NewParcel = Omit<Parcel, "id">`. The function that stores it returns a `Parcel`, with the number it has given out.
2. `{}` would fit. Everything is optional, so an empty object is a perfectly good `Partial<Parcel>`. It suits a change, where “nothing” is allowed, and doesn’t suit a complete thing.
3. `Record<Status, number>`. If you start with `{}`, the checker lists the missing ones, so write them all with 0. For a table that may have gaps, use `Partial<Record<Status, number>>`.
4. `as const` after the list. Without it, TypeScript assumes that you may add other texts, and the type is `string[]`. Then `typeof sizes[number]` gives the union.

### Files, settings and other people’s code

1. `Parcel` is only a type, and Node has erased it from `parcel.ts`. It then looks for something that isn’t there. Write `import type { Parcel }` or `{ type Parcel }`. The setting `verbatimModuleSyntax` makes the checker insist on it.
2. The types for Node. Install `@types/node` and add `"types": ["node"]` to the settings.
3. When you give types to a helper, every file that uses it benefits at once. If you start at the top, everything the file imports is still `any`, and you check very little.
4. Keep `strict` on and convert fewer files. The others can stay JavaScript with `allowJs`, where nobody complains about them. With `strict` off, 300 unanswered questions become invisible, and `null` is again allowed everywhere.

### A parcel tracker, tested

1. Here is the whole program in one piece, shortened to two kinds of event.

   ```typescript run
   type State = { status: "waiting" }
              | { status: "delivered"; signedBy: string };
   const states = new Map<string, State>();

   function handle(line: string): string | undefined {
     const [kind, id, name] = line.split(",").map(s => s.trim());
     const old = states.get(id);
     if (kind === "arrived" && !old) {
       states.set(id, { status: "waiting" });
     } else if (kind === "delivered" && old?.status === "waiting") {
       states.set(id, { status: "delivered", signedBy: name });
     } else {
       return `can't do "${line}"`;
     }
   }

   const lines = ["arrived, P-1", "arrived, P-2", "delivered, P-1, Ines",
                  "delivered, P-1, Omar", "delivered, P-9, Tove"];
   lines.forEach((line, i) => {
     const problem = handle(line);
     if (problem) console.log(`line ${i + 1}: ${problem}`);
   });
   console.log(states);
   ```

   ```output
   line 4: can't do "delivered, P-1, Omar"
   line 5: can't do "delivered, P-9, Tove"
   Map(2) {
     'P-1' => { status: 'delivered', signedBy: 'Ines' },
     'P-2' => { status: 'waiting' }
   }
   ```

2. First `Event` gets a new shape. Then `apply` is reported, because one path has no `return`. You’ll probably want a state `"lost"` too, and that brings up the question whether a lost parcel may turn up again. `parse` isn’t reported. It returns “unknown event” for the new word, and that is where a test helps.
3. A `switch` over the status. The last stop is at the end of the list, and `at(-1)` fetches it.

   ```typescript run
   type State =
     | { status: "waiting" }
     | { status: "moving"; stops: string[] }
     | { status: "delivered"; signedBy: string };

   function where(s: State): string {
     switch (s.status) {
       case "waiting": return "waiting at the depot";
       case "moving": return `last seen in ${s.stops.at(-1)}`;
       case "delivered": return `signed for by ${s.signedBy}`;
     }
   }
   console.log(where({ status: "moving", stops: ["Bonn", "Kiel"] }));
   ```

   ```output
   last seen in Kiel
   ```

4. A line that makes no sense is normal here, and the program should go on with the next. With a result, the checker reminds the caller to look at `ok`. A thrown error stops everything unless somebody remembers to catch it, and no type says that it can happen.
