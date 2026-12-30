# Markov chains

A machine that knows only where it is, and still manages to write.

You need the Python lessons up to Dictionaries and sets, and the chapter on chance.

In 1913 the mathematician Andrey Markov sat down with a novel in verse, Pushkin’s *Eugene Onegin*, and counted its letters. By hand. He took the first 20,000, and for each one he wrote down whether it was a vowel or a consonant ([source](https://www.americanscientist.org/article/first-links-in-the-markov-chain), last checked 2026-12-30).

About 43 per cent were vowels. That’s one number. Then he asked something better: what comes *after* a vowel?

```python run
vowels, consonants = 8638, 11362      # Markov's own counts
vowel_after_vowel = 1104
vowel_after_consonant = 7534

print(f"any letter:        {vowels / 20_000:.0%} vowels")
print(f"after a vowel:     {vowel_after_vowel / vowels:.0%}")
print(f"after a consonant: {vowel_after_consonant / consonants:.0%}")
```

```output
any letter:        43% vowels
after a vowel:     13%
after a consonant: 66%
```

After a vowel, another vowel is rare. After a consonant, a vowel is likely. Knowing one letter tells you a lot about the next one, and a poem was full of a pattern that its poet never thought about.

A **Markov chain** is a system that moves from one **state** to another, where the chances for the next step depend only on the state it’s in now. How it got there doesn’t matter. It’s a strong simplification, and you’ll be surprised how far it goes.

## Tomorrow’s weather

Suppose that in your town a sunny day is usually followed by another sunny one, and that rain tends to stay for a while.

```python run
import random
random.seed(12)

next_day = {
    "sun":   {"sun": 0.7, "cloud": 0.2, "rain": 0.1},
    "cloud": {"sun": 0.3, "cloud": 0.4, "rain": 0.3},
    "rain":  {"sun": 0.2, "cloud": 0.4, "rain": 0.4},
}

def step(today):
    chances = next_day[today]
    return random.choices(list(chances), chances.values())[0]

day = "sun"
fortnight = []
for _ in range(14):
    fortnight.append(day)
    day = step(day)
print(" ".join(fortnight))
```

```output
sun sun sun sun sun sun sun sun cloud cloud cloud cloud cloud sun
```

Each line of the dictionary is one state, and its numbers add up to 1, because something has to happen tomorrow. `random.choices` picks one name, with the numbers as weights. It returns a list, even for one choice, so `[0]` takes the name out.

The result looks like weather: sunny spells, grey spells. Compare it with choosing every day by lottery, which would jump about wildly.

## Where does it end up?

You can’t say what the weather will be in a hundred days. You can say how likely each kind is. Don’t follow one town. Follow the chances.

```python run
next_day = {
    "sun":   {"sun": 0.7, "cloud": 0.2, "rain": 0.1},
    "cloud": {"sun": 0.3, "cloud": 0.4, "rain": 0.3},
    "rain":  {"sun": 0.2, "cloud": 0.4, "rain": 0.4},
}

def tomorrow(chances):
    result = dict.fromkeys(chances, 0)
    for today, share in chances.items():
        for state, chance in next_day[today].items():
            result[state] += share * chance
    return result

for start in ("sun", "rain"):
    chances = {"sun": 0, "cloud": 0, "rain": 0}
    chances[start] = 1
    print("start with", start)
    for day in range(1, 21):
        chances = tomorrow(chances)
        if day in (1, 2, 5, 20):
            shown = [f"{k} {v:.1%}" for k, v in chances.items()]
            print(f"  day {day:>2}:", ", ".join(shown))
```

```output
start with sun
  day  1: sun 70.0%, cloud 20.0%, rain 10.0%
  day  2: sun 57.0%, cloud 26.0%, rain 17.0%
  day  5: sun 47.2%, cloud 30.3%, rain 22.5%
  day 20: sun 46.2%, cloud 30.8%, rain 23.1%
start with rain
  day  1: sun 20.0%, cloud 40.0%, rain 40.0%
  day  2: sun 34.0%, cloud 36.0%, rain 30.0%
  day  5: sun 45.0%, cloud 31.3%, rain 23.7%
  day 20: sun 46.2%, cloud 30.8%, rain 23.1%
```

On day 1 it matters a great deal where you started. On day 5 it hardly matters. On day 20 both towns have the same chances, and they’ll keep them. The chain has forgotten its beginning. These final shares are called the **stationary distribution**, and most chains you’ll meet have one.

The two loops inside `tomorrow` say: to be in the sun tomorrow, you either come from sun, from cloud or from rain. Multiply each way by its chance and add the ways up. If you ever learn about matrices, this is exactly what multiplying by one does.

### A chain that ranked the web

Imagine a visitor who clicks a random link on every page, for ever. Now and then the visitor gets bored and jumps to any page at all. Pages where this visitor turns up often must be important, because many links lead there, and links from important pages count for more. Google’s founders called this idea PageRank.

```python run
links = {
    "home":  ["shop", "news", "help"],
    "shop":  ["home", "help"],
    "news":  ["home", "shop"],
    "help":  ["home"],
    "diary": ["home"],
}

pages = list(links)
share = {page: 1 / len(pages) for page in pages}

for _ in range(50):
    new = {page: 0.15 / len(pages) for page in pages}
    for page, targets in links.items():
        for target in targets:
            new[target] += 0.85 * share[page] / len(targets)
    share = new

for page in sorted(pages, key=share.get, reverse=True):
    print(f"{page:<6}{share[page]:.1%}", "#" * round(share[page] * 60))
```

```output
home  39.6% ########################
help  22.8% ##############
shop  20.3% ############
news  14.2% #########
diary 3.0% ##
```

The bored visitor is the `0.15`. Without that jump, a visitor could get stuck in a corner. `diary` gets only what the jump gives it, because nobody links to it.

## A machine that writes

Now letters as states. Take a text, and for every letter remember which letters followed it. Then start somewhere and keep choosing. We need something to learn from, so here’s a small story in a file.

```text file=story.txt
Every morning Sara opens the cafe before the sun is up. She puts
the chairs on the floor and the cups on the counter. The first
guest is always the baker, who brings warm bread and bad news. The
second guest is the teacher, who drinks her tea in the corner and
reads the paper from the back to the front. The baker says that the
teacher reads too much. The teacher says that the baker talks too
much. Sara says nothing and fills the cups.

At noon the cafe is full. The door opens and closes, the cups go
out and come back, and the soup is gone before the bread is. In the
afternoon the rain comes and the guests stay. They read the paper,
they look at the rain, and they order more tea. The teacher comes
back with a wet coat and a new book. The baker comes back with the
last bread of the day and sits in the corner.

In the evening Sara counts the money, puts the chairs on the tables
and turns off the light. The street is quiet and the bread is gone.
Tomorrow the baker will come with warm bread and bad news, and the
teacher will read the paper from the back to the front.
```

```python run
import random
random.seed(21)
text = " ".join(open("story.txt").read().split())

def learn(text, memory):
    follows = {}
    for i in range(len(text) - memory):
        state = text[i:i + memory]
        follows.setdefault(state, []).append(text[i + memory])
    return follows

def write(follows, memory, length):
    out = text[:memory]
    while len(out) < length:
        choices = follows.get(out[-memory:])
        if not choices:
            break
        out += random.choice(choices)
    return out

for memory in (1, 2, 4):
    print(memory, "|", write(learn(text, memory), memory, 64))
```

```output
1 | Everan ts acond more akes foup they angoputheathe thean fe ate w
2 | Ever ther frow the a sun cafe the loo orea. Ther wills the corde
4 | Every more the cafe before teacher read the cafe is the puts the
```

With one letter of memory it’s noise that could be English from a distance. With two, there are syllables. With four, there are words, and some of them follow each other well.

Look at how little the program knows. No dictionary, no grammar, no idea what a baker is. `follows` is a list of what came next, and since common letters appear in it many times, `random.choice` picks them more often. The counting is hidden in the list.

### With whole words

```python run
import random
random.seed(4)
words = open("story.txt").read().split()

follows = {}
for word, after in zip(words, words[1:]):
    follows.setdefault(word, []).append(after)

print("after 'The':", sorted(set(follows["The"])))

word, out = "The", ["The"]
while len(out) < 24 and word in follows:
    word = random.choice(follows[word])
    out.append(word)

for i in range(0, len(out), 8):
    print(" ".join(out[i:i + 8]))
```

```output
after 'The': ['baker', 'door', 'first', 'second', 'street', 'teacher']
The teacher comes and turns off the paper
from the sun is gone before the cups.
At noon the baker, who brings warm bread
```

`zip(words, words[1:])` pairs every word with the one after it. Every pair of neighbours in the output appears in the story, so each step is good English. The sentence as a whole goes nowhere. By the time the machine arrives at the end of it, it has forgotten the start.

Claude Shannon did this in 1948 with a book in his hand: open it at a random page, take a word, open it somewhere else, look for that word, take the one after it ([source](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf), last checked 2026-12-30). His sentences wander off in the same way.

### Why not remember more?

Give it a longer memory, then. Two words, five words, twenty.

```python run
words = open("story.txt").read().split()

for memory in (1, 2, 3, 5):
    follows = {}
    for i in range(len(words) - memory):
        state = tuple(words[i:i + memory])
        follows.setdefault(state, set()).add(words[i + memory])
    choice = sum(len(after) > 1 for after in follows.values())
    print(f"memory {memory}: {len(follows):>3} states,",
          f"{choice / len(follows):.0%} offer a choice")
```

```output
memory 1: 104 states, 22% offer a choice
memory 2: 179 states, 10% offer a choice
memory 3: 201 states, 2% offer a choice
memory 5: 207 states, 0% offer a choice
```

The longer the memory, the fewer states offer any choice. With five words, nearly every state appeared once, so the machine can only repeat the story. To give it choices you’d need more text, and the need explodes: with a vocabulary of 10,000 words there are 100 million possible pairs and a million million possible triples. Most good sentences have never been written, so no pile of text contains them all.

That wall stood for decades. A language model gets over it by learning which words *resemble* each other, so that it can handle a sentence it has never seen. The last chapter of this part builds up to that.

## What chains are used for

They’re in the predictions above a phone keyboard, in models of queues and of diseases, in games that need music or names without end, and in many scientific calculations that are too big to do exactly. They’re cheap, they’re quick to build, and you can read the table and see why it did what it did. Few newer methods can say that.

Don’t use one when the past matters. A chain that has seen “the keys that were on the table” knows only *table* and has no idea that the next word should be *are*.

### Practice

1. **Predict.** A lamp is `on` or `off`. From `on` it always goes to `off`, and from `off` always to `on`. Does it have a long-run share? Does the chance on day 20 depend on the start?
2. **Repair.** Somebody changes the weather so that `rain` has `{"sun": 0.2, "cloud": 0.4, "rain": 0.3}`. `random.choices` doesn’t complain. What’s wrong, and how could a program notice?
3. **Write.** Do Markov’s count for the story: how often is a letter a vowel after a vowel, and after a consonant? Ignore everything that isn’t a letter.
4. **Write.** A game has levels 0 to 5. With each try you go up one with a chance of 60 per cent, otherwise you fall back to 0. How many tries does it take on average to reach 5?
5. **Change.** Make the word machine stop at the first word that ends in a full stop, and print three sentences.

## Answers

1. Over a long time it spends half of its days in each state. But the chance on day 20 is either 0 or 1, and it depends on the start for ever. This chain never forgets, because it goes round in a circle. Any chance of staying where it is, however small, would break the circle.

2. The numbers add up to 0.9. `random.choices` treats weights as proportions, so it quietly makes them bigger. Check the table once, at the start. `isclose` is needed because decimal numbers are seldom exact.

```python run
from math import isclose

next_day = {
    "sun":  {"sun": 0.7, "cloud": 0.2, "rain": 0.1},
    "rain": {"sun": 0.2, "cloud": 0.4, "rain": 0.3},
}
for state, chances in next_day.items():
    total = sum(chances.values())
    if not isclose(total, 1):
        print(f"{state}: adds up to {total:.2f}")
```

```output
rain: adds up to 0.90
```

3. English behaves like Pushkin’s Russian, only less strictly. This uses the first sentences of the story.

```python run
text = """Every morning Sara opens the cafe before the sun is up.
She puts the chairs on the floor and the cups on the counter.
The first guest is always the baker, who brings warm bread."""

letters = [c for c in text.lower() if c.isalpha()]
after = {True: [0, 0], False: [0, 0]}
for first, second in zip(letters, letters[1:]):
    counts = after[first in "aeiou"]
    counts[0] += second in "aeiou"
    counts[1] += 1

for was_vowel, (hits, total) in after.items():
    name = "vowel" if was_vowel else "consonant"
    print(f"after a {name}: {hits / total:.0%} vowels")
```

```output
after a vowel: 12% vowels
after a consonant: 49% vowels
```

4. About thirty. You need five successes in a row, and each fall costs you everything. Players feel this as unfair, and game designers count on it.

```python run
import random
random.seed(14)

def tries():
    level = count = 0
    while level < 5:
        count += 1
        level = level + 1 if random.random() < 0.6 else 0
    return count

results = [tries() for _ in range(20_000)]
print(round(sum(results) / len(results), 1))
```

```output
29.6
```

5. The loop ends on the word and not on the length. This uses three lines of the story so that it can run alone. `fill` breaks a long sentence into lines.

```python run
import random
from textwrap import fill
random.seed(1)
words = """The baker says that the teacher reads too much. The
teacher says that the baker talks too much. The baker comes back
with the last bread of the day and sits in the corner.""".split()

follows = {}
for word, after in zip(words, words[1:]):
    follows.setdefault(word, []).append(after)

for _ in range(3):
    out = ["The"]
    while not out[-1].endswith("."):
        out.append(random.choice(follows[out[-1]]))
    print(fill(" ".join(out), 68))
```

```output
The baker comes back with the day and sits in the teacher says that
the day and sits in the corner.
The baker talks too much.
The baker comes back with the day and sits in the corner.
```
