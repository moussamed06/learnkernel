# Learning from data

You bring the examples. The program finds the rule.

You need the Python lessons up to Classes, and the chapter on statistics. The programs use only Python’s own library, so you can see every step. At the end is the short version with a real one.

A machine at a fruit seller’s has to tell lemons from oranges. It can measure weight and width. You could write a rule, such as “lighter than 120 grams is a lemon”, and then spend a month on exceptions. Or you could weigh some fruit whose name you already know, and let the program compare.

```python run
from math import dist

fruit = [                       # grams, millimetres
    ((95, 58), "lemon"), ((110, 60), "lemon"),
    ((102, 55), "lemon"), ((125, 63), "lemon"),
    ((150, 74), "orange"), ((170, 78), "orange"),
    ((138, 71), "orange"), ((190, 82), "orange"),
]

def guess(unknown, examples):
    def distance(example):
        return dist(example[0], unknown)
    nearest = min(examples, key=distance)
    return nearest[1]

print(guess((105, 57), fruit))
print(guess((160, 75), fruit))
print(guess((130, 66), fruit))
```

```output
lemon
orange
lemon
```

Find the known fruit that is most like the unknown one, and say its name. The method is called **nearest neighbour**. `dist` measures the straight line between two points.

This is **machine learning** in its smallest form. The measurements are called **features**, the names are **labels**, and the program that comes out is a **model**. Nobody wrote a number like 120 anywhere.

A different kind of fruit? Add examples and leave the code alone. That’s the attraction, and also the danger: the program is now only as good as the examples.

## Did it learn, or did it remember?

Test it on the fruit it learned from and it gets everything right, since each fruit is nearest to itself. That proves nothing. A student who has seen the exam isn’t good at the subject.

Hide some examples before you start. Learn from the rest, then test on the hidden ones.

```python run
import random
from math import dist
random.seed(3)

def pick(kind):
    if kind == "lemon":
        return (random.gauss(112, 18), random.gauss(60, 5)), kind
    return (random.gauss(150, 25), random.gauss(72, 6)), kind

fruit = [pick(random.choice(["lemon", "orange"])) for _ in range(300)]
learn, test = fruit[:200], fruit[200:]

def guess(unknown, k):
    near = sorted(learn, key=lambda e: dist(e[0], unknown))[:k]
    names = [name for _, name in near]
    return max(set(names), key=names.count)

def score(examples, k):
    right = sum(guess(x, k) == name for x, name in examples)
    return right / len(examples)

print(" k  learned  hidden")
for k in (1, 5, 15, 151):
    print(f"{k:>2} {score(learn, k):>8.0%} {score(test, k):>7.0%}")
```

```output
 k  learned  hidden
 1     100%     89%
 5      92%     94%
15      90%     95%
151      75%     83%
```

`random.gauss(112, 18)` makes a number near 112, usually not more than 18 away. We invent fruit here so that we have plenty of it.

`k` is the number of neighbours that vote. Follow the two columns. With `k = 1` the model is perfect on what it has seen and worse on what it hasn’t. It has learned the accidents too: one unusually heavy lemon, and everything near it is called a lemon. That’s **overfitting**. With `k = 151` it asks nearly everybody and hardly listens to the fruit. That’s **underfitting**. The good value is in between, and only the hidden examples can show you where.

Choosing `k` by looking at the hidden examples makes them a little less hidden. Serious work uses three parts: one to learn from, one to choose settings with, and one that you open once, at the very end.

## Predicting a number

How many ice creams will Sara sell at 27 degrees? She has a list of warm and cold days. We look for a line, `sold = slope * heat + start`, that passes as close as possible to all of them.

First we need a way to say how bad a line is. Take the distance between what it says and what happened, square it, and average over all days. This is called the **loss**. Zero would be perfect.

Then begin with a silly line and improve it. Try each of the two numbers a little higher, see whether the loss goes down or up, and take a small step in the good direction. Repeat.

```python run
heat = [14, 17, 19, 22, 25, 28, 31]
sold = [12, 18, 25, 33, 41, 55, 62]

def loss(slope, start):
    errors = [slope * h + start - s for h, s in zip(heat, sold)]
    return sum(e * e for e in errors) / len(errors)

slope = start = 0.0
tiny = 0.0001
for round_ in range(200_001):
    if round_ in (0, 10, 1000, 20_000, 200_000):
        print(f"{round_:>7} slope {slope:6.2f} start {start:7.2f}",
              f"loss {loss(slope, start):8.2f}")
    here = loss(slope, start)
    up_slope = (loss(slope + tiny, start) - here) / tiny
    up_start = (loss(slope, start + tiny) - here) / tiny
    slope -= 0.001 * up_slope
    start -= 0.001 * up_start

print("At 27 degrees:", round(slope * 27 + start))
```

```output
      0 slope   0.00 start    0.00 loss  1533.14
     10 slope   1.66 start    0.03 loss    67.23
   1000 slope   1.82 start   -3.64 loss    53.54
  20000 slope   2.92 start  -29.70 loss     3.24
 200000 slope   3.04 start  -32.64 loss     2.72
At 27 degrees: 49
```

This is **gradient descent**. Picture yourself on a hill in fog. You can’t see the valley, but you can feel with your foot which way is down, so you take a small step that way, and again. The number `0.001` is the size of the step, the **learning rate**. Too small and you’re still walking tomorrow. Too large and you jump across the valley and land higher than you were.

For a straight line there’s a formula that gives the answer at once. We took the long way because it works for things that have no formula, and every large AI model you’ve heard of was made by walking downhill like this, with billions of numbers in place of two.

What does the line say about a day with 5 degrees? A negative number of ice creams. A model knows nothing outside the range of its examples, and it won’t tell you that you’ve left it.

## The score that flatters

A bank looks for fraud. One payment in a hundred is stolen. Here’s a model that’s right 99 per cent of the time.

```python run
def model(payment):
    return "fine"

print(model("50,000 to an unknown account at 4 a.m."))
```

```output
fine
```

It never finds anything. When one answer is much more common than the other, being right most of the time means nothing. Always compare with the **baseline**, the score of the laziest possible guess, and count the four cases separately.

```python run
# what the model said, and what was true
caught, missed = 80, 20          # 100 stolen payments
alarm, calm = 200, 9700          # 9900 honest ones

total = caught + missed + alarm + calm
print(f"right:     {(caught + calm) / total:.1%}")
print(f"recall:    {caught / (caught + missed):.0%} of theft is found")
print(f"precision: {caught / (caught + alarm):.0%} of alarms are true")
```

```output
right:     97.8%
recall:    80% of theft is found
precision: 29% of alarms are true
```

This model scores *lower* than the lazy one, and it’s far more useful. **Recall** asks how much of what you’re looking for you find. **Precision** asks how often an alarm is right. Pushing one up usually pushes the other down. Which matters more is a question about people, not about code: a missed illness and a needless second test don’t cost the same.

## Where it goes wrong

Most failures happen before any learning starts.

- **The answer leaks in.** You predict who will be ill, and one of the columns is the ward they were later sent to. Excellent score, useless model.
- **The examples aren’t the world.** The voices were recorded in a quiet room. The customers call from the street.
- **The labels are opinions.** “Good employee” means that somebody once gave a good mark, and that person had favourites.
- **The world moves.** Shopping before a holiday looks like nothing in the training data.

Look at your examples with your own eyes before you train anything. A hundred rows, slowly. It’s dull, and it finds more problems than any clever method.

## With a library

In practice you use scikit-learn, which has these methods and many more. The names will look familiar.

```python
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X = [[95, 58], [110, 60], [102, 55], [125, 63],
     [150, 74], [170, 78], [138, 71], [190, 82]]
y = ["lemon"] * 4 + ["orange"] * 4

X_learn, X_test, y_learn, y_test = train_test_split(
    X, y, test_size=0.25, random_state=1, stratify=y)
model = KNeighborsClassifier(n_neighbors=3).fit(X_learn, y_learn)

print(model.score(X_test, y_test))
print(model.predict([[105, 57]]))
```

Install it with `pip install scikit-learn`. `X` holds the features and `y` the labels, by an old habit from mathematics. The field called Machine learning, further on in this book, has the path from here.

### Practice

1. **Predict.** In the first program, the scale breaks and gives weights in kilograms, while the width stays in millimetres. What happens to the guesses near the border?
2. **Explain.** A model for exam results scores 98 per cent on the students it learned from and 61 per cent on new ones. What is this called? Name two things you could try.
3. **Change.** Set the learning rate in the ice cream program to 0.01 and run ten rounds. What do you see?
4. **Calculate.** A filter marked 50 mails as spam. 45 of them were spam. There were 60 spam mails in all. What are precision and recall?
5. **Write.** Write the baseline for the fruit: a function that finds the most common label in the learning examples. What score must a model beat if 70 of 100 fruits are oranges?

## Answers

1. The weights become numbers such as 0.095 and 0.19, so they hardly change the distance, and the width decides alone. Any method that measures distance needs features on similar scales. The usual cure is to subtract the mean of each feature and divide by its standard deviation.

2. Overfitting. Collect more examples, use fewer features, or choose a simpler model, for instance a larger `k`.

3. The numbers explode. Each step is too long, lands on the other side of the valley, higher up, and the next one is longer still.

```python run
heat = [14, 17, 19, 22, 25, 28, 31]
sold = [12, 18, 25, 33, 41, 55, 62]

slope = 0.0
for round_ in range(6):
    errors = [slope * h - s for h, s in zip(heat, sold)]
    print(round_, round(slope, 1))
    push = 2 * sum(e * h for e, h in zip(errors, heat)) / 7
    slope -= 0.01 * push
```

```output
0 0.0
1 17.6
2 -150.9
3 1462.0
4 -13975.8
5 133785.5
```

4. Precision is 45 / 50 = 90 per cent. Recall is 45 / 60 = 75 per cent.

5. It must beat 70 per cent, the score of somebody who says “orange” with their eyes closed.

```python run
def baseline(labels):
    return max(set(labels), key=labels.count)

labels = ["orange"] * 70 + ["lemon"] * 30
print(baseline(labels), labels.count(baseline(labels)) / len(labels))
```

```output
orange 0.7
```
