# Chance

How to calculate with things you can’t know.

You need the Python lessons up to Functions, and the chapter on statistics.

Two friends play with two dice. One wins when the sum is 7, the other when it is 9. Is that fair? You could look up a formula. You could also let the computer play the game a hundred thousand times and count.

```python run
import random
random.seed(7)

games = 100_000
seven = nine = 0
for _ in range(games):
    total = random.randint(1, 6) + random.randint(1, 6)
    if total == 7:
        seven += 1
    elif total == 9:
        nine += 1

print(f"7: {seven / games:.1%}")
print(f"9: {nine / games:.1%}")
```

```output
7: 16.8%
9: 11.3%
```

Not fair at all. The **probability** of something is the share of times it would happen if you could repeat the situation again and again. It’s a number from 0, never, to 1, always. Playing it many times on a computer is called a **simulation**, and it is the best friend of everybody who forgot their school mathematics.

`random.seed(7)` makes the computer choose the same “random” numbers every time, so that your output matches the page. Python’s random numbers come from a formula. That’s fine for games and experiments, and unsafe for passwords. For those, use the module `secrets` ([source](https://docs.python.org/3/library/random.html)).

## Count the ways

With two dice there are only 36 results, so here you can also count them all.

```python run
from collections import Counter

ways = Counter()
for first in range(1, 7):
    for second in range(1, 7):
        ways[first + second] += 1

for total in range(2, 13):
    print(f"{total:>2}", "#" * ways[total], f"{ways[total] / 36:.1%}")
```

```output
 2 # 2.8%
 3 ## 5.6%
 4 ### 8.3%
 5 #### 11.1%
 6 ##### 13.9%
 7 ###### 16.7%
 8 ##### 13.9%
 9 #### 11.1%
10 ### 8.3%
11 ## 5.6%
12 # 2.8%
```

Six ways lead to 7: 1 and 6, 2 and 5, and so on. Four lead to 9. Compare the percentages with the simulation above. They agree to a fraction of a per cent, and that’s a useful habit: calculate it, simulate it, and if the two disagree, one of them has a bug.

Two rules carry you a long way.

- **And** multiplies, if one thing doesn’t influence the other. Two sixes: 1/6 × 1/6 = 1/36.
- **At least one** is easier backwards. The chance of at least one six in four throws is 1 minus the chance of none: 1 − (5/6)⁴, about 52 per cent.

## The coin has no memory

After five heads in a row, is tails more likely?

```python run
import random
random.seed(3)

tosses = [random.choice("HT") for _ in range(1_000_000)]
after = {"H": 0, "T": 0}
for i in range(5, len(tosses)):
    if tosses[i - 5:i] == ["H"] * 5:
        after[tosses[i]] += 1

print(after)
print(f"tails: {after['T'] / sum(after.values()):.1%}")
```

```output
{'H': 15648, 'T': 15567}
tails: 49.9%
```

Half, as always. The coin doesn’t know what it did before. Believing that it owes you a tails is called the gambler’s fallacy, and casinos put up big screens with the last twenty results to help you believe it.

In the long run the *share* of heads comes close to a half. It gets there because old luck is buried under new tosses, and never because the coin pays anything back.

## What is a bet worth?

A lottery ticket costs 2. One in a thousand wins 500, one in ten wins 5. Multiply every result by its probability and add.

```python run
import random
random.seed(11)

prizes = [(500, 0.001), (5, 0.1)]
worth = sum(prize * chance for prize, chance in prizes)
print("A ticket is worth", worth)

def play():
    luck = random.random()
    if luck < 0.001:
        return 500
    if luck < 0.101:
        return 5
    return 0

for tickets in (10, 1_000, 100_000):
    won = sum(play() for _ in range(tickets))
    print(f"{tickets:>7} tickets: {won / tickets:.2f} each")
```

```output
A ticket is worth 1.0
     10 tickets: 0.00 each
   1000 tickets: 0.99 each
 100000 tickets: 1.02 each
```

This is the **expected value**: what you get per ticket if you go on for ever. You pay 2 and get 1 back. With ten tickets anything can happen. With a hundred thousand the lottery always wins, and the lottery is the one who sells a hundred thousand.

## The test says yes

This one matters outside of games. An illness affects 1 person in 100. A test finds 90 per cent of the sick people. It also makes mistakes: 5 per cent of healthy people get a positive result. Your test is positive. How worried should you be?

Guess a number before you read on.

```python run
people = 10_000
sick = people * 0.01
healthy = people - sick

sick_positive = sick * 0.90
healthy_positive = healthy * 0.05
positive = sick_positive + healthy_positive

print("positive and sick:   ", round(sick_positive))
print("positive and healthy:", round(healthy_positive))
print(f"sick, if positive:    {sick_positive / positive:.0%}")
```

```output
positive and sick:    90
positive and healthy: 495
sick, if positive:    15%
```

About 15 per cent. If you guessed 90, you’re in good company. The test is good, but there are so many healthy people that even a few mistakes among them outnumber the sick.

The question “how many sick people test positive?” is a different question from “how many positive people are sick?”. Turning one into the other is what **Bayes’ rule** does, and counting 10,000 imaginary people is Bayes’ rule without the formula. The missing piece is always the same: how common was it to begin with?

You’ll meet it again as a programmer. A filter that finds 99 per cent of all fraud is no use if every alarm it raises is an honest customer.

## How sure is a poll?

A town has 40,000 voters, and 52 per cent of them want a new bridge. You don’t know that. You can ask 500.

```python run
import random
random.seed(5)

def poll(size, truth=0.52):
    yes = sum(random.random() < truth for _ in range(size))
    return yes / size

for size in (100, 500, 2000):
    results = sorted(poll(size) for _ in range(1000))
    low, high = results[25], results[975]
    print(f"ask {size:>4}: usually {low:.1%} to {high:.1%}")
```

```output
ask  100: usually 42.0% to 62.0%
ask  500: usually 47.6% to 56.6%
ask 2000: usually 50.0% to 54.4%
```

We ran each poll a thousand times and threw away the strangest 5 per cent. What’s left is the range you would normally see. With 500 people, a town that wants the bridge can easily look like a town that doesn’t.

Ask four times as many people and the range becomes half as wide. That rule is general, and it’s why polls stop at a thousand or two: the next halving costs four times as much. The size of the town hardly matters. A spoon is enough to taste a soup, however big the pot, if you’ve stirred it.

The stirring is the hard part. If you ask only the people at the bus stop, a million answers won’t help.

## Is the new version better?

Your shop shows a green button to half of its visitors and a red one to the other half. Green: 48 of 1,000 buy. Red: 62 of 1,000 buy. Is red better, or lucky?

Pretend that the colour does nothing. Then the 110 buyers would have bought anyway, and only chance decided which side each one was on. So put all 2,000 people in a hat, deal them out again, and see how often chance alone makes a difference this big.

```python run
import random
random.seed(9)

green, red, size = 48, 62, 1000
found = red - green
people = [1] * (green + red) + [0] * (2 * size - green - red)

times = 5000
as_big = 0
for _ in range(times):
    random.shuffle(people)
    one = sum(people[:size])
    other = green + red - one
    if abs(one - other) >= found:
        as_big += 1

print("difference found:", found)
print(f"chance alone does this in {as_big / times:.0%} of tries")
```

```output
difference found: 14
chance alone does this in 21% of tries
```

Chance does this in about one try out of five. That’s far too often to celebrate. The number is called a **p-value**, and many people want it under 5 per cent before they say anything. It doesn’t tell you the probability that red is better. It tells you how surprised you should be if colour didn’t matter.

And decide *before* you start how long the test will run. If you look every hour and stop the moment it looks good, you’ll find a winner among two identical buttons.

### Practice

1. **Predict.** You throw one die twice. What is the chance of at least one six? Calculate it backwards, then check with a simulation.
2. **Explain.** A friend throws a coin and gets HTHTTH. Another gets HHHHHH. Which result was less likely?
3. **Write.** How many people must be in a room before two of them probably share a birthday? Simulate rooms of 10, 23 and 40.
4. **Change.** In the program with the illness, 1 person in 5 is sick, as in a hospital ward. What does a positive test mean there?
5. **Write.** Three doors, one prize. You choose a door. The host, who knows where the prize is, opens another door with nothing behind it and asks whether you want to change. Should you? Simulate both.

## Answers

1. The chance of no six is 5/6 × 5/6 = 25/36, so at least one six has 11/36, or 30.6 per cent.

```python run
import random
random.seed(2)
hits = 0
for _ in range(100_000):
    if 6 in (random.randint(1, 6), random.randint(1, 6)):
        hits += 1
print(f"{hits / 100_000:.1%}")
```

```output
30.6%
```

2. Neither. Every exact series of six has the same chance, 1 in 64. HHHHHH looks special because there is one series like it, while a great many look like “a mix”.

3. With 23 people it happens in about half of all rooms. People expect far more, because they think of their own birthday. In a room of 23 there are 253 pairs, and any of them will do.

```python run
import random
random.seed(8)

def shared(people):
    days = [random.randint(1, 365) for _ in range(people)]
    return len(set(days)) < people

for people in (10, 23, 40):
    rooms = 20_000
    count = sum(shared(people) for _ in range(rooms))
    print(people, f"{count / rooms:.0%}")
```

```output
10 11%
23 51%
40 89%
```

4. Change `0.01` to `0.20`. The answer becomes 82 per cent. It is the same test in the same hands, but the question before it has changed: here being ill is common.

```python run
sick, healthy = 2000, 8000
right, wrong = sick * 0.90, healthy * 0.05
print(f"{right / (right + wrong):.0%}")
```

```output
82%
```

5. Change. You win two times out of three. Your first choice is right in one case of three, and then changing loses. In the other two cases the host has to show you the only other empty door, so changing wins.

```python run
import random
random.seed(6)

def game(change):
    doors = [0, 1, 2]
    prize, choice = random.choice(doors), random.choice(doors)
    opened = random.choice(
        [d for d in doors if d not in (prize, choice)])
    if change:
        choice = next(d for d in doors if d not in (choice, opened))
    return choice == prize

for change in (False, True):
    wins = sum(game(change) for _ in range(30_000))
    print("change" if change else "stay  ", f"{wins / 30_000:.0%}")
```

```output
stay   33%
change 67%
```
