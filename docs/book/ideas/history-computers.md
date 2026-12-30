# A short history of computers

From a loom that read cards to the phone in your pocket.

Last checked: 2026-12-30

In the summer of 1948, in Manchester, a new machine started looking for a number. It wanted the largest number that divides 262,144 without a remainder. It tried about 130,000 candidates, one after another, and it could only subtract. The answer came after 52 minutes ([source](https://curation.cs.manchester.ac.uk/digital60/www.digital60.org/birth/manchestercomputers/mark1/documents/natletter.html)).

Here is the same search, done the same slow way.

```python run
number = 2 ** 18
candidate = number - 1
tested = 0

while True:
    tested += 1
    rest = number
    while rest > 0:
        rest -= candidate       # no division, only subtraction
    if rest == 0:
        break
    candidate -= 1

print("Largest divisor:", candidate)
print("Numbers tested:", tested)
```

```output
Largest divisor: 131072
Numbers tested: 131072
```

Your computer needs a blink for it. The rest of this chapter is about what happened between their 52 minutes and your blink, and who did it.

## Cards with holes

Weaving a flower into cloth takes hundreds of decisions: this thread up, that one down. Around 1804 Joseph-Marie Jacquard put those decisions on cards. Where a card had a hole, a thread was lifted ([source](https://www.sciencemuseum.org.uk/objects-and-stories/women-computing)). Change the cards and the same loom weaves another pattern. The machine stayed the same, and the instructions could be swapped. You have been using that idea since your first program.

Charles Babbage admired those cards. In 1834 he began to design the Analytical Engine, a machine of brass wheels that could be programmed. It had a Store, where numbers waited, and a Mill, where the calculating happened ([source](https://www.computerhistory.org/babbage/engines)). We call them memory and processor now. It was never finished.

Ada Lovelace understood what it could have been. In 1843 she translated an article about the engine from French and added notes three times as long as the article. In them is a step-by-step method for the machine to calculate a series of numbers, the first published description of its kind ([source](https://www.computerhistory.org/babbage/history)). She is often called the first programmer. Historians still argue about how much of the work was hers and how much was Babbage’s.

The cards did become a business in the end. Counting the people of the United States in 1880 took until 1887. For the next count, in 1890, Herman Hollerith gave every person a card. Metal pins fell through the holes, closed an electric circuit, and moved a counter ([source](https://www.census.gov/about/history/bureau-history/census-innovations/technology/tabulation-and-processing.html)). His company was later merged into the one we know as IBM.

## The same machine for everything

In 1936 Alan Turing asked what it means to calculate something by following rules. To answer it he imagined a machine: a long paper tape, a head that reads one square at a time, and a short table that says what to do ([source](https://www.cs.ox.ac.uk/activities/ieg/e-library/sources/tp2-ie.pdf)).

Such a machine is small enough to write here. This one adds 1 to a binary number.

```python run
rules = {
    ("right", "0"): ("0", 1, "right"),
    ("right", "1"): ("1", 1, "right"),
    ("right", " "): (" ", -1, "carry"),
    ("carry", "1"): ("0", -1, "carry"),
    ("carry", "0"): ("1", 0, "stop"),
    ("carry", " "): ("1", 0, "stop"),
}

tape = list(" 1011 ")
place, state = 1, "right"

while state != "stop":
    print("".join(tape), " ", state)
    write, step, state = rules[state, tape[place]]
    tape[place] = write
    place += step

print("".join(tape), " ", state)
```

```output
 1011    right
 1011    right
 1011    right
 1011    right
 1011    right
 1011    carry
 1010    carry
 1000    carry
 1100    stop
```

Read one rule: in the state `right`, seeing a `0`, write `0`, move one place right, stay in `right`. At the end of the number the machine turns round and carries the 1, as you do on paper.

Turing then described a table that can read *another* machine’s table from the tape and act it out. One machine can therefore do the work of all of them, if you give it the right description. That is why your laptop plays music on Monday and does your taxes on Tuesday.

## Machines for a war

Konrad Zuse finished the Z3 in Berlin in 1941, the first working computer controlled by a program, built from switches that clicked ([source](https://www.computerhistory.org/timeline/software-languages/)).

In England, Tommy Flowers and a team of telephone engineers built Colossus. It used electronic valves, which look like light bulbs and switch without moving anything. From February 1944 it helped to read the German army’s most secret messages, and ten of them were working when the war ended ([source](https://www.tnmoc.org/news-releases/2019/5/29/celebration-of-the-75th-anniversary-of-colossus)).

ENIAC, in Philadelphia, was shown to the public in February 1946. It had 18,000 valves and 3,000 switches. Six women programmed it: Kathleen McNulty, Jean Jennings, Betty Snyder, Marlyn Wescoff, Frances Bilas and Ruth Lichterman. There was no manual, so they learned the machine from its wiring diagrams ([source](https://computerhistory.org/events/an-evening-with-jean-jennings-bartik)). The public ceremony introduced the men who had built the hardware.

Programming ENIAC meant moving cables. The Manchester machine from the start of this chapter, nicknamed the Baby, was the first to keep its program in electronic memory, next to the numbers. Its first program ran on 21 June 1948 and had seventeen instructions ([source](https://www.computerhistory.org/timeline/computers/)). Every computer you have used works that way.

| Year | Machine | What was new |
| --- | --- | --- |
| 1941 | Z3 | Follows a program by itself |
| 1944 | Colossus | Electronic, for one job |
| 1946 | ENIAC | Electronic, and for any calculation |
| 1948 | Baby | The program lives in memory |

Ask which one was “the first computer” and you’ll start an argument. It depends on which word you lean on: programmable, electronic, general, or stored.

## Smaller

Valves were hot and they burned out. In December 1947 John Bardeen and Walter Brattain, at Bell Labs, pressed two gold contacts onto a piece of germanium and made a small current control a larger one ([source](https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor)). That was the transistor: a switch with no moving parts and nothing to burn.

Then somebody had to connect them. On 12 September 1958 Jack Kilby built a whole circuit out of a single piece of material ([source](https://www.computerhistory.org/siliconengine/all-semiconductor-solid-circuit-is-demonstrated)). A chip, in other words.

In 1965 Gordon Moore drew a line through five points on a graph. The number of parts on a chip was doubling every year, and he guessed it would go on for ten more years, up to about 65,000. In 1975 he looked again, found that he had been right, and slowed his guess to a doubling every two years ([source](https://www.computerhistory.org/siliconengine/moores-law-predicts-the-future-of-integrated-circuits)). People call it Moore’s law, though nothing forced it to be true.

Doubling is hard to feel. Let the program feel it for you.

```python run
parts = 64
for year in range(1965, 1976):
    print(year, f"{parts:>7,}", "#" * (parts // 2048))
    parts *= 2
```

```output
1965      64
1966     128
1967     256
1968     512
1969   1,024
1970   2,048 #
1971   4,096 ##
1972   8,192 ####
1973  16,384 ########
1974  32,768 ################
1975  65,536 ################################
```

For five years there is nothing to see. In the last two, the bar grows by more than in all the years before.

By 1971 an entire processor fitted on one chip: the Intel 4004, made for a Japanese company that sold calculators ([source](https://www.computerhistory.org/timeline/computers/)).

## Words instead of numbers

The first programs were numbers. In 1952 Grace Hopper finished A-0, a program that let people use English-like words and turned them into the numbers the machine wanted ([source](https://www.computerhistory.org/timeline/software-languages/)). Programs that translate programs are called compilers now.

FORTRAN followed at IBM later in the 1950s, from a team led by John Backus. It is still used for science today. Some of the Python libraries for calculating have FORTRAN code inside.

In 1964 IBM announced System/360: five computers of different sizes that all ran the same programs ([source](https://www.computerhistory.org/timeline/computers/)). Until then, a bigger computer had meant writing everything again. Software could now live longer than the machine it was written for, which is good news and also the reason some banks run programs older than their staff.

Unix came out of Bell Labs in 1969, by Ken Thompson and Dennis Ritchie. Small programs, each doing one job, passing text to each other. When you type `ls | sort` in the Bash lessons, that is their idea.

## A computer of your own

The Altair 8800 was on the cover of a magazine in January 1975. It came as a kit for under 400 dollars, without a screen or a keyboard. You programmed it with switches and read the answer from a row of lights ([source](https://bethemesh.com/en/resources/rise-of-microcomputers)). Thousands of people wanted one anyway.

Two years later, in April 1977, the Apple II appeared: a finished machine in a plastic case, with colour ([source](https://computerhistory.org/apple-timeline)). In 1981 IBM announced its personal computer, and offices followed.

These machines waited for typed commands. The windows, menus and mouse came from a laboratory. Xerox had built them into a research computer called the Alto in 1973 ([source](https://computerhistory.org/press-releases/xerox-alto)). Apple brought them to ordinary shops with the Macintosh, on 24 January 1984.

On 9 January 2007 Apple showed a telephone with no keys ([source](https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone)). A computer now went everywhere its owner went, and knew where that was.

## Programs that belong to everybody

While the machines became products, so did the software, and its inner workings were locked away. In September 1983 Richard Stallman announced that he would write a complete system and “give it away free to everyone who can use it” ([source](http://www.gnu.org/gnu/initial-announcement.html)). He called it GNU.

One big piece was missing. In August 1991 a Finnish student, Linus Torvalds, wrote to a news group about a free operating system he was making: “just a hobby, won’t be big and professional like gnu” ([source](https://www.wired.com/2009/08/0825-torvalds-starts-linux)). That was Linux. It is in a great many of the servers you talk to, in every Android phone, and quite possibly in your router.

In February of the same year Guido van Rossum put a new language on the internet, in 21 pieces that readers had to join together themselves ([source](https://gvanrossum.github.io/python-history/personal-history-part-1-cwi.html)). It was Python.

### Practice

1. **Predict.** The Turing machine above starts with `" 111 "`. What is on the tape at the end? Work it out with a pencil before you run it.
2. **Predict.** Moore’s 1975 guess was a doubling every two years. If a chip has 65,536 parts in 1975, how many does the rule give for 1995?
3. **Change.** The Baby’s search starts from the top and goes down. Change it to use `%`, the remainder, instead of repeated subtraction, and to start at `number // 2`. How many numbers does it test now?
4. **Write.** A card has eight places, and a hole means 1. Write a program that prints the card for a letter, with `O` for a hole and `.` for none. `ord("A")` gives you the number of a letter.

## Answers

1. The tape ends as `1000 `, with the new 1 in the place that was empty at the start. In binary, 111 is 7, and 7 + 1 is 8, which is 1000. Every 1 becomes 0 and carries on to the left until the machine meets a space.

2. Twenty years hold ten doublings, so 65,536 × 1,024. That is 67,108,864.

3. It tests one number. Nothing above half of a number can divide it, apart from the number itself, so the first candidate is `131072`, and that is the answer. The team in Manchester knew this very well. They wanted the machine to work hard for an hour, to see whether it would break.

```python run
number = 2 ** 18
candidate = number // 2
tested = 1
while number % candidate != 0:
    candidate -= 1
    tested += 1
print(candidate, tested)
```

```output
131072 1
```

4. `format(..., "08b")` writes the number in binary with eight digits, and two calls of `replace` turn the digits into a card.

```python run
for letter in "ADA":
    bits = format(ord(letter), "08b")
    card = bits.replace("1", "O").replace("0", ".")
    print(letter, card)
```

```output
A .O.....O
D .O...O..
A .O.....O
```
