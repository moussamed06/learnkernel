# Compiler

It turns what you wrote into what the machine can run.

## What it is

A compiler is a program that reads your code and writes it again in another language, usually the processor’s own. On the way it checks your work and makes it faster. Some languages, such as C, Go and Rust, are compiled before you run them. JavaScript is mostly compiled while it runs.

**Good for:** Making programs fast, and catching mistakes before anyone else sees them. The same ideas are behind editors, formatters and tools such as TypeScript.

**Not for:** You don’t have to build one to be a good programmer. Learning to read its error messages pays off first.

## How it works

- **Read the words.** Your text is cut into pieces: if, a bracket, price, less than or equal, 3.
- **Find the sentence.** The pieces become a tree: a question, and what to do if the answer is yes.
- **Check it.** Does price exist? Is it a number? This is where most error messages come from.
- **Make it better.** The compiler removes work nobody needs. Try “optimised” in the window above.
- **Write it out.** The tree becomes instructions for one kind of processor. Another processor needs another translation.

## Path

### Ring 3: Watch one work

Project: Compile a small C program yourself

| Stop | Verdict | Why |
|---|---|---|
| [What a compiler does](https://craftinginterpreters.com/a-map-of-the-territory.html) | Learn | A map of the whole trip |
| [Compiler Explorer](https://godbolt.org/) | Learn | Type code, see the instructions appear |
| [The four steps in GCC](https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html) | Learn | What happens between .c and a program |

### Ring 2: Listen to it

Project: Take one of your programs to zero warnings

| Stop | Verdict | Why |
|---|---|---|
| [Warnings](https://gcc.gnu.org/onlinedocs/gcc/Warning-Options.html) | Learn | Free advice, so switch it on |
| [Optimisation levels](https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html) | Learn | What -O2 changes |
| [Syntax trees](https://astexplorer.net/) | Learn | See your own code as a tree |

### Ring 1: Build a small one

Project: A calculator that understands brackets

| Stop | Verdict | Why |
|---|---|---|
| [Reading the words](https://craftinginterpreters.com/scanning.html) | Learn | Turn text into pieces |
| [Finding the sentence](https://craftinginterpreters.com/parsing-expressions.html) | Learn | Turn pieces into a tree |
| [Running the tree](https://craftinginterpreters.com/evaluating-expressions.html) | Learn | Walk it and get an answer |
| [Variables and scope](https://craftinginterpreters.com/resolving-and-binding.html) | Learn | Which x did you mean? |

### Ring 0: Make it produce something

Project: Your calculator, writing real instructions

| Stop | Verdict | Why |
|---|---|---|
| [Bytecode](https://craftinginterpreters.com/chunks-of-bytecode.html) | Learn | Orders for a pretend processor |
| [LLVM](https://llvm.org/docs/tutorial/MyFirstLanguageFrontend/index.html) | Learn | The back half, already written for you |
| [Advanced compilers](https://www.cs.cornell.edu/courses/cs6120/2020fa/self-guided/) | Later | A free university course to do alone |

## What AI gets wrong

- C code that breaks the language’s rules may work until you switch optimisation on. The compiler may assume you never do that ([source](https://blog.regehr.org/archives/213)).
- AI sometimes silences a warning instead of fixing the cause. Ask what the warning was trying to say ([source](https://gcc.gnu.org/onlinedocs/gcc/Warning-Options.html)).

Ask today: Here is my compiler error. Don’t fix it. Tell me which line to look at and what the compiler expected to find there.

## Good to know

- We compiled the small program above with GCC 13. It became 11 instructions, or 5 when we asked for optimised code. ([source](https://godbolt.org/))

## Free courses

- [Crafting Interpreters, Robert Nystrom](https://craftinginterpreters.com/). A whole book, free online, and you build two of them
- [Compilers, Stanford](https://www.edx.org/learn/computer-science/stanford-university-compilers). The classic university course
- [Advanced Compilers, Cornell](https://www.cs.cornell.edu/courses/cs6120/2020fa/self-guided/). For afterwards. It’s a hard one

## Paid courses


## Books

- [Crafting Interpreters, Robert Nystrom](https://craftinginterpreters.com/). Friendly, complete, beautifully drawn. Free
- [Writing a C Compiler, Nora Sandler](https://nostarch.com/writing-c-compiler). A real compiler in small steps. Paid

## YouTube

- [How do computers read code?](https://www.youtube.com/watch?v=QXjU9qTsYCc), Frame of Essence. How a computer reads code, for everyone
- [Compilers, How They Work, And Writing Them From Scratch](https://www.youtube.com/watch?v=QdnxjYj1pS0), Adam McDaniel (kiwi). How they work, by someone who wrote some
- [How the C++ Compiler Works](https://www.youtube.com/watch?v=3tIqpEmWMLI), The Cherno. What happens between .cpp and a program
- [Let's Create a Compiler (Pt.1)](https://www.youtube.com/watch?v=vcSijrRsrY0), Pixeled. Building one, from an empty file
- [CppCon 2017: Matt Godbolt “What Has My Compiler Done for Me Lately? Unbolting the Compiler's Lid”](https://www.youtube.com/watch?v=bSkpMdDe4g4), CppCon. How clever compilers are. For later

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [munificent/craftinginterpreters](https://github.com/munificent/craftinginterpreters) | The book’s code, in Java and C | 11k |
| [compiler-explorer/compiler-explorer](https://github.com/compiler-explorer/compiler-explorer) | The site above. You can run it yourself | 19k |
| [llvm/llvm-project](https://github.com/llvm/llvm-project) | Behind Clang, Rust and Swift | 42k |
| [jamiebuilds/the-super-tiny-compiler](https://github.com/jamiebuilds/the-super-tiny-compiler) | A whole compiler in one file, mostly comments | 29k |
| [rui314/chibicc](https://github.com/rui314/chibicc) | A C compiler you can read from the first commit | 12k |

## History

| Year | What happened | Source |
|---|---|---|
| 1952 | Grace Hopper finishes A-0, an early step towards compilers | [Wikipedia](https://en.wikipedia.org/wiki/A-0_System) |
| 1957 | Fortran lets people write formulas instead of instructions | [Wikipedia](https://en.wikipedia.org/wiki/Fortran) |
| 1962 | A Lisp compiler written in Lisp compiles itself | [Wikipedia](https://en.wikipedia.org/wiki/History_of_compiler_construction) |
| 1987 | GCC, a free compiler for everyone | [Wikipedia](https://en.wikipedia.org/wiki/GNU_Compiler_Collection) |
| 2003 | LLVM is released, a compiler in reusable parts | [Wikipedia](https://en.wikipedia.org/wiki/LLVM) |
| 2008 | Chrome’s V8 compiles JavaScript while it runs | [Wikipedia](https://en.wikipedia.org/wiki/V8_%28JavaScript_engine%29) |

## Sources

- [GCC manual](https://gcc.gnu.org/onlinedocs/gcc/). Every option, explained
- [LLVM tutorials](https://llvm.org/docs/tutorial/). Make a small language
- [LLVM language reference](https://llvm.org/docs/LangRef.html). Look things up, don’t read it through
