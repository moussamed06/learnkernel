# Garbage collector

It finds the memory your program has finished with, and gives it back.

## What it is

Every list, text and object your program makes takes up memory. A garbage collector is a helper that runs next to your program, finds the things nothing points to any more, and frees their space. JavaScript, Python, Java, C# and Go all have one. C doesn’t, and Rust solves it without one.

**Good for:** Almost every app and website. You can write whole programs without thinking about memory once.

**Not for:** Some programs can’t afford even a short pause, or have almost no memory: parts of games, audio, small devices. Those often use C, C++ or Rust.

## How it works

- **You make things.** Each new object gets a place in memory, called the heap.
- **Things point to each other.** A variable points to a list, the list points to its items. As long as there’s a line from your program to a thing, it stays.
- **Start from what’s in use.** The collector starts at your variables and follows every line, marking all it can reach.
- **Sweep the rest.** Whatever has no mark can’t be used by anyone. Its space becomes free.
- **Do the young ones first.** Most objects are needed only for a moment. So many collectors look at new objects often, and at old ones rarely.

## Path

### Ring 3: See what stays

Project: Draw the objects of a ten-line program, with their arrows

| Stop | Verdict | Why |
|---|---|---|
| [Reachable or not](https://javascript.info/garbage-collection) | Learn | The one idea behind all of it |
| [Memory in JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management) | Learn | Make, use, let go |
| [The five ways, animated](https://spin.atomicobject.com/visualizing-garbage-collection-algorithms/) | Learn | Watch different collectors work |

### Ring 2: Find a leak

Project: A page that forgets to let go, and the fix

| Stop | Verdict | Why |
|---|---|---|
| [Memory problems in Chrome](https://developer.chrome.com/docs/devtools/memory-problems) | Learn | Snapshots, and what to look for |
| [Tracing memory in Python](https://docs.python.org/3/library/tracemalloc.html) | Learn | Which line asked for so much? |
| [Weak references](https://docs.python.org/3/library/weakref.html) | Learn | Point at something without keeping it |

### Ring 1: Know your language

Project: One page of notes on how yours does it

| Stop | Verdict | Why |
|---|---|---|
| [Python](https://realpython.com/python-memory-management/) | Learn | It counts, and looks for circles |
| [Go](https://go.dev/doc/gc-guide) | Learn | A clear guide, with sliders to play with |
| [V8](https://v8.dev/blog/trash-talk) | Learn | How Chrome and Node clean up |
| [.NET](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals) | Learn | Generations, explained slowly |
| [Java](https://docs.oracle.com/en/java/javase/25/gctuning/introduction-garbage-collection-tuning.html) | Later | How to choose and tune one |

### Ring 0: Write one

Project: A tiny collector in C, about 100 lines

| Stop | Verdict | Why |
|---|---|---|
| [Baby’s first garbage collector](https://journal.stuffwithstuff.com/2013/12/08/babys-first-garbage-collector/) | Learn | Mark and sweep in one sitting |
| [One inside a language](https://craftinginterpreters.com/garbage-collection.html) | Learn | The same, for a real interpreter |
| [How memory is handed out](https://samwho.dev/memory-allocation/) | Learn | The other half of the story |

## What AI gets wrong

- A garbage collector doesn’t stop memory leaks. If a list keeps growing and you still point at it, nothing is freed ([source](https://developer.chrome.com/docs/devtools/memory-problems)).
- AI likes to add calls such as gc.collect() to “fix” memory. First find out who is still holding on ([source](https://docs.python.org/3/library/gc.html)).

Ask today: Here is a small program. Which objects can still be reached at the end? Let me answer first, then show me the arrows I missed.

## Good to know

- Python does two things: it counts who points at an object, and it runs a collector for the circles that counting can’t find. ([source](https://docs.python.org/3/library/gc.html))

## Free courses

- [Memory management, MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management). One page, and enough for most people
- [Crafting Interpreters, chapter 26](https://craftinginterpreters.com/garbage-collection.html). Build one inside your own language
- [A Guide to the Go Garbage Collector](https://go.dev/doc/gc-guide). From the people who make it, with interactive graphs

## Paid courses


## Books

- [Crafting Interpreters, Robert Nystrom](https://craftinginterpreters.com/). The chapter on this is the clearest we know. Free

## YouTube

- [Garbage Collection (Mark & Sweep) - Computerphile](https://www.youtube.com/watch?v=c32zXYAK7CI), Computerphile. Mark and sweep, drawn on paper
- [How the Garbage Collector Works in Java, Python, and Go!](https://www.youtube.com/watch?v=3Kqal7QaCCM), ByteByteGo. Java, Python and Go side by side
- [Java's Garbage Collection Explained - How It Saves your Lazy Programmer Butt](https://www.youtube.com/watch?v=Mlbyft_MFYM), Coding with John. How Java does it, with humour
- [Stack vs Heap Memory - Simple Explanation](https://www.youtube.com/watch?v=5OJRqkYbK-4), Alex Hyett. The two places things live, a good first step

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [munificent/mark-sweep](https://github.com/munificent/mark-sweep) | The tiny one from the path. Read it in ten minutes | 763 |
| [bloomberg/memray](https://github.com/bloomberg/memray) | See where a Python program uses its memory | 16k |
| [plasma-umass/scalene](https://github.com/plasma-umass/scalene) | Finds slow lines and hungry lines in Python | 14k |

## History

| Year | What happened | Source |
|---|---|---|
| 1959 | John McCarthy invents garbage collection for Lisp | [Wikipedia](https://en.wikipedia.org/wiki/Garbage_collection_%28computer_science%29) |
| 1995 | Java brings it to millions of programmers | [Wikipedia](https://en.wikipedia.org/wiki/Java_%28programming_language%29) |
| 2015 | Rust 1.0 shows you can be safe without a collector | [Wikipedia](https://en.wikipedia.org/wiki/Rust_%28programming_language%29) |
| 2017 | Java 9 makes the G1 collector the default | [Wikipedia](https://en.wikipedia.org/wiki/Garbage-first_collector) |

## Sources

- [Python’s gc module](https://docs.python.org/3/library/gc.html). What it can and can’t do
- [.NET garbage collection](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals). Complete and well written
- [How V8 collects young objects](https://v8.dev/blog/orinoco-parallel-scavenger). For later
