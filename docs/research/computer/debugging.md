# Debugging

Finding out why it does that, one honest question at a time.

## What it is

Debugging is finding the place where a program does something else than you think. The mistake is usually small. The hard part is noticing which of your beliefs is wrong. A debugger helps: it stops the program where you like and shows you every value.

**Good for:** Every program, every day. It’s the skill that makes you calm.

**Not for:** Don’t start by changing things until it works. You’d fix it without knowing why, and it comes back.

## How it works

- **Make it happen again.** A mistake you can repeat is half solved. Write down the exact steps.
- **Say what you expected.** “I expected two items and got one.” That sentence already tells you where to look.
- **Cut the search in half.** Look at the middle. If the value is right there, the mistake is after it. If not, before.
- **Change one thing.** Then look again. Two changes at once teach you nothing.
- **Leave something behind.** A test that fails without your fix. Then it can’t return quietly.

## Path

### Ring 3: Read before you change

Project: Explain three error messages in your own words

| Stop | Verdict | Why |
|---|---|---|
| [A debugging manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/) | Learn | The right attitude, in one drawing |
| [For absolute beginners](https://learn.microsoft.com/en-us/visualstudio/debugger/debugging-absolute-beginners) | Learn | What the words mean |
| [Ask well](https://stackoverflow.com/help/minimal-reproducible-example) | Learn | Make the smallest program that still breaks |
| [Explain it to a duck](https://rubberduckdebugging.com/) | Learn | Silly, and it works |

### Ring 2: Stop and look

Project: Find a planted mistake without a single print

| Stop | Verdict | Why |
|---|---|---|
| [In the browser](https://javascript.info/debugging-chrome) | Learn | Pause JavaScript on any line |
| [Chrome’s own guide](https://developer.chrome.com/docs/devtools/javascript) | Learn | Breakpoints, step by step |
| [In VS Code](https://code.visualstudio.com/docs/debugtest/debugging) | Learn | One way for nearly every language |
| [In Python](https://realpython.com/python-debugging-pdb/) | Learn | Type breakpoint() and look around |

### Ring 1: Search in time

Project: Find the exact change that broke a project

| Stop | Verdict | Why |
|---|---|---|
| [git bisect](https://git-scm.com/docs/git-bisect) | Learn | Half the history gone with every step |
| [Who wrote this line, and why](https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git) | Learn | Tools for reading history |
| [Logs, profilers and more](https://missing.csail.mit.edu/2026/debugging-profiling/) | Learn | The wider toolbox |

### Ring 0: Hard cases

Project: A write-up of one bug, from first sign to test

| Stop | Verdict | Why |
|---|---|---|
| [How debugging works](https://www.debuggingbook.org/) | Learn | A free book where the code runs in the page |
| [Memory mistakes](https://clang.llvm.org/docs/AddressSanitizer.html) | Learn | The tool that names the line |
| [GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/) | Later | For C, C++ and Rust in the terminal |

## What AI gets wrong

- AI often fixes the sign, not the cause: it hides the error with a try, or a default value. Ask what made it happen ([source](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)).
- A guess from AI is a guess. Check it with a breakpoint before you change a line ([source](https://code.visualstudio.com/docs/debugtest/debugging)).

Ask today: My program gives the wrong result. Don’t fix it. Ask me what I expected, what I got, and where I last saw a correct value.

## Good to know

- With git bisect, ten tries are enough to search about a thousand changes. Each one halves what’s left. ([source](https://git-scm.com/docs/git-bisect))

## Free courses

- [Debugging and Profiling, MIT](https://missing.csail.mit.edu/2026/debugging-profiling/). One lecture from The Missing Semester
- [The Debugging Book](https://www.debuggingbook.org/). Free, with code you can run in the page
- [Debug JavaScript, Chrome](https://developer.chrome.com/docs/devtools/javascript). Half an hour, and you’ll use it for years

## Paid courses


## Books

- [The Pocket Guide to Debugging, Julia Evans](https://wizardzines.com/zines/debugging-guide/). Small, drawn, full of good ideas. Paid
- [Effective Debugging, Diomidis Spinellis](https://www.spinellis.gr/debugging/). 66 separate tips. Dip in anywhere. Paid
- [Why Programs Fail, Andreas Zeller](https://www.whyprogramsfail.com/). The method behind it. Paid

## YouTube

- [Debugging Like A Pro](https://www.youtube.com/watch?v=J8uAiZJMfzQ), ByteByteGo. The method, short and well drawn
- [How to Use a Debugger - Debugger Tutorial](https://www.youtube.com/watch?v=7qZBwhSlfOo), Tech With Tim. How to use a debugger, from zero
- [Debugging JavaScript - Chrome DevTools 101](https://www.youtube.com/watch?v=H0XScE08hy8), Chrome for Developers. In the browser, from the Chrome team
- [Git bisect is insanely good (and so easy)](https://www.youtube.com/watch?v=Q-kqm0AgJZ8), Joshua Morony. git bisect in four minutes

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [satwikkansal/wtfpython](https://github.com/satwikkansal/wtfpython) | Python that surprises you, with the reason | 37k |
| [microsoft/vscode-js-debug](https://github.com/microsoft/vscode-js-debug) | The JavaScript debugger inside VS Code | 2.0k |
| [koalaman/shellcheck](https://github.com/koalaman/shellcheck) | Finds mistakes in Bash scripts before they bite | 41k |

## History

| Year | What happened | Source |
|---|---|---|
| 1878 | Edison already calls small faults “bugs” | [Wikipedia](https://en.wikipedia.org/wiki/Software_bug) |
| 1947 | A real moth is found in the Harvard Mark II | [Wikipedia](https://en.wikipedia.org/wiki/Software_bug) |
| 1985 | Therac-25 starts to harm patients. The cause is in its software | [Wikipedia](https://en.wikipedia.org/wiki/Therac-25) |
| 1986 | GDB, the GNU debugger | [Wikipedia](https://en.wikipedia.org/wiki/GNU_Debugger) |
| 1996 | Ariane 5 is lost because a number didn’t fit | [Wikipedia](https://en.wikipedia.org/wiki/Ariane_flight_V88) |
| 2006 | Firebug brings a debugger into the browser | [Wikipedia](https://en.wikipedia.org/wiki/Firebug_%28software%29) |
| 2024 | One faulty update stops about 8.5 million Windows computers | [Wikipedia](https://en.wikipedia.org/wiki/2024_CrowdStrike-related_IT_outages) |

## Sources

- [Debugging in VS Code](https://code.visualstudio.com/docs/debugtest/debugging). Every button explained
- [Python’s pdb](https://docs.python.org/3/library/pdb.html). All commands
- [Firefox debugger](https://firefox-source-docs.mozilla.org/devtools-user/debugger/). If you use Firefox
