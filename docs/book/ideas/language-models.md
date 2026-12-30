# How language models work

A program that guesses the next word, taken very far.

Last checked: 2026-12-30

You need the chapters on Markov chains and neural networks. You don’t need an account anywhere: every program here runs on your own computer.

Complete this sentence: *She poured milk into her …*

You had “tea” or “coffee” or “cup” ready before you reached the end, and you’d have been surprised by “shoe”. A **large language model**, an LLM, does one thing: it reads some text and gives every possible next piece a probability. Then one piece is chosen, added to the text, and the whole thing starts again. ChatGPT, Claude and Gemini are all built round this loop.

```python run
import random
random.seed(7)

guesses = {
    "She poured milk into her": {"tea": 5, "coffee": 4, "cup": 3},
    "tea": {"and": 6, "slowly": 2, ".": 2},
    "coffee": {"and": 5, ".": 5},
    "cup": {"and": 4, ".": 6},
    "and": {"smiled": 5, "waited": 5},
    "slowly": {".": 1}, "smiled": {".": 1}, "waited": {".": 1},
}

for _ in range(4):
    text, last = "She poured milk into her", "She poured milk into her"
    while last != ".":
        choices = guesses[last]
        last = random.choices(list(choices), choices.values())[0]
        text += last if last == "." else " " + last
    print(text)
```

```output
She poured milk into her tea and waited.
She poured milk into her coffee and smiled.
She poured milk into her tea and smiled.
She poured milk into her coffee.
```

You know this machine. It’s a Markov chain. The loop in a real model is the same. What is different is the part that makes the guesses: a neural network has taken the place of the table, and it looks at everything written so far, not at one word.

## Tokens

The pieces aren’t words. A model with a list of all words would be helpless before “unfriendliest”, a spelling mistake, or a new product name. Single letters would work, and make every text very long. So models use pieces in between, called **tokens**.

One way to find good pieces: start with letters, look for the pair that appears most often, and glue it together. Repeat.

```python run
from collections import Counter
from textwrap import fill

text = "the baker bakes the bread and the teacher teaches the baker"
tokens = list("_" + text.replace(" ", "_"))

for number in range(1, 13):
    pairs = Counter((a, b) for a, b in zip(tokens, tokens[1:])
                    if b[0] != "_")
    (first, second), times = pairs.most_common(1)[0]
    if times < 2:
        break
    glued, i = [], 0
    while i < len(tokens):
        if tokens[i:i + 2] == [first, second]:
            glued.append(first + second)
            i += 2
        else:
            glued.append(tokens[i])
            i += 1
    tokens = glued
    if number in (1, 2, 3, 12):
        print(f"{number:>2} glue {first} and {second}, {times} times")

print(len(text), "letters became", len(tokens), "tokens")
print(fill(" ".join(tokens), 68))
```

```output
 1 glue _ and t, 6 times
 2 glue h and e, 6 times
 3 glue _t and he, 4 times
12 glue _teac and he, 2 times
59 letters became 20 tokens
_the _baker _bake s _the _b r ea d _ a n d _the _teache r _teache s
_the _baker
```

The `_` stands for a space, and we never glue across the start of a word. Common words end up as one token and rare ones stay in pieces. For English, one token is about four letters, or three quarters of a word ([source](https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens)). Other languages often need more, since most of the training text is English. You pay per token when you use a model from your own program, so this isn’t trivia.

It also explains an odd weakness. A model sees numbers that stand for pieces, never the letters inside them. Asking it how many times a letter appears in a word is like asking you how many strokes of the pen are in your name.

## Words as places

A table of counts treats “tea” and “coffee” as two unrelated labels. If it has seen “a cup of tea” a thousand times and never “a cup of coffee”, it has learned nothing about coffee.

So give every token a list of numbers, its **embedding**: a place on a map. Words that are used in the same way get places near each other. We can build a crude map by counting which words stand next to which.

```python run
from collections import Counter
from math import sqrt

text = """i drink hot tea . i drink hot coffee . she drinks tea .
she drinks coffee . a cup of tea . a cup of coffee .
the dog runs home . the cat runs home . the dog sleeps .
the cat sleeps . a big dog . a big cat ."""
words = text.split()

near = {word: Counter() for word in words}
for i, word in enumerate(words):
    for other in words[max(0, i - 2):i] + words[i + 1:i + 3]:
        near[word][other] += 1

def alike(a, b):
    a, b = near[a], near[b]
    both = sum(a[w] * b[w] for w in a)
    size = sqrt(sum(n * n for n in a.values()))
    size *= sqrt(sum(n * n for n in b.values()))
    return both / size

for pair in (("tea", "coffee"), ("dog", "cat"), ("tea", "dog")):
    print(*pair, round(alike(*pair), 2))
```

```output
tea coffee 0.95
dog cat 0.98
tea dog 0.59
```

Nobody told the program that tea and coffee are drinks. They keep the same company, and that’s enough. `alike` measures whether two lists point in the same direction: 1 means exactly, 0 means they have nothing in common.

In a real model the numbers aren’t counted. They are weights like the others, thousands per token, and training moves them until they help to predict the next one. Now what the model learns about *a cup of tea* rubs off on coffee. This is how it gets over the wall from the Markov chapter: a sentence it has never seen is still near many that it has.

## Attention

*The cup didn’t fit in the bag because it was too big.*

What was too big? You know it’s the cup. If the last word had been “small”, it would be the bag. To predict what follows, a model must connect “it” to the right word, which may be far back.

In 2017 a group at Google proposed a network built on doing that and very little else ([source](https://arxiv.org/abs/1706.03762)). They called it the **transformer**, and the T in GPT stands for it. For every token, the network asks: which of the earlier tokens matter to me now? It gives each one a score, turns the scores into shares that add up to 1, and mixes their numbers in that proportion.

```python run
from math import exp

# made-up places: (is a thing, can hold things, is a small word)
places = {
    "cup": (3.0, 1.0, 0.0), "fit": (0.2, 0.5, 0.1),
    "bag": (3.0, 3.0, 0.0), "because": (0.0, 0.0, 2.0),
}

def attention(question):
    scores = {word: sum(q * p for q, p in zip(question, place))
              for word, place in places.items()}
    total = sum(exp(s) for s in scores.values())
    return {word: exp(s) / total for word, s in scores.items()}

questions = {
    "it ... too big": (1.0, -0.8, -1.0),
    "it ... too small": (1.0, 0.8, -1.0),
}
for text, question in questions.items():
    print(text)
    for word, share in attention(question).items():
        print(f"  {word:<8}{share:4.0%}", "#" * round(share * 30))
```

```output
it ... too big
  cup      77% #######################
  fit       6% ##
  bag      16% #####
  because   1%
it ... too small
  cup      17% #####
  fit       1%
  bag      83% #########################
  because   0%
```

We invented these numbers by hand to show the calculation. In a real model they come out of training, there are many such questions asked at the same time, and there are dozens of layers of them, each working on what the last one mixed. Nobody writes down what each question means. Researchers who look inside find some that they can name and many that they can’t.

The text a model can look back on is its **context window**. What isn’t in there doesn’t exist for it, apart from what training left in the weights. When a long conversation goes strange, the beginning may have fallen out of the window, or be drowned by everything after it.

## Choosing: temperature

The network’s last layer gives every token a score. They become probabilities in the same way as above, with one extra knob: divide the scores by a **temperature** first.

```python run
from math import exp

scores = {"tea": 4.0, "coffee": 3.5, "cup": 3.0, "shoe": 0.5}

def shares(scores, temperature):
    raised = {w: exp(s / temperature) for w, s in scores.items()}
    total = sum(raised.values())
    return {w: r / total for w, r in raised.items()}

for temperature in (0.2, 1.0, 3.0):
    result = shares(scores, temperature)
    line = "  ".join(f"{w} {p:>4.0%}" for w, p in result.items())
    print(f"{temperature}: {line}")
```

```output
0.2: tea  92%  coffee   8%  cup   1%  shoe   0%
1.0: tea  50%  coffee  30%  cup  18%  shoe   2%
3.0: tea  35%  coffee  29%  cup  25%  shoe  11%
```

Low temperature takes the favourite almost every time. High temperature gives the shoe a chance. This is why the same question can bring two different answers: chance is built in. It’s also why “I asked it twice and it said the same” proves very little.

## Where the numbers come from

Training has stages, and they explain a lot about how these programs behave.

**First, prediction.** Take an enormous amount of text. Hide the next token, let the network guess, measure how surprised it was, and move all the weights a little downhill. Repeat, for weeks, on thousands of chips. To get good at guessing the next word of anything, the network has to pick up grammar, facts, styles, some arithmetic and some reasoning, because all of those help. GPT-3, from 2020, had 175 billion weights ([source](https://arxiv.org/abs/2005.14165)).

```python run
weights = 175_000_000_000
for bytes_each, name in ((2, "16-bit"), (0.5, "4-bit")):
    print(f"{name}: {weights * bytes_each / 1e9:.0f} GB")
```

```output
16-bit: 350 GB
4-bit: 88 GB
```

That’s only to store it, and no person chose any of those numbers.

**Then, manners.** A network that continues text isn’t an assistant. Ask it a question and it may continue with three more questions, as in an exam. So people write good answers for it to learn from, and people compare its answers and say which one is better, and it’s trained towards what they prefer ([source](https://arxiv.org/abs/2203.02155)). The researchers who described this found that a small model trained this way was preferred to one a hundred times its size that wasn’t.

Notice what the second stage rewards. People like answers that are clear, polite and sure of themselves. Being liked and being right are two different things.

## Why it makes things up

Here is a tiny model that learned three facts. Then we ask it about a country it has never heard of.

```python run
from collections import Counter

learned = """the capital of france is paris .
the capital of japan is tokyo .
the capital of france is paris ."""
words = learned.split()

def guess(text):
    text = text.split()
    for memory in range(len(text), 0, -1):       # longest match first
        end = text[-memory:]
        found = Counter(words[i + memory]
                        for i in range(len(words) - memory)
                        if words[i:i + memory] == end)
        if found:
            return found.most_common(1)[0][0], memory
    return "?", 0

for country in ("japan", "france", "norway"):
    word, memory = guess(f"the capital of {country} is")
    print(f"the capital of {country} is {word}   (used {memory} words)")
```

```output
the capital of japan is tokyo   (used 5 words)
the capital of france is paris   (used 5 words)
the capital of norway is paris   (used 1 words)
```

The third answer is wrong, and it looks exactly like the other two. The program didn’t lie, and it didn’t malfunction. It did what it always does, continue the text in a likely way, and after “is” the likely thing is Paris. There’s no place in it where “I don’t know” could come from.

Real models are far better at this, and the root is the same. The industry calls such answers **hallucinations**. A paper from 2025 compares it with a school exam: a guess may score and an empty line never does, so models are trained and tested in a way that rewards guessing ([source](https://arxiv.org/abs/2509.04664)). You’ll see it most with things that are rare or that have a typical shape: book titles, quotations, court cases, web addresses, the names of functions in a small library.

## Give it the facts

If the model can’t be trusted to remember, let it read. Search your own documents for the passages that fit the question, put them in front of the question, and ask it to answer from those. This is **retrieval-augmented generation**, or RAG ([source](https://arxiv.org/abs/2005.11401)).

```python run
notes = [
    "The cafe is closed on Mondays and on public holidays.",
    "Gluten free bread must be ordered one day before.",
    "Dogs are welcome on the terrace but not inside.",
]

def words(text):
    small = {"the", "is", "on", "a", "can", "i", "my", "and", "are"}
    clean = text.lower().replace("?", "").replace(".", "")
    return set(clean.split()) - small

def best(question):
    return max(notes, key=lambda n: len(words(n) & words(question)))

question = "Can I bring dogs inside?"
prompt = f"""Answer only from the note. If it isn't there, say so.
Note: {best(question)}
Question: {question}"""
print(prompt)
```

```output
Answer only from the note. If it isn't there, say so.
Note: Dogs are welcome on the terrace but not inside.
Question: Can I bring dogs inside?
```

The last step would be to send that text to a model. Real systems search with embeddings, so that “puppy” finds the note about dogs. The principle is what you see: the clever part isn’t the prompt but the search, and when such a system answers badly, look first at which note it was given.

Models can also be given **tools**: a calculator, a search engine, a way to run code. The model writes “please run this”, your program runs it and puts the result back into the text. A model that can do this in a loop is called an **agent**. Be careful with what it may touch. It also reads instructions that somebody hid in a web page, and it can’t always tell them from yours.

## What to do with all this

- Use it where you can check the answer quickly: code that has tests, a draft you’ll rewrite, an explanation of an error you have in front of you.
- Be slow where checking is hard. Health, law and money are the usual ones. So is anything with a source: open the source.
- Put what matters into the question. It can’t see your screen, your version or your goal unless you write them down.
- Start a new conversation for a new problem. Old text pulls the answer in its direction.
- Don’t paste in passwords, keys or other people’s data.
- When you’re learning, write your own version first. A guess that was wrong teaches you more than an answer that was right. The chapter Learning with AI, at the front of the book, has ways to do that.

Does it understand? People who know these systems well disagree, partly because they mean different things by the word. You can use one sensibly without settling it. It’s a guesser with an enormous memory for patterns, and now you’ve built a small one yourself.

### Practice

1. **Predict.** In the temperature program, what happens to the shares if the temperature gets extremely high, such as 1,000?
2. **Explain.** A model gives you a perfect-looking reference to a book that doesn’t exist. Explain to a friend, without the word “lie”, how that happened.
3. **Change.** Give the tiny model with the capitals a way to say “I don’t know”. When should it use it?
4. **Break.** Ask the note finder “Are you open on Monday?” What goes wrong? What would embeddings change?
5. **Calculate.** A model costs 2 dollars per million tokens that you send. This is an invented price. You send a book of 400 pages with 300 words each, with every one of 50 questions. What do you pay, and how could you pay less?

## Answers

1. All shares become nearly equal, 25 per cent each. Dividing by a huge number makes all scores almost 0, and equal scores mean equal chances. It would write noise.

2. It writes what usually comes next. After “see” come a surname, a year and a title that fits the subject, so it produced a likely surname, a likely year and a likely title. Each part is plausible, and nothing in the process checks that the whole exists.

3. It should refuse when it had to forget the part that matters. Here the rule is to demand at least three matching words, so that the country is included. The rule was easy to find because we can see how the program works. In a real model you can’t point at a line like that, which is one reason why the problem is still open.

```python run
from collections import Counter

words = """the capital of france is paris .
the capital of japan is tokyo .""".split()

def guess(text, least=3):
    text = text.split()
    for memory in range(len(text), least - 1, -1):
        end = text[-memory:]
        found = Counter(words[i + memory]
                        for i in range(len(words) - memory)
                        if words[i:i + memory] == end)
        if found:
            return found.most_common(1)[0][0]
    return "I don't know"

print(guess("the capital of japan is"))
print(guess("the capital of norway is"))
```

```output
tokyo
I don't know
```

4. “Monday” and “Mondays” are different words to the program, and “open” isn’t “closed”. No note shares a word with the question, so `max` returns the first one. That happens to be the right note, by luck. Move it to the end of the list and you’ll get the bread. Embeddings would place Monday near Mondays, and open near closed, because they appear in the same company.

5. The book has 120,000 words. At three quarters of a word per token that’s 160,000 tokens. Fifty questions send it fifty times, so 8 million tokens, or 16 dollars. Send only the pages that fit each question, as in the note finder, and the price drops to almost nothing. The answers usually get better, too.
