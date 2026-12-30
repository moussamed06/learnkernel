# Memory safety

A program should only touch the memory that belongs to it.

## What it is

Memory is one long row of boxes. A program that reads or writes past the end of its own boxes can break its neighbours, or show them to a stranger. In memory-safe languages such as Python, Java, Go and Rust this is stopped for you. In C and C++ it’s your own job, and even experts slip.

**Good for:** Anything that faces the internet: browsers, phones, servers. A small slip there can let someone in.

**Not for:** You don’t need this for your first year with JavaScript or Python. They already check for you.

## How it works

- **Ask for boxes.** Your list has four places, so it gets four boxes in the row.
- **The next boxes belong to someone else.** Right behind your list there may be a password.
- **Write to place six.** C does what you say, without asking. A safe language checks first and stops.
- **Give it back, then use it.** Using a box after returning it is the other classic mistake. Someone else may have moved in.
- **Rust checks before it runs.** Its compiler follows who owns each box, and refuses a program that breaks the rules.

## Path

### Ring 3: See the mistake

Project: Break a tiny C program on purpose, on your own computer

| Stop | Verdict | Why |
|---|---|---|
| [What memory safety is](https://www.memorysafety.org/docs/memory-safety/) | Learn | One page, plain words |
| [Buffer overflow](https://owasp.org/www-community/vulnerabilities/Buffer_Overflow) | Learn | Writing past the end |
| [Use after free](https://cwe.mitre.org/data/definitions/416.html) | Learn | Using what you gave back |

### Ring 2: Catch it

Project: Let a tool find three planted mistakes

| Stop | Verdict | Why |
|---|---|---|
| [AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html) | Learn | Stops at the exact line |
| [Valgrind](https://valgrind.org/docs/manual/quick-start.html) | Learn | Slower, and needs no rebuild |
| [Compiler warnings](https://gcc.gnu.org/onlinedocs/gcc/Warning-Options.html) | Learn | The free first step |

### Ring 1: Prevent it

Project: The same small program in Rust

| Stop | Verdict | Why |
|---|---|---|
| [Ownership](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) | Learn | Every value has one owner |
| [Borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html) | Learn | Lend it without giving it away |
| [Unsafe Rust](https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html) | Learn | Where you’re on your own again |

### Ring 0: Understand attacks

Project: A solved practice level, with your own notes

| Stop | Verdict | Why |
|---|---|---|
| [The classic paper](https://insecure.org/stf/smashstack.html) | Learn | How one long text can take over a program |
| [Practice, legally](https://pwn.college/) | Learn | Levels made to be broken |
| [Linked lists in Rust](https://rust-unofficial.github.io/too-many-lists/) | Later | Harder than it sounds, and very instructive |

## What AI gets wrong

- C code from AI can look perfect and still write one place too far. Run it with AddressSanitizer before you trust it ([source](https://clang.llvm.org/docs/AddressSanitizer.html)).
- When Rust complains, AI sometimes wraps the code in “unsafe” to make the message go away. That switches off some of the checks you came for ([source](https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html)).

Ask today: Here is a C function. Don’t tell me if it’s safe. Ask me what happens with an empty text, a very long one, and one that’s exactly full.

## Good to know

- The Chromium project found that about 70% of its serious security bugs are memory safety problems. ([source](https://www.chromium.org/Home/chromium-security/memory-safety/))
- On Android, their share of security bugs fell from 76% to 24% in six years, as new code moved to safer languages. ([source](https://security.googleblog.com/2024/09/eliminating-memory-safety-vulnerabilities-Android.html))

## Free courses

- [Comprehensive Rust, Google](https://google.github.io/comprehensive-rust/). The course Google gives its own engineers
- [High Assurance Rust](https://highassurance.rs/). A free book about careful programs
- [pwn.college](https://pwn.college/). Attacks, explained and practised legally

## Paid courses


## Books

- [The Rust Programming Language](https://doc.rust-lang.org/book/). Chapter 4 is the heart of it. Free
- [Hacking: The Art of Exploitation, Jon Erickson](https://nostarch.com/hacking2.htm). From C to attacks, step by step. Older, still good. Paid

## YouTube

- [Running a Buffer Overflow Attack - Computerphile](https://www.youtube.com/watch?v=1S0aBV-Waeo), Computerphile. See the attack happen, calmly explained
- [Buffer Overflow](https://www.youtube.com/watch?v=AD-iXWANggo), Aaron Yoo. Six minutes with clear drawings
- [Understanding Ownership in Rust](https://www.youtube.com/watch?v=VFIOSWy93H0), Let's Get Rusty. How Rust’s owners work
- [The Heap: How do use-after-free exploits work? - bin 0x16](https://www.youtube.com/watch?v=ZHghwsTRyzQ), LiveOverflow. Use after free, for the curious

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [google/sanitizers](https://github.com/google/sanitizers) | The tools that catch these mistakes | 13k |
| [rust-lang/rustlings](https://github.com/rust-lang/rustlings) | Small exercises. Fix one, go to the next | 65k |
| [google/comprehensive-rust](https://github.com/google/comprehensive-rust) | The course above, as files | 34k |

## History

| Year | What happened | Source |
|---|---|---|
| 1988 | The Morris worm spreads, partly through a buffer overflow | [Wikipedia](https://en.wikipedia.org/wiki/Morris_worm) |
| 1996 | “Smashing the Stack” explains the attack to everyone | [Phrack 49](https://insecure.org/stf/smashstack.html) |
| 2014 | Heartbleed: one missing check leaks secrets from web servers | [Wikipedia](https://en.wikipedia.org/wiki/Heartbleed) |
| 2015 | Rust 1.0 checks memory before the program runs | [Wikipedia](https://en.wikipedia.org/wiki/Rust_%28programming_language%29) |
| 2017 | WannaCry locks computers around the world | [Wikipedia](https://en.wikipedia.org/wiki/WannaCry_ransomware_attack) |
| 2022 | Linux accepts its first Rust code | [Wikipedia](https://en.wikipedia.org/wiki/Rust_for_Linux) |

## Sources

- [CWE-787, writing out of bounds](https://cwe.mitre.org/data/definitions/787.html). The official description, with examples
- [CWE-125, reading out of bounds](https://cwe.mitre.org/data/definitions/125.html). What happened in Heartbleed
- [Memory safety in Android](https://security.googleblog.com/2025/11/rust-in-android-move-fast-fix-things.html). The newest numbers from Google
