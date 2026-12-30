# Binary

Two symbols, 0 and 1. Every photo, song and program ends up as these.

## What it is

Binary is counting with only two digits. A computer uses it because a switch has two clear positions, on and off. Eight of them make a byte, and a byte can be a number, a letter or part of a picture. The bits never say which. The program reading them decides.

**Good for:** File formats, network traffic, small devices, permissions and flags, security work. Also for finally understanding why 0.1 + 0.2 looks wrong.

**Not for:** You won’t write programs in binary, nobody does. You read it now and then, and mostly as hexadecimal, its shorter form.

## How it works

- **Each place is worth double.** In 105 each place is worth ten times the one to its right. In binary it’s two times: 128, 64, 32, 16, 8, 4, 2, 1.
- **Eight bits make a byte.** One byte has 256 possible patterns, enough for the numbers 0 to 255.
- **Letters are numbers with an agreement.** Everyone agreed that 65 means A. That list is called ASCII, and Unicode extends it to every writing system.
- **Pictures are long lists of numbers.** A pixel is often three bytes: how much red, green and blue.
- **Programs are bytes too.** The processor reads some bytes as orders. The marked line in the program below compares a price with 3.

## Path

### Ring 3: Count with two digits

Project: Count to 31 on one hand

| Stop | Verdict | Why |
|---|---|---|
| [Reading binary](https://www.mathsisfun.com/binary-number-system.html) | Learn | Each place is worth double |
| [Converting](https://ryanstutorials.net/binary-tutorial/binary-conversions.php) | Learn | From normal numbers and back |
| [Bits and bytes](https://learn.sparkfun.com/tutorials/binary) | Learn | Eight bits, 256 patterns |
| [Hexadecimal](https://learn.sparkfun.com/tutorials/hexadecimal) | Learn | One symbol for every four bits |

### Ring 2: Turn it into something

Project: Decode a secret message by hand

| Stop | Verdict | Why |
|---|---|---|
| [Letters](https://www.joelonsoftware.com/2003/10/08/the-absolute-minimum-every-software-developer-absolutely-positively-must-know-about-unicode-and-character-sets-no-excuses/) | Learn | How text became numbers |
| [Negative numbers](https://www.cs.cornell.edu/~tomf/notes/cps104/twoscomp.html) | Learn | The trick that makes minus work |
| [Decimals](https://floating-point-gui.de/) | Learn | Why 0.1 + 0.2 isn’t 0.3 |

### Ring 1: Use the bits

Project: Read the size of a picture straight from its file

| Stop | Verdict | Why |
|---|---|---|
| [Bitwise operators](https://realpython.com/python-bitwise-operators/) | Learn | Ask about one bit, change one bit |
| [Reading binary files](https://docs.python.org/3/library/struct.html) | Learn | Turn bytes back into values |
| [Byte order](https://betterexplained.com/articles/understanding-big-and-little-endian-byte-order/) | Learn | Which end comes first |

### Ring 0: Meet the processor

Project: Take one instruction apart, byte by byte

| Stop | Verdict | Why |
|---|---|---|
| [How a processor runs](https://cpu.land/the-basics) | Learn | It fetches bytes and obeys them |
| [One instruction, up close](https://www.felixcloutier.com/x86/cmp) | Learn | The page for the marked line below |
| [Bit tricks](https://graphics.stanford.edu/~seander/bithacks.html) | Later | Clever, and rarely needed |

## What AI gets wrong

- 0.1 can’t be written exactly in binary, just as 1/3 can’t be written exactly in decimals. Never use these numbers for money ([source](https://docs.python.org/3/tutorial/floatingpoint.html)).
- The bits don’t know what they mean. The same byte is 65 or A, depending on who reads it ([source](https://en.wikipedia.org/wiki/ASCII)).

Ask today: Give me five bytes that spell a word. Don’t tell me the word. Check my answer, and show me which bit I misread.

## Good to know

- One byte has 256 patterns. ([source](https://learn.sparkfun.com/tutorials/binary))

## Free courses

- [Binary, SparkFun](https://learn.sparkfun.com/tutorials/binary). One page, from zero to bitwise
- [Binary Tutorial, Ryan’s Tutorials](https://ryanstutorials.net/binary-tutorial/). Short pages with exercises
- [Computation Structures, MIT](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/). A full course, from bits to processors

## Paid courses


## Books

- [Code, Charles Petzold](https://codehiddenlanguage.com/). Starts with flags and torches, ends with a computer. Paid
- [Write Great Code, Volume 1, Randall Hyde](https://nostarch.com/writegreatcode1_2e). How numbers, text and files really look. Paid

## YouTube

- [Binary - The SIMPLEST explanation of Counting and Converting Binary numbers](https://www.youtube.com/watch?v=RrJXLdv1i74), Practical Networking. Counting and converting, step by step
- [Twos complement: Negative numbers in binary](https://www.youtube.com/watch?v=4qH4unVtJkE), Ben Eater. Where minus comes from
- [Characters, Symbols and the Unicode Miracle - Computerphile](https://www.youtube.com/watch?v=MijmeoH9LT4), Computerphile. How every alphabet fitted in
- [Floating Point Numbers - Computerphile](https://www.youtube.com/watch?v=PZRI1IfStY0), Computerphile. Why decimals go wrong

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [sharkdp/hexyl](https://github.com/sharkdp/hexyl) | See any file as bytes, in colour | 10k |
| [WerWolv/ImHex](https://github.com/WerWolv/ImHex) | A big, friendly editor for bytes | 57k |

## History

| Year | What happened | Source |
|---|---|---|
| 1937 | Claude Shannon connects yes and no with switches | [Wikipedia](https://en.wikipedia.org/wiki/A_Symbolic_Analysis_of_Relay_and_Switching_Circuits) |
| 1948 | The word “bit” appears in print | [Wikipedia](https://en.wikipedia.org/wiki/Bit) |
| 1963 | ASCII gives every English letter a number | [Wikipedia](https://en.wikipedia.org/wiki/ASCII) |
| 1985 | One standard for decimals, so computers agree | [Wikipedia](https://en.wikipedia.org/wiki/IEEE_754) |
| 1992 | UTF-8 is designed, room for every writing system | [Wikipedia](https://en.wikipedia.org/wiki/UTF-8) |

## Sources

- [Floating point in the Python tutorial](https://docs.python.org/3/tutorial/floatingpoint.html). Clear, and true for most languages
- [x86 instruction reference](https://www.felixcloutier.com/x86/). What each byte tells the processor
- [Putting the “You” in CPU](https://cpu.land/). What happens when you start a program
