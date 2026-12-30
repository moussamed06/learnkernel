# Rust

## Your first program

People changing trains at Merrow Junction leave their bags with Ines. Her left-luggage office is a counter, a wall of shelves and a box of paper tags. A bag costs 3 euros for the first hour and 2 for each hour after that. Somebody comes back after five hours.

```rust run
fn main() {
    println!("Left luggage, Merrow Junction");
    println!("To pay: {}", 3 + 4 * 2);
}
```

```output
Left luggage, Merrow Junction
To pay: 11
```

`fn main()` starts the part of the program that runs first, and the curly brackets hold what it does. `println!` shows a line on the screen. Where the text has `{}`, Rust puts the value that follows the comma, so the sum is worked out and dropped into the sentence. Each statement ends with a semicolon.

The `!` is part of the name. It says that `println!` is a **macro**, a piece of code that writes more code before your program is built. For now it means: don’t forget the exclamation mark.

### Get Rust

Go to rust-lang.org and press Install. On a Mac or on Linux the page gives you one line to paste into a terminal. On Windows it gives you a program called `rustup-init.exe`, which may ask you to install Microsoft’s C++ build tools first. Say yes, and make some coffee, because that part is large. If the first program complains about a missing linker, install a C compiler: `xcode-select --install` on a Mac, the package `build-essential` on Ubuntu.

Close the terminal, open a new one, and ask whether it worked:

```console
rustc --version
cargo --version
```

Two version numbers mean you are ready. The programs in this book ran on Rust 1.100.

You also need an editor. Visual Studio Code with the extension called rust-analyzer underlines mistakes while you type and shows the type of every value. In a language with this many opinions, that saves a lot of walking back and forth.

### Let Cargo make the folder

`rustc` is the **compiler**. It turns the text you wrote into a program the computer can run. You will seldom call it yourself, because **Cargo** does it for you, along with a dozen other chores. Ask Cargo for a new project and go into its folder:

```console
cargo new office
cd office
```

Inside are a file called `Cargo.toml`, with the name of your project and its settings, and a folder `src` with one file in it, `main.rs`. Cargo has already written a small program there. Replace it with the one from the top of this chapter, save, and run it:

```console
cargo run
```

Cargo builds first and says so in a few lines of its own. Then come yours.

Three commands are worth learning now:

| Command | What it does |
| --- | --- |
| `cargo run` | Builds what changed, then runs it |
| `cargo check` | Looks for mistakes, builds nothing. The quick one |
| `cargo build --release` | Builds the fast version, for other people |

Without `--release` you get a program that is built quickly and runs slowly. That is what you want while you are writing it, and exactly wrong for measuring how fast Rust is.

### Built first, run later

Python reads your file and does what it says, line by line. Rust reads the whole file, checks it, and makes a separate program out of it. You will find that program in `target/debug`. Copy it to a computer of the same kind that has never heard of Rust, and it runs.

The checking is what people come for, and what they complain about. If one line on page nine makes no sense, nothing runs, not even page one.

### The first argument with the compiler

Leave out a quote and a semicolon now and then. The compiler will tell you. Here is a smaller mistake, one missing exclamation mark:

```rust run fail
fn main() {
    println("Left luggage");
}
```

```output
error[E0423]: cannot find function `println` in this scope
 --> main.rs:2:5
  |
2 |     println("Left luggage");
  |     ^^^^^^^ not found in this scope
  |
  = note: a macro named `println` exists in another namespace
help: use `!` to invoke the macro
  |
2 |     println!("Left luggage");
  |            +

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0423`.
```

Rust messages all have the same parts, and you can read them from the top.

- The first line has the word `error`, a code, and the complaint: there is no function called `println`.
- The line with the arrow says where: file, line 2, column 5.
- Then your own code is quoted, with `^^^` under the piece it means.
- `help` is a suggestion. Here it is the right one. The `+` marks what to add.
- The last line offers a longer explanation. `rustc --explain E0423` prints a page about this kind of mistake.

If there are several errors, repair the first and run `cargo check` again. The others are often echoes of it.

### Notes for people

Two slashes start a **comment**. The compiler skips the rest of the line.

```rust run
fn main() {
    // The first hour is dearer: it pays for the tag and the lifting.
    let first = 3;
    println!("First hour: {first}"); // a name fits in the brackets
}
```

```output
First hour: 3
```

`let` gives a value a name, and `{first}` between the curly brackets puts that value into the text. Only a name can go there. For a sum, use the empty `{}` and write the sum after the comma.

### Practice

1. What does this show? Decide before you run it.

   ```rust
   fn main() {
       println!("{} bags, {}", 2 + 1, "2 + 1");
   }
   ```

2. This program has three mistakes. Find them by reading, then let the compiler check your list.

   ```rust
   fn Main() {
       println!("Open from 6 to 23)
       println!("Closed on Sunday")
   }
   ```

3. A bag stays for nine hours. Print the price with the word `Price:` in front, and let the program do the sum.
4. Take the semicolon off the last line inside `main` in exercise 1. Does it still run? Then take it off the first of two `println!` lines. What changes?

## Names, numbers and types

A suitcase goes on the scale and the needle stops at 23. Ines writes the number on the tag. Ten minutes later the owner takes out a pair of boots, and the number has to change.

```rust run fail
fn main() {
    let weight = 23;
    println!("On the tag: {weight} kg");
    weight = 19;
    println!("Now: {weight} kg");
}
```

```output
error[E0384]: cannot assign twice to immutable variable `weight`
 --> main.rs:4:5
  |
2 |     let weight = 23;
  |         ------ first assignment to `weight`
3 |     println!("On the tag: {weight} kg");
4 |     weight = 19;
  |     ^^^^^^^^^^^ cannot assign twice to immutable variable
  |
help: consider making this binding mutable
  |
2 |     let mut weight = 23;
  |         +++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0384`.
```

In Rust a name keeps its first value unless you say otherwise. The compiler points at both places: `first assignment` is where the value was set, and `cannot assign twice` is where you tried to replace it. The `help` shows the repair, a small word that goes after `let`.

```rust run
fn main() {
    let mut weight = 23;
    println!("On the tag: {weight} kg");
    weight = 19;
    println!("Now: {weight} kg");
}
```

```output
On the tag: 23 kg
Now: 19 kg
```

`mut` is short for mutable, which means “can change”. Having to ask for it looks fussy on day one. Later, in a program of a few hundred lines, every `let` without `mut` is a value you can stop thinking about.

### Every value has a type

The **type** of a value says what kind of thing it is and how much room it takes. Rust works out most types by itself. You can also write one after a colon.

```rust run
fn main() {
    let bags = 12;               // i32, a whole number
    let shelves: u8 = 40;        // a small one, never negative
    let weight = 18.5;           // f64, a number with a point
    let open = true;             // bool
    let platform = 'B';          // char, one character
    let town = "Merrow";         // &str, a text

    println!("{bags} bags on {shelves} shelves in {town}");
    println!("{weight} kg, platform {platform}, open: {open}");
}
```

```output
12 bags on 40 shelves in Merrow
18.5 kg, platform B, open: true
```

Whole numbers come in sizes. The letter says whether they may be negative, and the number how many bits they use:

| Type | Smallest | Largest |
| --- | --- | --- |
| `u8` | 0 | 255 |
| `i32` | about minus 2 billion | about 2 billion |
| `u32` | 0 | about 4 billion |
| `i64`, `u64` | | Nineteen or twenty digits |
| `usize` | 0 | Depends on the computer |

If you have no reason to choose, use `i32`. Use `usize` for counting things in memory, because lists want it. For amounts of money, count cents in a `u32` or `i64`. Numbers with a point can’t hold most decimal fractions exactly. `0.1 + 0.2` prints as `0.30000000000000004`. With `{:.2}` you round it to two digits for the eye, and the value behind it stays as crooked as it was.

### Numbers don’t mix by themselves

Three bags weigh 40.5 kilos together. What is the average?

```rust run fail
fn main() {
    let total = 40.5;
    let bags = 3;
    println!("{:.1}", total / bags);
}
```

```output
error[E0277]: cannot divide `{float}` by `{integer}`
 --> main.rs:4:29
  |
4 |     println!("{:.1}", total / bags);
  |                             ^ no implementation for `{float} / {integer}`
  |
  = help: the trait `Div<{integer}>` is not implemented for `{float}`
  = help: the following other types implement trait `Div<Rhs>`:
            `&f128` implements `Div<f128>`
            `&f128` implements `Div`
            `&f16` implements `Div<f16>`
            `&f16` implements `Div`
            `&f32` implements `Div<f32>`
            `&f32` implements `Div`
            `&f64` implements `Div<f64>`
            `&f64` implements `Div`
          and 62 others

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0277`.
```

A number with a point can’t be divided by a whole number. Many languages would convert one of them without telling you. Rust wants to see it in the code. The long list under `help` shows which divisions do exist, and it is there because dividing is something a type can learn, which you’ll do yourself in the chapter about traits.

Convert with `as` when a whole number has to become one with a point:

```rust run
fn main() {
    let total = 40.5;
    let bags = 3;
    println!("{:.1}", total / bags as f64);
    println!("{} {}", 7 / 2, 7 % 2);
}
```

```output
13.5
3 1
```

Dividing two whole numbers gives a whole number, and `%` gives what is left over. Seven bags on two trolleys make three each, with one still on the floor.

`as` also squeezes a large whole number into a smaller type, and there it bites. It cuts off whatever doesn’t fit and says nothing.

```rust run
fn main() {
    let grams = 18_900;
    println!("{}", grams as u8);
    println!("{:?}", u8::try_from(grams));
}
```

```output
212
Err(TryFromIntError(PosOverflow))
```

A `u8` stops at 255, so `18_900 as u8` starts over at zero again and again until 212 is left. `try_from` checks first and reports the problem, in a form you’ll learn to open in the chapter about errors. (The underscore in `18_900` is only there for your eyes.) Use `as` when you know the value fits. When it comes from outside, use `try_from`.

### When a number runs out of room

```rust
fn main() {
    let mut free: u8 = 2;
    for _ in 0..3 {
        free -= 1;
        println!("{free} shelves free");
    }
}
```

```output
1 shelves free
0 shelves free

thread 'main' (30680) panicked at main.rs:4:9:
attempt to subtract with overflow
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
```

A third shelf was taken from none. This time the compiler couldn’t see it coming, so the program stopped while it ran. Rust calls that a **panic**. The message has the file, the line and the reason. The number after `main` belongs to this one run, so yours will be different.

That check is made in the version you build while writing. In a `--release` build the same line silently continues at 255, unless you ask for the check in `Cargo.toml`. If running out is possible, say what should happen: `free.saturating_sub(1)` stops at the edge, `wrapping_sub` starts again from the other side, and `checked_sub` answers `None`, which means “there is no answer”.

### The same name again

```rust run
fn main() {
    let weight = "23";
    let weight: i32 = weight.parse().unwrap();
    let weight = weight + 1;
    println!("{weight}");
}
```

```output
24
```

A second `let` with the same name makes a new value and hides the old one. That is **shadowing**. It is allowed without `mut`, and the type may change, which is what makes it useful: the text from the tag and the number inside it are the same thing in two forms, and you don’t need to invent `weight_text`.

`parse` tries to read a number out of a text. The type after the colon tells it which kind of number. `unwrap` means “I am sure this worked”. We’ll replace it soon.

### Tuples and constants

```rust run
const MAX_KG: i32 = 30;

fn main() {
    let tag = (117, "red rucksack", 14);
    let (number, what, kg) = tag;
    println!("{number}: {what}, {} kg to spare", MAX_KG - kg);
    println!("{}", tag.1);
}
```

```output
117: red rucksack, 16 kg to spare
red rucksack
```

Brackets around several values make a **tuple**. You take it apart with names, as in the second line, or by position with a dot and a number, counted from zero.

A `const` usually stands outside the functions and needs its type written down. Its value is fixed while the program is being built.

### Practice

1. What does each line print?

   ```rust
   fn main() {
       println!("{}", 17 / 5);
       println!("{}", 17 % 5);
       println!("{}", 17.0 / 5.0);
       println!("{}", 'a' < 'b');
   }
   ```

2. A traveller pays 1850 cents. Print it as euros and cents, `18.50`, using only whole numbers. Then try it with 1805.
3. The compiler refuses this. Say why before you ask it, and repair it in two different ways.

   ```rust
   fn main() {
       let count = 5;
       count = count + 1;
       println!("{count}");
   }
   ```

4. Print the largest `u8`, `i32` and `u64`. Each type has a constant for it, written like `u8::MAX`.

## Choices and loops

At half past eleven at night a man brings a cello. It is too heavy for the top shelf, it won’t fit on the lower one, and the office closes at midnight. Every one of those is a question with a yes or a no.

```rust run
fn main() {
    let kg = 14;
    let long = true;

    if kg > 30 {
        println!("Too heavy, sorry");
    } else if long || kg > 20 {
        println!("On the floor, by the wall");
    } else {
        println!("On a shelf");
    }
}
```

```output
On the floor, by the wall
```

Rust tries the conditions from top to bottom and does the first block that fits. `||` means “or”, `&&` means “and”, and `!` in front of something turns yes into no. To compare, there are `==`, `!=`, `<`, `<=`, `>` and `>=`. No brackets around the condition, but the curly ones are required, even for one line.

The condition must be a `bool`. Some languages treat 0 as “no” and everything else as “yes”. Rust doesn’t guess what you meant: `if bags` gives ``expected `bool`, found integer``, and `if bags > 0` says it.

### An `if` has a value

```rust run
fn main() {
    let hours = 5;
    let cents = if hours == 0 {
        0
    } else {
        300 + (hours - 1) * 200
    };
    println!("{cents}");
}
```

```output
1100
```

The last line in each block has no semicolon, and so it becomes the value of the block. The whole `if` is then a value that `let` can take. Both sides must have the same type, since `cents` can only have one.

This is how Rust works everywhere: a block is worth whatever its last line is worth. Put a semicolon after it, and the block is worth nothing.

### For each

```rust run
fn main() {
    let weights = [23, 8, 31, 14];
    let mut total = 0;

    for kg in weights {
        if kg > 30 {
            println!("{kg} kg needs two people");
        }
        total += kg;
    }
    println!("{total} kg together");
}
```

```output
31 kg needs two people
76 kg together
```

The square brackets make an **array**, a row of values of the same type with a fixed length. `for` takes them one after another. `total += kg` is short for `total = total + kg`, and it is the reason `total` needs `mut`. The name `kg` doesn’t, because it is a new one each time round.

For plain numbers, use a range:

```rust run
fn main() {
    for hour in 1..=4 {
        println!("{hour} h: {} cents", 300 + (hour - 1) * 200);
    }
    for n in (0..3).rev() {
        print!("{n} ");
    }
    println!();
}
```

```output
1 h: 300 cents
2 h: 500 cents
3 h: 700 cents
4 h: 900 cents
2 1 0
```

`1..4` stops before 4, and `1..=4` includes it. `rev` walks backwards. `print!` without `ln` stays on the line.

If you need the position as well, `iter` walks along the row and `enumerate` counts the steps, from zero:

```rust run
fn main() {
    let shelf = ["rucksack", "cello", "hatbox"];
    for (place, what) in shelf.iter().enumerate() {
        println!("{}: {what}", place + 1);
    }
}
```

```output
1: rucksack
2: cello
3: hatbox
```

### While, and loop

```rust run
fn main() {
    let mut waiting = 7;
    while waiting > 0 {
        let taken = if waiting >= 3 { 3 } else { waiting };
        waiting -= taken;
        println!("The trolley takes {taken}, {waiting} left");
    }
}
```

```output
The trolley takes 3, 4 left
The trolley takes 3, 1 left
The trolley takes 1, 0 left
```

`while` asks before each round. If you don’t know in advance when to stop, `loop` goes round for ever, until `break` ends it. A `break` can carry a value out:

```rust run
fn main() {
    let mut cents = 300;
    let mut hours = 1;
    let enough_for = loop {
        if cents + 200 > 1000 {
            break hours;
        }
        cents += 200;
        hours += 1;
    };
    println!("Ten euros last {enough_for} hours");
}
```

```output
Ten euros last 4 hours
```

`continue` skips the rest of this round and starts the next. When loops sit inside each other, `break` ends the inner one. To end the outer one, give it a **label**, written with a single quote in front: `'search: for shelf in shelves`, and then `break 'search;`.

### `match`: every case has a place

```rust run
fn main() {
    for kg in [0, 4, 19, 30, 45] {
        let place = match kg {
            0 => "nothing on the scale",
            1..=9 => "top shelf",
            10..=20 | 30 => "low shelf",
            _ => "floor",
        };
        println!("{kg}: {place}");
    }
}
```

```output
0: nothing on the scale
4: top shelf
19: low shelf
30: low shelf
45: floor
```

`match` compares one value with several **patterns** and takes the first that fits. A pattern can be a value, a range, or a few choices with `|` between them. `_` fits everything. Like `if`, the whole thing has a value.

What if you forget a case?

```rust run fail
fn main() {
    let platform = 3;
    let side = match platform {
        1 => "left",
        2 => "right",
    };
    println!("{side}");
}
```

```output
error[E0004]: non-exhaustive patterns: `i32::MIN..=0_i32` and `3_i32..=i32::MAX` not covered
 --> main.rs:3:22
  |
3 |     let side = match platform {
  |                      ^^^^^^^^ patterns `i32::MIN..=0_i32` and `3_i32..=i32::MAX` not covered
  |
  = note: the matched value is of type `i32`
help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern, a match arm with multiple or-patterns as shown, or multiple match arms
  |
5 ~         2 => "right",
6 ~         i32::MIN..=0_i32 | 3_i32..=i32::MAX => todo!(),
  |

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0004`.
```

A screen is wider than this page, so long lines of a message run on into the next one here. The words are the compiler’s.

It has worked out which numbers nobody dealt with, and it lists them. `not covered` is worth more than it looks. When a case is added to your program next year, every `match` that forgot about it will raise its hand.

### Practice

1. How many lines does this print, and what is the last one?

   ```rust
   fn main() {
       for n in 0..10 {
           if n % 3 != 0 {
               continue;
           }
           println!("{n}");
       }
   }
   ```

2. Print the prices for 1 to 24 hours, but a day never costs more than 15 euros. Stop at the first hour that reaches the maximum.
3. This should say how a bag is stored, and doesn’t compile. What does the message mean by `()`?

   ```rust
   fn main() {
       let kg = 12;
       let place = if kg > 20 { "floor" };
       println!("{place}");
   }
   ```

4. Find the heaviest of `[23, 8, 31, 14]` with a loop, without looking up a ready-made way.

## Functions and a guessing game

The price rule is now written in three of your programs, and in January it goes up. A function keeps a rule in one place.

```rust run
fn price(hours: u32) -> u32 {
    if hours == 0 {
        return 0;
    }
    300 + (hours - 1) * 200
}

fn main() {
    println!("{}", price(5));
    println!("{}", price(0));
}
```

```output
1100
0
```

After the name come the **parameters**, each with its type. Here Rust doesn’t guess. The types of a function are a promise to everyone who calls it, so you write them down. The arrow gives the type of the answer.

The last line has no semicolon, so it is what the function gives back. `return` leaves early. Most Rust code uses `return` for the odd cases at the top and lets the last line speak for itself.

### The semicolon that ate the answer

```rust run fail
fn price(hours: u32) -> u32 {
    300 + (hours - 1) * 200;
}

fn main() {
    println!("{}", price(5));
}
```

```output
error[E0308]: mismatched types
 --> main.rs:1:25
  |
1 | fn price(hours: u32) -> u32 {
  |    -----                ^^^ expected `u32`, found `()`
  |    |
  |    implicitly returns `()` as its body has no tail or `return` expression
2 |     300 + (hours - 1) * 200;
  |                            - help: remove this semicolon to return this value

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0308`.
```

Read it slowly, because you will see this one often. `expected u32, found ()` compares the promise with what arrived. The function promised a number and delivered nothing. The word `implicitly` is the reason: with a semicolon after it, the last line is an order and no longer an answer, and a body without an answer gives back `()`. The `help` line has seen this before too.

### More than one answer

A tuple brings several values back at once.

```rust run
fn split(cents: u32) -> (u32, u32) {
    (cents / 100, cents % 100)
}

fn main() {
    let (euros, rest) = split(1905);
    println!("{:<10}{euros:>4}.{rest:02}", "cello");
}
```

```output
cello       19.05
```

`{:<10}` fills the text up to ten characters on the right, and `{euros:>4}` pushes the number to the right edge of four.

### Asking the person at the keyboard

Reading a line takes more words in Rust than in most languages:

```rust run in="23"
use std::io;

fn main() {
    println!("How heavy is the bag?");

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();

    let kg: i32 = line.trim().parse().unwrap();
    println!("{} kg under the limit", 30 - kg);
}
```

```output
How heavy is the bag?
7 kg under the limit
```

`use std::io` brings in the part of the standard library that deals with input and output. `String::new()` makes an empty text that can grow, and `read_line` adds to it what was typed. You hand it over with `&mut`, which says: you may change this, and I want it back afterwards.

The line arrives with the Enter key still in it. `trim` takes the white space off both ends, `parse` makes a number.

Somebody types “twenty”. What happens? The program panics: ``called `Result::unwrap()` on an `Err` value: ParseIntError { kind: InvalidDigit }``. `unwrap` was a promise that nothing would go wrong, and something did. The part in brackets is the reason `parse` gave. A better program looks at the answer before using it. `parse` gives back a **Result**, which is either `Ok` with the number inside or `Err` with the reason, and `match` can tell them apart.

### Build it: guess the number

The computer has a number between 1 and 100, and you have to find it. Each guess is compared with `cmp`, which has exactly three possible answers: `Less`, `Greater` and `Equal`. If the `match` left one out, the compiler would say so. Text that isn’t a number shouldn’t end the game:

```rust run in="50|sixty|75|62"
use std::cmp::Ordering;
use std::io;

fn read_guess() -> Option<u32> {
    let mut line = String::new();
    let bytes = io::stdin().read_line(&mut line).unwrap();
    if bytes == 0 {
        std::process::exit(0);
    }
    line.trim().parse().ok()
}

fn main() {
    let secret = 62;
    let mut tries = 0;
    println!("A number from 1 to 100. Your guess?");

    loop {
        let guess = match read_guess() {
            Some(number) => number,
            None => {
                println!("Digits, please");
                continue;
            }
        };
        tries += 1;
        match guess.cmp(&secret) {
            Ordering::Less => println!("Higher"),
            Ordering::Greater => println!("Lower"),
            Ordering::Equal => break,
        }
    }
    println!("Yes, {secret}. You needed {tries} tries");
}
```

```output
A number from 1 to 100. Your guess?
Higher
Digits, please
Lower
Yes, 62. You needed 3 tries
```

`read_guess` gives back an `Option`, which is `Some` with a number inside, or `None`. `ok()` turns the Result of `parse` into one, because here we don’t care why it failed. `read_line` reports how many bytes it read. Zero means the input has ended, and without that check the loop would go on asking an empty chair.

In the `match`, one arm gives a number and the other says `continue`. The types agree all the same, since `continue` never arrives at the `let`.

A secret that is always 62 gets old. Rust’s standard library has no dice. For that you add a **crate**, a package written by somebody else. In your project folder:

```console
cargo add rand
```

Cargo writes a line into `Cargo.toml` and downloads the crate at the next build. Its page on docs.rs shows how to ask for a number in a range. The name of that function has changed between versions, so copy it from the page that belongs to yours, and not from an old answer on the web.

### Practice

1. What is wrong here, and why does the compiler talk about a missing type?

   ```rust
   fn heavier(a, b) -> i32 {
       if a > b { a } else { b }
   }
   ```

2. Write `fn price_capped(hours: u32) -> u32`, which uses `price` and never answers more than 1500. Numbers have a method `min`.
3. What does this print?

   ```rust
   fn next(n: i32) -> i32 {
       let n = n + 1;
       n
   }

   fn main() {
       let n = 5;
       next(n);
       println!("{n} {}", next(n));
   }
   ```

4. Give the game a limit of seven tries. After the last one it says what the number was.

## Who owns the bag?

There is one paper tag per bag in Ines’s office. Whoever holds the tag can collect the bag. If two people held the same tag, one of them would collect, and the other would stand at the counter with a claim to something that is gone.

Rust treats values the same way.

```rust run fail
fn main() {
    let ines = String::from("blue rucksack");
    let traveller = ines;
    println!("{traveller}");
    println!("{ines}");
}
```

```output
error[E0382]: borrow of moved value: `ines`
 --> main.rs:5:16
  |
2 |     let ines = String::from("blue rucksack");
  |         ---- move occurs because `ines` has type `String`, which does not implement the `Copy` trait
3 |     let traveller = ines;
  |                     ---- value moved here
4 |     println!("{traveller}");
5 |     println!("{ines}");
  |                ^^^^ value borrowed here after move
  |
help: consider cloning the value if the performance cost is acceptable
  |
3 |     let traveller = ines.clone();
  |                         ++++++++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0382`.
```

This program would be fine in most languages. Here it is the first message that sends people back to the bookshop, so read it one line at a time.

- `borrow of moved value: ines`. The name `ines` was used after its value had left. Printing something **borrows** it, which means to look without taking.
- Under line 2: `move occurs because ines has type String, which does not implement the Copy trait`. This is the reason. Some types are copied when you assign them. `String` isn’t one of those.
- Under line 3: `value moved here`. This is where it left.
- Under line 5: `value borrowed here after move`. This is where you came with the old tag.
- `help` offers `.clone()`, a second text with the same content. It says `if the performance cost is acceptable`, which is the compiler’s way of raising an eyebrow.

Three places and one reason. Every ownership message is built like this: where the value was made, where it went, where you still wanted it.

### The three rules

1. Every value has one **owner**, the name that holds it.
2. There is only one owner at a time. Assigning a value to another name, or handing it to a function, **moves** it.
3. When the owner goes out of **scope**, at the closing bracket of its block, the value is cleared away.

You can watch the third rule at work. The first lines below teach a type to say goodbye. They belong to later chapters, so read only `main`.

```rust run
struct Bag(&'static str);

impl Drop for Bag {
    fn drop(&mut self) {
        println!("  {} is cleared away", self.0);
    }
}

fn main() {
    let _hatbox = Bag("hatbox");
    {
        let _cello = Bag("cello");
        println!("end of the inner block");
    }
    println!("end of main");
}
```

```output
end of the inner block
  cello is cleared away
end of main
  hatbox is cleared away
```

The cello goes at the inner bracket, the hatbox at the outer one. Nobody wrote a line to free the memory, and no helper walks round looking for things that are no longer used. Languages such as Python and Java have such a helper. C leaves it to you. In Rust the compiler knows where the owner ends, and puts the clearing up there.

Now rule 2 has a reason. If both `ines` and `traveller` owned the same text, it would be cleared away twice, and the second time it might already be somebody else’s memory. C programs have been broken into through that hole for decades.

### What moves, and what is copied

```rust run
fn main() {
    let kg = 23;
    let copy = kg;
    println!("{kg} {copy}");
}
```

```output
23 23
```

No complaint. A number has a fixed small size, so copying it is as cheap as passing it on. The types that work like this are called **Copy** types: all numbers, `bool`, `char`, references with `&`, and tuples or arrays made only of those.

A `String` is different. It has two parts. A small one, with a fixed size, holds an address, a length and how much room there is. The letters themselves lie elsewhere, in a large store called the **heap**, because nobody knows beforehand how many there will be. A move copies the small part and leaves the letters where they are:

```rust run
fn main() {
    let ines = String::from("blue rucksack");
    let before = ines.as_ptr();
    let traveller = ines;
    let after = traveller.as_ptr();
    println!("same letters in the same place: {}", before == after);

    let double = traveller.clone();
    println!("{}", double.as_ptr() == after);
    println!("{}", double == traveller);
}
```

```output
same letters in the same place: true
false
true
```

Moving a text of a million letters costs no more than moving a short one. `clone` really does write all the letters again in a new place. That is why Rust never clones behind your back, and why you can see each clone in the code.

### Handing a value to a function

```rust run fail
fn store(bag: String) {
    println!("{bag} goes on the shelf");
}

fn main() {
    let bag = String::from("hatbox");
    store(bag);
    println!("Where is the {bag}?");
}
```

```output
error[E0382]: borrow of moved value: `bag`
 --> main.rs:8:29
  |
6 |     let bag = String::from("hatbox");
  |         --- move occurs because `bag` has type `String`, which does not implement the `Copy` trait
7 |     store(bag);
  |           --- value moved here
8 |     println!("Where is the {bag}?");
  |                             ^^^ value borrowed here after move
  |
note: consider changing this parameter type in function `store` to borrow instead if owning the value isn't necessary
 --> main.rs:1:15
  |
1 | fn store(bag: String) {
  |    -----      ^^^^^^ this parameter takes ownership of the value
  |    |
  |    in this function
help: consider cloning the value if the performance cost is acceptable
  |
7 |     store(bag.clone());
  |              ++++++++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0382`.
```

A call is a move as well. The hatbox went into the parameter of `store`, and at the end of `store` it was cleared away. By line 8 it no longer exists.

The `note` is new. It points at the first line of the function and says, politely, that the function might be the thing to change: `consider changing this parameter type in function store to borrow instead if owning the value isn't necessary`. Two solutions are on offer, and they aren’t equally good. `clone` makes a second hatbox so that you can throw one away. Borrowing lets the function look at the only one, and that is the whole of the next chapter.

Before that, there is an older way. The function can give the value back:

```rust run
fn with_label(mut bag: String, number: u32) -> String {
    bag.push_str(&format!(" #{number}"));
    bag
}

fn main() {
    let bag = String::from("hatbox");
    let bag = with_label(bag, 117);
    println!("{bag}");
}
```

```output
hatbox #117
```

The value goes in, is changed, and comes out again. At every moment it had one owner. `format!` works like `println!`, but makes a `String` instead of showing it. The `mut` in front of the parameter is allowed because `with_label` owns the bag now, and an owner may decide that.

### Moves inside loops and branches

The compiler follows every path your program could take.

```rust run fail
fn main() {
    let tag = String::from("117");
    let mut basket = Vec::new();
    for _ in 0..2 {
        basket.push(tag);
    }
    println!("{}", basket.len());
}
```

```output
error[E0382]: use of moved value: `tag`
 --> main.rs:5:21
  |
2 |     let tag = String::from("117");
  |         --- move occurs because `tag` has type `String`, which does not implement the `Copy` trait
3 |     let mut basket = Vec::new();
4 |     for _ in 0..2 {
  |     ------------- inside of this loop
5 |         basket.push(tag);
  |                     ^^^ value moved here, in previous iteration of loop
  |
help: consider cloning the value if the performance cost is acceptable
  |
5 |         basket.push(tag.clone());
  |                        ++++++++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0382`.
```

`Vec` is a list that can grow, and `push` puts something in it, for keeps. `value moved here, in previous iteration of loop` means: the first time round was fine, and the second time there was no tag left. You meant two tags with the same number, so this is a case where `clone` is the honest answer:

```rust run
fn main() {
    let tag = String::from("117");
    let mut basket = Vec::new();
    for _ in 0..2 {
        basket.push(tag.clone());
    }
    println!("{} tags, and {tag}", basket.len());
}
```

```output
2 tags, and 117
```

Ask what you want before you obey the `help` line. Two things that go separate ways need two values. If you only wanted to look, a reference costs nothing. AI tools tend to add `clone()` until the compiler is quiet, and then the program works and does a lot of copying that nobody asked for.

### Practice

1. Which lines don’t compile? Write down who owns the text at each line.

   ```rust
   fn main() {
       let a = String::from("cello");
       let b = a;
       let c = b;
       println!("{c}");
       println!("{a}");
   }
   ```

2. Here the same thing is done with a number. Why does it work?

   ```rust
   fn double(n: i32) -> i32 {
       n * 2
   }

   fn main() {
       let kg = 12;
       println!("{} {kg}", double(kg));
   }
   ```

3. In what order are the bags cleared away? Guess, then run it with the `Drop` lines from this chapter.

   ```rust
   fn main() {
       let first = Bag("first");
       let _second = Bag("second");
       let _third = first;
       println!("end of main");
   }
   ```

4. Repair this without `clone`:

   ```rust
   fn shout(text: String) {
       println!("{}!", text.to_uppercase());
   }

   fn main() {
       let call = String::from("last train");
       shout(call);
       shout(call);
   }
   ```

## Borrowing

Nobody buys a suitcase in order to weigh it. The scale gets the bag for a second, shows a number, and the bag goes back to where it was.

```rust run
fn weight(bag: &String) -> usize {
    bag.len() * 2
}

fn main() {
    let bag = String::from("hatbox");
    let kg = weight(&bag);
    println!("The {bag} weighs {kg} kg");
}
```

```output
The hatbox weighs 12 kg
```

(In this office a bag weighs two kilos per letter. It saves us from inventing a scale.)

`&bag` makes a **reference**. It leads to the value and doesn’t own it. The parameter has the type `&String`, “a reference to a String”. When `weight` ends, the reference is gone and the hatbox stays where it was, since a function that never owned a thing has nothing to clear away.

Looking is all you may do with it:

```rust run fail
fn add_label(bag: &String) {
    bag.push_str(" #117");
}

fn main() {
    let bag = String::from("hatbox");
    add_label(&bag);
    println!("{bag}");
}
```

```output
error[E0596]: cannot borrow `*bag` as mutable, as it is behind a `&` reference
 --> main.rs:2:5
  |
2 |     bag.push_str(" #117");
  |     ^^^ `bag` is a `&` reference, so it cannot be borrowed as mutable
  |
help: consider changing this to be a mutable reference
  |
1 | fn add_label(bag: &mut String) {
  |                    +++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0596`.
```

`bag is a & reference, so it cannot be borrowed as mutable`. Turn that sentence round and you have the recipe: to change something you don’t own, you need a **mutable reference**, and the `help` line shows where to write it.

```rust run
fn add_label(bag: &mut String) {
    bag.push_str(" #117");
}

fn main() {
    let mut bag = String::from("hatbox");
    add_label(&mut bag);
    println!("{bag}");
}
```

```output
hatbox #117
```

There are three `mut`s in it, and each has its own job. The type says the function wants to change the text. `let mut` says the owner allows changes at all. `&mut bag` in the call is for the person reading: this line may change the bag.

### Many readers or one writer

A value may have any number of `&` references at the same time, or exactly one `&mut`. Never both. Here is why anybody would want such a rule.

```rust run fail
fn main() {
    let mut shelf = vec!["rucksack", "cello"];
    let first = &shelf[0];
    shelf.push("hatbox");
    println!("{first}");
}
```

```output
error[E0502]: cannot borrow `shelf` as mutable because it is also borrowed as immutable
 --> main.rs:4:5
  |
3 |     let first = &shelf[0];
  |                  ----- immutable borrow occurs here
4 |     shelf.push("hatbox");
  |     ^^^^^^^^^^^^^^^^^^^^ mutable borrow occurs here
5 |     println!("{first}");
  |                ----- immutable borrow later used here

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0502`.
```

- The first line gives the verdict: `cannot borrow shelf as mutable because it is also borrowed as immutable`.
- `immutable borrow occurs here` marks line 3. `first` leads into the shelf.
- `mutable borrow occurs here` marks line 4. `push` has to change the shelf. You wrote no `&mut`, but `push` takes one.
- `immutable borrow later used here` marks line 5. This is the line that makes it a problem.

A `Vec` keeps its values side by side. If there is no room for one more, it finds a larger place and moves everything over. `first` would still lead to the old place, where something else may be by now. In C this compiles. It even works, on most days.

You repair such a message by looking at the third place, the later use. If the reference is finished before the change, there is no conflict:

```rust run
fn main() {
    let mut shelf = vec!["rucksack", "cello"];
    let first = &shelf[0];
    println!("{first}");
    shelf.push("hatbox");
    println!("{}", shelf.len());
}
```

```output
rucksack
3
```

A borrow lasts until the last line that uses the reference. It needn’t last until the closing bracket. Moving one line is often the whole repair.

### Two writers

```rust run fail
fn main() {
    let mut note = String::from("Shelf 4");
    let ines = &mut note;
    let oskar = &mut note;
    ines.push_str(": cello");
    oskar.push_str(": empty");
    println!("{note}");
}
```

```output
error[E0499]: cannot borrow `note` as mutable more than once at a time
 --> main.rs:4:17
  |
3 |     let ines = &mut note;
  |                --------- first mutable borrow occurs here
4 |     let oskar = &mut note;
  |                 ^^^^^^^^^ second mutable borrow occurs here
5 |     ines.push_str(": cello");
  |     ---- first borrow later used here

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0499`.
```

Two people with a pencil on one card. You know the three places by now: first borrow, second borrow, first one used again. Let Ines finish before Oskar starts, and it compiles.

The rule pays its rent a second time in the chapter on threads, where two writers at the same moment are the classic way to ruin a number.

### The star follows the reference

```rust run
fn main() {
    let mut free = 40;
    let counter = &mut free;
    *counter -= 1;
    *counter -= 1;
    println!("{free}");

    let mut weights = vec![23, 8, 14];
    for kg in &mut weights {
        *kg += 1;
    }
    println!("{weights:?}");
}
```

```output
38
[24, 9, 15]
```

`counter` is a reference, and `*counter` is the number it leads to. This is called **dereferencing**. With a dot you don’t need the star, because `bag.len()` finds its own way. `{weights:?}` shows the list in the form programmers use, with its brackets.

The loop matters too. `for kg in &mut weights` lends the list to the loop. Three small signs decide what happens to a list:

| Loop | `kg` is | Afterwards |
| --- | --- | --- |
| `for kg in &weights` | `&i32`, to read | The list is still yours |
| `for kg in &mut weights` | `&mut i32`, to change | Still yours, changed |
| `for kg in weights` | `i32`, the value itself | The `Vec` is gone |

### You can’t take what you only borrowed

```rust run fail
fn main() {
    let shelf = vec![String::from("cello"), String::from("trunk")];
    let bag = shelf[0];
    println!("{bag}");
}
```

```output
error[E0507]: cannot move out of index of `Vec<String>`
 --> main.rs:3:15
  |
3 |     let bag = shelf[0];
  |               ^^^^^^^^ move occurs because value has type `String`, which does not implement the `Copy` trait
  |
help: consider borrowing here
  |
3 |     let bag = &shelf[0];
  |               +
help: consider cloning the value if the performance cost is acceptable
  |
3 |     let bag = shelf[0].clone();
  |                       ++++++++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0507`.
```

`cannot move out of index of Vec<String>`. `shelf[0]` points into the list. Taking the cello out would leave a hole with no owner, and the list would later clear away something that isn’t there. The suggestions are in the `help` lines: borrow it with `&shelf[0]`, or make a copy with `clone`. There is a third choice the compiler doesn’t list. `shelf.remove(0)` takes the bag out and closes the gap, which is what you want if it is really leaving.

The same thing happens in the other direction. You can’t give a value away while somebody is still looking at it. After `let look = &bag;` and `drop(bag);`, a later use of `look` gives `cannot move out of bag because it is borrowed`. If it were allowed, `look` would lead to nothing. That is a **dangling reference**, and Rust programs don’t have them.

### References that would outlive the value

```rust run fail
fn new_tag() -> &String {
    let tag = String::from("117");
    &tag
}

fn main() {
    println!("{}", new_tag());
}
```

```output
error[E0106]: missing lifetime specifier
 --> main.rs:1:17
  |
1 | fn new_tag() -> &String {
  |                 ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value, but there is no value for it to be borrowed from
help: consider using the `'static` lifetime, but this is uncommon unless you're returning a borrowed value from a `const` or a `static`
  |
1 | fn new_tag() -> &'static String {
  |                  +++++++
help: instead, you are more likely to want to return an owned value
  |
1 - fn new_tag() -> &String {
1 + fn new_tag() -> String {
  |

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0106`.
```

The function makes a tag, clears it away at its last bracket, and hands out directions to where it was. The message talks about a `missing lifetime specifier`, which has a chapter of its own. The line for today is the first `help`: `there is no value for it to be borrowed from`. Give back the value itself. With `-> String` and `tag` as the last line it moves out, and nothing is copied.

### Which one do I write?

| The function | Parameter |
| --- | --- |
| only looks | `&T`, and for text `&str` |
| changes what is there | `&mut T` |
| keeps it, stores it, sends it away | `T` |
| gets a number or a `bool` | the value, `u32` |

Start with `&`. Change it when the compiler or the work gives you a reason.

### Practice

1. Which of these three programs compiles?

   ```rust
   fn main() {
       let mut n = 1;
       let a = &n;
       let b = &n;
       println!("{a} {b}");
       n += 1;
       println!("{n}");
   }
   ```

   In the second, swap the lines `println!("{a} {b}");` and `n += 1;`. In the third, leave the order alone, but write `let b = &mut n;`.
2. Write `fn swap_ends(shelf: &mut Vec<i32>)`, which exchanges the first and the last value. A `Vec` has a method `swap(a, b)` that takes two positions. An empty list must survive.
3. Repair this in two ways, one that changes the order of the lines and one that doesn’t.

   ```rust
   fn main() {
       let mut waiting = vec![3, 1, 2];
       let last = &waiting[2];
       waiting.sort();
       println!("{last} {waiting:?}");
   }
   ```

4. `fn longest(bags: Vec<String>) -> usize` returns the length of the longest name. Every caller complains that their list is gone. Change the function, and show a caller who uses the list twice.

## Slices

A tag says `117 rucksack blue`. You need the word at the front. A first idea is to look for the space and remember its position:

```rust run
fn end_of_number(tag: &String) -> usize {
    for (i, letter) in tag.char_indices() {
        if letter == ' ' {
            return i;
        }
    }
    tag.len()
}

fn main() {
    let mut tag = String::from("117 rucksack blue");
    let end = end_of_number(&tag);
    tag.clear();
    println!("The number ends at {end}, and the tag is {tag:?}");
}
```

```output
The number ends at 3, and the tag is ""
```

The program is correct and the answer is worthless. `end` is a plain 3 that knows nothing about the tag, and the tag was emptied one line later. We need an answer that stays tied to the text it came from.

```rust run
fn number(tag: &str) -> &str {
    for (i, letter) in tag.char_indices() {
        if letter == ' ' {
            return &tag[..i];
        }
    }
    tag
}

fn main() {
    let tag = String::from("117 rucksack blue");
    println!("{}", number(&tag));
    println!("{}", number("88"));
}
```

```output
117
88
```

`&tag[..i]` is a **slice**: a reference to part of the text, from the start up to position `i`. It copies no letters. It is an address and a length. The type of a text slice is `&str`.

Now empty the tag too early:

```rust run fail
fn number(tag: &str) -> &str {
    &tag[..3]
}

fn main() {
    let mut tag = String::from("117 rucksack blue");
    let n = number(&tag);
    tag.clear();
    println!("{n}");
}
```

```output
error[E0502]: cannot borrow `tag` as mutable because it is also borrowed as immutable
 --> main.rs:8:5
  |
7 |     let n = number(&tag);
  |                    ---- immutable borrow occurs here
8 |     tag.clear();
  |     ^^^^^^^^^^^ mutable borrow occurs here
9 |     println!("{n}");
  |                - immutable borrow later used here

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0502`.
```

It is the message from the last chapter, and a mistake in the logic of the program has become a mistake the compiler can see. It knew that `n` comes from `tag`, although the work happened in another function, because the first line of `number` takes one reference and gives one back.

### `String` and `&str`

So that is where the `&str` came from that you have been using since the second chapter. A text in quotes is a slice of the program itself.

| | `String` | `&str` |
| --- | --- | --- |
| Owns its letters | yes | no, it looks at somebody’s |
| Can grow | yes | no |
| Good for | storing, building | parameters, looking |
| Make one from the other | `s.to_string()` | `&s` or `s.as_str()` |

Write `&str` for parameters. A function that asks for `&String` can’t be called with `"88"`, and one that asks for `&str` takes both, because `&String` turns into `&str` by itself.

A range can leave out either end:

```rust run
fn main() {
    let tag = "117 rucksack blue";
    println!("{}", &tag[..3]);
    println!("{}", &tag[4..12]);
    println!("{}", &tag[13..]);
    println!("{}", tag.split(' ').last().unwrap());
}
```

```output
117
rucksack
blue
blue
```

The positions count **bytes**, which are the same as letters only in plain English text. The chapter on text shows what an `é` does to them. Prefer methods such as `split` and `find`, which can’t miss.

### Slices of lists

```rust run
fn total(weights: &[i32]) -> i32 {
    let mut sum = 0;
    for kg in weights {
        sum += kg;
    }
    sum
}

fn main() {
    let monday = [23, 8, 31, 14];
    let week = vec![50, 41, 66];
    println!("{}", total(&monday));
    println!("{}", total(&week));
    println!("{}", total(&monday[1..3]));
    println!("{}", total(&[]));
}
```

```output
76
157
39
0
```

`&[i32]` is a slice of `i32`s. One function serves arrays, vectors, and parts of both. It is to `Vec` what `&str` is to `String`.

Several methods hand out slices, so you can work through a list in pieces:

```rust run
fn main() {
    let hours = [4, 6, 9, 3, 2, 8, 7];
    for pair in hours.windows(2) {
        if pair[1] > pair[0] + 2 {
            println!("jump from {} to {}", pair[0], pair[1]);
        }
    }
    for group in hours.chunks(3) {
        println!("{group:?}");
    }
    let (early, late) = hours.split_at(4);
    println!("{early:?} {late:?}");
}
```

```output
jump from 6 to 9
jump from 2 to 8
[4, 6, 9]
[3, 2, 8]
[7]
[4, 6, 9, 3] [2, 8, 7]
```

`windows(2)` slides along one step at a time. `chunks(3)` cuts the list up, and the last piece is as short as it has to be.

### Changing part of a list

A slice can be mutable. Then a function can work on one half and never see the other. But `&mut shelf[..2]` and `&mut shelf[2..]` at the same time are refused as two writers. The halves don’t overlap, which you can see and the compiler can’t: it treats a borrow of any part of `shelf` as a borrow of the shelf. Its `help` line knows the way out, a method whose whole job is to cut something in two.

```rust run
fn main() {
    let mut shelf = [5, 3, 9, 1];
    let (left, right) = shelf.split_at_mut(2);
    left[0] = right[1];
    right.sort();
    println!("{shelf:?}");
}
```

```output
[1, 3, 1, 9]
```

The compiler is careful rather than clever. It turns down some programs that would have been fine, and somebody has usually written the method you need for those.

### Matching the shape of a slice

```rust run
fn describe(queue: &[&str]) -> String {
    match queue {
        [] => String::from("nobody"),
        [one] => format!("only {one}"),
        [first, .., last] => format!("{first} to {last}"),
    }
}

fn main() {
    println!("{}", describe(&[]));
    println!("{}", describe(&["Ana"]));
    println!("{}", describe(&["Ana", "Bo", "Cy"]));
}
```

```output
nobody
only Ana
Ana to Cy
```

`..` in a slice pattern stands for “any number of others”. There is no way to forget the empty list here, since the compiler would list `&[]` as not covered.

### Practice

1. What does this print?

   ```rust
   fn main() {
       let a = [10, 20, 30, 40, 50];
       let s = &a[1..4];
       println!("{} {} {:?}", s.len(), s[0], &s[1..]);
   }
   ```

2. Change `number` so that it gives back the last word instead, with the method `rfind(' ')`. It answers `Some(position)` or `None`.
3. With a `Vec` of five values, `&a[2..9]` compiles and then stops the program. Write `fn part(list: &[i32], from: usize, to: usize) -> &[i32]` that never panics and gives back whatever there is. `min` will help.
4. Write `fn is_sorted_up(list: &[i32]) -> bool` with `windows`. What should it say about a list with one value?

## Structs and methods

A tuple `(117, "red rucksack", 14)` was fine for one afternoon. Then Oskar added the hour of arrival at the front, and every `.1` in the program meant something else.

```rust run
struct Bag {
    number: u32,
    what: String,
    kg: u32,
}

fn main() {
    let mut bag = Bag {
        number: 117,
        what: String::from("rucksack"),
        kg: 14,
    };
    bag.kg += 2;
    println!("{}: {}, {} kg", bag.number, bag.what, bag.kg);
}
```

```output
117: rucksack, 16 kg
```

A **struct** is a type of your own, made of **fields** with names. To make one you fill in every field, in any order. Leave one out and the program doesn’t compile, so there are no half-made bags. The names stay right when somebody adds a field.

`what` is a `String` here and not a `&str`, because a bag should own its description. A struct that only borrows is possible and needs a lifetime, which comes later.

### Methods

```rust run
struct Bag {
    what: String,
    kg: u32,
}

impl Bag {
    fn new(what: &str, kg: u32) -> Self {
        Self { what: what.to_string(), kg }
    }

    fn is_heavy(&self) -> bool {
        self.kg > 20
    }

    fn pack(&mut self, kg: u32) {
        self.kg += kg;
    }

    fn collect(self) -> String {
        format!("Goodbye, {}", self.what)
    }
}

fn main() {
    let mut bag = Bag::new("trunk", 18);
    println!("{}", bag.is_heavy());
    bag.pack(5);
    println!("{}", bag.is_heavy());
    println!("{}", bag.collect());
}
```

```output
false
true
Goodbye, trunk
```

The `impl` block holds the functions that belong to the type. A function whose first parameter is `self` is a **method**, and you call it with a dot. `new` has no `self`, so you call it with the name of the type and two colons. It isn’t a special word, only the name everybody uses. `Self` is short for `Bag`, and `kg` alone is short for `kg: kg`.

The three forms of `self` are the three ways of the last chapters. `&self` looks, `&mut self` changes, and `self` takes the bag and doesn’t give it back:

```rust run fail
struct Bag {
    what: String,
}

impl Bag {
    fn collect(self) -> String {
        format!("Goodbye, {}", self.what)
    }
}

fn main() {
    let bag = Bag { what: String::from("trunk") };
    println!("{}", bag.collect());
    println!("{}", bag.collect());
}
```

```output
error[E0382]: use of moved value: `bag`
  --> main.rs:14:20
   |
12 |     let bag = Bag { what: String::from("trunk") };
   |         --- move occurs because `bag` has type `Bag`, which does not implement the `Copy` trait
13 |     println!("{}", bag.collect());
   |                        --------- `bag` moved due to this method call
14 |     println!("{}", bag.collect());
   |                    ^^^ value used here after move
   |
note: `Bag::collect` takes ownership of the receiver `self`, which moves `bag`
  --> main.rs:6:16
   |
 6 |     fn collect(self) -> String {
   |                ^^^^

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0382`.
```

`collect takes ownership of the receiver self`. The receiver is the value in front of the dot. A bag can’t be collected twice, and the compiler has learnt that rule from one word in your code. Look for places like this in your own work: something that should happen once can take `self`.

### Printing a whole struct

Try `println!("{bag:?}")` with the struct above and you get `Bag doesn't implement Debug`. Rust doesn’t know how a `Bag` should look on the screen. The `help` says what to do: add `#[derive(Debug)]` on the line above the struct. **Derive** asks the compiler to write some ordinary code for you.

```rust run
#[derive(Debug, Clone, PartialEq, Default)]
struct Bag {
    number: u32,
    what: String,
    fragile: bool,
}

fn main() {
    let bag = Bag {
        number: 117,
        what: String::from("hatbox"),
        ..Default::default()
    };
    println!("{bag:?}");
    println!("{}", bag == bag.clone());
}
```

```output
Bag { number: 117, what: "hatbox", fragile: false }
true
```

`{:?}` prints for programmers, and `{:#?}` spreads the same thing over several lines. `Clone` gives `clone()`, `PartialEq` gives `==`, and `Default` gives an empty value for every field. `..Default::default()` fills in the fields you didn’t mention.

Add `Copy` to the list only for small types without a `String` or a list inside. A position with an `x` and a `y` is a good case.

### A type for one number

Tag 14 and 14 kilos are both a `u32`, and sooner or later somebody swaps them.

```rust run
struct Tag(u32);
struct Kg(u32);

fn store(tag: Tag, weight: Kg) {
    println!("{}: {} kg", tag.0, weight.0);
}

fn main() {
    store(Tag(117), Kg(14));
}
```

```output
117: 14 kg
```

A struct with brackets has fields without names, and with a single field it is called a **newtype**. It takes no more room than the number. Call `store(Kg(14), Tag(117))`, and the compiler refuses and adds `help: swap these arguments`.

### Practice

1. Add a method `label(&self) -> String` to `Bag` that gives `#117 rucksack (14 kg)`. Why `&self` and not `self`?
2. Write a struct `Shelf` with a name and a `Vec<u32>` of weights, and with methods `add` and `total`. Which of them needs `&mut self`?
3. This doesn’t compile. Which field has gone, and why is the other still there?

   ```rust
   struct Bag { what: String, kg: u32 }

   fn main() {
       let bag = Bag { what: String::from("trunk"), kg: 20 };
       let name = bag.what;
       println!("{name} {}", bag.kg);
       println!("{}", bag.what);
   }
   ```

4. `Bag` gets a method `fn heavier(self, other: Bag) -> Bag`. After `let c = a.heavier(b);` neither `a` nor `b` can be used. Write a version that borrows both and gives back a `bool`.

## Enums and match

What can happen to a bag? It waits on a shelf, or it was collected, or it was sent on to another town. A shelf number means something only in the first case, and an address only in the last. If you made a struct with all those fields, most of them would be empty most of the time, and nobody could say which.

```rust run
enum Status {
    OnShelf(u32),
    Collected,
    SentOn { town: String, cents: u32 },
}

fn describe(status: &Status) -> String {
    match status {
        Status::OnShelf(n) => format!("on shelf {n}"),
        Status::Collected => String::from("collected"),
        Status::SentOn { town, .. } => format!("sent to {town}"),
    }
}

fn main() {
    let sent = Status::SentOn { town: "Lund".into(), cents: 900 };
    for status in [Status::OnShelf(4), Status::Collected, sent] {
        println!("{}", describe(&status));
    }
}
```

```output
on shelf 4
collected
sent to Lund
```

An **enum** is a type with a list of **variants**, and a value is always exactly one of them. Each variant can carry its own data, or none. The only way to reach the shelf number is to open the value with a `match`, and then you are in the arm where there is one. `..` skips the fields you don’t need.

### The compiler as a to-do list

In spring the office starts to auction bags that nobody fetches. Add a variant and touch nothing else:

```rust run fail
enum Status {
    OnShelf(u32),
    Collected,
    Auctioned,
}

fn is_here(status: &Status) -> bool {
    match status {
        Status::OnShelf(_) => true,
        Status::Collected => false,
    }
}

fn main() {
    println!("{}", is_here(&Status::Auctioned));
}
```

```output
error[E0004]: non-exhaustive patterns: `&Status::Auctioned` not covered
  --> main.rs:8:11
   |
 8 |     match status {
   |           ^^^^^^ pattern `&Status::Auctioned` not covered
   |
note: `Status` defined here
  --> main.rs:1:6
   |
 1 | enum Status {
   |      ^^^^^^
...
 4 |     Auctioned,
   |     --------- not covered
   = note: the matched value is of type `&Status`
help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown
   |
10 ~         Status::Collected => false,
11 ~         &Status::Auctioned => todo!(),
   |

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0004`.
```

`pattern &Status::Auctioned not covered`. In a large program you get one such message for each place that has to make up its mind. That only works if you don’t write `_ => false` in the first place. Use `_` for numbers and text, where the cases never end, and name the variants of your own enums.

### Conditions inside patterns

```rust run
enum Event {
    Arrived { kg: u32, fragile: bool },
    Left(u32),
}

fn advice(event: &Event) -> &'static str {
    match event {
        Event::Arrived { fragile: true, .. } => "carry it yourself",
        Event::Arrived { kg: 31.., .. } => "ask for help",
        Event::Arrived { kg, .. } if kg % 2 == 1 => "odd, but fine",
        Event::Arrived { .. } => "low shelf",
        Event::Left(1 | 2) => "wipe the front shelves",
        Event::Left(_) => "nothing to do",
    }
}

fn main() {
    println!("{}", advice(&Event::Arrived { kg: 40, fragile: true }));
    println!("{}", advice(&Event::Arrived { kg: 40, fragile: false }));
    println!("{}", advice(&Event::Arrived { kg: 7, fragile: false }));
    println!("{}", advice(&Event::Left(2)));
}
```

```output
carry it yourself
ask for help
odd, but fine
wipe the front shelves
```

A pattern can name a field and the value it must have. `31..` is a range without an end. The `if` after a pattern is a **guard**, for questions a pattern can’t ask. The first arm that fits wins, so the order matters: a heavy and fragile bag is carried by you. (`&'static str` is the type of a text written in the program itself. The chapter on lifetimes explains the name.)

### When only one case matters

```rust run
enum Status {
    OnShelf(u32),
    Collected,
}

fn walk_to(status: Status) -> String {
    let Status::OnShelf(n) = status else {
        return String::from("no need to walk");
    };
    format!("walk to shelf {n}")
}

fn main() {
    let status = Status::OnShelf(4);
    if let Status::OnShelf(n) = status
        && n > 3
    {
        println!("take the ladder");
    }
    println!("{}", walk_to(status));
    println!("{}", walk_to(Status::Collected));
}
```

```output
take the ladder
walk to shelf 4
no need to walk
```

`if let` runs a block when one pattern fits. Since Rust 1.88, in projects with edition 2024, you can add more conditions with `&&`. `let … else` is the opposite: it takes the value out, or leaves the function. Use it at the top of a function to get rid of the odd cases early. `matches!(status, Status::Collected)` is there for when all you want is a yes or a no.

### Practice

1. Make an enum `Payment` with `Cash(u32)`, `Card { last_digits: u16 }` and `Free`. Write a function that gives one line for a receipt.
2. Why does this print “other” for every bag? The compiler warns about it.

   ```rust
   const FRAGILE: u32 = 1;

   fn kind(n: u32) -> &'static str {
       match n {
           fragile => "other",
           FRAGILE => "fragile",
       }
   }
   ```

3. A bag on the shelf can be collected, and a collected bag can’t be collected again. Write `fn collect(status: Status) -> Status` that panics with a message if the bag isn’t on a shelf.
4. A traffic light by the platform goes from red to green to yellow to red. Write the enum and a method `next(self) -> Self`. Derive what you need to print it.

## Nothing, errors and the question mark

“What is on shelf 9?” Oskar goes and looks. The shelf is empty. Many languages have a special value for that, often called `null`, which can turn up anywhere and stops the program when you treat it as a bag. Rust has no such value. It has an enum with two variants, which you have already met:

```rust run
fn on_shelf(shelves: &[&str], n: usize) -> Option<String> {
    let what = shelves.get(n)?;
    if what.is_empty() { None } else { Some(what.to_string()) }
}

fn main() {
    let shelves = ["cello", "", "trunk"];
    for n in 0..4 {
        match on_shelf(&shelves, n) {
            Some(what) => println!("{n}: {what}"),
            None => println!("{n}: nothing"),
        }
    }
}
```

```output
0: cello
1: nothing
2: trunk
3: nothing
```

**Option** is either `Some` with a value inside or `None`. A function that may find nothing says so in its type, and you can’t use the value without opening the box. `get` is the careful form of `shelves[n]` and gives an Option too. The `?` behind it means: if this is `None`, leave the function now and answer `None`. If not, give me what is inside.

Forget to open the box, for example with `weights.first() + 1`, and the compiler answers `cannot add {integer} to Option<&i32>`. A number that may be missing isn’t a number.

For the common cases there are methods, and you’ll use them more than `match`:

```rust run
fn main() {
    let note: Option<&str> = None;
    println!("{}", note.unwrap_or("no note"));

    let kg: Option<u32> = Some(14);
    println!("{:?}", kg.map(|n| n * 1000));

    let mut place = Some("cello");
    let taken = place.take();
    println!("{taken:?} {place:?}");
}
```

```output
no note
Some(14000)
Some("cello") None
```

`|n| n * 1000` is a **closure**, a small function without a name, and has its own chapter. `take` is worth remembering for later. It moves the value out and leaves `None` in its place, so the owner never has a hole.

### Result: nothing, with a reason

If something can go wrong, `None` says too little. **Result** is either `Ok(value)` or `Err(reason)`.

```rust run
fn parse_kg(text: &str) -> Result<u32, String> {
    match text.trim().parse::<u32>() {
        Ok(n) if n <= 30 => Ok(n),
        Ok(n) => Err(format!("{n} kg is too heavy")),
        Err(e) => Err(format!("{text:?}: {e}")),
    }
}

fn main() {
    for text in ["23", "45", "twenty"] {
        println!("{:?}", parse_kg(text));
    }
}
```

```output
Ok(23)
Err("45 kg is too heavy")
Err("\"twenty\": invalid digit found in string")
```

There are no exceptions in Rust. An error is a value that a function gives back, and the signature tells you that it can. You can’t overlook it by accident either. If you ignore a Result, the compiler warns.

### The question mark

A line in the office book looks like `117;rucksack;14`. Reading it can fail in two places. With `match` every step would take five lines. With `?` it reads like the version where nothing goes wrong:

```rust run
use std::error::Error;

#[derive(Debug)]
struct Bag {
    number: u32,
    what: String,
    kg: u32,
}

fn parse_bag(line: &str) -> Result<Bag, Box<dyn Error>> {
    let mut parts = line.split(';');
    let number = parts.next().ok_or("empty line")?.parse()?;
    let what = parts.next().ok_or("no description")?.to_string();
    let kg = parts.next().ok_or("no weight")?.parse()?;
    Ok(Bag { number, what, kg })
}

fn main() {
    for line in ["117;rucksack;14", "118;cello", "119;trunk;heavy"] {
        match parse_bag(line) {
            Ok(bag) => println!("{bag:?}"),
            Err(e) => println!("{line}: {e}"),
        }
    }
}
```

```output
Bag { number: 117, what: "rucksack", kg: 14 }
118;cello: no weight
119;trunk;heavy: invalid digit found in string
```

`?` behind a Result takes out the value, or leaves the function with the error. `ok_or` turns an Option into a Result by adding the reason. `Box<dyn Error>` is a type that any error fits into, whether it comes from `parse` or is a text of your own. That is all a small program needs.

`?` needs somewhere to send the error. In a `main` that gives back nothing, the compiler answers that `?` can only be used `in a function that returns Result or Option`. So let `main` return a Result as well. An error then ends the program with a message and a failure code:

```rust run fail
use std::error::Error;

fn main() -> Result<(), Box<dyn Error>> {
    let kg: u32 = "fourteen".parse()?;
    println!("{kg}");
    Ok(())
}
```

```output
Error: ParseIntError { kind: InvalidDigit }
```

`Ok(())` at the end is “it went well, and there is nothing to report”.

### Your own error type

A text is good for a person and bad for a program, which would have to compare words to find out what happened. When the caller should react differently to different errors, use an enum.

```rust run
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum TagError {
    Unreadable(ParseIntError),
    Unknown(u32),
}

impl fmt::Display for TagError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            TagError::Unreadable(e) => write!(f, "can't read it: {e}"),
            TagError::Unknown(n) => write!(f, "no bag has tag {n}"),
        }
    }
}

impl From<ParseIntError> for TagError {
    fn from(e: ParseIntError) -> Self {
        TagError::Unreadable(e)
    }
}

fn shelf_of(tag: &str) -> Result<u32, TagError> {
    let n: u32 = tag.parse()?;
    if n < 200 { Ok(n / 10) } else { Err(TagError::Unknown(n)) }
}

fn main() {
    for tag in ["117", "888", "1l7"] {
        match shelf_of(tag) {
            Ok(shelf) => println!("shelf {shelf}"),
            Err(e) => println!("{e}"),
        }
    }
}
```

```output
shelf 11
no bag has tag 888
can't read it: invalid digit found in string
```

`Display` says how the error looks to people. `From` says how to turn a `ParseIntError` into a `TagError`, and `?` uses it by itself. To fit into a `Box<dyn Error>`, the type also needs the line `impl std::error::Error for TagError {}`. It is a fair amount of typing. The crate `thiserror` writes most of it for you, and `anyhow` is a comfortable replacement for `Box<dyn Error>`.

### Panic or Result?

Give back a Result when the outside world can cause the problem: a typing mistake, a missing file, a train that doesn’t come. Panic when only a bug in your own program can. `unwrap()` and `expect("…")` turn an error into a panic, and `expect` takes a sentence that says why you were so sure. In tests, in examples and in a first draft they are fine. In a program that others use, look for every `unwrap` before you hand it over.

### Practice

1. What does each line print?

   ```rust
   fn main() {
       let a: Option<i32> = Some(3);
       let b: Option<i32> = None;
       println!("{:?}", a.or(b));
       println!("{}", b.unwrap_or(7) + a.unwrap_or(7));
       println!("{:?}", a.filter(|n| *n > 5).map(|n| n * 2));
       println!("{:?}", "x".parse::<i32>().ok());
   }
   ```

2. Write `fn average(weights: &[u32]) -> Option<f64>`. When is the answer `None`?
3. Rewrite with `?`:

   ```rust
   fn double(a: &str) -> Result<i32, std::num::ParseIntError> {
       match a.parse::<i32>() {
           Ok(n) => Ok(n * 2),
           Err(e) => Err(e),
       }
   }
   ```

4. Add a variant `TooHeavy { kg: u32, limit: u32 }` to an error enum and write the function `check(kg: u32)` that uses it. What does the caller gain compared with a text?

## Lists, maps and sets

By noon there are sixty bags, and three questions keep coming back. Who is next? Where is number 117? Have we seen this number before? A list, a map and a set answer them.

```rust run
fn main() {
    let mut queue = vec!["Ana", "Bo"];
    queue.push("Cy");
    queue.insert(0, "Dr. Holm");
    println!("{queue:?}, {} waiting", queue.len());

    let served = queue.remove(0);
    println!("{served}, then {:?}", queue.first());
    println!("{:?} {:?}", queue.pop(), queue.contains(&"Bo"));
    println!("{:?}", queue.get(5));
}
```

```output
["Dr. Holm", "Ana", "Bo", "Cy"], 4 waiting
Dr. Holm, then Some("Ana")
Some("Cy") true
None
```

A `Vec` grows and shrinks at its end with `push` and `pop`. `insert` and `remove` in the middle work too, but everything behind that place has to move over. For a queue that is served at the front, `VecDeque` from `std::collections` has `push_back` and `pop_front`, and nothing needs to move.

`vec[5]` panics if there is no such place, and `vec.get(5)` answers `None`. Use the first when the place must exist.

### Sorting and tidying

```rust run
#[derive(Debug)]
struct Bag { what: &'static str, kg: u32 }

fn main() {
    let mut bags = vec![
        Bag { what: "trunk", kg: 31 },
        Bag { what: "hatbox", kg: 2 },
        Bag { what: "cello", kg: 14 },
    ];
    bags.sort_by_key(|b| b.kg);
    println!("{:?}", bags[0]);
    bags.sort_by(|a, b| b.what.cmp(a.what));
    println!("{:?}", bags[0]);
    bags.retain(|b| b.kg < 20);
    println!("{}", bags.len());
}
```

```output
Bag { what: "hatbox", kg: 2 }
Bag { what: "trunk", kg: 31 }
2
```

`sort_by_key` asks each bag for the value to sort by. `sort_by` compares two, and swapping `a` and `b` turns the order round. `retain` keeps what passes the test. Numbers with a point can’t be sorted with plain `sort`, because one of them, `NaN`, has no place in any order. Use `sort_by(f64::total_cmp)`.

### Maps

A **map** finds a value by its key, however many there are.

```rust run
use std::collections::HashMap;

fn main() {
    let mut shelf_of = HashMap::new();
    shelf_of.insert(117, "A4");
    shelf_of.insert(118, "B1");

    if let Some(shelf) = shelf_of.get(&117) {
        println!("117 is on {shelf}");
    }
    println!("{:?}", shelf_of.insert(117, "C2"));
    println!("{:?}", shelf_of.remove(&118));
    println!("{:?}", shelf_of.get(&118));
}
```

```output
117 is on A4
Some("A4")
Some("B1")
None
```

`insert` gives back the value that was there before, if any. You look something up with a reference to the key. Keys that are `String`s move into the map, like any other value.

Counting is what maps are used for most, and the `entry` method makes it one line:

```rust run
use std::collections::{BTreeMap, HashMap};

fn main() {
    let kinds = ["trunk", "cello", "trunk", "hatbox", "trunk"];

    let mut count: HashMap<&str, u32> = HashMap::new();
    for kind in kinds {
        *count.entry(kind).or_insert(0) += 1;
    }
    println!("{}", count["trunk"]);

    let sorted: BTreeMap<_, _> = count.into_iter().collect();
    println!("{sorted:?}");
}
```

```output
3
{"cello": 1, "hatbox": 1, "trunk": 3}
```

`entry(kind)` goes to the place for this key, `or_insert(0)` puts a zero there if it is empty, and gives back a `&mut` to it. The star adds one to what is there.

A `HashMap` has no order, and a different one each time you start the program. When the order matters, use a `BTreeMap`, which keeps its keys sorted.

### Sets

```rust run
use std::collections::BTreeSet;

fn main() {
    let morning = BTreeSet::from([101, 102, 117]);
    let evening = BTreeSet::from([102, 117, 130]);

    let stayed: Vec<_> = morning.intersection(&evening).collect();
    let new: Vec<_> = evening.difference(&morning).collect();
    println!("{stayed:?} {new:?}");

    let mut seen = BTreeSet::new();
    for tag in [5, 8, 5] {
        if !seen.insert(tag) {
            println!("{tag} twice!");
        }
    }
}
```

```output
[102, 117] [130]
5 twice!
```

A **set** holds each value once. `insert` says whether the value was new. `HashSet` is the unsorted relative.

### Practice

1. This doesn’t compile. Say which rule it breaks, and use a method from this chapter in its place.

   ```rust
   fn main() {
       let mut kg = vec![12, 40, 7];
       for (i, n) in kg.iter().enumerate() {
           if *n > 30 {
               kg.remove(i);
           }
       }
   }
   ```

2. Group bags by shelf: from `[("A", "cello"), ("B", "trunk"), ("A", "hatbox")]` make a map from the shelf to a list of names.
3. Find the most common word in `"tag bag tag rag bag tag"`. What do you do about a tie?
4. Remove doubles from `[3, 1, 3, 2, 1]` in two ways: once so that the order stays, once so that the result is sorted.

## Text and UTF-8

The tag printer has room for eight letters. For “rucksack” that is enough. Then José Müller hands in a “café chair”.

```rust
fn main() {
    let what = "café chair";
    println!("{} bytes", what.len());
    println!("{} characters", what.chars().count());
    println!("{}", &what[..5]);
    println!("{}", &what[..4]);
}
```

```output
11 bytes
10 characters
café

thread 'main' (14439) panicked at main.rs:6:25:
end byte index 4 is not a char boundary; it is inside 'é' (bytes 3..5 of string)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
```

Rust stores all text as **UTF-8**, where a character takes between one and four bytes. The letters of plain English take one, `é` takes two, and an emoji usually takes four. `len` counts bytes. A slice counts bytes too, and position 4 is in the middle of the `é`. Half a character can’t be shown, so Rust stops. The message even names the culprit and the bytes it covers.

That is also why `what[0]` doesn’t exist for text. The compiler would have to know whether you mean the first byte or the first character, and it won’t choose for you. You choose:

```rust run
fn main() {
    let what = "café";
    println!("{:?}", what.chars().next());
    println!("{:?}", what.chars().rev().collect::<String>());
    println!("{:?}", what.bytes().collect::<Vec<u8>>());
    println!("{:?}", what.char_indices().last());

    let label: String = "café chair".chars().take(8).collect();
    println!("{label}");
}
```

```output
Some('c')
"éfac"
[99, 97, 102, 195, 169]
Some((3, 'é'))
café cha
```

`chars` walks through the characters. `collect` gathers them again, and the type tells it into what. `take(8)` is the tag printer’s answer: eight characters, whatever they weigh.

Even a `char` isn’t always what a reader would call a letter. Some signs are built from several, such as most flags. If you have to cut text exactly where people see a border, use the crate `unicode-segmentation`.

### Building text

```rust run
fn main() {
    let mut line = String::from("117");
    line.push(';');
    line.push_str("rucksack");
    line += ";14";
    println!("{line}");

    let first = String::from("José");
    let last = String::from("Müller");
    println!("{}", format!("{last}, {first}"));
    let full = first + " " + &last;
    println!("{full}");
}
```

```output
117;rucksack;14
Müller, José
José Müller
```

`+` takes the text on the left over and appends the one on the right, so `first` is gone afterwards and `last` isn’t. `format!` only looks at all its parts. If you don’t want to think about it, use `format!`.

### Taking text apart

```rust run
fn main() {
    let line = "  117; red rucksack ;14\n";
    let parts: Vec<&str> = line.split(';').map(str::trim).collect();
    println!("{parts:?}");

    let note = "shelf: A4: top";
    println!("{:?}", note.split_once(": "));
    println!("{:?}", note.strip_prefix("shelf: "));
    println!("{:?}", note.find("A4"));
    println!("{}", note.replace("top", "bottom").to_uppercase());
    println!("{}", parts.join(" | "));
    println!("{:?}", "one  two\tthree".split_whitespace().last());
}
```

```output
["117", "red rucksack", "14"]
Some(("shelf", "A4: top"))
Some("A4: top")
Some(7)
SHELF: A4: BOTTOM
117 | red rucksack | 14
Some("three")
```

The pieces in `parts` are slices of `line`. Nothing was copied. `split_once` is the one you will want most often: everything before the first sign and everything after it, or `None`.

Text that comes from outside may not be UTF-8 at all. `String::from_utf8(bytes)` checks and gives a Result. `String::from_utf8_lossy(&bytes)` puts a `�` where something made no sense.

### Practice

1. What are `"naïve".len()` and `"naïve".chars().count()`? For which of the positions 0 to 6 does `&"naïve"[..n]` panic?
2. Write `fn shorten(text: &str, max: usize) -> String` that cuts after `max` characters and adds `...` only if something was cut.
3. Why does `"straße".to_uppercase()` give a text with one more character? What does that mean for a program that changes capitals one `char` at a time?
4. Read `"kg=14, shelf=A4, fragile=yes"` into a list of pairs, without `unwrap`. What happens to a part that has no `=`?

## Generics and traits

You wrote a function that finds the heaviest bag. Then you needed the longest name, and the latest hour, and copied it twice. Only the types were different.

```rust run fail
fn largest<T>(list: &[T]) -> Option<&T> {
    let mut best = list.first()?;
    for item in list {
        if item > best {
            best = item;
        }
    }
    Some(best)
}

fn main() {
    println!("{:?}", largest(&[23, 8, 31]));
}
```

```output
error[E0369]: binary operation `>` cannot be applied to type `&T`
 --> main.rs:4:17
  |
4 |         if item > best {
  |            ---- ^ ---- &T
  |            |
  |            &T
  |
help: consider restricting type parameter `T` with trait `PartialOrd`
  |
1 | fn largest<T: std::cmp::PartialOrd>(list: &[T]) -> Option<&T> {
  |             ++++++++++++++++++++++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0369`.
```

`<T>` makes the function **generic**. `T` stands for a type that is filled in when somebody calls it. The idea is right, and the compiler has one objection: `binary operation > cannot be applied to type &T`. You promised that this works for every type, and not every type can be compared. Which is greater, a cello or a trunk?

The `help` line proposes a **bound**, a condition that `T` must meet:

```rust run
fn largest<T: PartialOrd>(list: &[T]) -> Option<&T> {
    let mut best = list.first()?;
    for item in list {
        if item > best {
            best = item;
        }
    }
    Some(best)
}

fn main() {
    println!("{:?}", largest(&[23, 8, 31]));
    println!("{:?}", largest(&["cello", "trunk", "hatbox"]));
    println!("{:?}", largest(&[1.5, 0.2]));
}
```

```output
Some(31)
Some("trunk")
Some(1.5)
```

The compiler writes a separate version for each type you use, so a generic function is as fast as three copies made by hand.

### A trait is a list of abilities

`PartialOrd` is a **trait**. It says what a type can do, here being compared. You can write your own. The office charges for bags, bicycles and parcels, and each has its own rule:

```rust run
trait Stored {
    fn cents(&self, hours: u32) -> u32;

    fn receipt(&self, hours: u32) -> String {
        format!("{hours} h, {} cents", self.cents(hours))
    }
}

struct Bag { kg: u32 }
struct Bicycle;

impl Stored for Bag {
    fn cents(&self, hours: u32) -> u32 {
        let extra = if self.kg > 20 { 100 } else { 0 };
        300 + hours.saturating_sub(1) * 200 + extra
    }
}

impl Stored for Bicycle {
    fn cents(&self, hours: u32) -> u32 {
        (hours * 100).min(800)
    }
}

fn print_receipt(item: &impl Stored, hours: u32) {
    println!("{}", item.receipt(hours));
}

fn main() {
    print_receipt(&Bag { kg: 24 }, 3);
    print_receipt(&Bicycle, 12);
}
```

```output
3 h, 800 cents
12 h, 800 cents
```

A type that implements `Stored` must have `cents`. It gets `receipt` for nothing, because the trait contains a finished version, which the type may replace with its own. `&impl Stored` means “a reference to anything that can be stored”. The long form, `fn print_receipt<T: Stored>(item: &T, …)`, says the same. You need it when two parameters must have the same type.

Try to store a `Parrot`, which has no `impl`, and the call is refused: `the trait bound Parrot: Stored is not satisfied`. Read `:` as “can do”. Messages like this get longer with real libraries, and they always contain three things: the type you gave, the trait it lacks, and the function that asked for it.

### A mixed list

Bags and bicycles in one `Vec`? Its values must all have the same type and the same size. Put each into a box, and let the list say “anything that can be stored”:

```rust run
trait Stored {
    fn cents(&self, hours: u32) -> u32;
}

struct Bag { kg: u32 }
struct Bicycle;

impl Stored for Bag {
    fn cents(&self, hours: u32) -> u32 { hours * 200 + self.kg }
}

impl Stored for Bicycle {
    fn cents(&self, hours: u32) -> u32 { hours * 100 }
}

fn main() {
    let room: Vec<Box<dyn Stored>> = vec![
        Box::new(Bag { kg: 14 }),
        Box::new(Bicycle),
    ];
    for item in &room {
        println!("{}", item.cents(5));
    }
}
```

```output
1014
500
```

`Box` puts a value on the heap and holds its address, so all boxes are the same size. `dyn Stored` means that the right `cents` is looked up while the program runs. If you know all the kinds in advance, an enum with a `match` does the same and is often clearer. `dyn` is for when others may add kinds that you have never seen.

### Traits you meet every day

| Trait | Lets you |
| --- | --- |
| `Debug`, `Display` | print with `{:?}`, with `{}` |
| `Clone`, `Copy` | copy when asked, copy without asking |
| `PartialEq`, `Eq`, `Hash` | use `==`, be a key in a `HashMap` |
| `PartialOrd`, `Ord` | use `<`, be sorted |
| `Default` | make an empty one |
| `From`, `Into` | turn one type into another |
| `Iterator` | be used in `for` |
| `Add`, `Sub`, `Index` | use `+`, `-`, `[ ]` |

`Debug`, `Clone`, `Copy`, `Default`, `Hash` and the traits for comparing can be derived. The others you write by hand, such as these three:

```rust run
use std::fmt;
use std::ops::Add;

#[derive(Clone, Copy)]
struct Money(u32);

impl fmt::Display for Money {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}.{:02}", self.0 / 100, self.0 % 100)
    }
}

impl Add for Money {
    type Output = Money;
    fn add(self, other: Money) -> Money {
        Money(self.0 + other.0)
    }
}

impl From<u32> for Money {
    fn from(cents: u32) -> Self {
        Money(cents)
    }
}

fn main() {
    let tea: Money = 250.into();
    println!("{}", tea + Money(1405));
}
```

```output
16.55
```

`type Output` is an **associated type**, a type the implementation has to name. If you write `From`, you get `into` in the other direction as a present.

One rule limits all this. You may implement a trait for a type only if the trait or the type is yours. Otherwise two crates could teach `Vec` two different ways to print itself. A newtype such as `Money` is the way round it.

### Practice

1. Write a generic struct `Pair<T>` with two fields and a method `swap(self) -> Self`.
2. Implement `Display` for a `Bag` so that `println!("{bag}")` shows `#117 rucksack`. Which other method do you get with it?
3. Give `Stored` a method `name(&self) -> String` with a default of `"item"`. Let the bicycle have its own.
4. This is refused, because the answer `doesn't have a size known at compile-time`. Why, and what are the two repairs?

   ```rust
   fn pick(room: Vec<Box<dyn Stored>>) -> dyn Stored { /* ... */ }
   ```

## Lifetimes

Two travellers wait at the counter, and the sign has room for the longer of the two names.

```rust run fail
fn longer(a: &str, b: &str) -> &str {
    if a.len() > b.len() { a } else { b }
}

fn main() {
    println!("{}", longer("Ana", "Benedikt"));
}
```

```output
error[E0106]: missing lifetime specifier
 --> main.rs:1:32
  |
1 | fn longer(a: &str, b: &str) -> &str {
  |              ----     ----     ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `a` or `b`
help: consider introducing a named lifetime parameter
  |
1 | fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {
  |          ++++     ++          ++          ++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0106`.
```

You have borrowed for eight chapters without seeing this. What is different here? The function takes two references and gives one back. `the signature does not say whether it is borrowed from a or b`. The compiler has to know that wherever `longer` is called, because the answer may be used only as long as the text it came from still exists. It doesn’t look inside the function to find out. The first line has to say it.

```rust run
fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() > b.len() { a } else { b }
}

fn main() {
    let ana = String::from("Ana");
    println!("{}", longer(&ana, "Benedikt"));
}
```

```output
Benedikt
```

`'a` is a **lifetime**, a name for a stretch of the program during which a reference is good. Read the line like this: there is a stretch `'a`, both texts are good for at least that long, and so is the answer. In practice, the answer lives as long as the shorter-lived of the two.

A lifetime changes nothing about how long anything lives. It describes what is already so, and the compiler checks that callers and function agree.

### What it catches

```rust run fail
fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() > b.len() { a } else { b }
}

fn main() {
    let ana = String::from("Ana");
    let winner;
    {
        let other = String::from("Benedikt");
        winner = longer(&ana, &other);
    }
    println!("{winner}");
}
```

```output
error[E0597]: `other` does not live long enough
  --> main.rs:10:31
   |
 9 |         let other = String::from("Benedikt");
   |             ----- binding `other` declared here
10 |         winner = longer(&ana, &other);
   |                               ^^^^^^ borrowed value does not live long enough
11 |     }
   |     - `other` dropped here while still borrowed
12 |     println!("{winner}");
   |                ------ borrow later used here

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0597`.
```

- `other does not live long enough`. That is the diagnosis.
- `binding other declared here` and `borrowed value does not live long enough` mark where it was made and lent out.
- `other dropped here while still borrowed` points at a closing bracket. The owner ends there.
- `borrow later used here` is the line that still wants it.

You can’t repair this by writing more lifetimes. No sign in the code makes `other` live longer. Either move the owner out, so that `other` is made before the inner block, or give back a `String` that nobody has to wait for. That is worth knowing, because beginners, and AI tools, often answer a lifetime message by adding `'a` in more places.

### Why you seldom write them

`fn number(tag: &str) -> &str` from the chapter on slices needed no lifetime. The compiler fills in the clear cases by two rules. If only one reference goes in, the answer comes from it. If the function is a method with `&self`, the answer comes from `self`. All other cases are yours.

The second rule can guess wrong. If `fn call(&self, name: &str) -> &str` gives back `name`, the compiler believes that the answer comes from `self` and complains that you return something else. Then you have to say so: `fn call<'a>(&self, name: &'a str) -> &'a str`.

### A struct that borrows

```rust run
#[derive(Debug)]
struct Line<'a> {
    number: &'a str,
    what: &'a str,
}

fn read<'a>(text: &'a str) -> Option<Line<'a>> {
    let (number, what) = text.split_once(';')?;
    Some(Line { number, what })
}

fn main() {
    let book = String::from("117;rucksack\n118;cello\n");
    let lines: Vec<Line> = book.lines().filter_map(read).collect();
    println!("{:?}", lines[1]);
    println!("{} lines", lines.len());
}
```

```output
Line { number: "118", what: "cello" }
2 lines
```

A `Line` holds two slices of the book and copies nothing. `<'a>` after its name says: a `Line` can’t outlive the text it reads from. For taking apart a large file this saves a lot of memory and time.

It is also a commitment. Every struct that contains a `Line`, and every function that returns one, now has a lifetime too. In your first projects let structs own their data with `String`. Borrow in parameters, own in structs. Change it when you have measured that the copies matter.

### `'static`

`&'static str` is a reference that is good for the whole run of the program. Texts in quotes are like that, since they are part of the program file. When a message suggests `'static` for something else, it has usually run out of better ideas. In front of a thread it has a real meaning, which comes with the chapter on threads.

### Practice

1. Which of these need a lifetime written by hand?

   ```rust
   fn first_word(s: &str) -> &str
   fn length(a: &str, b: &str) -> usize
   fn pick(a: &str, b: &str, first: bool) -> &str
   fn join(a: &str, b: &str) -> String
   ```

2. `fn or_default(text: &str, default: &str) -> &str` gives back `text`, or `default` if the text is empty. Write it with one lifetime. Then write `fn announce(text: &str, by: &str) -> &str`, which prints `by` and returns `text`, so that `by` may die earlier than the answer.
3. Repair this without changing the order of the lines.

   ```rust
   fn main() {
       let label;
       {
           let tag = String::from("117 rucksack");
           label = &tag[..3];
       }
       println!("{label}");
   }
   ```

4. Make a struct `Words<'a>` with a field `rest: &'a str` and a method `next_word(&mut self) -> Option<&'a str>`. Why does the answer have `'a` in it and not the lifetime of `self`?

## Closures and iterators

How much do the bags weigh that are too heavy for the top shelf? With a loop you need a sum, an `if`, and a name for each. The same thing can be written as a list of steps:

```rust run
fn main() {
    let weights = [23, 8, 31, 14];
    let total: i32 = weights.iter().filter(|kg| **kg > 10).sum();
    println!("{total}");
}
```

```output
68
```

`|kg| **kg > 10` is a **closure**: a function without a name, written where it is needed. The names between the bars are its parameters. The two stars are there because `iter` gives references and `filter` lends you a reference to each of those. `|&&kg| kg > 10` takes them off in the pattern, if you prefer.

What sets a closure apart from a function is that it can use the names around it.

```rust run
fn main() {
    let limit = 20;
    let too_heavy = |kg: i32| kg > limit;
    println!("{} {}", too_heavy(23), too_heavy(8));

    let mut count = 0;
    let mut greet = |name: &str| {
        count += 1;
        println!("{count}. {name}");
    };
    greet("Ana");
    greet("Bo");
    println!("{count} served");
}
```

```output
true false
1. Ana
2. Bo
2 served
```

It borrows what it uses, in the gentlest way that works: `too_heavy` reads `limit`, and `greet` changes `count`, so it holds a `&mut` to it until its last call. With `move` in front, a closure takes the values with it. You need that when it lives longer than the place it was made in:

```rust run
fn price_from(first_hour: u32) -> impl Fn(u32) -> u32 {
    move |hours| first_hour + hours.saturating_sub(1) * 200
}

fn main() {
    let weekday = price_from(300);
    let sunday = price_from(450);
    println!("{} {}", weekday(3), sunday(3));
}
```

```output
700 850
```

`impl Fn(u32) -> u32` is the type “something you can call with a `u32` that gives a `u32`”. There are three such traits, and they follow the three ways once more. `Fn` only looks, `FnMut` may change things, `FnOnce` uses something up and can be called a single time.

### Steps that wait

An **iterator** is anything with a method `next` that gives `Some(value)` or, at the end, `None`. `for` calls it for you. Methods such as `map` and `filter` make a new iterator out of an old one, and nothing happens until somebody asks for values.

```rust run
fn main() {
    let steps = [5, 12, 30, 7].iter().map(|kg| {
        println!("  weighing {kg}");
        kg * 2
    });
    println!("nothing weighed yet");
    let found = steps.skip(1).find(|kg| *kg > 20);
    println!("{found:?}");
}
```

```output
nothing weighed yet
  weighing 5
  weighing 12
Some(24)
```

The last two bags were never touched, since `find` had its answer at the second. That is why long chains cost no more than one loop.

A chain ends with a method that does ask. The ones you’ll use most:

```rust run
fn main() {
    let bags = [("trunk", 31), ("hatbox", 2), ("cello", 14)];

    let names: Vec<&str> = bags.iter().map(|(n, _)| *n).collect();
    println!("{names:?}");
    println!("{:?}", bags.iter().max_by_key(|(_, kg)| *kg));
    println!("{}", bags.iter().any(|(_, kg)| *kg > 30));

    let numbers: Result<Vec<i32>, _> =
        "14 9 x".split(' ').map(|t| t.parse::<i32>()).collect();
    println!("{numbers:?}");
}
```

```output
["trunk", "hatbox", "cello"]
Some(("trunk", 31))
true
Err(ParseIntError { kind: InvalidDigit })
```

`collect` can gather into almost anything: a `Vec`, a `String`, a map from pairs. If the values are Results, it can turn them inside out, one Result with the whole list or with the first error. It needs to be told which, so give the name a type or write `collect::<Vec<_>>()`. `_` means “work it out”.

There are three ways to begin, and they match the three loops from the chapter on borrowing: `iter()` lends, `iter_mut()` lends for changing, `into_iter()` gives the values away.

### Your own iterator

```rust run
struct Hours { now: u32 }

impl Iterator for Hours {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        self.now = (self.now + 1) % 24;
        Some(self.now)
    }
}

fn main() {
    let next: Vec<u32> = Hours { now: 21 }.take(5).collect();
    println!("{next:?}");
}
```

```output
[22, 23, 0, 1, 2]
```

You write `next`, and get `take`, `map`, `filter` and all the others from the trait. This one never ends, which is fine as long as somebody downstream stops asking.

Loops and chains are both good Rust. A chain says what comes out. A loop is easier to follow when each step does several things, or prints, or can leave early for more than one reason.

### Practice

1. What does this print, and what does the compiler say about the line with `map`?

   ```rust
   fn main() {
       let v = vec![1, 2, 3];
       v.iter().map(|n| println!("{n}"));
       println!("done");
   }
   ```

2. From `"Ana:3,Bo:1,Cy:x,Di:5"` get the sum of the numbers that can be read, in one chain.
3. Write a function `fn repeat(times: u32, mut action: impl FnMut(u32))` and use it to fill a list with the first five squares.
4. Turn this into a chain. Is it better?

   ```rust
   let mut names = Vec::new();
   for bag in &bags {
       if bag.kg > 20 {
           names.push(bag.what.to_uppercase());
       }
   }
   names.sort();
   ```

## Modules, crates and tests

`main.rs` has six hundred lines, and you scroll. A **module** is a named part of the program. The smallest step is to move the price rules into a file of their own.

```rust file=prices.rs
const FIRST_HOUR: u32 = 300;

pub struct Rate {
    pub name: String,
    per_hour: u32,
}

impl Rate {
    pub fn new(name: &str, per_hour: u32) -> Self {
        Rate { name: name.to_string(), per_hour }
    }

    pub fn price(&self, hours: u32) -> u32 {
        if hours == 0 {
            return 0;
        }
        FIRST_HOUR + (hours - 1) * self.per_hour
    }
}
```

```rust run
mod prices;

use prices::Rate;

fn main() {
    let rate = Rate::new("weekday", 200);
    println!("{}: {}", rate.name, rate.price(3));
}
```

```output
weekday: 700
```

`mod prices;` in `main.rs` says: there is a file `prices.rs` next to me, and it belongs to the program. `use` shortens a path, so that you can write `Rate` in place of `prices::Rate`. If you know other languages, mind the difference. `mod` is written once and adds the file. `use` only gives a name to what is already there.

Everything in a module is private until `pub` opens it:

```rust run fail
mod prices;

fn main() {
    let rate = prices::Rate::new("weekday", 200);
    println!("{}", rate.per_hour);
}
```

```output
error[E0616]: field `per_hour` of struct `Rate` is private
 --> main.rs:5:25
  |
5 |     println!("{}", rate.per_hour);
  |                         ^^^^^^^^ private field

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0616`.
```

Outside `prices.rs` nobody can read or change `per_hour`. So you can store it differently next year, and only one file has to know. Keep things private until somebody needs them.

### Libraries and other people’s crates

A project with a file `src/lib.rs` is a **library** that other programs can use. It may have a `main.rs` as well. Then the program is a small shell around the library, and the library can be tested. The projects at the end of this part are cut along the same line: the modules that do the thinking know nothing about the terminal or the network.

`Cargo.toml` lists what your project needs:

```toml
[package]
name = "office"
version = "0.1.0"
edition = "2024"

[dependencies]
rand = "0.10.5"
```

`cargo add rand` writes the last line. `"0.10.5"` means this version or a later one that promises to be compatible. The exact versions that were used are kept in `Cargo.lock`, so that your colleague gets the same ones. `cargo update` moves them forward. An **edition** is a set of small changes to the language that a project opts into, and old editions go on working.

You find crates on crates.io and their documentation on docs.rs. Before you add one, look at when it was last updated and how many others it brings along. `cargo tree` shows them.

### Tests

There is a new price list, with a maximum of 15 euros for a day. You change the function in `src/lib.rs`, and below it, in the same file, you write down what should be true:

```rust
pub fn price(hours: u32) -> u32 {
    if hours == 0 {
        return 0;
    }
    (300 + hours * 200).min(1500)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn no_time_costs_nothing() {
        assert_eq!(price(0), 0);
    }

    #[test]
    fn the_first_hour_is_three_euros() {
        assert_eq!(price(1), 300);
    }

    #[test]
    fn a_day_has_a_maximum() {
        assert_eq!(price(6), 1300);
        assert_eq!(price(7), 1500);
        assert_eq!(price(24), 1500);
    }
}
```

`#[test]` marks a function that `cargo test` runs. `#[cfg(test)]` keeps the whole module out of the finished program, and `use super::*` brings in the names from the level above. `assert_eq!` stops the test if its two values differ. This is `cargo test -q --lib`:

```output
running 3 tests
tests::a_day_has_a_maximum --- FAILED
. 2/3
tests::the_first_hour_is_three_euros --- FAILED

failures:

---- tests::a_day_has_a_maximum stdout ----

thread 'tests::a_day_has_a_maximum' (14395) panicked at src/lib.rs:29:9:
assertion `left == right` failed
  left: 1500
 right: 1300
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace

---- tests::the_first_hour_is_three_euros stdout ----

thread 'tests::the_first_hour_is_three_euros' (14397) panicked at src/lib.rs:24:9:
assertion `left == right` failed
  left: 500
 right: 300


failures:
    tests::a_day_has_a_maximum
    tests::the_first_hour_is_three_euros

test result: FAILED. 1 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

Three dots would be good news. Here `left` is what the function gave and `right` is what the test wanted. One hour costs 500 and not 300, and six hours 1500 and not 1300. Both are exactly one hour too expensive: the `- 1` was lost when the line was rewritten. Test at the edges, at 0 and 1, and at 6 and 7 where the maximum begins. The hours in the middle are seldom where the mistake is.

| You want to test | Write |
| --- | --- |
| a yes or no | `assert!(bag.is_heavy());` |
| two different values | `assert_ne!(a, b);` |
| that it panics | `#[should_panic]` under `#[test]` |
| something with `?` | `fn name() -> Result<(), String>` |
| the library from outside | a file in the folder `tests` |

A comment with three slashes, `///`, above a function appears in the documentation that `cargo doc --open` builds. Code in it goes between two lines of three backticks, and in a library `cargo test` runs that code too. So examples in Rust documentation seldom go stale.

### Three helpers

`cargo fmt` puts every bracket and space where most Rust programmers expect them, and ends all discussion about it. `cargo clippy` reads your code like an experienced colleague and suggests the usual way to write it. And `dbg!` shows a value while you search for a mistake:

```rust run
fn main() {
    let hours = 6;
    let cents = dbg!(hours - 1) * 200 + 300;
    println!("{cents}");
}
```

```output
1300
[main.rs:3:17] hours - 1 = 5
```

It prints the file, the line, the expression and its value, and hands the value on, so you can put it into the middle of a calculation. It writes to the error output, which stays separate from the real one.

### Practice

1. Add a function `pub fn name_and_price(rate: &Rate, hours: u32) -> String` to `main.rs`. Can it use `rate.per_hour`? And if you move it into `prices.rs`?
2. Repair `price` and write one more test, for a stay of two hours.
3. What is wrong with this test?

   ```rust
   #[test]
   fn price_works() {
       let result = price(5);
       println!("{result}");
   }
   ```

4. Write `fn parse_tag(text: &str) -> Result<u32, String>` that accepts `"#117"` and `"117"`, and four tests for it: two that succeed and two that don’t.

## Project: files and a small grep

Everything that ever crossed the counter is in one text file. Now a lawyer asks about a cello, and nobody wants to read the whole book. The classic program that shows the lines with a certain word is called `grep`. Yours will be called `seek`.

### Files first

```rust run
use std::fs::{self, File, OpenOptions};
use std::io::{self, BufRead, BufReader, Write};

fn main() -> io::Result<()> {
    fs::write("book.txt", "117;rucksack\n118;Cello\n")?;

    let mut book = OpenOptions::new().append(true).open("book.txt")?;
    writeln!(book, "119;cello case")?;

    let all = fs::read_to_string("book.txt")?;
    println!("{} lines", all.lines().count());

    let reader = BufReader::new(File::open("book.txt")?);
    for line in reader.lines() {
        let line = line?;
        println!("{line}");
    }
    Ok(())
}
```

```output
3 lines
117;rucksack
118;Cello
119;cello case
```

`fs::write` makes a file or replaces the old one without asking. `read_to_string` brings a whole file into memory, which is fine up to some size. A `BufReader` reads a piece at a time and hands you line after line, however long the file is. Files close themselves when their owner goes out of scope.

Every step can fail, and each has its `?`. `io::Result<()>` is short for a Result whose error is an `io::Error`.

### The part that searches

Start with what can be tested without any file. It takes a text and gives back the lines that fit, with their numbers.

```rust file=search.rs
pub struct Options {
    pub ignore_case: bool,
    pub invert: bool,
}

/// The lines that contain `word`, each with its number from 1.
pub fn search<'a>(
    word: &str,
    text: &'a str,
    options: &Options,
) -> Vec<(usize, &'a str)> {
    let small = word.to_lowercase();
    let fits = |line: &str| {
        let found = if options.ignore_case {
            line.to_lowercase().contains(&small)
        } else {
            line.contains(word)
        };
        found != options.invert
    };
    text.lines()
        .enumerate()
        .filter(|(_, line)| fits(line))
        .map(|(i, line)| (i + 1, line))
        .collect()
}
```

Here is a lifetime that earns its keep. The lines are borrowed from `text` and not from `word`, and the first line of the function says so. `found != options.invert` turns the answer round when `invert` is true. Write down the four cases if you don’t believe it.

### The part that listens

On the command line people type `seek -i cello book.txt`. `std::env::args` gives you the words, starting with the name of the program itself.

```rust file=config.rs
use crate::search::Options;

pub struct Config {
    pub word: String,
    pub path: Option<String>,
    pub numbers: bool,
    pub options: Options,
}

pub fn parse(
    args: impl Iterator<Item = String>,
) -> Result<Config, String> {
    let mut words = Vec::new();
    let mut numbers = false;
    let mut options = Options { ignore_case: false, invert: false };

    for arg in args {
        match arg.as_str() {
            "-n" => numbers = true,
            "-i" => options.ignore_case = true,
            "-v" => options.invert = true,
            a if a.starts_with('-') && a.len() > 1 => {
                return Err(format!("I don't know the option {a}"));
            }
            _ => words.push(arg),
        }
    }
    let mut words = words.into_iter();
    let word = words.next().ok_or("which word?")?;
    let path = words.next();
    if words.next().is_some() {
        return Err("one word and one file, please".into());
    }
    Ok(Config { word, path, numbers, options })
}
```

`parse` takes any iterator of texts. In the program that is `env::args()`, and in a test it is a list you wrote yourself. `crate::` means “from the root of this program”.

### The part that talks

```rust file=book.txt
117;rucksack;Holm
118;Cello;Berg
119;cello case;Berg
120;trunk;Lind
```

```rust run args="-n -i cello book.txt"
mod config;
mod search;

use config::Config;
use std::io::{self, Read};
use std::process::ExitCode;
use std::{env, fs};

fn run(config: &Config) -> io::Result<usize> {
    let mut text = String::new();
    match &config.path {
        Some(path) => text = fs::read_to_string(path)?,
        None => {
            io::stdin().read_to_string(&mut text)?;
        }
    }
    let hits = search::search(&config.word, &text, &config.options);
    for (number, line) in &hits {
        if config.numbers {
            print!("{number}:");
        }
        println!("{line}");
    }
    Ok(hits.len())
}

fn main() -> ExitCode {
    let config = match config::parse(env::args().skip(1)) {
        Ok(config) => config,
        Err(problem) => {
            eprintln!("seek: {problem}");
            eprintln!("usage: seek [-n] [-i] [-v] WORD [FILE]");
            return ExitCode::from(2);
        }
    };
    match run(&config) {
        Ok(0) => ExitCode::from(1),
        Ok(_) => ExitCode::SUCCESS,
        Err(e) => {
            eprintln!("seek: {e}");
            ExitCode::from(2)
        }
    }
}
```

```output
2:118;Cello;Berg
3:119;cello case;Berg
```

`main` only decides what to do with the answers. A program leaves behind an **exit code**, a number that other programs look at: 0 for “fine”, and anything else for trouble. The old `grep` gives 1 when it found nothing and 2 when something broke, and we keep to that, so `seek` can stand in for it in a script.

`eprintln!` writes to the error output. If somebody saves the result with `seek cello book.txt > found.txt`, complaints still show up on the screen and don’t land in the file.

Without a file name, `seek` reads from its input. So it can stand at the end of a chain such as `cat *.txt | seek -v cello`.

A mistake that every user makes once:

```rust run fail args="-x cello book.txt"
mod config;
mod search;

fn main() -> Result<(), String> {
    let config = config::parse(std::env::args().skip(1))?;
    println!("looking for {}", config.word);
    Ok(())
}
```

```output
Error: "I don't know the option -x"
```

Here `main` gives back the Result itself, which is shorter. The error appears in the `Debug` form with quotes, and that is the reason the real program does it by hand.

### Test it, install it

These go to the end of `search.rs`:

```rust
#[cfg(test)]
mod tests {
    use super::*;

    const BOOK: &str = "117;rucksack\n118;Cello\n119;cello case";

    fn numbers(word: &str, any_case: bool, invert: bool) -> Vec<usize> {
        let options = Options { ignore_case: any_case, invert };
        search(word, BOOK, &options).iter().map(|(n, _)| *n).collect()
    }

    #[test]
    fn case_matters_unless_you_say_so() {
        assert_eq!(numbers("cello", false, false), [3]);
        assert_eq!(numbers("cello", true, false), [2, 3]);
    }

    #[test]
    fn invert_gives_the_other_lines() {
        assert_eq!(numbers("cello", true, true), [1]);
    }

    #[test]
    fn nothing_found_is_an_empty_list() {
        assert!(numbers("piano", true, false).is_empty());
    }
}
```

When you start a program through Cargo, its own words come after two dashes: `cargo run -- -i cello book.txt`. When you are content, `cargo install --path .` builds the fast version and puts it where your terminal finds it. From then on you type `seek`.

For programs with more than a handful of options, use the crate `clap`. It writes the parsing and the help text from a struct.

### Practice

1. `seek` reads the whole file into memory. Change `run` so that it reads line by line. Which of the two is easier to test?
2. Add `-c`, which prints only how many lines were found. Which files change?
3. A missing file gives `seek: No such file or directory (os error 2)`. Which file? Put the name in the message.
4. Allow several files, and print the name in front of each line when there is more than one.

## Smart pointers

A crate can hold a smaller crate, which can hold a smaller one. Try to write that down:

```rust run fail
struct Crate {
    kg: u32,
    inside: Option<Crate>,
}

fn main() {
    let c = Crate { kg: 5, inside: None };
    println!("{}", c.kg);
}
```

```output
error[E0072]: recursive type `Crate` has infinite size
 --> main.rs:1:1
  |
1 | struct Crate {
  | ^^^^^^^^^^^^
2 |     kg: u32,
3 |     inside: Option<Crate>,
  |                    ----- recursive without indirection
  |
help: insert some indirection (e.g., a `Box`, `Rc`, or `&`) to break the cycle
  |
3 |     inside: Option<Box<Crate>>,
  |                    ++++     +

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0072`.
```

`recursive type Crate has infinite size`. The compiler wants to know how much room a `Crate` takes: its own number plus the room for a `Crate`, which needs room for a `Crate`. The `help` line offers **indirection**. Keep the inner one elsewhere and store only its address, which always has the same size.

```rust run
struct Crate {
    kg: u32,
    inside: Option<Box<Crate>>,
}

fn total(c: &Crate) -> u32 {
    c.kg + c.inside.as_ref().map_or(0, |inner| total(inner))
}

fn main() {
    let small = Crate { kg: 2, inside: None };
    let big = Crate { kg: 5, inside: Some(Box::new(small)) };
    println!("{}", total(&big));
}
```

```output
7
```

A **smart pointer** is an address with duties. `Box<T>` is the plainest. It owns one value on the heap and clears it away when the box goes. `String` and `Vec` belong to the family too. `as_ref` lets you look into the Option without taking the box out, and `map_or(0, …)` gives 0 if there is nothing inside.

### More than one owner

Sometimes nobody can say who should be the last to leave. Two tickets are for one trunk, and the trunk should stay until both are gone. `Rc` counts its owners.

```rust run
use std::rc::Rc;

struct Trunk(&'static str);

impl Drop for Trunk {
    fn drop(&mut self) {
        println!("{} leaves", self.0);
    }
}

fn main() {
    let anna = Rc::new(Trunk("green trunk"));
    let ben = Rc::clone(&anna);
    println!("{} owners of the {}", Rc::strong_count(&anna), ben.0);
    drop(anna);
    println!("Anna is gone, {} left", Rc::strong_count(&ben));
    drop(ben);
    println!("closing time");
}
```

```output
2 owners of the green trunk
Anna is gone, 1 left
green trunk leaves
closing time
```

`Rc::clone` copies no trunk. It makes another pointer and adds one to the count. When the count reaches zero, the value is cleared away.

An `Rc` only lets you look, since several owners could be looking at once. Which leaves the question how anybody changes a shared value.

### The rules, checked later

`RefCell` moves the borrowing rules from the compiler to the running program. `borrow()` gives a reader, `borrow_mut()` a writer, and it still has to be many readers or one writer.

```rust run
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let notes = Rc::new(RefCell::new(Vec::new()));
    let ines = Rc::clone(&notes);
    let oskar = Rc::clone(&notes);

    ines.borrow_mut().push("trunk is wet");
    oskar.borrow_mut().push("wiped it");
    println!("{:?}", notes.borrow());
}
```

```output
["trunk is wet", "wiped it"]
```

Break the rule, by calling `borrow_mut()` while a reader is still in use, and the program panics with `RefCell already borrowed`. It is the mistake with the shelf from the chapter on borrowing. The compiler would have found it on your desk. `RefCell` finds it while the program runs, perhaps at a customer’s. So use it where the compiler really can’t see that you are right, and not as a way to stop arguing with it.

### Going round in circles

If the shelf owns its bags and each bag owns its shelf, both counts stay at one for ever, and nothing is cleared away. One direction must be weak. `Rc::downgrade(&shelf)` makes a `Weak` pointer, which doesn’t count as an owner. Before you use it, `upgrade()` asks whether the value is still there and gives an Option.

| You need | Use |
| --- | --- |
| one owner, on the heap | `Box<T>` |
| several owners, one thread | `Rc<T>` |
| several owners, many threads | `Arc<T>` |
| to change what is shared | `RefCell<T>`, or `Mutex<T>` with threads |
| to change a small Copy value | `Cell<T>` |

If your program is full of `Rc<RefCell<…>>`, look for another shape first. Often one `Vec` can own everything, and the parts refer to each other by position or by number. The office does it that way. Bags don’t hold pointers to shelves, they have a number on a tag.

### Practice

1. How many owners are there at each line marked with a letter?

   ```rust
   let a = Rc::new(5); // A
   let b = Rc::clone(&a); // B
   {
       let c = Rc::clone(&b); // C
   }
   println!("{}", Rc::strong_count(&a)); // D
   ```

2. Write an enum `Expr` with `Num(i64)`, `Add(Box<Expr>, Box<Expr>)` and `Mul(Box<Expr>, Box<Expr>)`, and a function that works out its value.
3. This panics. Repair it in two ways, and keep the `RefCell`.

   ```rust
   let notes = RefCell::new(vec!["trunk is wet"]);
   let reader = notes.borrow();
   notes.borrow_mut().push("wiped it");
   println!("{reader:?}");
   ```

4. A struct has `fn look(&self)` and should count how often it was called. Do it with a `Cell<u32>`. Why isn’t a plain `u32` enough?

## Threads

On the first day of the holidays four people work at the counter. A **thread** is one of several workers inside a program, and they can run at the same time on different cores of the processor.

```rust run
use std::thread;

fn weigh(shelf: &str) -> u32 {
    shelf.len() as u32 * 10
}

fn main() {
    let mut workers = Vec::new();
    for shelf in ["A", "BB", "CCC"] {
        workers.push(thread::spawn(move || weigh(shelf)));
    }
    let mut total = 0;
    for worker in workers {
        total += worker.join().unwrap();
    }
    println!("{total} kg");
}
```

```output
60 kg
```

`thread::spawn` starts a worker with a closure and goes on at once. `join` waits for it and brings its answer. The answer is a Result, because the worker may have panicked. Nobody knows which of the three finishes first, but we collect them in our own order, so the program prints the same every time.

Leave out the `move`, and something interesting happens:

```rust run fail
use std::thread;

fn main() {
    let bags = vec!["trunk", "cello"];
    let worker = thread::spawn(|| {
        println!("{} bags", bags.len());
    });
    worker.join().unwrap();
}
```

```output
error[E0373]: closure may outlive the current function, but it borrows `bags`, which is owned by the current function
 --> main.rs:5:32
  |
5 |     let worker = thread::spawn(|| {
  |                                ^^ may outlive borrowed value `bags`
6 |         println!("{} bags", bags.len());
  |                             ---- `bags` is borrowed here
  |
note: function requires argument type to outlive `'static`
 --> main.rs:5:18
  |
5 |       let worker = thread::spawn(|| {
  |  __________________^
6 | |         println!("{} bags", bags.len());
7 | |     });
  | |______^
help: to force the closure to take ownership of `bags` (and any other referenced variables), use the `move` keyword
  |
5 |     let worker = thread::spawn(move || {
  |                                ++++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0373`.
```

`closure may outlive the current function, but it borrows bags`. You see the `join` and know that `main` waits. `spawn` can’t know it. It demands a closure that would be fine for the whole run of the program, and that is what `'static` means in the `note`. With `move` the list belongs to the worker.

If the threads only help for a moment, a **scope** says so, and then borrowing is allowed:

```rust run
use std::thread;

fn main() {
    let weights = [23, 8, 31, 14, 5, 19];
    let (left, right) = weights.split_at(3);
    let (a, b) = thread::scope(|s| {
        let one = s.spawn(|| left.iter().sum::<i32>());
        let two = s.spawn(|| right.iter().sum::<i32>());
        (one.join().unwrap(), two.join().unwrap())
    });
    println!("{a} + {b} = {}", a + b);
}
```

```output
62 + 38 = 100
```

All threads of a scope have ended when `scope` returns. For six numbers this is of course slower than a loop. Starting a thread costs time, so it has to be worth it.

### Channels

Workers can send each other values. A **channel** has an end to send into and an end to receive from.

```rust run
use std::sync::mpsc;
use std::thread;

fn main() {
    let (sender, receiver) = mpsc::channel();
    for desk in 1..=3 {
        let sender = sender.clone();
        thread::spawn(move || {
            for n in 1..=2 {
                sender.send(desk * 100 + n).unwrap();
            }
        });
    }
    drop(sender);

    let mut tags: Vec<i32> = receiver.iter().collect();
    tags.sort();
    println!("{tags:?}");
}
```

```output
[101, 102, 201, 202, 301, 302]
```

`mpsc` stands for “multiple producers, single consumer”: many may send, one receives. A value that was sent has moved, so the sender can’t touch it any more. The loop over `receiver` ends when the last sender is gone. That is why `main` drops its own. Forget that line, and the program waits for ever, without any message.

### One number, many hands

Sometimes all of them need the same thing. A **Mutex** guards a value and lets one thread at a time have it. `Arc` is an `Rc` that can be counted safely from several threads.

```rust run
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let stored = Arc::new(Mutex::new(0));
    let mut desks = Vec::new();
    for _ in 0..4 {
        let stored = Arc::clone(&stored);
        desks.push(thread::spawn(move || {
            for _ in 0..1000 {
                let mut count = stored.lock().unwrap();
                *count += 1;
            }
        }));
    }
    for desk in desks {
        desk.join().unwrap();
    }
    println!("{}", stored.lock().unwrap());
}
```

```output
4000
```

`lock` waits until the value is free and gives you a guard. While you have it, everybody else waits. When the guard goes out of scope, the lock opens. You can’t forget to unlock, and you can’t reach the number without the lock, because it lives inside.

Four times a thousand is 4000, on every run. In many languages the same program without a lock prints a slightly different number each time. Two threads read 17, both write 18, and one bag is lost. This is called a **data race**. In Rust it doesn’t compile. Try `Rc` in place of `Arc`, and the message says that it `cannot be sent between threads safely`.

The traits behind that are `Send`, “may move to another thread”, and `Sync`, “may be shared between threads”. The compiler gives them to your types when all the parts have them. You will see the names in messages and hardly ever write them.

### What the compiler doesn’t catch

Two threads can wait for each other for ever. Desk one holds lock A and wants B, and desk two holds B and wants A. That is a **deadlock**, and it compiles. Always take locks in the same order, keep them for as short a time as you can, and don’t call a function you don’t know while you hold one.

If a thread panics while it holds a lock, the lock is **poisoned**, and the next `lock()` gives an `Err`. The `unwrap` then passes the panic on, which is usually right.

For a plain counter, `AtomicU32` with `fetch_add` needs no lock at all. For a value that is read a lot and seldom changed, `RwLock` lets many readers in at once.

### Practice

1. Take `drop(sender);` out of the channel program in your head. Which line never finishes, and why?
2. Why is `shelf.lock().unwrap().push(shelf.lock().unwrap().len())` a bad line? What happens?
3. Count the words of three texts in three threads, and put the totals together in the main thread. Do you need a Mutex?
4. Rewrite the counter with `AtomicU32` and `thread::scope`. What happens to `Arc`?

## Waiting with async

A waiter doesn’t stand in the kitchen until your soup is ready. He takes the next order. A server with ten thousand open connections is in the same position: nearly all of them are waiting for something, and ten thousand threads standing around would cost a lot of memory. **Async** code lets one thread look after many jobs that mostly wait.

```rust run
async fn price(hours: u32) -> u32 {
    println!("working it out");
    300 + (hours - 1) * 200
}

fn main() {
    let answer = price(5);
    println!("called");
    drop(answer);
}
```

```output
called
```

“working it out” never appears. Calling an `async` function runs none of it. You get a **future**, a value that can become a result later, if somebody keeps asking. In some languages, such as JavaScript, the call starts at once. In Rust nothing moves until it is pushed.

And who pushes? The standard library has the parts and no machine. The machine is called a **runtime**, and you add it as a crate. Before we get to that, build the smallest one there is, so that the word loses its mystery.

### A future by hand

`Future` is a trait with one method. `poll` asks “are you ready?”, and the answer is `Ready(value)` or `Pending`.

```rust run
use std::future::Future;
use std::pin::{Pin, pin};
use std::task::{Context, Poll, Waker};

struct Soup { name: &'static str, minutes: u32 }

impl Future for Soup {
    type Output = &'static str;

    fn poll(
        mut self: Pin<&mut Self>,
        cx: &mut Context,
    ) -> Poll<&'static str> {
        if self.minutes == 0 {
            return Poll::Ready(self.name);
        }
        println!("{}: {} min", self.name, self.minutes);
        self.minutes -= 1;
        cx.waker().wake_by_ref();
        Poll::Pending
    }
}

async fn table(name: &'static str, minutes: u32) -> usize {
    let soup = Soup { name, minutes }.await;
    println!("{soup} is served");
    soup.len()
}

fn main() {
    let mut one = pin!(table("leek", 2));
    let mut two = pin!(table("pea", 1));
    let mut cx = Context::from_waker(Waker::noop());
    let (mut a, mut b) = (None, None);
    while a.is_none() || b.is_none() {
        if a.is_none()
            && let Poll::Ready(n) = one.as_mut().poll(&mut cx)
        {
            a = Some(n);
        }
        if b.is_none()
            && let Poll::Ready(n) = two.as_mut().poll(&mut cx)
        {
            b = Some(n);
        }
    }
    println!("{a:?} {b:?}");
}
```

```output
leek: 2 min
pea: 1 min
leek: 1 min
pea is served
leek is served
Some(4) Some(3)
```

One thread, two tables, and the pea soup arrives while the leek is still cooking. Follow `main`: it asks one table, then the other, and starts again.

`.await` in `table` means: ask this future, and if it isn’t ready, give the thread back and continue here next time. The compiler turns an `async fn` into a struct that remembers how far it got. Such a struct may hold references into itself, so it must not be moved once it has started. That is all `Pin` is about, and `pin!` nails it down. You’ll hardly ever write a `poll` yourself.

Our `main` asks all the time, even when nothing can have changed. A real runtime sleeps, and the **waker** is the bell. Before a future answers `Pending`, it arranges for `wake` to be called when it is worth asking again. We rang it at once with `wake_by_ref`, and since our waker is a `noop`, nobody heard.

### A real runtime

The most used runtime is the crate `tokio`. It asks the operating system to be told when data arrives or a timer runs out, sleeps until then, and polls only the futures that were woken. It can spread them over several threads, and it brings its own versions of the things that wait: timers, files, network connections, channels.

```console
cargo add tokio --features full
```

```rust
use std::time::Duration;
use tokio::time::sleep;

async fn fetch(what: &str, ms: u64) -> usize {
    sleep(Duration::from_millis(ms)).await;
    println!("{what} is here");
    what.len()
}

#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(fetch("trunk", 200), fetch("cello", 100));
    println!("{}", a + b);
}
```

This needs the crate, so it isn’t one of the programs you can run with `rustc` alone. The cello comes first, and the whole takes about 200 milliseconds and not 300. `#[tokio::main]` writes a normal `main` around yours that starts the runtime. `join!` waits for both.

### Do you need it?

For a tool on the command line, no. For a program that calculates, no: async makes waiting cheap and calculating no faster. A few dozen connections are fine with threads, as the last project shows. Async pays off with thousands of things that wait, and you’ll meet it earlier than that because the popular libraries for web servers are built on it.

It has a price. An async function can only be awaited from another one, so it spreads. Its error messages are the longest in the language. And one habit causes most of the trouble: `std::thread::sleep`, or a long calculation, inside an async function. It gives nothing back, so every other job on that thread stands still. Use the runtime’s own `sleep`, and `spawn_blocking` for heavy work.

### Practice

1. What does this print, and what does the compiler warn about?

   ```rust
   async fn hello() { println!("hello"); }

   fn main() {
       hello();
       println!("bye");
   }
   ```

2. In what order do the lines appear if both soups take one minute? Decide, then change the numbers and run it.
3. Write `fn block_on<F: Future>(future: F) -> F::Output`, which polls one future in a loop until it is ready.
4. For each job, say whether you would use a plain loop, threads or async: resizing 500 photos, a chat server for 20,000 people, renaming the files in a folder.

## Unsafe

Somewhere below every safe program there is code that talks to the hardware, and no compiler can check a promise made by a chip. Rust has a word for those places.

```rust run
fn main() {
    let weights = [23, 8, 31];
    let start: *const i32 = weights.as_ptr();

    // SAFETY: 2 is less than the length, so the address is
    // inside the array, and the array is still alive.
    let last = unsafe { *start.add(2) };
    println!("{last}");
}
```

```output
31
```

`*const i32` is a **raw pointer**, an address without any promise behind it. Making one is harmless. Following it is not, so that needs an `unsafe` block. In the block you may do five things that are forbidden elsewhere: follow raw pointers, call functions marked `unsafe`, read or change a `static mut`, implement an `unsafe` trait, and read the fields of a `union`.

Everything else stays as it was. The borrow checker goes on working inside the block. `unsafe` doesn’t mean “stop checking”. It means “I have checked this part myself”, and the comment that begins with `SAFETY` says how.

If you were wrong, there may be no message at all. With `add(3)` the program above would read whatever lies behind the array. It might print a number, stop, or work until the day it is shown to a customer. This is called **undefined behaviour**, and the compiler is allowed to assume it never happens.

### A safe wall around it

The usual pattern is a small unsafe block inside a function that can’t be used wrongly.

```rust run
fn ends(list: &mut [i32]) -> Option<(&mut i32, &mut i32)> {
    if list.len() < 2 {
        return None;
    }
    let last = list.len() - 1;
    let p = list.as_mut_ptr();
    // SAFETY: both places are inside the list, and they are
    // different, so the two references never overlap.
    unsafe { Some((&mut *p, &mut *p.add(last))) }
}

fn main() {
    let mut weights = [23, 8, 31];
    if let Some((first, last)) = ends(&mut weights) {
        std::mem::swap(first, last);
    }
    println!("{weights:?}");
}
```

```output
[31, 8, 23]
```

`split_at_mut` from the chapter on slices is built this way, and so are `Vec`, `Mutex` and a good part of the standard library. You use them without a thought, because somebody checked a few lines with great care.

This one was only practice. `let [first, .., last] = list` does the same without any `unsafe`, and there is nearly always such a way. If an AI tool offers you `unsafe` to get rid of a compiler message in ordinary code, ask it for another solution. The message was about a real problem, and now nobody reports it.

The other honest use is calling code from another language, mostly C. A block `unsafe extern "C" { … }` describes functions that live outside Rust. The compiler has to believe your description, so a wrong one is your fault and nobody else’s.

If you ever write unsafe code, run your tests with **Miri**, an official tool that watches the accesses to memory and reports much of what the compiler can’t see. It needs the nightly version of Rust: `rustup +nightly component add miri`, then `cargo +nightly miri test`. It only judges code that your tests really run (last checked: 2026-12-30).

### Practice

1. Which of these need an `unsafe` block: making a raw pointer, following it, printing it, calling `split_at_mut`?
2. What is wrong with this `SAFETY` comment: “SAFETY: this is needed for speed”?
3. Rewrite `ends` without `unsafe`, with a slice pattern.
4. Someone removes the check for `list.len() < 2` in `ends`. What can go wrong with an empty list, and what with a list of one?

## Reading errors

A change in one struct, and the terminal shows two hundred lines of complaints. Nobody reads those from top to bottom, and you don’t have to.

1. Scroll up to the **first** error, or run `cargo check 2>&1 | head -40` on a Mac or Linux. The later ones are often consequences.
2. Read the first line and the text beside `^^^`. That is the claim and the place.
3. Read what is marked with `---`. These are the other places that belong to the story, and with ownership they are the story.
4. Now read `help`. Ask whether it does what you want, since the compiler only knows what would compile.
5. Change one thing and check again.

Take this one, which has five places and one cause:

```rust run fail
#[derive(Debug)]
struct Bag { what: String }

fn heavy(bags: Vec<Bag>) -> usize {
    bags.iter().filter(|b| b.what.len() > 5).count()
}

fn main() {
    let bags = vec![Bag { what: "trunk".into() }];
    let n = heavy(bags);
    println!("{n} of {}", bags.len());
    println!("{bags:?}");
}
```

```output
error[E0382]: borrow of moved value: `bags`
  --> main.rs:11:27
   |
 9 |     let bags = vec![Bag { what: "trunk".into() }];
   |         ---- move occurs because `bags` has type `Vec<Bag>`, which does not implement the `Copy` trait
10 |     let n = heavy(bags);
   |                   ---- value moved here
11 |     println!("{n} of {}", bags.len());
   |                           ^^^^ value borrowed here after move
   |
note: consider changing this parameter type in function `heavy` to borrow instead if owning the value isn't necessary
  --> main.rs:4:16
   |
 4 | fn heavy(bags: Vec<Bag>) -> usize {
   |    -----       ^^^^^^^^ this parameter takes ownership of the value
   |    |
   |    in this function
note: if `Bag` implemented `Clone`, you could clone the value
  --> main.rs:2:1
   |
 2 | struct Bag { what: String }
   | ^^^^^^^^^^ consider implementing `Clone` for this type
...
10 |     let n = heavy(bags);
   |                   ---- you could clone this value

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0382`.
```

The claim is on line 11, and nothing is wrong with line 11. The dashes lead back to line 10, where the list was moved, and the first `note` to line 4, where `heavy` takes a list it only wants to read. With `&[Bag]` there and `&bags` in the call, the error is gone. The last `note` has another idea: teach `Bag` to be cloned and copy the whole list. That works, and it hides the real mistake.

### The ones you will meet most

| Code | It means | First idea |
| --- | --- | --- |
| E0382 | Used after it was moved | Borrow with `&` |
| E0499 | Two `&mut` at once | Finish with the first |
| E0502 | Read and changed at once | Move the read up, or copy it out |
| E0505 | Given away while borrowed | Give it away later |
| E0507 | Taken out of something borrowed | `&`, `take`, or `remove` |
| E0597 | The owner ends too early | Make the owner earlier |
| E0106 | Which input is this borrowed from? | Name it with `'a`, or return an owned value |
| E0308 | Another type was expected | Look for `;`, a missing `?`, or `Some` |
| E0277 | The type lacks a trait | Derive it, or change the bound |
| E0599 | No such method here | `use` the trait, or look at the type |
| E0004 | A case is missing in `match` | Add the arm |

`rustc --explain E0502` prints a page with an example for each.

### When you are stuck

Ask the compiler for a type. Write a wrong one on purpose, such as `let what: () = words.max();`, and the message tells you the right one: ``expected `()`, found `Option<usize>` ``. In the editor, rust-analyzer shows the same when you point at the name.

Make it smaller. Copy the function into an empty project and take things out until the message disappears. The last thing you took out is the subject.

And ask yourself who owns the value. Most fights with the borrow checker end when each value has one clear owner, usually the struct or the `main` that lives longest, and everybody else borrows for the length of a call. If a message survives three repairs, the shape is wrong, and a fourth `clone` won’t help.

For a program that compiles and then panics, start it with `RUST_BACKTRACE=1 cargo run` (in PowerShell, first `$env:RUST_BACKTRACE=1`). It lists the calls that led there. Look for the first line that names one of your own files.

### Practice

1. Which code from the table do you expect?

   ```rust
   let mut tags = vec![1, 2];
   for t in &tags {
       tags.push(*t);
   }
   ```

2. And here?

   ```rust
   struct Shelf { bags: Vec<String> }

   fn first(shelf: &Shelf) -> String {
       shelf.bags[0]
   }
   ```

3. `"3 4".split(' ').map(|t| t.parse()).sum()` gives a message about `type annotations needed`. What does the compiler not know, and where do you tell it?
4. In the first program of this chapter, change `heavy` and nothing else. Which message do you get now, and does it help?

## Project: a web server with workers

Travellers keep ringing to ask whether the office has room. They all have a phone in their hand, so they could look. You will build a server that answers a browser, with nothing but the standard library, a few threads, and most of what this part has taught.

A browser opens a connection and sends lines of text. The first says what it wants, `GET /shelves HTTP/1.1`. More lines follow, and then an empty one. The server sends back a line with a number, some lines about the content, an empty line, and the content. That is the part of **HTTP** we need.

### What was asked

Reading a request can be tested without any network, if the function accepts anything that can be read line by line.

```rust file=http.rs
use std::io::{self, BufRead, Write};

pub struct Request {
    pub method: String,
    pub path: String,
}

pub fn read_request(from: &mut impl BufRead) -> io::Result<Request> {
    let bad = || io::Error::other("not a request");
    let mut first = String::new();
    from.read_line(&mut first)?;
    let mut words = first.split_whitespace();
    let method = words.next().ok_or_else(bad)?.to_string();
    let path = words.next().ok_or_else(bad)?.to_string();

    let mut header = String::new();
    while from.read_line(&mut header)? > 2 {
        header.clear();
    }
    Ok(Request { method, path })
}

pub fn write_response(
    to: &mut impl Write,
    status: &str,
    body: &str,
) -> io::Result<()> {
    write!(
        to,
        "HTTP/1.1 {status}\r\n\
         Content-Type: text/plain; charset=utf-8\r\n\
         Content-Length: {}\r\n\
         Connection: close\r\n\r\n{body}",
        body.len()
    )
}
```

Lines in HTTP end with `\r\n`, two bytes, so a line of two bytes is the empty one and the loop stops there. `Content-Length` counts bytes, which is what `len` gives. In the chapter on text that was a trap, and here it is what we want.

### What to answer

```rust file=office.rs
use crate::http::Request;
use std::collections::BTreeMap;
use std::sync::Mutex;

pub struct Office {
    size: usize,
    bags: Mutex<BTreeMap<u32, String>>,
}

impl Office {
    pub fn new(size: usize) -> Self {
        Office { size, bags: Mutex::default() }
    }

    pub fn answer(&self, r: &Request) -> (&'static str, String) {
        let parts: Vec<&str> = r.path.split('/').skip(1).collect();
        let mut bags = self.bags.lock().unwrap();
        match (r.method.as_str(), parts.as_slice()) {
            ("GET", [""]) => {
                let free = self.size - bags.len();
                ("200 OK", format!("{free} places free\n"))
            }
            ("GET", ["bags", tag]) => {
                match tag.parse().ok().and_then(|t: u32| bags.get(&t)) {
                    Some(what) => ("200 OK", format!("{what}\n")),
                    None => ("404 Not Found", "no such tag\n".into()),
                }
            }
            ("POST", ["bags", _]) if bags.len() == self.size => {
                ("409 Conflict", "we are full\n".into())
            }
            ("POST", ["bags", what]) => {
                let tag = bags.keys().last().map_or(101, |t| t + 1);
                bags.insert(tag, what.to_string());
                ("201 Created", format!("{tag}\n"))
            }
            _ => ("404 Not Found", "nothing here\n".into()),
        }
    }
}
```

The office knows nothing about connections. It gets a request and gives a status and a text. The slice patterns take the address apart, so `/bags/101` becomes `["bags", "101"]`. Because the list sits in a `Mutex`, `answer` needs only `&self`, and several workers can share one office.

### The workers

One thread for each visitor would work until a few thousand came at once. A **thread pool** has a fixed number of workers, who take connections from a channel.

```rust file=pool.rs
use std::sync::{Arc, Mutex, mpsc};
use std::thread::{self, JoinHandle};

type Job = Box<dyn FnOnce() + Send>;

pub struct Pool {
    sender: Option<mpsc::Sender<Job>>,
    workers: Vec<JoinHandle<()>>,
}

impl Pool {
    pub fn new(size: usize) -> Self {
        let (sender, receiver) = mpsc::channel::<Job>();
        let receiver = Arc::new(Mutex::new(receiver));
        let mut workers = Vec::new();
        for _ in 0..size {
            let receiver = Arc::clone(&receiver);
            workers.push(thread::spawn(move || {
                loop {
                    let job = receiver.lock().unwrap().recv();
                    let Ok(job) = job else { return };
                    job();
                }
            }));
        }
        Pool { sender: Some(sender), workers }
    }

    pub fn run(&self, job: impl FnOnce() + Send + 'static) {
        if let Some(sender) = &self.sender {
            sender.send(Box::new(job)).unwrap();
        }
    }
}

impl Drop for Pool {
    fn drop(&mut self) {
        drop(self.sender.take());
        for worker in self.workers.drain(..) {
            worker.join().unwrap();
        }
    }
}
```

A job is a boxed closure that is called once and may move to another thread. Read the type `Job` aloud and you’ll find each of those words in it. A channel has one receiver, so the workers share it behind a Mutex: one waits for a job, the others wait for the lock.

`Drop` closes the shop in the right order. `take` removes the sender, and with it the channel ends. `recv` then gives an error, the workers leave their loops, and `join` waits for each. If we joined first, everybody would wait for ever.

### Open the door

```rust run
mod http;
mod office;
mod pool;

use office::Office;
use std::io::{BufReader, Read, Write};
use std::net::{SocketAddr, TcpListener, TcpStream};
use std::sync::Arc;
use std::{io, thread};

fn handle(stream: TcpStream, office: &Office) -> io::Result<()> {
    let request = http::read_request(&mut BufReader::new(&stream))?;
    let (status, body) = office.answer(&request);
    http::write_response(&mut &stream, status, &body)
}

fn serve(listener: TcpListener, visits: usize) {
    let office = Arc::new(Office::new(2));
    let pool = pool::Pool::new(4);
    for stream in listener.incoming().take(visits).flatten() {
        let office = Arc::clone(&office);
        pool.run(move || {
            if let Err(e) = handle(stream, &office) {
                eprintln!("a visitor left: {e}");
            }
        });
    }
}

fn ask(address: SocketAddr, line: &str) -> io::Result<String> {
    let mut stream = TcpStream::connect(address)?;
    write!(stream, "{line} HTTP/1.1\r\nHost: office\r\n\r\n")?;
    let mut answer = String::new();
    stream.read_to_string(&mut answer)?;
    let (head, body) = answer.split_once("\r\n\r\n").unwrap();
    Ok(format!("{} -> {}", head.lines().next().unwrap(), body.trim()))
}

fn main() -> io::Result<()> {
    let listener = TcpListener::bind("127.0.0.1:0")?;
    let address = listener.local_addr()?;
    let server = thread::spawn(move || serve(listener, 7));
    for line in ["GET /", "POST /bags/cello", "POST /bags/trunk",
        "POST /bags/hatbox", "GET /bags/102", "GET /bags/9", "GET /tea"]
    {
        println!("{line:<18}{}", ask(address, line)?);
    }
    server.join().unwrap();
    println!("closed");
    Ok(())
}
```

```output
GET /             HTTP/1.1 200 OK -> 2 places free
POST /bags/cello  HTTP/1.1 201 Created -> 101
POST /bags/trunk  HTTP/1.1 201 Created -> 102
POST /bags/hatbox HTTP/1.1 409 Conflict -> we are full
GET /bags/102     HTTP/1.1 200 OK -> trunk
GET /bags/9       HTTP/1.1 404 Not Found -> no such tag
GET /tea          HTTP/1.1 404 Not Found -> nothing here
closed
```

This `main` is a rehearsal. It starts the server in a thread, plays seven visitors, one after the other, and goes home. `127.0.0.1` is your own computer, and port 0 means “any free one”. `take(7)` ends the loop after seven connections, `pool` goes out of scope, and its `drop` sees the last visitor out.

For a real server, let `main` do only this, and open `http://127.0.0.1:7878` in a browser:

```rust
fn main() -> io::Result<()> {
    let listener = TcpListener::bind("127.0.0.1:7878")?;
    println!("Open on http://{}", listener.local_addr()?);
    serve(listener, usize::MAX);
    Ok(())
}
```

Now nobody calls `ask`, and Cargo warns you. Delete it, and take `Read`, `Write`, `SocketAddr` and `thread` out of the `use` lines. Stop the server with Ctrl and C.

### What it lacks

It has no encryption, no time limit and no maximum size. Four visitors who connect and then say nothing keep all four workers busy, and a line without an end fills the memory. `stream.set_read_timeout` would be a first repair. Don’t put this server on the open internet. For that there are crates such as `axum`, which stand on tokio and have thought about visitors of that kind. You will recognise the parts: routes, shared state behind an `Arc`, and handlers that give back a status and a body.

### Practice

1. `read_request` accepts any `BufRead`, and `&[u8]` is one. Write a test for it without a network, and one for an empty request.
2. Add `DELETE /bags/101`, which gives a bag back. Which files change?
3. What would happen if `handle` called `unwrap` on the request and a visitor sent rubbish? Think of the worker.
4. Put a log on the server: each visit writes a line with the method, the path and the status. Where does it go, and why not into `Office`?
5. A colleague moves `let office = Arc::new(…)` into the loop. Everything compiles. What do visitors notice?

## Quick reference

### Who has the value?

| You write | What happens |
| --- | --- |
| `let b = a;` | Moves, or copies if the type is Copy |
| `&a`, `&mut a` | Lends it to read, to change |
| `*r` | The value behind the reference |
| `a.clone()` | A second, separate value |
| `opt.take()` | Takes it out, leaves `None` |
| `std::mem::replace(&mut a, b)` | Takes it out, leaves `b` |

### Option and Result

| You want | Write |
| --- | --- |
| Pass the problem on | `x?` |
| Another value instead | `x.unwrap_or(0)`, `x.unwrap_or_default()` |
| Change what is inside | `x.map(f)`, `x.and_then(f)` |
| Change the error | `r.map_err(f)` |
| Option to Result, and back | `o.ok_or("why")`, `r.ok()` |
| Look without taking | `o.as_ref()`, `o.as_deref()` |
| One case only | `if let Some(v) = x { }` |
| Or leave | `let Some(v) = x else { return };` |

### Printing

| Pattern | Shows |
| --- | --- |
| `{x}`, `{}` | With `Display` |
| `{x:?}`, `{x:#?}` | With `Debug`, over several lines |
| `{x:.2}` | Two digits after the point |
| `{x:>8}`, `{x:<8}`, `{x:^8}` | Right, left, centred in 8 places |
| `{x:05}`, `{x:x}`, `{x:b}` | Zeros in front, base 16, base 2 |
| `{{` | A curly bracket |

### Lists, maps and text

| You want | Write |
| --- | --- |
| Add, take the last | `v.push(x)`, `v.pop()` |
| A value, or `None` | `v.get(i)`, `m.get(&k)` |
| Sort | `v.sort()`, `v.sort_by_key(\|b\| b.kg)` |
| Keep some | `v.retain(\|x\| *x > 0)` |
| Count things | `*m.entry(k).or_insert(0) += 1` |
| Cut text | `s.split(',')`, `s.split_once('=')`, `s.lines()` |
| Clean it | `s.trim()`, `s.to_lowercase()` |
| Text to number | `s.parse::<i32>()` |

### Cargo

| Command | What it does |
| --- | --- |
| `cargo new name` | New project |
| `cargo check`, `cargo run`, `cargo test` | Check, run, test |
| `cargo run -- a b` | Run with arguments |
| `cargo add name` | Add a crate |
| `cargo fmt`, `cargo clippy` | Tidy up, advice |
| `cargo doc --open` | Documentation of your project and its crates |
| `cargo build --release` | The fast version |
| `rustup update` | A newer Rust |

## Answers

### Your first program

1. It shows `3 bags, 2 + 1`. The first `{}` gets the result of the sum. The second gets a text, and text between quotes is never calculated.
2. `Main` should be `main`, because capital letters count in names. The first `println!` lacks its closing quote, and the semicolon at its end. The last line has no semicolon either, but nothing follows it, so Rust lets that pass.

   The compiler starts somewhere else. It says that `Sunday` is an `unknown prefix`, one line below the real mistake. The open text ran on until it met the next quote, the one in front of `Closed`, so from there everything that was text looks like code and the other way round. When a message about quotes or brackets makes no sense, look at the line above it.
3. One hour at 3 and eight at 2:

   ```rust run
   fn main() {
       println!("Price: {}", 3 + 8 * 2);
   }
   ```

   ```output
   Price: 19
   ```

4. Without the last semicolon it still runs. Between two statements the semicolon is needed, and the compiler says so and shows where to put it:

   ```rust run fail
   fn main() {
       println!("Open")
       println!("Closed")
   }
   ```

   ```output
   error: expected `;`, found `println`
    --> main.rs:2:21
     |
   2 |     println!("Open")
     |                     ^ help: add `;` here
   3 |     println!("Closed")
     |     ------- unexpected token

   error: aborting due to 1 previous error
   ```

   Semicolons mean more in Rust than in most languages. The chapter about functions comes back to it.

### Names, numbers and types

1. `3`, `2`, `3.4` and `true`. The first two belong together: 17 is three times 5 with 2 left over. The third has a point on both sides, so nothing is cut off. Characters can be compared, and `a` comes before `b`.
2. The euros are how often 100 fits, the cents are what remains.

   ```rust run
   fn main() {
       for cents in [1850, 1805] {
           println!("{}.{:02}", cents / 100, cents % 100);
       }
   }
   ```

   ```output
   18.50
   18.05
   ```

   Without `:02` the second line would be `18.5`, which is another amount. `02` means at least two digits, filled up with zeros.
3. `count` was made without `mut`, so it can’t get a second value. Either write `let mut count = 5;`, or make a new value with `let count = count + 1;`. The first is right when the number goes on changing, for example in a loop. The second fits when you need the change once and want everything after it to stay put.
4. `println!("{} {} {}", u8::MAX, i32::MAX, u64::MAX);` shows 255, 2147483647 and 18446744073709551615. There is a `MIN` as well.

### Choices and loops

1. Four lines: 0, 3, 6 and 9. The numbers that can’t be divided by three are skipped. The range stops before 10, so 9 is the last one either way.
2. The `break` comes after the line is printed, so the hour that reaches the maximum still shows:

   ```rust run
   fn main() {
       for hour in 1..=24 {
           let cents = 300 + (hour - 1) * 200;
           if cents >= 1500 {
               println!("{hour} h and more: 1500");
               break;
           }
           println!("{hour} h: {cents}");
       }
   }
   ```

   ```output
   1 h: 300
   2 h: 500
   3 h: 700
   4 h: 900
   5 h: 1100
   6 h: 1300
   7 h and more: 1500
   ```

3. An `if` without `else` has nothing to give when the condition is false. “Nothing” is a type in Rust, written `()` and called **unit**. The two sides then have different types, a text and a unit, and `place` can’t be both. The compiler says that the `if` `may be missing an else clause`.

   Add `else { "shelf" }`.
4. Keep the heaviest you have seen so far, and start with the first bag:

   ```rust run
   fn main() {
       let weights = [23, 8, 31, 14];
       let mut heaviest = weights[0];
       for kg in weights {
           if kg > heaviest {
               heaviest = kg;
           }
       }
       println!("{heaviest}");
   }
   ```

   ```output
   31
   ```

   Starting with 0 would work for bags. It would give a wrong answer for a list of temperatures in January.

### Functions and a guessing game

1. The parameters have no types. Rust works out the types of names inside a function, but never those in its first line. Write `fn heavier(a: i32, b: i32) -> i32`. The compiler stops at the comma after `a`, says it expected a `:` there, and asks for a `TypeName`.
2. The old function stays as it is:

   ```rust run
   fn price(hours: u32) -> u32 {
       if hours == 0 { 0 } else { 300 + (hours - 1) * 200 }
   }

   fn price_capped(hours: u32) -> u32 {
       price(hours).min(1500)
   }

   fn main() {
       println!("{} {}", price_capped(3), price_capped(20));
   }
   ```

   ```output
   700 1500
   ```

   `min` picks the smaller of two numbers, so it sets a maximum. Everybody mixes that up once.
3. `5 6`. The function gets a copy of the 5 and makes a new `n` of its own. The first call works out a 6 that nobody keeps.
4. Only the loop changes. `for` counts the tries, and `return` leaves `main` as soon as the guess is right:

   ```rust run in="50|75|x|60|61|63|64|65"
   use std::io;

   fn main() {
       let secret = 62;
       for left in (0..7).rev() {
           let mut line = String::new();
           io::stdin().read_line(&mut line).unwrap();
           match line.trim().parse::<u32>() {
               Ok(n) if n == secret => {
                   println!("Yes!");
                   return;
               }
               Ok(n) if n < secret => println!("Higher, {left} left"),
               Ok(_) => println!("Lower, {left} left"),
               Err(_) => println!("Not a number, {left} left"),
           }
       }
       println!("It was {secret}");
   }
   ```

   ```output
   Higher, 6 left
   Lower, 5 left
   Not a number, 4 left
   Higher, 3 left
   Higher, 2 left
   Lower, 1 left
   Lower, 0 left
   It was 62
   ```

   A word costs a try here. If you find that unfair, count inside the arms for real guesses. `Ok(n) if n < secret` is a pattern with an extra condition, and `parse::<u32>()` is the way to name the type when there is no `let` to hang it on.

### Who owns the bag?

1. Only the last `println!` fails. The text belongs to `a`, then `b`, then `c`. It was never copied, so after line 4 `a` and `b` are names for nothing. A name whose value was moved away is fine as long as you don’t use it.
2. `i32` is a Copy type. The function gets its own 12, and `kg` keeps the first one. If `i32` moved, you couldn’t use a number twice in the same sum.
3. Values go in the opposite order of the names that hold them, last one first:

   ```rust run
   struct Bag(&'static str);

   impl Drop for Bag {
       fn drop(&mut self) {
           println!("  {} is cleared away", self.0);
       }
   }

   fn main() {
       let first = Bag("first");
       let _second = Bag("second");
       let _third = first;
       println!("end of main");
   }
   ```

   ```output
   end of main
     first is cleared away
     second is cleared away
   ```

   The bag called “first” is now owned by `_third`, the newest name, so it leaves before “second”. The name `first` owns nothing any more, and nothing happens for it. Last in, first out is the safe order, because something made later may depend on something made earlier.
4. Let the function give the text back, or let it look without taking. The first uses only what this chapter showed:

   ```rust run
   fn shout(text: String) -> String {
       println!("{}!", text.to_uppercase());
       text
   }

   fn main() {
       let call = String::from("last train");
       let call = shout(call);
       shout(call);
   }
   ```

   ```output
   LAST TRAIN!
   LAST TRAIN!
   ```

   It works, and it is clumsy. The better repair is `fn shout(text: &str)`, called with `shout(&call)`.

### Borrowing

1. Only the first compiles. There, both readers are finished before `n` changes. In the second, `n += 1` comes while `a` and `b` are still needed on the next line, and the compiler says `cannot assign to n because it is borrowed`. In the third, `a` and `b` are used together, one reader and one writer at the same time.
2. Without the check, `shelf.len() - 1` would go below zero for an empty list and panic.

   ```rust run
   fn swap_ends(shelf: &mut Vec<i32>) {
       if shelf.is_empty() {
           return;
       }
       let last = shelf.len() - 1;
       shelf.swap(0, last);
   }

   fn main() {
       let mut shelf = vec![1, 2, 3];
       swap_ends(&mut shelf);
       println!("{shelf:?}");
       swap_ends(&mut Vec::new());
   }
   ```

   ```output
   [3, 2, 1]
   ```

3. Either print `last` before you sort, or take a copy of the number. Then there is no reference that could be in the way:

   ```rust run
   fn main() {
       let mut waiting = vec![3, 1, 2];
       let last = waiting[2];
       waiting.sort();
       println!("{last} {waiting:?}");
   }
   ```

   ```output
   2 [1, 2, 3]
   ```

   The two repairs mean different things if you add more lines later. With a reference you would be asking for “whatever is in place 2”. The copy is “the number that was there before sorting”.
4. The function only looks, so it borrows:

   ```rust run
   fn longest(bags: &[String]) -> usize {
       let mut most = 0;
       for bag in bags {
           most = most.max(bag.len());
       }
       most
   }

   fn main() {
       let bags = vec![String::from("cello"), String::from("rucksack")];
       println!("{}", longest(&bags));
       println!("{}", longest(&bags));
   }
   ```

   ```output
   8
   8
   ```

   `&Vec<String>` would do as well. `&[String]` accepts arrays and parts of a list too, as the next chapter shows.

### Slices

1. `3 20 [30, 40]`. The slice holds 20, 30 and 40, and counts from its own zero. A slice of a slice works the same way.
2. The space itself is one byte long, so the word begins one later:

   ```rust run
   fn last_word(tag: &str) -> &str {
       match tag.rfind(' ') {
           Some(i) => &tag[i + 1..],
           None => tag,
       }
   }

   fn main() {
       println!("{}", last_word("117 rucksack blue"));
       println!("{}", last_word("88"));
   }
   ```

   ```output
   blue
   88
   ```

3. Both ends have to be kept inside the list, and the start must not pass the end:

   ```rust run
   fn part(list: &[i32], from: usize, to: usize) -> &[i32] {
       let to = to.min(list.len());
       let from = from.min(to);
       &list[from..to]
   }

   fn main() {
       let a = [1, 2, 3, 4, 5];
       println!("{:?}", part(&a, 2, 9));
       println!("{:?}", part(&a, 7, 9));
       println!("{:?}", part(&a, 4, 1));
   }
   ```

   ```output
   [3, 4, 5]
   []
   []
   ```

   If a wrong range is a mistake in the program, a panic may be the better answer, because it shows you where. Slices also have a method `get(2..9)` that answers `None`.
4. As soon as one pair is the wrong way round, the answer is no:

   ```rust run
   fn is_sorted_up(list: &[i32]) -> bool {
       for pair in list.windows(2) {
           if pair[0] > pair[1] {
               return false;
           }
       }
       true
   }

   fn main() {
       println!("{}", is_sorted_up(&[1, 2, 2, 7]));
       println!("{}", is_sorted_up(&[1, 3, 2]));
       println!("{}", is_sorted_up(&[4]));
   }
   ```

   ```output
   true
   false
   true
   ```

   One value has no pairs, so nothing can be wrong and the answer is `true`. The same goes for an empty list.

### Structs and methods

1. The body is `format!("#{} {} ({} kg)", self.number, self.what, self.kg)`. A label is made by looking, so `&self` is enough. With `self` the bag would be gone after its label was printed.
2. `add` changes the list, so it takes `&mut self`. `total` reads.

   ```rust run
   struct Shelf { name: String, weights: Vec<u32> }

   impl Shelf {
       fn add(&mut self, kg: u32) {
           self.weights.push(kg);
       }

       fn total(&self) -> u32 {
           self.weights.iter().sum()
       }
   }

   fn main() {
       let mut shelf = Shelf { name: "A".into(), weights: vec![] };
       shelf.add(14);
       shelf.add(9);
       println!("{}: {} kg", shelf.name, shelf.total());
   }
   ```

   ```output
   A: 23 kg
   ```

3. `bag.what` moved into `name`, so the last line fails with `borrow of moved value: bag.what`. `bag.kg` is a Copy type and is still usable. Rust keeps track of single fields inside a function. `println!("{bag:?}")` would fail too, since the bag as a whole now has a hole in it.
4. `fn is_heavier(&self, other: &Bag) -> bool { self.kg > other.kg }`, called as `a.is_heavier(&b)`. Both bags are only looked at. The version that takes both would make sense if the loser really were to be thrown away.

### Enums and match

1. The card number belongs only to the card, so nobody can print it for a cash payment by mistake.

   ```rust run
   enum Payment {
       Cash(u32),
       Card { last_digits: u16 },
       Free,
   }

   fn receipt(p: &Payment) -> String {
       match p {
           Payment::Cash(cents) => format!("{cents} cents in cash"),
           Payment::Card { last_digits } => {
               format!("card ending in {last_digits:04}")
           }
           Payment::Free => String::from("no charge"),
       }
   }

   fn main() {
       println!("{}", receipt(&Payment::Cash(700)));
       println!("{}", receipt(&Payment::Card { last_digits: 42 }));
       println!("{}", receipt(&Payment::Free));
   }
   ```

   ```output
   700 cents in cash
   card ending in 0042
   no charge
   ```

2. `fragile` in small letters isn’t the constant. In a pattern, a new name fits any value and gives it that name, so the first arm takes everything. The compiler reports an `unreachable pattern` and an unused variable. Read warnings: this one is a bug.
3. `let … else` says what you expect, and the `else` part handles the rest. `panic!` stops the program with your message.

   ```rust
   fn collect(status: Status) -> Status {
       let Status::OnShelf(_) = status else {
           panic!("this bag is not on a shelf");
       };
       Status::Collected
   }
   ```

   A program that serves people shouldn’t stop because of one bag. The next chapter has a better answer than a panic.
4. The type is small and has no data, so `Copy` is fine and `next` can take `self`:

   ```rust run
   #[derive(Debug, Clone, Copy)]
   enum Light { Red, Green, Yellow }

   impl Light {
       fn next(self) -> Self {
           match self {
               Light::Red => Light::Green,
               Light::Green => Light::Yellow,
               Light::Yellow => Light::Red,
           }
       }
   }

   fn main() {
       let mut light = Light::Red;
       for _ in 0..4 {
           print!("{light:?} ");
           light = light.next();
       }
       println!();
   }
   ```

   ```output
   Red Green Yellow Red
   ```

### Nothing, errors and the question mark

1. `Some(3)`, `10`, `None` and `None`. `or` takes the first one that has something. 3 isn’t above 5, so `filter` turns it into `None`, and `map` leaves a `None` alone. `ok()` throws the reason away and leaves `None`.
2. An empty list has no average. Dividing by zero would give `NaN`, a number that isn’t one, and that would spread through every later sum.

   ```rust run
   fn average(weights: &[u32]) -> Option<f64> {
       if weights.is_empty() {
           return None;
       }
       let sum: u32 = weights.iter().sum();
       Some(sum as f64 / weights.len() as f64)
   }

   fn main() {
       println!("{:?} {:?}", average(&[14, 9]), average(&[]));
   }
   ```

   ```output
   Some(11.5) None
   ```

3. One line remains: `Ok(a.parse::<i32>()? * 2)`. The `Ok` is necessary, because `?` has taken the number out of its Result and the function promised to give one back.
4. The caller gets the numbers and can say “take out six kilos”, without picking them out of a sentence.

   ```rust run
   #[derive(Debug)]
   enum StoreError {
       TooHeavy { kg: u32, limit: u32 },
   }

   fn check(kg: u32) -> Result<(), StoreError> {
       let limit = 30;
       if kg > limit {
           return Err(StoreError::TooHeavy { kg, limit });
       }
       Ok(())
   }

   fn main() {
       if let Err(StoreError::TooHeavy { kg, limit }) = check(36) {
           println!("Take out {} kg", kg - limit);
       }
   }
   ```

   ```output
   Take out 6 kg
   ```

### Lists, maps and sets

1. The loop reads the list while `remove` changes it, one reader and one writer. In a language that allows this, the loop would skip the bag after each one it removes. `kg.retain(|n| *n <= 30)` does the work in one pass.
2. `or_default` puts an empty list where there is none yet:

   ```rust run
   use std::collections::BTreeMap;

   fn main() {
       let bags = [("A", "cello"), ("B", "trunk"), ("A", "hatbox")];
       let mut by_shelf: BTreeMap<&str, Vec<&str>> = BTreeMap::new();
       for (shelf, what) in bags {
           by_shelf.entry(shelf).or_default().push(what);
       }
       println!("{by_shelf:?}");
   }
   ```

   ```output
   {"A": ["cello", "hatbox"], "B": ["trunk"]}
   ```

3. Count first, then look for the largest number:

   ```rust run
   use std::collections::BTreeMap;

   fn main() {
       let mut count = BTreeMap::new();
       for word in "tag bag tag rag bag tag".split(' ') {
           *count.entry(word).or_insert(0) += 1;
       }
       let best = count.iter().max_by_key(|(_, n)| **n);
       println!("{best:?}");
   }
   ```

   ```output
   Some(("tag", 3))
   ```

   `max_by_key` takes the last of several equal ones. With a `BTreeMap` that is at least always the same word. With a `HashMap` it could change from run to run.
4. A set remembers what was there before, and `insert` answers the question for `retain`:

   ```rust run
   use std::collections::HashSet;

   fn main() {
       let mut tags = vec![3, 1, 3, 2, 1];
       let mut seen = HashSet::new();
       tags.retain(|t| seen.insert(*t));
       println!("{tags:?}");

       tags.sort();
       tags.dedup();
       println!("{tags:?}");
   }
   ```

   ```output
   [3, 1, 2]
   [1, 2, 3]
   ```

   `dedup` only removes doubles that stand next to each other, so it needs the sorting first.

### Text and UTF-8

1. 6 and 5. The `ï` takes the bytes 2 and 3, so `[..3]` cuts it in half and panics. All others are fine, 6 included, since the end of the text is a border as well.
2. Ask the iterator whether anything was left over. Comparing with `len` would be wrong for the café.

   ```rust run
   fn shorten(text: &str, max: usize) -> String {
       let mut letters = text.chars();
       let mut short: String = letters.by_ref().take(max).collect();
       if letters.next().is_some() {
           short.push_str("...");
       }
       short
   }

   fn main() {
       println!("{} {}", shorten("café chair", 4), shorten("café", 4));
   }
   ```

   ```output
   café... café
   ```

   `by_ref` lends `letters` to `take`, so that you can go on asking it afterwards.
3. The German `ß` is usually written `SS` in capitals. So `to_uppercase` on a single `char` can’t give back one `char`. It gives an iterator, and you `collect` that into a `String`. Any program that reserves exactly as much room for the result as for the original has a bug waiting for a customer from Germany.
4. `filter_map` keeps the results that are `Some` and unpacks them:

   ```rust run
   fn main() {
       let note = "kg=14, shelf=A4, fragile=yes, blue";
       let pairs: Vec<(&str, &str)> = note
           .split(", ")
           .filter_map(|part| part.split_once('='))
           .collect();
       println!("{pairs:?}");
   }
   ```

   ```output
   [("kg", "14"), ("shelf", "A4"), ("fragile", "yes")]
   ```

   A part without `=` disappears. If that would be a mistake in your data, give back a Result and name the part.

### Generics and traits

1. The type parameter is written after `impl` as well, where it is introduced, and then after the name:

   ```rust run
   #[derive(Debug)]
   struct Pair<T> { a: T, b: T }

   impl<T> Pair<T> {
       fn swap(self) -> Self {
           Pair { a: self.b, b: self.a }
       }
   }

   fn main() {
       println!("{:?}", Pair { a: 1, b: 2 }.swap());
       println!("{:?}", Pair { a: "cello", b: "bow" }.swap());
   }
   ```

   ```output
   Pair { a: 2, b: 1 }
   Pair { a: "bow", b: "cello" }
   ```

   No bound is needed, because moving works for every type.
2. `write!(f, "#{} {}", self.number, self.what)` inside `fmt`. Every type with `Display` also gets `to_string()`. That is why you never implement `to_string` yourself.
3. In the trait: `fn name(&self) -> String { String::from("item") }`. In `impl Stored for Bicycle`, write the same first line with another body. The bag needs no change at all, which is what defaults are good for: a trait can grow without breaking the types that use it.
4. A function has to leave room for its answer, and `dyn Stored` could be a small bag or a large piano. Give back the box, `-> Box<dyn Stored>`, or a reference to something that stays in the list, `-> &dyn Stored`, with `room` borrowed. Boxes and references have a known size whatever they lead to.

### Lifetimes

1. Only `pick`. `first_word` has one reference going in, so the rule fills it in. `length` gives back a number and `join` a `String`, and neither borrows anything from anybody.
2. In the second function only `text` and the answer belong together, so only they share a lifetime:

   ```rust run
   fn or_default<'a>(text: &'a str, default: &'a str) -> &'a str {
       if text.is_empty() { default } else { text }
   }

   fn announce<'a>(text: &'a str, by: &str) -> &'a str {
       println!("{by} says:");
       text
   }

   fn main() {
       let text = String::from("Platform 3");
       let said;
       {
           let by = String::from("Ines");
           said = announce(&text, &by);
       }
       println!("{said}");
       println!("{}", or_default("", "no news"));
   }
   ```

   ```output
   Ines says:
   Platform 3
   no news
   ```

   With `by: &'a str` this program would be refused for no good reason. Tie together only what belongs together.
3. The tag dies at the inner bracket, so `label` must own its text: `label = tag[..3].to_string();`. Here the copy is the right answer. The value has to outlive its source.
4. The words are pieces of the text, and the text was there before the struct and stays after it.

   ```rust run
   struct Words<'a> { rest: &'a str }

   impl<'a> Words<'a> {
       fn next_word(&mut self) -> Option<&'a str> {
           let text = self.rest.trim_start();
           if text.is_empty() {
               return None;
           }
           let end = text.find(' ').unwrap_or(text.len());
           self.rest = &text[end..];
           Some(&text[..end])
       }
   }

   fn main() {
       let mut words = Words { rest: "red  rucksack" };
       let first = words.next_word();
       let second = words.next_word();
       println!("{first:?} {second:?} {:?}", words.next_word());
   }
   ```

   ```output
   Some("red") Some("rucksack") None
   ```

   With `Option<&str>` the first word would count as borrowed from `words`, and you couldn’t ask for the second while you still held the first.

### Closures and iterators

1. Only `done`. `map` makes an iterator that nobody asks for values. The compiler warns that it is `unused` and adds that `iterators are lazy and do nothing unless consumed`. For printing, use a `for` loop, or `for_each`.
2. `filter_map` throws out everything that turned into `None` on the way:

   ```rust run
   fn main() {
       let text = "Ana:3,Bo:1,Cy:x,Di:5";
       let sum: u32 = text
           .split(',')
           .filter_map(|part| part.split_once(':'))
           .filter_map(|(_, n)| n.parse::<u32>().ok())
           .sum();
       println!("{sum}");
   }
   ```

   ```output
   9
   ```

3. The closure changes `squares`, so it is an `FnMut`:

   ```rust run
   fn repeat(times: u32, mut action: impl FnMut(u32)) {
       for n in 1..=times {
           action(n);
       }
   }

   fn main() {
       let mut squares = Vec::new();
       repeat(5, |n| squares.push(n * n));
       println!("{squares:?}");
   }
   ```

   ```output
   [1, 4, 9, 16, 25]
   ```

   With `Fn` in the signature the compiler would refuse the call, because the closure would then have promised to change nothing.
4. `bags.iter().filter(|b| b.kg > 20).map(|b| b.what.to_uppercase()).collect()`, and then `names.sort()` as before, since sorting needs the whole list at once. It is shorter, and each step has a name. If you also had to print a line for each bag you skip, the loop would win.

### Modules, crates and tests

1. In `main.rs` it can’t, because `per_hour` is private to the module `prices`. It has to use `rate.price(hours)`. Inside `prices.rs` it could, since all code in a module sees its private parts. Being able to isn’t a reason, though: if it calls `price`, there is still only one place that knows the rule.
2. The line is `(300 + (hours - 1) * 200).min(1500)`, and the test is `assert_eq!(price(2), 500);`. The case of zero hours returns before that, so `hours - 1` can’t go below zero.
3. It never checks anything. It passes whatever `price` answers, as long as nothing panics. A test needs an `assert`, and its name should say what is expected: `five_hours_cost_eleven_euros`.
4. `is_err()` is enough when you only care that it failed:

   ```rust
   fn parse_tag(text: &str) -> Result<u32, String> {
       let digits = text.strip_prefix('#').unwrap_or(text);
       digits.parse().map_err(|e| format!("{text:?}: {e}"))
   }

   #[test]
   fn tags_with_and_without_a_hash() {
       assert_eq!(parse_tag("#117"), Ok(117));
       assert_eq!(parse_tag("117"), Ok(117));
   }

   #[test]
   fn other_text_is_refused() {
       assert!(parse_tag("#").is_err());
       assert!(parse_tag("##117").is_err());
   }
   ```

   `map_err` changes the reason inside an `Err` and leaves an `Ok` alone.

### Project: files and a small grep

1. `search` can no longer give back slices of a text that is never complete in memory, so the test for one line moves into a function of its own, `fn fits(word: &str, line: &str, options: &Options) -> bool`. `run` then calls it for each line from a `BufReader`. That function is even easier to test than `search` was. The price is that `run` now does the counting.
2. `config.rs` gets a field `count` and one more arm in the `match`. In `run`, print `hits.len()` and skip the loop if it is set. `search.rs` stays as it is, which is a sign that the parts were cut in the right places.
3. The error from the system doesn’t know the name, so add it where you do:

   ```rust run fail
   use std::fs;

   fn read(path: &str) -> Result<String, String> {
       fs::read_to_string(path).map_err(|e| format!("{path}: {e}"))
   }

   fn main() -> Result<(), String> {
       println!("{}", read("bok.txt")?);
       Ok(())
   }
   ```

   ```output
   Error: "bok.txt: No such file or directory (os error 2)"
   ```

   In `seek`, `run` would then return `Result<usize, String>`.
4. Make `path` a `Vec<String>` and collect all words after the first into it. In `run`, loop over the files and add up the hits. If `paths.len() > 1`, print the name and a colon in front. One missing file shouldn’t stop the search in the others: report it, remember that something went wrong, and end with exit code 2.

### Smart pointers

1. A: 1, B: 2, C: 3, D: 2. `c` ends at the inner bracket and takes its count with it.
2. An expression contains expressions, so it needs boxes for the same reason as the crate:

   ```rust run
   enum Expr {
       Num(i64),
       Add(Box<Expr>, Box<Expr>),
       Mul(Box<Expr>, Box<Expr>),
   }
   use Expr::*;

   fn value(e: &Expr) -> i64 {
       match e {
           Num(n) => *n,
           Add(a, b) => value(a) + value(b),
           Mul(a, b) => value(a) * value(b),
       }
   }

   fn main() {
       let hours = Mul(Box::new(Num(4)), Box::new(Num(200)));
       println!("{}", value(&Add(Box::new(Num(300)), Box::new(hours))));
   }
   ```

   ```output
   1100
   ```

   Calculators and programming languages are built on this shape.
3. Let the reader finish first. Either put the reading and printing into a block of its own before the `push`, or call `drop(reader)` in between. A borrow from a `RefCell` lasts until its guard is cleared away, even if you never use it again, because the guard has a `Drop` of its own.
4. `&self` promises not to change the struct, so `self.count += 1` is refused. A `Cell` allows it for small values, by copying them in and out:

   ```rust run
   use std::cell::Cell;

   struct Sign { text: &'static str, looks: Cell<u32> }

   impl Sign {
       fn look(&self) -> &str {
           self.looks.set(self.looks.get() + 1);
           self.text
       }
   }

   fn main() {
       let sign = Sign { text: "Open", looks: Cell::new(0) };
       sign.look();
       println!("{} {}", sign.look(), sign.looks.get());
   }
   ```

   ```output
   Open 2
   ```

### Threads

1. `receiver.iter().collect()`. The three clones disappear with their threads, but the first sender still lives in `main`, so another value could come at any moment. The receiver waits for it.
2. The first lock is held until the end of the line, and inside the line the same thread asks for it a second time. A Mutex doesn’t notice that it is you. The program hangs, or it panics, and the documentation allows both. Take the lock once and give it a name:

   ```rust
   let mut list = shelf.lock().unwrap();
   let n = list.len();
   list.push(n);
   ```

3. You don’t. Each thread gives its count back through `join`, and only one thread adds them up:

   ```rust run
   use std::thread;

   fn main() {
       let texts = ["a red trunk", "one cello", "two very old hatboxes"];
       let total: usize = thread::scope(|s| {
           let jobs: Vec<_> = texts
               .iter()
               .map(|t| s.spawn(|| t.split_whitespace().count()))
               .collect();
           jobs.into_iter().map(|j| j.join().unwrap()).sum()
       });
       println!("{total}");
   }
   ```

   ```output
   9
   ```

   The `collect` in the middle matters. Without it the chain would start one thread, wait for it, and only then start the next.
4. In a scope the threads may borrow, so nobody has to share ownership, and `Arc` goes:

   ```rust run
   use std::sync::atomic::{AtomicU32, Ordering};
   use std::thread;

   fn main() {
       let stored = AtomicU32::new(0);
       thread::scope(|s| {
           for _ in 0..4 {
               s.spawn(|| {
                   for _ in 0..1000 {
                       stored.fetch_add(1, Ordering::Relaxed);
                   }
               });
           }
       });
       println!("{}", stored.load(Ordering::Relaxed));
   }
   ```

   ```output
   4000
   ```

   `Ordering` says how strictly other memory must keep in step with this number. For a lone counter `Relaxed` is enough. For anything cleverer, use a lock.

### Waiting with async

1. Only `bye`. The compiler warns about an `unused implementer of Future that must be used` and adds that `futures do nothing unless you .await or poll them`. It is the same laziness as with `map` in the chapter on iterators.
2. `leek: 1 min`, `pea: 1 min`, then `leek is served`, `pea is served`. Each round of the loop asks the first table and then the second, and with the same number of minutes they stay in step.
3. This is a complete runtime for exactly one job:

   ```rust run
   use std::future::Future;
   use std::pin::pin;
   use std::task::{Context, Poll, Waker};

   fn block_on<F: Future>(future: F) -> F::Output {
       let mut future = pin!(future);
       let mut cx = Context::from_waker(Waker::noop());
       loop {
           if let Poll::Ready(v) = future.as_mut().poll(&mut cx) {
               return v;
           }
           std::thread::yield_now();
       }
   }

   async fn price(hours: u32) -> u32 {
       300 + (hours - 1) * 200
   }

   async fn bill() -> u32 {
       price(5).await + price(1).await
   }

   fn main() {
       println!("{}", block_on(bill()));
   }
   ```

   ```output
   1400
   ```

   `yield_now` lets other threads go first between two questions. A better version would put the thread to sleep and let the waker wake it.
4. The photos are calculation, so use threads, about as many as the processor has cores. The chat is thousands of people who mostly say nothing, which is what async is for. Renaming files is done before you have finished thinking about it, so use a loop.

### Unsafe

1. Only following it. Making and printing an address touches no memory. `split_at_mut` has its unsafe part inside, behind a check.
2. It gives a reason for wanting it. The comment has to say why it is correct: which conditions the operation has, and why they hold here.
3. The compiler understands that the two names in the pattern stand for different places:

   ```rust run
   fn ends(list: &mut [i32]) -> Option<(&mut i32, &mut i32)> {
       match list {
           [first, .., last] => Some((first, last)),
           _ => None,
       }
   }

   fn main() {
       let mut weights = [23, 8, 31];
       if let Some((first, last)) = ends(&mut weights) {
           std::mem::swap(first, last);
       }
       println!("{weights:?} {:?}", ends(&mut [1]));
   }
   ```

   ```output
   [31, 8, 23] None
   ```

4. With an empty list, `list.len() - 1` goes below zero. That panics in a test build, and in a release build gives an enormous number and an address far outside. With one value, both references lead to the same place, two writers at once, which is exactly what the comment promised wouldn’t happen.

### Reading errors

1. E0502. The loop reads `tags` in every round, and `push` changes it. Collect the new values in a second list and `extend` the first one after the loop.
2. E0507. The function would take the text out of a shelf that it only borrowed. If the caller only wants to look, return `&str`. If it needs its own text, `shelf.bags[0].clone()` says so.
3. Two things: into which type `parse` should turn the text, and which type the sum has. `.map(|t| t.parse::<i32>().unwrap()).sum::<i32>()` answers both. With `let total: i32 = …` in front you can leave out the second.
4. With `fn heavy(bags: &[Bag])` the call `heavy(bags)` gives E0308, expected a slice, found a `Vec`, and the `help` line puts the missing `&` in front of `bags`. A changed function often sends you on a walk along its callers, one message at each stop. That walk is the quickest way to find them all.

### Project: a web server with workers

1. `b"…"` makes bytes out of a text in quotes, and `&mut &b"…"[..]` can be read like a connection:

   ```rust
   #[test]
   fn reads_method_and_path() {
       let text = b"GET /bags/7 HTTP/1.1\r\nHost: x\r\n\r\n";
       let r = read_request(&mut &text[..]).unwrap();
       assert_eq!(r.method, "GET");
       assert_eq!(r.path, "/bags/7");
   }

   #[test]
   fn an_empty_request_is_an_error() {
       assert!(read_request(&mut &b""[..]).is_err());
   }
   ```

2. Only `office.rs`, with one more arm:

   ```rust
   ("DELETE", ["bags", tag]) => {
       match tag.parse().ok().and_then(|t: u32| bags.remove(&t)) {
           Some(what) => ("200 OK", format!("here is your {what}\n")),
           None => ("404 Not Found", "no such tag\n".into()),
       }
   }
   ```

   If you had to touch `http.rs`, it would know too much about bags. A tag can be used again after the highest one was collected, so a careful office would keep the next number in a field of its own.
3. The panic ends the worker’s thread, and nobody hires a new one. After four such visitors no worker is left to receive a job. The next `send` fails, its `unwrap` panics, and the whole server stops. That is why `handle` gives back a Result and the pool’s closure only writes the error down.
4. Into `handle`, after `answer`, where all three are known: `println!("{} {} {status}", request.method, request.path);`. The office can then be tested without output, and a second program can use it with another log.
5. Each visitor gets a new, empty office. The answer to `POST` looks right, 101 every time, and the next `GET /bags/101` finds nothing. The compiler checks who owns the office. It can’t know that you meant everybody to share one.
