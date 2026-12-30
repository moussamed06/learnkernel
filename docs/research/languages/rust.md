# Rust

Speed without C's memory bugs. A strong second or third language.

Last checked: 2026-12-29

## What it is

Rust is as fast as C but refuses to compile the memory mistakes C lets through. The compiler argues with you a lot at first. Its messages are long because they are trying to help.

**Good for:** Fast tools, browsers, embedded devices, and parts of Linux and Windows.

**Not for:** Pick something else as a first language, or when you want to try an idea in an evening.

## The same small program

```rust
fn main() {
    let prices = [("tea", 2), ("cake", 4), ("bread", 3)];

    for (name, price) in prices {
        if price <= 3 {
            println!("{name} {price}");
        }
    }
}
```

```output
tea 2
bread 3
```

Values can’t change unless you write mut. Here nothing needs to.

## Path

### Ring 3: First steps

Project: Guess the number

| Stop | Verdict | Why |
| --- | --- | --- |
| [Hello, Cargo](https://doc.rust-lang.org/book/ch01-03-hello-cargo.html) | Learn | Its build tool does nearly everything |
| [A guessing game](https://doc.rust-lang.org/book/ch02-00-guessing-game-tutorial.html) | Learn | The official first project |
| [Variables, types and loops](https://doc.rust-lang.org/book/ch03-00-common-programming-concepts.html) | Learn | The common ground |

### Ring 2: Make peace with the compiler

Project: A to-do list in the terminal

| Stop | Verdict | Why |
| --- | --- | --- |
| [Ownership](https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html) | Learn | The one new idea. Take your time |
| [Structs](https://doc.rust-lang.org/book/ch05-00-structs.html) | Learn | Your own kinds of thing |
| [Enums and match](https://doc.rust-lang.org/book/ch06-00-enums.html) | Learn | This, or that, or nothing |
| [Errors](https://doc.rust-lang.org/book/ch09-00-error-handling.html) | Learn | Result and the question mark |

### Ring 1: Write real tools

Project: A small version of grep

| Stop | Verdict | Why |
| --- | --- | --- |
| [Collections](https://doc.rust-lang.org/book/ch08-00-common-collections.html) | Learn | Vectors, strings, maps |
| [Traits and generics](https://doc.rust-lang.org/book/ch10-00-generics.html) | Learn | Shared behaviour |
| [Tests](https://doc.rust-lang.org/book/ch11-00-testing.html) | Learn | Built in |
| [A command-line program](https://doc.rust-lang.org/book/ch12-00-an-io-project.html) | Learn | Everything so far, together |

### Ring 0: Go fast without fear

Project: A web server with several workers

| Stop | Verdict | Why |
| --- | --- | --- |
| [Smart pointers](https://doc.rust-lang.org/book/ch15-00-smart-pointers.html) | Learn | When one owner isn’t enough |
| [Concurrency](https://doc.rust-lang.org/book/ch16-00-concurrency.html) | Learn | Many things at once |
| [async](https://doc.rust-lang.org/book/ch17-00-async-await.html) | Learn | Waiting for many things |
| [Unsafe Rust](https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html) | Later | Where the promises stop |

## What AI gets wrong

- Stuck AI adds clone() until the compiler is quiet. Often a reference was enough ([source](https://rust-unofficial.github.io/patterns/anti_patterns/borrow_clone.html)).
- “unsafe” turns some checks off. If AI suggests it in beginner code, ask for another way ([source](https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html)).

Ask today: The compiler rejected this. Don’t give me the fix. Explain what the message means and ask me who owns the value.

## How much it is used

- 18.0% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 9 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [The Book + Rustlings](https://rust-lang.org/learn/). Best route, free or paid
- [Comprehensive Rust, Google](https://google.github.io/comprehensive-rust/). A four-day classroom course
- [Rust track, Exercism](https://exercism.org/tracks/rust). Practice with free mentoring

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Learn Rust Programming (Zero To Mastery)](https://zerotomastery.io/courses/learn-rust/) | For people who prefer video | $49/month or $299/year membership | [codingbootcampguides.com](https://codingbootcampguides.com/paths/best-web-development-courses/) |
| [Zero To Production in Rust](https://www.zero2prod.com/) | Backend project book. Not a first Rust book | £35 ebook | [rustify.rs](https://rustify.rs/articles/best-rust-courses-and-bootcamps-2026) |

## Books

- [The Rust Programming Language](https://doc.rust-lang.org/book/). Everyone starts with “the Book”. Free to read
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/). Less talk, more code. Free to read
- [Programming Rust, Blandy, Orendorff and Tindall](https://www.oreilly.com/library/view/programming-rust-2nd/9781492052586/). Deeper, for people from C++. Paid

## YouTube

- [Learn Rust Programming - Complete Course 🦀](https://www.youtube.com/watch?v=BpPEoZW5IiY), freeCodeCamp.org. Complete course from freeCodeCamp
- [Rust Crash Course - Rustlang](https://www.youtube.com/watch?v=zF34dRivLOw), Traversy Media. Crash course
- [ULTIMATE Rust Lang Tutorial! - Getting Started](https://www.youtube.com/watch?v=OX9HJsJUDxA), Let's Get Rusty. First video of a Rust series

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [rust-lang/rustlings](https://github.com/rust-lang/rustlings) | Official small exercises. Do them with The Book | 65k | 2026-12-28 |
| [google/comprehensive-rust](https://github.com/google/comprehensive-rust) | The course Google's Android team uses | 34k | 2026-12-21 |
| [rust-lang/rust-by-example](https://github.com/rust-lang/rust-by-example) | Source of Rust by Example | 8.2k | 2026-09-29 |
| [rust-unofficial/awesome-rust](https://github.com/rust-unofficial/awesome-rust) | Rust directory | 62k | 2026-12-28 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [tokio-rs/tokio](https://github.com/tokio-rs/tokio) | Programs that wait for many things | 34k | 2026-12-29 |
| [serde-rs/serde](https://github.com/serde-rs/serde) | Turns data into JSON and back | 11k | 2026-12-24 |
| [clap-rs/clap](https://github.com/clap-rs/clap) | Command-line options | 17k | 2026-12-27 |
| [tokio-rs/axum](https://github.com/tokio-rs/axum) | Web servers | 28k | 2026-12-29 |
| [bevyengine/bevy](https://github.com/bevyengine/bevy) | A game engine | 51k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2006 | Graydon Hoare starts it as a side project | [wikipedia.org](https://en.wikipedia.org/wiki/Rust_%28programming_language%29) |
| 2010 | Mozilla shows it to the public | [wikipedia.org](https://en.wikipedia.org/wiki/Rust_%28programming_language%29) |
| 2015 | Rust 1.0 is released | [blog.rust-lang.org](https://blog.rust-lang.org/2015/05/15/Rust-1.0/) |
| 2021 | A foundation takes over from Mozilla | [wikipedia.org](https://en.wikipedia.org/wiki/Rust_%28programming_language%29) |
| 2022 | Linux accepts its first Rust code | [wikipedia.org](https://en.wikipedia.org/wiki/Rust_for_Linux) |

## Official sources

- [The Rust Programming Language](https://doc.rust-lang.org/book/). "The Book". Official and free
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/)

## roadmap.sh

[rust](https://roadmap.sh/rust)
