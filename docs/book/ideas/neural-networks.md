# Neural networks

Small sums, stacked until they can recognise a face.

You need the Python lessons up to Classes, and the chapter on learning from data.

Should you go out tonight? You weigh a few things. Rain counts against it. A friend who asks counts a lot. Being tired counts a little against it. You add it up, and if the total is high enough, you go.

```python run
def go_out(rain, friend, tired):
    total = -2 * rain + 4 * friend - 1 * tired - 0.5
    return total > 0

print("rain, friend asks:       ", go_out(1, 1, 0))
print("rain, friend asks, tired:", go_out(1, 1, 1))
print("rain, nobody asks:       ", go_out(1, 0, 0))
print("dry, nobody asks:        ", go_out(0, 0, 0))
```

```output
rain, friend asks:        True
rain, friend asks, tired: True
rain, nobody asks:        False
dry, nobody asks:         False
```

That’s an artificial **neuron**. It multiplies each input by a **weight**, adds everything, adds one more number called the **bias** (here −0.5, how much you like your sofa), and looks at the result. The name comes from the brain, and so does a lot of misunderstanding. It’s a sum with an `if`.

## A neuron that learns

In that example we chose the weights. A neuron becomes interesting when it finds them itself. Show it an example. If the answer is right, change nothing. If it’s wrong, move each weight a little in the direction that would have helped.

```python run
def neuron(inputs, weights, bias):
    total = sum(i * w for i, w in zip(inputs, weights)) + bias
    return 1 if total > 0 else 0

def train(examples, rounds=20, step=0.5):
    weights, bias = [0, 0], 0
    for number in range(1, rounds + 1):
        mistakes = 0
        for inputs, wanted in examples:
            error = wanted - neuron(inputs, weights, bias)
            if error:
                mistakes += 1
                weights = [w + step * error * i
                           for w, i in zip(weights, inputs)]
                bias += step * error
        print(f"round {number}: {mistakes} mistakes", weights, bias)
        if mistakes == 0:
            break

both = [((0, 0), 0), ((0, 1), 0), ((1, 0), 0), ((1, 1), 1)]
train(both)
```

```output
round 1: 1 mistakes [0.5, 0.5] 0.5
round 2: 3 mistakes [1.0, 0.5] 0.0
round 3: 3 mistakes [1.0, 0.5] -0.5
round 4: 2 mistakes [1.0, 1.0] -0.5
round 5: 1 mistakes [1.0, 0.5] -1.0
round 6: 0 mistakes [1.0, 0.5] -1.0
```

It learned *and*: answer 1 only if both inputs are 1. Nobody told it the rule. `error` is 1 when the answer should have been higher, −1 when it should have been lower, and 0 when all is well. An input of 0 had no part in the mistake, so its weight stays as it is.

This is Rosenblatt’s perceptron from 1958, the machine that was going to recognise its surroundings by itself.

### Where one neuron gives up

Now teach it *one or the other, but not both*. Two switches for one lamp work like this.

```python run
def neuron(inputs, weights, bias):
    total = sum(i * w for i, w in zip(inputs, weights)) + bias
    return 1 if total > 0 else 0

either = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
weights, bias, fewest = [0, 0], 0, 4

for number in range(10_000):
    mistakes = 0
    for inputs, wanted in either:
        error = wanted - neuron(inputs, weights, bias)
        mistakes += abs(error)
        weights = [w + 0.5 * error * i for w, i in zip(weights, inputs)]
        bias += 0.5 * error
    fewest = min(fewest, mistakes)

print("Mistakes in the best of 10,000 rounds:", fewest)
```

```output
Mistakes in the best of 10,000 rounds: 2
```

It never gets there, and more practice won’t help. Draw the four cases as the corners of a square. A neuron draws one straight line and says yes on one side of it. For *and*, one line cuts off the right corner. Here the two yes corners are across from each other, and no straight line has both of them on one side and both no corners on the other.

## Two layers

Use three neurons. The first says “at least one”. The second says “both”. The third looks only at those two and says “the first, but not the second”.

```python run
def neuron(inputs, weights, bias):
    total = sum(i * w for i, w in zip(inputs, weights)) + bias
    return 1 if total > 0 else 0

def network(a, b):
    one_or_more = neuron((a, b), (1, 1), -0.5)
    both = neuron((a, b), (1, 1), -1.5)
    return neuron((one_or_more, both), (1, -1), -0.5)

for a in (0, 1):
    for b in (0, 1):
        print(a, b, "->", network(a, b))
```

```output
0 0 -> 0
0 1 -> 1
1 0 -> 1
1 1 -> 0
```

A layer between the input and the answer is called a **hidden layer**. Its neurons make new facts out of the old ones, and the next layer decides with those. In a network for photos, the first layers find edges, later ones find corners and curves, and later still there may be something that reacts to an eye. **Deep** learning means many layers.

We chose these weights by hand again. With millions you can’t.

## How a network learns

A neuron that answers only 0 or 1 is hard to teach. Change a weight a little, and usually nothing happens at all; you can’t tell whether you’re getting warmer. So replace the hard `if` by a soft curve that slides from 0 to 1.

```python run
from math import exp

def soft(total):
    return 1 / (1 + exp(-total))

for total in (-6, -2, -0.5, 0, 0.5, 2, 6):
    answer = soft(total)
    print(f"{total:>5} {answer:.3f}", "#" * round(answer * 30))
```

```output
   -6 0.002
   -2 0.119 ####
 -0.5 0.378 ###########
    0 0.500 ###############
  0.5 0.622 ###################
    2 0.881 ##########################
    6 0.998 ##############################
```

This curve is the **sigmoid**. Now every small change of a weight changes the answer a little, the loss from the last chapter goes up or down a little, and you can walk downhill.

The program below has nine weights and starts with random ones. For each weight it asks: if I make you a tiny bit bigger, does the loss rise or fall? Then it takes a step.

```python run
import random
from math import exp
random.seed(1)

def soft(total):
    return 1 / (1 + exp(-total))

def network(a, b, w):
    h1 = soft(a * w[0] + b * w[1] + w[2])
    h2 = soft(a * w[3] + b * w[4] + w[5])
    return soft(h1 * w[6] + h2 * w[7] + w[8])

either = [(0, 0, 0), (0, 1, 1), (1, 0, 1), (1, 1, 0)]

def loss(w):
    return sum((network(a, b, w) - y) ** 2 for a, b, y in either) / 4

weights = [random.uniform(-2, 2) for _ in range(9)]
tiny = 0.00001
for number in range(4001):
    here = loss(weights)
    if number % 1000 == 0:
        print(f"step {number:>4} loss {here:.4f}")
    slopes = []
    for i in range(9):
        nudged = weights[:]
        nudged[i] += tiny
        slopes.append((loss(nudged) - here) / tiny)
    weights = [w - 5 * s for w, s in zip(weights, slopes)]

for a, b, wanted in either:
    print(a, b, "->", round(network(a, b, weights), 2), "want", wanted)
```

```output
step    0 loss 0.2918
step 1000 loss 0.0006
step 2000 loss 0.0003
step 3000 loss 0.0002
step 4000 loss 0.0001
0 0 -> 0.01 want 0
0 1 -> 0.99 want 1
1 0 -> 0.99 want 1
1 1 -> 0.01 want 0
```

It found its own way to do “one or the other”. The answers are close to 0 and 1 without ever being exactly that, because the curve never touches its ends.

Now change the seed to 2 and run it again. The loss stops at 0.125, and two of the four answers stay at 0.5 for ever. We tried the seeds 1 to 12, and seven of them got stuck like that. Training is a walk in fog: you can end up in a small hollow, far above the valley, where every direction leads up. A network with more hidden neurons has more ways out, and that’s one reason why people make them larger than the task seems to need.

### Backpropagation

Our program calculates the whole network once for every weight, for every step. With nine weights that’s fine. With a billion weights, one step would take a billion runs.

**Backpropagation** gets all the slopes from one run forward and one run back. It starts at the answer and asks each layer in turn: how much of this mistake came from you, and how much did you only pass on? The share is multiplied along the way, which is the chain rule from school mathematics. The result is the same as our nudging, give or take the last decimals. It became widely known through a paper by David Rumelhart, Geoffrey Hinton and Ronald Williams in 1986 ([source](https://www.nature.com/articles/323533a0), last checked 2026-12-30).

You’ll probably never write it yourself. PyTorch and its relatives do it for you, and they do it on a graphics chip, which can make thousands of these small multiplications at once.

## Reading a picture

A picture is a list of numbers, one for each dot. So one neuron with 15 inputs can look at a drawing of 3 by 5 dots. Let’s ask it whether the drawing is a 1 or a 7.

```python run
import random
random.seed(2)

ONE = "010110010010111"
SEVEN = "111001010010010"

def dirty(shape, dots):
    picture = [int(c) for c in shape]
    for place in random.sample(range(15), dots):
        picture[place] = 1 - picture[place]
    return picture

def is_seven(picture):
    total = sum(p * w for p, w in zip(picture, weights)) + bias
    return total > 0

weights, bias = [0] * 15, 0
for _ in range(300):
    seven = random.random() < 0.5
    picture = dirty(SEVEN if seven else ONE, 2)
    error = seven - is_seven(picture)
    weights = [w + error * p for w, p in zip(weights, picture)]
    bias += error

for dots in (0, 2, 4, 6):
    right = 0
    for _ in range(2000):
        seven = random.random() < 0.5
        picture = dirty(SEVEN if seven else ONE, dots)
        right += is_seven(picture) == seven
    print(f"{dots} wrong dots: {right / 2000:.0%} right")

for row in range(0, 15, 3):
    print(" ".join(f"{w:>3}" for w in weights[row:row + 3]))
```

```output
0 wrong dots: 100% right
2 wrong dots: 100% right
4 wrong dots: 97% right
6 wrong dots: 72% right
  3   0   3
 -3  -3   2
  0   1  -1
 -1   1   1
 -3   0  -3
```

The table at the end shows the 15 weights in the shape of the picture. You can read them. Numbers above zero sit where a seven has ink and a one doesn’t, numbers below zero where it’s the other way round, and small ones at the dots that both share or that don’t help. The knowledge of the network is in those numbers and nowhere else.

With 15 weights you can look and understand. With 60 million, as in the network that won the photo contest in 2012, you can’t, and that is a problem people are still working on.

## When to use one

Networks are at their best with pictures, sound and language, where you have a great many examples and can’t say what the features should be. For a table with twenty columns, simpler methods often do as well, train in seconds, and can explain themselves. Try those first.

They also need care. A network that sorts wolves from dogs may have learned that wolves stand in snow. Cover parts of a picture and see when the answer changes. That tells you what it was looking at.

### Practice

1. **Calculate.** A neuron has weights 2 and −3 and a bias of 1. What does it say for the inputs (1, 1), (1, 0) and (0, 1), if it answers yes above 0?
2. **Choose.** Find weights and a bias for a neuron with one input that answers *not*: 1 for 0, and 0 for 1.
3. **Predict.** Change the step of `5 * s` in the nine-weight network to `0.05 * s`. What will the loss be after 4,000 steps, compared with now?
4. **Change.** Teach the first learning neuron *or*: at least one input is 1. How many rounds does it need?
5. **Explain.** A colleague says: “We need a bigger network, it gets only 100 per cent on the training pictures and 70 per cent on new ones.” What do you answer?

## Answers

1. (1, 1) gives 2 − 3 + 1 = 0, which isn’t above 0, so no. (1, 0) gives 3, yes. (0, 1) gives −2, no.

2. A weight of −1 and a bias of 0.5. For 0 the total is 0.5, yes. For 1 it’s −0.5, no. Many other pairs work.

3. It will have moved much less, so the loss stays near where it began. The steps are a hundred times smaller. Small steps are safe, and slow.

4. It needs four rounds, counting the last one, in which it makes no mistakes.

```python run
def neuron(inputs, weights, bias):
    total = sum(i * w for i, w in zip(inputs, weights)) + bias
    return 1 if total > 0 else 0

weights, bias = [0, 0], 0
examples = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 1)]
for number in range(1, 20):
    mistakes = 0
    for inputs, wanted in examples:
        error = wanted - neuron(inputs, weights, bias)
        mistakes += abs(error)
        weights = [w + 0.5 * error * i for w, i in zip(weights, inputs)]
        bias += 0.5 * error
    print(number, mistakes, weights, bias)
    if mistakes == 0:
        break
```

```output
1 1 [0.0, 0.5] 0.5
2 2 [0.5, 0.5] 0.5
3 1 [0.5, 0.5] 0.0
4 0 [0.5, 0.5] 0.0
```

5. A bigger network would make it worse. Perfect on old pictures and poor on new ones is overfitting: it has learned the pictures by heart. More pictures help, or a smaller network, or stopping the training earlier.
