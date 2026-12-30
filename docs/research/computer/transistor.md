# Transistor

A switch with no moving parts. Everything else in a computer is made of these.

## What it is

A transistor is a tiny switch that electricity can flip. A small voltage on one leg decides whether current may flow between the other two. Put two together and they can answer a simple question, such as “are both of these on?”. Put billions together and you have a computer.

**Good for:** Every phone, laptop, server and graphics card. Also radios, chargers and amplifiers, where a transistor makes a weak signal stronger.

**Not for:** You don’t need any of this to write a website. Come here when you wonder what a 1 really is.

## How it works

- **A switch you can flip with electricity.** A light switch needs a finger. A transistor needs a small voltage, and that voltage can come from another transistor.
- **Two switches make a decision.** One after the other, both must be on. That’s AND. Side by side, one is enough. That’s OR.
- **A few decisions make a sum.** Combine a handful of these gates and you can add two bits. Repeat it 64 times and you can add large numbers.
- **A loop makes memory.** Connect two gates back into each other and they hold their answer. That’s one remembered bit.
- **A clock keeps them in step.** A steady pulse, billions of times a second, tells them all when to take the next step.

## Path

### Ring 3: Flip one switch

Project: A small light that a transistor turns on, in a simulator

| Stop | Verdict | Why |
|---|---|---|
| [Voltage and current](https://learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law) | Learn | What is pushing and what is flowing |
| [The transistor as a switch](https://learn.sparkfun.com/tutorials/transistors) | Learn | The three legs and what they do |
| [How it works inside](https://www.explainthatstuff.com/howtransistorswork.html) | Learn | Why silicon can do this at all |
| [A circuit simulator](https://www.falstad.com/circuit/) | Learn | Try it without buying anything |

### Ring 2: Make decisions

Project: AND, OR and NOT from your own switches

| Stop | Verdict | Why |
|---|---|---|
| [Logic gates](https://www.explainthatstuff.com/logicgates.html) | Learn | Switches that answer yes or no |
| [Digital logic](https://learn.sparkfun.com/tutorials/digital-logic) | Learn | Tables that show every possible answer |
| [High and low](https://learn.sparkfun.com/tutorials/logic-levels) | Learn | Which voltage counts as a 1 |

### Ring 1: Build a tiny computer

Project: A working adder in NandGame

| Stop | Verdict | Why |
|---|---|---|
| [NandGame](https://nandgame.com/) | Learn | Build a computer in your browser, gate by gate |
| [Nand to Tetris](https://www.nand2tetris.org/course) | Learn | The same trip, as a full free course |
| [Breadboards](https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard) | Later | For when you want to touch real wires |

### Ring 0: See the real thing

Project: Follow one instruction through Ben Eater’s computer

| Stop | Verdict | Why |
|---|---|---|
| [An 8-bit computer](https://eater.net/8bit) | Learn | Every wire is visible and explained |
| [Chips](https://www.explainthatstuff.com/integratedcircuits.html) | Learn | Billions of switches on one piece of silicon |
| [How chips are made](https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made) | Learn | Light, silicon and hundreds of steps |

## What AI gets wrong

- A transistor doesn’t “store a 1”. It only lets current through or stops it. Storing takes several of them, connected in a loop ([source](https://learn.sparkfun.com/tutorials/digital-logic)).
- Smaller isn’t the only way to get faster. Chips also gain from doing more things at the same time ([source](https://en.wikipedia.org/wiki/Moore%27s_law)).

Ask today: Show me how to build an AND gate from two switches. Then let me work out OR myself, and tell me if I’m wrong.

## Good to know

- Apple’s M3 Ultra chip has 184 billion transistors. The Intel 4004 of 1971 had 2,300. ([source](https://en.wikipedia.org/wiki/Transistor_count))

## Free courses

- [Nand to Tetris](https://www.nand2tetris.org/). Build a computer from one gate, then program it
- [Circuits and Electronics, MIT](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/). Serious and free. Needs some calculus
- [SparkFun’s transistor guide](https://learn.sparkfun.com/tutorials/transistors). One long, friendly page

## Paid courses


## Books

- [Code, Charles Petzold](https://codehiddenlanguage.com/). From a torch to a computer, without skipping a step. Paid

## YouTube

- [How a transistor works](https://www.youtube.com/watch?v=DXvAlwMAxiA), Ben Eater. Slow, clear and honest
- [Making logic gates from transistors](https://www.youtube.com/watch?v=sTu3LwpF6XI), Ben Eater. The next step: decisions
- [Transistors Explained - How transistors work](https://www.youtube.com/watch?v=J4oO7PT_nzQ), The Engineering Mindset. Good drawings of what moves where
- [How are Microchips Made? 🖥️🛠️ CPU Manufacturing Process Steps](https://www.youtube.com/watch?v=dX9CGRZwD-w), Branch Education. How billions of them end up on a chip

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [hneemann/Digital](https://github.com/hneemann/Digital) | Draw a circuit and run it, on your computer | 6.3k |
| [logisim-evolution/logisim-evolution](https://github.com/logisim-evolution/logisim-evolution) | The same idea, used in many schools | 8.1k |
| [sharpie7/circuitjs1](https://github.com/sharpie7/circuitjs1) | The simulator from the path above | 3.0k |

## History

| Year | What happened | Source |
|---|---|---|
| 1937 | Claude Shannon shows that switches can do logic | [Wikipedia](https://en.wikipedia.org/wiki/A_Symbolic_Analysis_of_Relay_and_Switching_Circuits) |
| 1947 | The first working transistor, at Bell Labs | [Wikipedia](https://en.wikipedia.org/wiki/Transistor) |
| 1956 | Its three inventors win the Nobel Prize | [Nobel Prize](https://www.nobelprize.org/prizes/physics/1956/summary/) |
| 1958 | Jack Kilby puts a whole circuit on one chip | [Wikipedia](https://en.wikipedia.org/wiki/Integrated_circuit) |
| 1959 | The MOSFET is invented, the kind nearly every chip uses today | [Wikipedia](https://en.wikipedia.org/wiki/MOSFET) |
| 1965 | Gordon Moore notices that chips keep doubling | [Wikipedia](https://en.wikipedia.org/wiki/Moore%27s_law) |
| 1971 | Intel sells the 4004, a processor with 2,300 transistors | [Wikipedia](https://en.wikipedia.org/wiki/Intel_4004) |
| 2019 | Chips are printed with extreme ultraviolet light in large numbers | [Wikipedia](https://en.wikipedia.org/wiki/Extreme_ultraviolet_lithography) |

## Sources

- [The 1956 Nobel Prize](https://www.nobelprize.org/prizes/physics/1956/summary/). Who got it, and what for
- [All about microchips, ASML](https://www.asml.com/en/technology/all-about-microchips). From the company that makes the printing machines
- [Ben Eater’s 6502 computer](https://eater.net/6502). A real processor on a breadboard
