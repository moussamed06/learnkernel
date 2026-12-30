# A short history of the internet

It crashed after two letters. Then it got better.

Last checked: 2026-12-30

On 29 October 1969, at half past ten in the evening, a student named Charley Kline sat at a computer in Los Angeles. He wanted to log in to another computer, about 400 miles north, and he had a colleague there on the telephone.

He typed L. “Got the L,” said the telephone. He typed O. “Got the O.” He typed G, and the other computer crashed ([source](https://www.icann.org/en/blogs/details/the-first-message-transmission-29-10-2019-en)).

So the first message on the network that became the internet was “LO”. They repaired it, and about an hour later the whole word went through.

## Cut it into pieces

A telephone call in the 1960s held a line for you. As long as you talked, or even breathed, nobody else could use that wire. For people this is fine. Computers talk in short bursts with long silences between them, so the wire would be empty most of the time.

Two people found the answer without knowing about each other. Paul Baran, in California, was thinking about a network that would go on working after an attack. Donald Davies, in England, came to almost the same design on his own. Both decided to cut every message into small blocks, and to let each block find its own way. Baran called them message blocks. Davies called them packets, and his word won ([source](http://www.rand.org/pubs/articles/2018/paul-baran-and-the-origins-of-the-internet.html)).

```python run
import random
random.seed(4)

message = "THE CAFE OPENS AT NINE TOMORROW"
size = 6

packets = []
for start in range(0, len(message), size):
    packets.append((start, message[start:start + size]))

random.shuffle(packets)          # they arrive in any order
for number, text in packets:
    print(f"{number:>3} {text!r}")

packets.sort()                   # the number puts them right
print("".join(text for number, text in packets))
```

```output
 18 'NINE T'
 30 'W'
 24 'OMORRO'
  0 'THE CA'
 12 'NS AT '
  6 'FE OPE'
THE CAFE OPENS AT NINE TOMORROW
```

Each packet carries a number, and the number is all the receiver needs to put the message together. If one is missing, the receiver can ask for that piece again and doesn’t need the whole message.

By the end of 1969 four computers were connected. Three were in California, at UCLA, the Stanford Research Institute and Santa Barbara, and one was at the University of Utah ([source](https://www.darpa.mil/news/features/arpanet)). The network was called ARPANET, after the American agency that paid for it.

## People used it to write to each other

ARPANET was built to share computers. Its users had other plans. In 1972 Ray Tomlinson wrote a small program to send messages from one machine to another ([source](https://www.internetsociety.org/internet/history-internet/brief-history-internet/)). He needed a character to separate the person from the machine, one that would never be in a name, and chose `@`.

By 1973, email was more than half of everything on the network ([source](https://www.computerhistory.org/timeline/networking-the-web/)). In 1976 Queen Elizabeth sent one.

It keeps happening. People are given a machine for calculating and use it to talk.

## A network of networks

Soon there were many networks, some over telephone lines, some over radio, some by satellite, and they couldn’t talk to each other. Vint Cerf and Bob Kahn published a way out in May 1974 ([source](https://ieeexplore.ieee.org/document/1092259)). Leave every network as it is. Agree only on what a packet looks like at the border, and let the computers at the two ends check that everything has arrived.

Their agreement became two, called TCP and IP. IP is the address on the envelope. TCP is the care: count the packets, ask again for the lost ones, put them in order.

How does the receiver know that a packet was damaged on the way? The sender adds a small number calculated from the contents. Here is a simple version of the idea.

```python run
def checksum(text):
    return sum(ord(letter) for letter in text) % 256

text = "pay Sara 100"
sent = (text, checksum(text))

good = sent
damaged = ("pay Sara 900", sent[1])
swapped = ("pay Sara 010", sent[1])

for text, check in (good, damaged, swapped):
    print(text, check, checksum(text) == check)
```

```output
pay Sara 100 162 True
pay Sara 900 162 False
pay Sara 010 162 True
```

The damaged packet is caught. The last one is not, because a sum doesn’t care about the order. The sum inside TCP is better than ours but has a weakness of the same kind, so other layers check too, and important files get a much stronger check on top.

On 1 January 1983 every computer on ARPANET had to change to TCP/IP on the same day ([source](https://www.internetsociety.org/internet/history-internet/brief-history-internet/)). If you had not prepared, you were alone. Most people take that day as the internet’s birthday.

There were still few enough computers to keep all their names in one list, which everybody copied. The list grew until that stopped working. In November 1983 Paul Mockapetris described the system we have now, DNS, where each part of the internet looks after its own names ([source](https://www.rfc-editor.org/rfc/rfc882.html)).

By 1989 there were 100,000 computers on the internet, and by 1992 a million ([source](https://www.computerhistory.org/timeline/networking-the-web/)). Most of them stood in universities, laboratories and the army.

## The web is not the internet

CERN, near Geneva, is a laboratory where thousands of scientists come and go. Their documents were on different computers, in different formats, and when somebody went home, nobody could find anything. In March 1989 Tim Berners-Lee wrote a proposal to fix that ([source](https://home.cern/science/computing/birth-web/short-history-web)).

His idea had three parts, and you meet all of them in the HTML lessons: a language for pages, an address for every page, and a rule for asking for one. By the end of 1990 the first web server was running on his desk. A label on it said, in red ink: “This machine is a server. DO NOT POWER IT DOWN!!”

The internet carries packets. The web is one of the things that travels in them, with email, video calls and games.

What came next decided a great deal. On 30 April 1993 CERN made the software free for everybody to use. Nobody has to ask permission, or pay, to put up a page. That is why you can publish your first one tonight.

A browser called Mosaic, written by Marc Andreessen and Eric Bina at an American university, ran on ordinary computers and spread fast. At the end of 1993 there were about 500 web servers. A year later there were 10,000, and ten million people were using them.

```python run
servers = 500
goal = 10_000
months = 12
growth = (goal / servers) ** (1 / months)
print(f"times {growth:.2f} every month")

for month in range(0, months + 1, 3):
    print(month, round(servers * growth ** month))
```

```output
times 1.28 every month
0 500
3 1057
6 2236
9 4729
12 10000
```

`** (1 / 12)` takes the twelfth root: which number, multiplied by itself twelve times, gives 20? About 1.28. The web grew by more than a quarter every month.

## From pages to programs

| Year | What happened |
| --- | --- |
| 1995 | Netscape and Sun announce JavaScript, on 4 December ([source](https://web.archive.org/web/19970614002809/http://home.netscape.com/newsref/pr/newsrelease67.html)) |
| 1998 | Google opens as a test site in September ([source](http://googlepress.blogspot.com/2000/05/google-goes-global-with-addition-of-10.html)) |
| 2001 | Wikipedia starts on 15 January ([source](https://wikimediafoundation.org/news/2016/01/14/wikipedia-15-foundation-endowment)) |
| 2007 | The iPhone puts a full browser in a pocket ([source](https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone)) |

Each of these made pages behave more like programs. JavaScript let them react without asking the server. Search let you find them. Wikipedia let readers change them. Phones brought them along.

## Where it is now

It is at the bottom of the sea. More than 99 per cent of the data that travels between continents goes through cables on the ocean floor, and not by satellite. Between 150 and 200 times a year one of them is damaged, mostly by fishing and by anchors ([source](https://www.itu.int/digital-resilience/submarine-cables/wp-content/uploads/sites/2/2026/07/IAB-Publication-2026.pdf)). Usually you notice nothing, because the packets take another way. Baran would be pleased.

In 2026 about 6.3 billion people are online, 76 per cent of the world. Two billion are not ([source](https://www.itu.int/en/ITU-D/Statistics/pages/stat/default.aspx)).

### Practice

1. **Predict.** In the packet program, you delete one packet before `packets.sort()`. What does the last line print? How could the receiver notice that something is missing?
2. **Explain.** Your friend says: “The internet is down, but my email still arrives.” What is probably down?
3. **Repair.** The checksum misses swapped letters. Change `checksum` so that the position of a letter counts too.
4. **Write.** Write the Los Angeles side of the first message. A function `send(letter)` raises an error when it gets a `G`. Print what arrived.

## Answers

1. The message appears with a hole in it, and without any error. Nothing looks wrong to the program. The receiver can notice it from the numbers: they should go up in steps of 6, so a jump from 6 to 18 means that 12 is lost. The last packet can’t be missed that way, so the sender must also say how many there are.

2. The web, or only one website. Email and the web are different services over the same internet. If the internet itself were down, no email would arrive.

3. Multiply each letter by its place before adding. Swapped letters then give a different sum.

```python run
def checksum(text):
    total = 0
    for place, letter in enumerate(text, start=1):
        total += place * ord(letter)
    return total % 65536

for text in ("pay Sara 100", "pay Sara 010", "pay Sara 900"):
    print(text, checksum(text))
```

```output
pay Sara 100 5250
pay Sara 010 5251
pay Sara 900 5330
```

4. The letters that got through are added to a list before the crash, so they are still there after it.

```python run
arrived = []

def send(letter):
    if letter == "G":
        raise ConnectionError("the other computer crashed")
    arrived.append(letter)

try:
    for letter in "LOGIN":
        send(letter)
except ConnectionError as problem:
    print("Stopped:", problem)

print("".join(arrived))
```

```output
Stopped: the other computer crashed
LO
```
