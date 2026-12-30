# Statistics

What a pile of numbers can tell you, and what it can’t.

You need the Python lessons up to Dictionaries and sets. Everything here uses Python’s own library, so there is nothing to install.

Sara runs a small café. A newspaper writes that people who work there earn “2,400 a month on average”. Her waiter reads it, looks at his payslip, and asks who these people are.

```python run
pay = [1500, 1500, 1600, 1700, 1800, 6300]

average = sum(pay) / len(pay)
print("Average:", average)

below = [p for p in pay if p < average]
print(len(below), "of", len(pay), "earn less than that")
```

```output
Average: 2400.0
5 of 6 earn less than that
```

The newspaper is right, and so is the waiter. Five of six people earn less than the average, because one of the six is the owner. **Statistics** is the work of saying something short about many numbers without telling a lie.

## Three kinds of middle

The **mean** is what most people call the average: add everything and divide. The **median** is the value in the middle when you put them in order. The **mode** is the one you see most.

```python run
from statistics import mean, median, mode

pay = [1500, 1500, 1600, 1700, 1800, 6300]
print("mean  ", mean(pay))
print("median", median(pay))
print("mode  ", mode(pay))

pay[-1] = 63000                  # the owner has a good year
print("mean  ", mean(pay))
print("median", median(pay))
```

```output
mean   2400
median 1650.0
mode   1500
mean   11850
median 1650.0
```

Six values have no single middle, so Python takes the two in the centre, 1600 and 1700, and gives the point between them.

Then the owner earns ten times as much. The mean jumps to almost five times what it was, and the median doesn’t move at all. A value far away from the others, an **outlier**, pulls the mean towards itself. Use the median for pay, house prices, waiting times, and anything where a few values can be enormous. Use the mean when you care about the total: if you want to know what the wages cost, the median is no help.

When you read “average” somewhere, ask which one it is.

## The middle is only half of it

Two buses go to the same town. Both take 30 minutes on average.

```python run
from statistics import mean

blue = [29, 30, 31, 30, 30, 29, 31, 30]
red = [18, 45, 22, 41, 19, 44, 20, 31]

for name, times in (("blue", blue), ("red", red)):
    print(name, mean(times), "from", min(times), "to", max(times))
```

```output
blue 30 from 29 to 31
red 30 from 18 to 45
```

You have an exam at nine. You take the blue one. What makes them different is the **spread**: how far the values are from the middle.

The smallest and the largest are a start, but they depend on two days out of eight. A better measure uses every value. Take each distance from the mean, square it so that minus and plus don’t cancel, take the mean of the squares, and undo the squaring with a root. The result is called the **standard deviation**.

```python run
from math import sqrt
from statistics import pstdev

def deviation(values):
    middle = sum(values) / len(values)
    squares = [(v - middle) ** 2 for v in values]
    return sqrt(sum(squares) / len(squares))

blue = [29, 30, 31, 30, 30, 29, 31, 30]
red = [18, 45, 22, 41, 19, 44, 20, 31]

print(round(deviation(blue), 2), round(pstdev(blue), 2))
print(round(deviation(red), 2), round(pstdev(red), 2))
```

```output
0.71 0.71
11.02 11.02
```

Read it as “a normal day is about this far from the middle”. For the blue bus that’s under a minute. For the red one it’s eleven.

Python has two of these functions. `pstdev` is for when you have *all* the values. `stdev` is for a sample, when your eight days stand for a whole year. It gives a slightly larger answer, because a small sample usually misses the extremes. If you’re not sure, you have a sample.

## Look at it first

Numbers that describe a list can hide its shape. Draw it, even with text.

```python run
from collections import Counter

minutes = [3, 4, 4, 5, 5, 5, 6, 6, 4, 5, 21, 22, 22, 23, 5, 4,
           21, 22, 6, 5, 23, 22, 4, 5]

groups = Counter(m // 5 * 5 for m in minutes)
for start in range(0, 25, 5):
    print(f"{start:>2} to {start + 4:>2}", "#" * groups[start])

print("mean", round(sum(minutes) / len(minutes), 1))
```

```output
 0 to  4 ######
 5 to  9 ##########
10 to 14
15 to 19
20 to 24 ########
mean 10.5
```

These are the minutes guests stay in the café. The mean says ten and a half. Nobody stays ten minutes. There are two kinds of guest, the ones who take a coffee away and the ones who sit down, and the mean describes neither. A picture like this is called a **histogram**, and it takes ten seconds. Make it before you calculate anything.

`m // 5 * 5` rounds a number down to a multiple of five, so 22 goes to the group that starts at 20.

### Where do I stand?

Quartiles cut a sorted list into four equal parts. They answer the question “is this a lot?” without any idea about shape.

```python run
from statistics import quantiles

waiting = [2, 3, 3, 4, 4, 5, 5, 6, 7, 9, 12, 25]
low, middle, high = quantiles(waiting, n=4)
print("a quarter wait less than", low)
print("half wait less than", middle)
print("a quarter wait more than", high)
```

```output
a quarter wait less than 3.25
half wait less than 5.0
a quarter wait more than 8.5
```

You’ll see this with websites. “Our median page takes 0.4 seconds” sounds fine until somebody asks about the slowest one in a hundred. With `n=100` the same function gives you that.

## Per what?

A percentage without its whole means nothing. Three headlines about one café:

```python run
last_year, this_year = 4, 6      # guests who complained
guests_before, guests_now = 2000, 6000

print(f"{(this_year - last_year) / last_year:+.0%} complaints")
print(f"{this_year - last_year} more complaints")
before = last_year / guests_before * 1000
now = this_year / guests_now * 1000
print(f"from {before} to {now} per 1000 guests")
```

```output
+50% complaints
2 more complaints
from 2.0 to 1.0 per 1000 guests
```

All three are true. The first sells newspapers. The third is the one you want, because it asks *per what*. More guests bring more complaints, even in a better café.

Watch for percentages of percentages, too. If a tax goes from 10 per cent to 12 per cent, it rises by 2 **percentage points**, or by 20 per cent. Both sentences are used by people who want you to feel something.

## Small groups are wild

Which school has the best results in the country? Very often a small one. The worst is often small too. Nothing about teaching is needed to explain it.

```python run
import random
random.seed(1)

def heads(tosses):
    return sum(random.random() < 0.5 for _ in range(tosses)) / tosses

for size in (10, 100, 10_000):
    results = [heads(size) for _ in range(200)]
    print(f"{size:>6} tosses: {min(results):.0%} to {max(results):.0%}")
```

```output
    10 tosses: 10% to 90%
   100 tosses: 35% to 69%
 10000 tosses: 49% to 51%
```

Every coin here is the same. Two hundred people toss it ten times, and some of them see nearly all heads. With ten thousand tosses everybody gets about half. When someone shows you a list of the best and the worst, look at how big each group is before you believe it.

## Two things that move together

**Correlation** is a number from −1 to 1 that says how well one list follows another. At 1 they rise together on a straight line. At 0 one tells you nothing about the other. At −1 one falls when the other rises.

```python run
from statistics import correlation

heat = [14, 17, 19, 22, 25, 28, 31]
ice_cream = [12, 18, 25, 33, 41, 55, 62]
sunburn = [0, 1, 1, 3, 4, 6, 8]

print(round(correlation(heat, ice_cream), 2))
print(round(correlation(ice_cream, sunburn), 2))
```

```output
1.0
0.99
```

Ice cream and sunburn go together almost perfectly. Ice cream doesn’t burn anybody. The sun causes both. When A and B move together there are at least four explanations: A causes B, B causes A, something else causes both, or it is chance. The number can’t tell you which one.

The way to find out is an experiment. Choose by lottery who gets A and who doesn’t, so that everything else is mixed evenly over the two groups, then compare.

## When the total lies

In 1973 the University of California in Berkeley looked at who had been accepted. These are the real numbers from its six largest departments ([source](https://cloud.r-project.org/web/packages/vcdinteractive/vignettes/ucb-admissions.html), last checked 2026-12-30).

```python run
# department: men in, men out, women in, women out
data = {
    "A": (512, 313, 89, 19),
    "B": (353, 207, 17, 8),
    "C": (120, 205, 202, 391),
    "D": (138, 279, 131, 244),
    "E": (53, 138, 94, 299),
    "F": (22, 351, 24, 317),
}

def rate(accepted, refused):
    return f"{accepted / (accepted + refused):>3.0%}"

for name, (mi, mo, wi, wo) in data.items():
    print(name, "men", rate(mi, mo), " women", rate(wi, wo))

mi, mo, wi, wo = (sum(column) for column in zip(*data.values()))
print("All men", rate(mi, mo), " women", rate(wi, wo))
```

```output
A men 62%  women 82%
B men 63%  women 68%
C men 37%  women 34%
D men 33%  women 35%
E men 28%  women 24%
F men  6%  women  7%
All men 45%  women 30%
```

Read the last line alone and the university prefers men by a wide margin. Read the lines above it, and women do better in four departments out of six. Both are correct.

The answer is in who applied where. Departments A and B took most of the people who asked, and few women asked. Departments C to F refused most people, and that’s where the women applied. Adding everything up mixes “how hard is this department” into “how are women treated”.

This is **Simpson’s paradox**. Its lesson isn’t that totals are wrong and parts are right. You have to know how the numbers came to be before you can choose which ones to compare.

## Who is missing?

A café asks its guests: “Do you like it here?” Ninety-five per cent say yes. The people who hated it didn’t come back to answer.

Every collection of numbers has an empty chair. Reviews come from people who were delighted or furious. An online survey reaches people who are online. Advice from successful founders leaves out the ones who did the same and failed. Before you calculate, write one sentence: *these numbers are about …*, and be strict with yourself about who isn’t in them.

### Practice

1. **Predict.** `[1, 2, 3, 4, 100]`. What are the mean and the median? Which one changes if 100 becomes 1000?
2. **Choose.** Mean or median? a) The price of a flat in your town. b) How much flour the kitchen needs per day, to order a month’s supply. c) How long a visitor waits for a page.
3. **Repair.** `mean([])` stops with an error. Write a function that returns `None` for an empty list.
4. **Explain.** “People who own a horse live longer.” Give two explanations in which the horse does nothing.
5. **Write.** Write a function that takes a list and prints how many values are further than two standard deviations from the mean, and which ones. Try it on the waiting times.
6. **Write.** Take the Berkeley numbers and print, for each department, how many women applied and how many people were accepted in all. Can you see the reason now?

## Answers

1. The mean is 110 / 5 = 22 and the median is 3. With 1000 the mean becomes 202 and the median stays 3. The median only cares about the order.

2. a) The median, because a few palaces would pull the mean up. b) The mean: 30 times the mean is the total, and the total is what you buy. c) The median for the usual visitor, plus a high quantile for the unlucky ones.

3. An empty list is false in Python, so one `if` is enough. Returning 0 would be worse than the error, since 0 looks like a real answer.

```python run
from statistics import mean

def safe_mean(values):
    if not values:
        return None
    return mean(values)

print(safe_mean([4, 6]), safe_mean([]))
```

```output
5 None
```

4. Horses cost a lot, and people with money live longer for other reasons. And people who are already healthy are the ones who can ride. In the first case something else causes both. In the second the arrow points the other way.

5. Only the longest wait is that far out. Two standard deviations is a habit and not a law. Use it to find values worth looking at, never to delete them without looking.

```python run
from statistics import mean, stdev

def far_out(values):
    middle, spread = mean(values), stdev(values)
    odd = [v for v in values if abs(v - middle) > 2 * spread]
    print(len(odd), "far out:", odd)

far_out([2, 3, 3, 4, 4, 5, 5, 6, 7, 9, 12, 25])
```

```output
1 far out: [25]
```

6. The two departments that accept most people received 133 applications from women together. The four strict ones received 1,702.

```python run
data = {
    "A": (512, 313, 89, 19), "B": (353, 207, 17, 8),
    "C": (120, 205, 202, 391), "D": (138, 279, 131, 244),
    "E": (53, 138, 94, 299), "F": (22, 351, 24, 317),
}
for name, (mi, mo, wi, wo) in data.items():
    everyone = (mi + wi) / (mi + mo + wi + wo)
    print(f"{name}: {wi + wo:>3} women applied,",
          f"{everyone:.0%} of everybody got in")
```

```output
A: 108 women applied, 64% of everybody got in
B:  25 women applied, 63% of everybody got in
C: 593 women applied, 35% of everybody got in
D: 375 women applied, 34% of everybody got in
E: 393 women applied, 25% of everybody got in
F: 341 women applied, 6% of everybody got in
```
