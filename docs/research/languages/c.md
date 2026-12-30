# C

How the machine really works. Small language, sharp edges.

Last checked: 2026-12-29

## What it is

C is a small language that sits very close to the machine. You decide where things live in memory and when they go away. Linux, Python and most of the devices around you are built on it.

**Good for:** Operating systems, tiny devices, and understanding what every other language hides.

**Not for:** Pick something else for almost any app or website. For new code that must be fast and safe, look at Rust.

## The same small program

```c
#include <stdio.h>

int main(void) {
    const char *names[] = { "tea", "cake", "bread" };
    int prices[] = { 2, 4, 3 };

    for (int i = 0; i < 3; i++)
        if (prices[i] <= 3)
            printf("%s %d\n", names[i], prices[i]);
}
```

```output
tea 2
bread 3
```

Nothing stops you from asking for item number four. C will hand you whatever is in memory there.

## Path

### Ring 3: Compile something

Project: Print a triangle of stars

| Stop | Verdict | Why |
| --- | --- | --- |
| [Hello, world](https://beej.us/guide/bgc/html/split/hello-world.html) | Learn | Write, compile, run |
| [Variables and statements](https://beej.us/guide/bgc/html/split/variables-and-statements.html) | Learn | Everything has a size |
| [Functions](https://beej.us/guide/bgc/html/split/functions.html) | Learn | Work with a name |

### Ring 2: Meet memory

Project: Count the words in a file

| Stop | Verdict | Why |
| --- | --- | --- |
| [Pointers](https://beej.us/guide/bgc/html/split/pointers.html) | Learn | An address, not the thing |
| [Arrays](https://beej.us/guide/bgc/html/split/arrays.html) | Learn | Things in a row |
| [Strings](https://beej.us/guide/bgc/html/split/strings.html) | Learn | Text ends with a zero |
| [Structs](https://beej.us/guide/bgc/html/split/structs.html) | Learn | Your own kinds of thing |

### Ring 1: Take care of memory

Project: A list that grows

| Stop | Verdict | Why |
| --- | --- | --- |
| [File input and output](https://beej.us/guide/bgc/html/split/file-inputoutput.html) | Learn | Read it, close it |
| [Manual memory allocation](https://beej.us/guide/bgc/html/split/manual-memory-allocation.html) | Learn | Ask, use, give back |
| [Header files](https://beej.us/guide/bgc/html/split/multifile-projects.html) | Learn | A program in several files |
| [Debugging with GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Sample-Session.html) | Learn | Stop time and look around |

### Ring 0: Stop guessing

Project: A small shell that runs commands

| Stop | Verdict | Why |
| --- | --- | --- |
| [AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html) | Learn | Finds memory mistakes for you |
| [Undefined behaviour](https://en.cppreference.com/w/c/language/behavior) | Learn | When C promises nothing |
| [Make](https://www.gnu.org/software/make/manual/html_node/Introduction.html) | Learn | Build it with one word |
| [Threads](https://beej.us/guide/bgc/html/split/multithreading.html) | Later | Two things at once, carefully |

## What AI gets wrong

- Copying text without checking the space writes over other memory. This mistake is decades old and AI still makes it ([source](https://cwe.mitre.org/data/definitions/120.html)).
- Using memory after you gave it back is the other classic ([source](https://cwe.mitre.org/data/definitions/416.html)).

Ask today: Here is my C function. Don’t fix it. Tell me who owns each piece of memory, and ask me who gives it back.

## How much it is used

- 21.8% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 2 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [CS50x, Harvard](https://cs50.harvard.edu/x/). Best start. The early weeks are in C
- [Beej's Guide to C](https://beej.us/guide/bgc/). Free book, funny and clear
- [Learn-C.org](https://www.learn-c.org/). Short exercises in the browser

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [C Programming For Beginners (Udemy)](https://www.udemy.com/course/c-programming-for-beginners-/) † | 25.6 hours | One-time price, often on sale | [courseduck.com](https://www.courseduck.com/best-c-programming-courses) |
| [Introductory C Programming (Duke, Coursera)](https://www.coursera.org/specializations/c-programming) | The structured university option | Coursera subscription | [onlinecourseing.com](https://onlinecourseing.com/best-c-courses) |

## Books

- [Beej’s Guide to C Programming](https://beej.us/guide/bgc/). Friendly, and it jokes. Free to read
- [Modern C, Jens Gustedt](https://gustedt.gitlabpages.inria.fr/modern-c/). Current C, done properly. Free to read
- [The C Programming Language, Kernighan and Ritchie](https://en.wikipedia.org/wiki/The_C_Programming_Language). Short and famous. From 1988. Paid

## YouTube

- [C Programming Full Course for free ⚙️](https://www.youtube.com/watch?v=xND0t1pr3KY), Bro Code. Full course from Bro Code
- [C Programming Tutorial for Beginners](https://www.youtube.com/watch?v=KJgsSFOSQv0), freeCodeCamp.org. About 4 hours, for beginners
- [Dr. Chuck reads C Programming (the classic book by Kernigan and Ritchie)](https://www.youtube.com/watch?v=j-_s8f5K30I), freeCodeCamp.org. Dr. Chuck teaches the classic C book

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | Rebuild real tools. Many use C | 572k | 2026-12-29 |
| [nothings/stb](https://github.com/nothings/stb) | Famous small, readable libraries | 35k | 2026-12-20 |
| [oz123/awesome-c](https://github.com/oz123/awesome-c) | C directory | 12k | 2026-09-19 |
| [TheAlgorithms/C](https://github.com/TheAlgorithms/C) | Useful, but no commits since August 2024 | 23k | 2024-08-07 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [torvalds/linux](https://github.com/torvalds/linux) | The most famous C program there is | 258k | 2026-12-28 |
| [raysan5/raylib](https://github.com/raysan5/raylib) | Small games, simple functions | 36k | 2026-12-29 |
| [redis/redis](https://github.com/redis/redis) | Clear code to read | 78k | 2026-12-29 |
| [libsdl-org/SDL](https://github.com/libsdl-org/SDL) | Windows, sound and input | 17k | 2026-12-28 |
| [curl/curl](https://github.com/curl/curl) | Runs on almost everything | 44k | 2026-12-29 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1972 | Dennis Ritchie develops C at Bell Labs | [wikipedia.org](https://en.wikipedia.org/wiki/C_%28programming_language%29) |
| 1973 | The Unix kernel is rewritten in it | [wikipedia.org](https://en.wikipedia.org/wiki/C_%28programming_language%29) |
| 1978 | “The C Programming Language” teaches the world | [wikipedia.org](https://en.wikipedia.org/wiki/The_C_Programming_Language) |
| 1989 | C becomes an American standard, a year before the world one | [wikipedia.org](https://en.wikipedia.org/wiki/ANSI_C) |
| 1991 | Linus Torvalds starts Linux, written in C | [wikipedia.org](https://en.wikipedia.org/wiki/Linux) |
| 2024 | The newest standard, C23, is published | [wikipedia.org](https://en.wikipedia.org/wiki/C23_%28C_standard_revision%29) |

## Official sources

- [C reference](https://en.cppreference.com/w/c) †. Community-run, the usual reference
- [GNU C manual](https://www.gnu.org/software/c-intro-and-ref/) †

## roadmap.sh

[c](https://roadmap.sh/c)

† The site blocks automated checks, so open this link by hand before publishing.
