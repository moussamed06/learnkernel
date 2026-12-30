# Python

## Your first program

A tea stand sells tea for 2 and cake for 4. Someone buys three teas and a cake. You can work that out in your head. Let the computer do it anyway, because tomorrow the order will be longer.

```python run
print(3 * 2 + 4)
```

```output
10
```

That one line is a whole program. `print` shows something on the screen. The part between the brackets is what it shows, and `*` means multiply. Python worked out the sum first, then printed the answer.

### Get Python

Go to python.org, open Downloads, and install the version it offers. On Windows, that is the Python install manager, which then fetches Python itself. If it asks to change a setting such as PATH, say yes. (Last checked: 2026-12-30.)

Then open a terminal. On Windows it is called Terminal or PowerShell, and on a Mac it is called Terminal. Type this and press Enter:

```console
python3 --version
```

You should see the word Python and a number that starts with 3. On Windows the command is `python` or `py` instead. Use whichever one answers, everywhere this book says `python3`.

### Put it in a file

You could type programs straight into Python, but they would be gone when you close the window. A **file** keeps them. Install an editor made for code, such as Visual Studio Code. A word processor won’t do, because it adds formatting that Python can’t read.

Make a folder called `python-book`. In it, make a file called `stand.py` with these lines:

```python run
print("Tea stand")
print("Total:", 3 * 2 + 4)
```

```output
Tea stand
Total: 10
```

In the terminal, go to the folder with `cd`, then run the file:

```console
cd python-book
python3 stand.py
```

Python starts at the top of the file and does one line at a time. The text between quotes is shown exactly as you wrote it. The sum has no quotes, so Python calculates it. The comma lets you print two things on one line, and adds the space between them.

What would happen if the sum had quotes too?

```python run
print("Total:", "3 * 2 + 4")
```

```output
Total: 3 * 2 + 4
```

Quotes tell Python to leave the inside alone. It doesn’t matter that the text looks like a sum.

### When it goes wrong

You will forget a quote. Everyone does, for years.

```python run fail
print("Tea stand)
```

```output
  File "main.py", line 1
    print("Tea stand)
          ^
SyntaxError: unterminated string literal (detected at line 1)
```

Read an error from the bottom. The last line says what kind of mistake it was: a `SyntaxError`, which means Python could not read the line at all. The words after it say what is missing. A **string** is Python’s name for text, and this one was never closed. The top line gives the file and the line number, so you know where to look.

Python checks the whole file before it runs anything. One missing quote on line 40 stops line 1 from running too.

### Notes to yourself

Python ignores everything after a `#`. That is a **comment**, and it is there for people.

```python run
# Prices are for a small cup
print("Tea:", 2)
print("Cake:", 4)  # baked on Mondays
```

```output
Tea: 2
Cake: 4
```

Write a comment when the reason isn’t visible in the code. `# print the price` above a line that prints the price helps nobody.

### Practice

1. Before you run it, write down what this shows: `print("2 + 2 =", 2 + 2)`.
2. This program has two mistakes. Find them by reading, then run it to check.

   ```python
   Print("Tea stand")
   print("Open until", 6
   ```

3. Print the cost of five teas and two cakes, with the word `Cost:` in front.
4. Make a small sign with three lines: the name of a shop, its opening hours, and one price. Run it, change one thing, and run it again.

## Names, numbers and questions

The price of tea goes up to 2.50 on Monday. If your program says `2` in nine places, you have nine places to change, and you will miss one. Give the price a name and there is only one.

```python run
tea = 2.50
cake = 4

print("Three teas:", 3 * tea)
print("Tea and cake:", tea + cake)
```

```output
Three teas: 7.5
Tea and cake: 6.5
```

A name that holds a value is a **variable**. The `=` puts the value on the right into the name on the left, so read `tea = 2.50` as “tea becomes 2.50”. No quotes around `tea` when you use it, because you want what it holds and not the word.

Names can contain letters, digits and underscores, and can’t start with a digit. Python’s own words, such as `if`, are taken. Python programmers write them in small letters with underscores between the words: `cups_sold`, `price_per_cup`. Python would accept `x7` as well. The person who reads it in March won’t.

### Changing a value

A variable can get a new value at any time. The old one is gone.

```python run
cups = 40
print("In the morning:", cups)

cups = cups - 12
print("At noon:", cups)

cups -= 5
print("At closing:", cups)
```

```output
In the morning: 40
At noon: 28
At closing: 23
```

`cups = cups - 12` would be nonsense in a maths lesson. In Python the right side is worked out first, with the old value, and the result then goes into the name. `cups -= 5` is a shorter way to write the same kind of step. There is also `+=`, `*=` and `/=`.

### Two kinds of number

A whole number is an `int`, short for integer. A number with a decimal point is a `float`. You can mix them in a sum, and the answer is then a float.

```python run
print(7 + 2, 7 - 2, 7 * 2)
print(7 / 2)
print(7 // 2)
print(7 % 2)
print(7 ** 2)
```

```output
9 5 14
3.5
3
1
49
```

`/` divides and always gives a float. `//` divides and throws the remainder away, and `%` gives you that remainder. The pair is more useful than it looks. With 50 cups to a box, how many full boxes do 230 cups make, and how many are left over? `230 // 50` and `230 % 50`. The last line, `**`, is “to the power of”.

Floats have one habit you should meet early:

```python run
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
```

```output
0.30000000000000004
0.3
```

The computer stores floats in binary, and 0.1 has no exact binary form, in the same way that one third has no exact decimal form. The error is tiny, but it shows. For a bill, round at the end. For real bookkeeping, count in whole cents, where the problem can’t happen.

### Text with values in it

Commas in `print` always add a space, which looks wrong in front of a full stop. An **f-string** gives you control. Put an `f` before the first quote, and write names or sums between curly brackets.

```python run
item = "cake"
price = 4
count = 3

print(f"{count} x {item} comes to {count * price}.")
print(f"With the discount: {count * price * 0.9:.2f}")
```

```output
3 x cake comes to 12.
With the discount: 10.80
```

The `:.2f` after a value means “show two decimals”. It changes what is shown and leaves the number itself alone.

### Ask a question

`input` shows a question, waits until someone types a line and presses Enter, and hands you what they typed.

```python run in="Sara"
name = input("What is your name? ")
print(f"One tea for {name}!")
```

```output
What is your name? One tea for Sara!
```

On your screen you will see your own typing after the question mark. The page can’t show that, so it says under the program what was typed in this run.

Now ask for a number.

```python run fail in="3"
cups = input("How many cups? ")
print("To pay:", cups * 2.50)
```

```output
How many cups? Traceback (most recent call last):
  File "main.py", line 2, in <module>
    print("To pay:", cups * 2.50)
                     ~~~~~^~~~~~
TypeError: can't multiply sequence by non-int of type 'float'
```

This kind of report is a **traceback**. The bottom line names the problem: a `TypeError`, a value of the wrong type for this work. `input` always gives you a string. The person typed 3, but Python holds the text `"3"`, and you can’t multiply text by 2.50.

Turn it into a number first, with `int` for whole numbers or `float` for the rest:

```python run in="3"
cups = int(input("How many cups? "))
print(f"To pay: {cups * 2.50:.2f}")
```

```output
How many cups? To pay: 7.50
```

Read that first line from the inside out. `input` runs first, and its answer goes straight into `int`. If somebody types `three`, the program stops with a `ValueError`. The chapter on errors shows how to ask again.

### A name that isn’t there

```python run fail
price = 2.50
print(prise)
```

```output
Traceback (most recent call last):
  File "main.py", line 2, in <module>
    print(prise)
          ^^^^^
NameError: name 'prise' is not defined. Did you mean: 'price'?
```

A `NameError` nearly always means a typing mistake, or a line that uses a name before the line that creates it. Python even guesses what you meant. It is right more often than is comfortable.

### Practice

1. What does this print? Decide first, then run it.

   ```python
   a = 5
   b = a
   a = 8
   print(a, b)
   ```

2. A box holds 50 cups. Write a program that asks how many cups you need and prints the full boxes and the loose cups.
3. This should print `Total: 7`. It prints something else. Why, and how do you repair it?

   ```python run in="3|4"
   first = input("First: ")
   second = input("Second: ")
   print("Total:", first + second)
   ```

   ```output
   First: Second: Total: 34
   ```

4. Three friends share a bill of 20. Print what each pays, with two decimals. Then multiply that rounded amount by three. What went missing?
5. Write a program that asks for a temperature in Celsius and prints it in Fahrenheit. Multiply by 9, divide by 5, add 32.

## Making choices

The stand gives a free biscuit with every order of 10 or more. So far your programs do every line, every time. This one has to look at the total first.

```python run in="12.5"
total = float(input("Total? "))

if total >= 10:
    print("Add a free biscuit.")

print("Thank you!")
```

```output
Total? Add a free biscuit.
Thank you!
```

`if` is followed by a question with the answer yes or no, then a colon. The line under it is pushed four spaces to the right. That space is called **indentation**, and in Python it has meaning: the indented lines belong to the `if`, and run only when the answer is yes. `print("Thank you!")` is back at the edge, so it runs for everyone.

Your editor puts in the four spaces when you press Tab. If you forget them, Python stops and says that it *expected an indented block*. Put spaces where none belong, and it complains about the opposite:

```python run fail
total = 12
print("Total:", total)
    print("Thank you!")
```

```output
  File "main.py", line 3
    print("Thank you!")
IndentationError: unexpected indent
```

The first `print` was fine and still didn’t run, for the same reason as the missing quote in the first chapter.

### Yes or no

The question between `if` and the colon is worked out like a sum. The result is `True` or `False`, and you can print it or keep it in a variable.

```python run
total = 12
print(total > 10)
print(total == 10)
print(total != 10)

big_order = total >= 10
print(big_order)
```

```output
True
False
True
True
```

Two equals signs compare. One equals sign stores. `!=` means “is not equal to”, and `<=` and `>=` include the number itself. `True` and `False` are called **booleans**, and they need their capital letters.

### Otherwise

```python run in="17"
hour = int(input("What hour is it? "))

if hour < 9:
    print("Closed. We open at 9.")
elif hour < 12:
    print("Good morning!")
elif hour < 18:
    print("Good afternoon!")
else:
    print("Closed. See you tomorrow.")
```

```output
What hour is it? Good afternoon!
```

`elif` is short for “else if”. Python goes down the list and takes the first branch where the answer is yes. The rest are skipped, even if they would be true as well. At 17 only the third question gets a yes, and `else` catches whatever is left.

That is why the order matters. Put `hour < 18` at the top, and at 8 in the morning the program says good afternoon.

### More than one condition

```python run
day = "Sunday"
hour = 11

if day == "Sunday" or day == "Monday":
    print("Closed all day")

if day != "Sunday" and 9 <= hour < 18:
    print("Open")

raining = True
if not raining:
    print("Put the chairs outside")
```

```output
Closed all day
```

With `and`, both sides must be true. With `or`, one is enough. `not` turns the answer around. The middle example also shows that Python lets you write `9 <= hour < 18` the way you would on paper. Many languages don’t.

Here is a mistake that everyone makes once:

```python run
day = "Friday"
if day == "Sunday" or "Monday":
    print("Closed all day")
```

```output
Closed all day
```

Closed on a Friday? Python reads this as two separate questions: is the day Sunday, or is `"Monday"`? The second is a piece of text on its own, and Python counts any text that isn’t empty as a yes. Say it in full, `day == "Sunday" or day == "Monday"`, or use the shorter `day in ("Sunday", "Monday")`.

### Empty counts as no

That same rule is useful when you mean it. Zero, `None` and anything empty, such as a text or a list, count as `False` in an `if`. Nearly everything else counts as `True`.

```python run in=""
name = input("Name for the cup? ")

if name:
    print(f"Tea for {name}")
else:
    print("Tea for the person in the hat")
```

```output
Name for the cup? Tea for the person in the hat
```

This run got only the Enter key, so `name` was an empty string.

### A choice inside a line

When both branches give the same variable a value, there is a one-line form:

```python run
cups = 1
word = "cup" if cups == 1 else "cups"
print(f"{cups} {word}")
```

```output
1 cup
```

Use it for small things like this one. If it doesn’t fit on a line, write the long version.

### A list of cases

For one value with many possible answers, `match` can be clearer than a tall pile of `elif`:

```python run in="large"
size = input("Size? ")

match size:
    case "small" | "s":
        price = 2.00
    case "medium" | "m":
        price = 2.50
    case "large" | "l":
        price = 3.00
    case _:
        price = None

if price is None:
    print("We have small, medium and large.")
else:
    print(f"{price:.2f}, please.")
```

```output
Size? 3.00, please.
```

The `|` means “or”, and `case _` catches everything else. `None` is Python’s word for “no value here”. Ask about it with `is None`, not with `==`. `match` came in Python 3.10, so you’ll meet plenty of code without it.

### Practice

1. What does this print for `age = 12`? And for `age = 70`?

   ```python
   if age < 18:
       print("Child price")
   if age < 65:
       print("Normal price")
   else:
       print("Senior price")
   ```

2. Repair the program in exercise 1, so that everyone gets one price.
3. Ask for a year and say whether it is a leap year. A leap year can be divided by 4. A year that ends in 00 must also be divisible by 400.
4. The stand gives 10% off above 20, and a card holder always gets at least 5%. Ask for the total and for the card (`y` or `n`), and print what to pay.
5. A friend wrote `if answer == "yes" or "y":` and says her program always continues, whatever people type. Explain it to her in two sentences.

## Doing things again

Saturday was busy. You have the number of cups for each hour, and you want the total.

```python run
cups = 0
for sold in [4, 9, 15, 11, 6]:
    cups = cups + sold
    print(f"Sold {sold}, so far {cups}")

print("Total:", cups)
```

```output
Sold 4, so far 4
Sold 9, so far 13
Sold 15, so far 28
Sold 11, so far 39
Sold 6, so far 45
Total: 45
```

A `for` loop takes the values one by one. Each time round, the next value goes into the name `sold`, and the indented lines run. When the values are finished, Python goes on with the first line at the edge.

Follow the variable `cups`. It starts at 0 *before* the loop. If that line were inside, every round would begin at 0 again, and the total would be 6. Loops that collect something always have this shape: start with nothing, add a bit each round, use the result at the end.

### Count with range

```python run
for number in range(1, 6):
    print(number, "cups cost", number * 2.5)
```

```output
1 cups cost 2.5
2 cups cost 5.0
3 cups cost 7.5
4 cups cost 10.0
5 cups cost 12.5
```

`range(1, 6)` gives 1, 2, 3, 4, 5. The end is not included, which feels odd for a week and then stops bothering you. `range(5)` starts at 0 and gives five numbers, 0 to 4. A third number sets the step: `range(0, 60, 15)` gives 0, 15, 30, 45, and `range(5, 0, -1)` counts down.

If you only want to repeat something and don’t need the number, call it `_`. That tells the reader it isn’t used.

```python run
for _ in range(3):
    print("Fresh tea!")
```

```output
Fresh tea!
Fresh tea!
Fresh tea!
```

### Loops over text

A string is a row of characters, so you can loop over it as well.

```python run
word = "banana"
count = 0
for letter in word:
    if letter == "a":
        count += 1
print(f"{word} has {count} times the letter a")
```

```output
banana has 3 times the letter a
```

There is an `if` inside a `for` here. Each level goes four more spaces to the right, and the shape of the program on the page shows you what belongs to what.

### While you don’t know how often

`for` is for a row of things that you already have. `while` keeps going as long as its question gets a yes.

```python run
litres = 5.0
cups = 0

while litres >= 0.25:
    litres -= 0.25
    cups += 1

print(f"{cups} cups, {litres} litres left")
```

```output
20 cups, 0.0 litres left
```

Something inside the loop must change the answer. If you forget `litres -= 0.25`, the pot never gets empty and the program never stops. When that happens, press Ctrl and C together in the terminal. It interrupts the program, and you’ll see `KeyboardInterrupt` at the bottom of the traceback.

### Leave early, or skip one

```python run in="4|x|2.5|-1|stop"
total = 0

while True:
    line = input("Price, or stop: ")
    if line == "stop":
        break
    if line == "x":
        print("Cancelled.")
        continue
    price = float(line)
    if price < 0:
        print("A price can't be negative.")
        continue
    total += price

print(f"Total: {total:.2f}")
```

```output
Price, or stop: Price, or stop: Cancelled.
Price, or stop: Price, or stop: A price can't be negative.
Price, or stop: Total: 6.50
```

`while True` would run for ever, and `break` is the way out. It leaves the loop at once. `continue` skips the rest of this round and starts the next one. This pattern, a loop that asks until somebody says stop, will be in half the small programs you write.

The questions run together on this page because the typing isn’t in the output. In your terminal, each one is on its own line.

### A loop in a loop

```python run
for size in ["small", "large"]:
    for drink in ["tea", "coffee", "cocoa"]:
        print(size, drink)
```

```output
small tea
small coffee
small cocoa
large tea
large coffee
large cocoa
```

The inner loop finishes completely for each round of the outer one. Two sizes and three drinks make six lines. Keep an eye on that multiplication. Two loops of a thousand each make a million rounds.

### Watch it work

When a loop gives the wrong answer, don’t stare at it. Make it talk. This one should find the busiest hour:

```python run
best = 0
hour = 9
for sold in [4, 9, 15, 11, 6]:
    if sold > best:
        best = sold
        hour += 1
    print(f"DEBUG {sold=} {best=} {hour=}")

print(f"Busiest hour: {hour}")
```

```output
DEBUG sold=4 best=4 hour=10
DEBUG sold=9 best=9 hour=11
DEBUG sold=15 best=15 hour=12
DEBUG sold=11 best=15 hour=12
DEBUG sold=6 best=15 hour=12
Busiest hour: 12
```

`{sold=}` inside an f-string prints the name and the value together. It was made for this. Now read down the `hour` column. It should go up in every round, but it stops after the third. The line `hour += 1` is indented too far, so it runs only when there is a new best. It also has two jobs, “the hour now” and “the best hour”, and those need two names.

```python run
best = 0
best_hour = None
hour = 9
for sold in [4, 9, 15, 11, 6]:
    if sold > best:
        best = sold
        best_hour = hour
    hour += 1

print(f"Busiest hour: {best_hour}, with {best} cups")
```

```output
Busiest hour: 11, with 15 cups
```

Take the `DEBUG` lines out when you are finished. The word in capitals helps you find them.

### Practice

1. How many lines does this print, and what is the last one?

   ```python
   for a in range(3):
       for b in range(a):
           print(a, b)
   ```

2. Print the seven times table, from `1 x 7 = 7` to `10 x 7 = 70`.
3. You save 15 a week for a bicycle that costs 200. Use `while` to find out how many weeks it takes, and how much is left over.
4. This should add the numbers from 1 to 10. It prints 45. Find the mistake.

   ```python run
   total = 0
   for n in range(1, 10):
       total += n
   print(total)
   ```

   ```output
   45
   ```

5. Write a guessing game. The secret number is 37. Ask until the guess is right, say “Higher” or “Lower” each time, and count the guesses.
6. Print a triangle of five lines with stars: one star on the first line, five on the last. `"*" * 3` gives `***`.

## Lists

Orders come in faster than you can pour. You need to remember them in the order they arrived, take the oldest one off when it’s served, and see how many are waiting.

```python run
orders = ["tea", "cake", "tea"]
orders.append("cocoa")
print(orders)

served = orders.pop(0)
print("Served:", served)
print("Waiting:", len(orders))
```

```output
['tea', 'cake', 'tea', 'cocoa']
Served: tea
Waiting: 3
```

A **list** keeps values in order, between square brackets. `append` adds one at the end. `pop(0)` takes out the first and hands it to you, and `len` tells you how many there are. A list can hold numbers, text, other lists, or a mixture.

The dot in `orders.append` means that `append` belongs to the list. Functions that belong to a value are called **methods**. `print` and `len` stand on their own, so they come first and take the value between their brackets.

### Take one out by number

```python run
menu = ["tea", "coffee", "cocoa", "cake", "biscuit"]
print(menu[0])
print(menu[-1])
print(menu[1:3])
print(menu[:2], menu[3:])

menu[1] = "espresso"
print(menu)
```

```output
tea
biscuit
['coffee', 'cocoa']
['tea', 'coffee'] ['cake', 'biscuit']
['tea', 'espresso', 'cocoa', 'cake', 'biscuit']
```

Counting starts at 0, so `menu[0]` is the first item. Negative numbers count from the end. `menu[1:3]` is a **slice**: from number 1 up to, but not including, number 3. It is the same rule as `range`. Leave out a side and the slice runs to that end of the list.

Ask for something that isn’t there and you get this:

```python run fail
menu = ["tea", "coffee", "cocoa"]
print(menu[3])
```

```output
Traceback (most recent call last):
  File "main.py", line 2, in <module>
    print(menu[3])
          ~~~~^^^
IndexError: list index out of range
```

There are three items, with the numbers 0, 1 and 2. If you want the last one, write `menu[-1]` and stop counting.

### Search and change

```python run
menu = ["tea", "coffee", "cocoa", "tea"]
print("cocoa" in menu, "juice" in menu)
print(menu.index("cocoa"), menu.count("tea"))

menu.insert(1, "water")
menu.remove("tea")
print(menu)
```

```output
True False
2 2
['water', 'coffee', 'cocoa', 'tea']
```

`remove` takes out the first match and leaves the second `tea` where it was. If there is no match, it stops with a `ValueError`, so ask with `in` first when you aren’t sure.

### Put things in order

```python run
cups = [4, 9, 15, 11, 6]
print(sorted(cups))
print(sorted(cups, reverse=True))
print(cups)

cups.sort()
print(cups)
print(min(cups), max(cups), sum(cups))
```

```output
[4, 6, 9, 11, 15]
[15, 11, 9, 6, 4]
[4, 9, 15, 11, 6]
[4, 6, 9, 11, 15]
4 15 45
```

`sorted` makes a new list and leaves the old one alone. `cups.sort()` changes the list itself and hands back `None`. That leads to a famous mistake: after `cups = cups.sort()`, your list is gone and `cups` holds `None`.

### Loop with a number, loop over two

When you need the position too, `enumerate` counts for you. When two lists belong together, `zip` walks through both at once.

```python run
drinks = ["tea", "coffee", "cocoa"]
prices = [2.5, 3, 3.5]

for number, drink in enumerate(drinks, start=1):
    print(f"{number}. {drink}")

for drink, price in zip(drinks, prices):
    print(f"{drink:<8}{price:>6.2f}")
```

```output
1. tea
2. coffee
3. cocoa
tea       2.50
coffee    3.00
cocoa     3.50
```

`<8` in the f-string means “at the left of a space 8 wide”, and `>6.2f` puts the number at the right of 6, with two decimals. That’s how you get straight columns.

`zip` stops at the end of the shorter list and says nothing about it. If a price were missing, the cocoa would vanish from the menu. Write `zip(drinks, prices, strict=True)` and Python complains when the lengths differ.

### Two names, one list

What does this print?

```python run
monday = ["tea", "cake"]
tuesday = monday
tuesday.append("soup")
print(monday)
```

```output
['tea', 'cake', 'soup']
```

There is only one list. `tuesday = monday` gives it a second name, and a change through one name shows up under the other. This didn’t happen with numbers, because you can’t change a number in place. You can only put another one under the name.

When you want a second list, ask for a copy:

```python run
monday = ["tea", "cake"]
tuesday = monday.copy()
tuesday.append("soup")
print(monday)
print(tuesday)
```

```output
['tea', 'cake']
['tea', 'cake', 'soup']
```

### Don’t change a list while you walk through it

```python run
orders = ["tea", "old tea", "old cake", "soup"]
for order in orders:
    if order.startswith("old"):
        orders.remove(order)
print(orders)
```

```output
['tea', 'old cake', 'soup']
```

The old cake survived. The loop was at position 1 when it removed the old tea. Everything moved up one place, the old cake slid into position 1, and the loop went on to position 2. Build a new list with the things you want to keep instead. You’ll see the short way to do that in the chapter on comprehensions.

### Tuples

A **tuple** is a row of values that can’t change. You make one with commas, mostly inside round brackets. Use it for a few things that belong together, where each place has its own meaning.

```python run
order = ("Sara", "tea", 2)
name, drink, count = order
print(f"{count} {drink} for {name}")

orders = [("Sara", "tea", 2), ("Omar", "cake", 1)]
for name, drink, count in orders:
    print(name, "ordered", drink)

left, right = "salt", "sugar"
left, right = right, left
print(left, right)
```

```output
2 tea for Sara
Sara ordered tea
Omar ordered cake
sugar salt
```

Taking a tuple apart into names is called **unpacking**. The last lines use it to swap two variables, which in many other languages takes a third one to hold the value for a moment.

### Practice

1. What is in `b` after `a = [3, 1, 2]` and `b = a.sort()`? What is in `a`?
2. Ask for shopping items until someone presses Enter on an empty line. Print the list in alphabetical order, numbered from 1.
3. Print the second-highest number in `[4, 9, 15, 11, 6]`.
4. This should print the average. Repair it.

   ```python
   cups = [4, 9, 15, 11, 6]
   average = sum(cups) / 4
   print(average)
   ```

5. You have `names = ["Sara", "Omar", "Lina"]` and `paid = [True, False, True]`. Print the names of the people who haven’t paid.
6. Remove the double entries from `["tea", "cake", "tea", "soup", "cake"]`, and keep the order.

## Functions

The discount rule is in three places in your program now: at the counter, on the bill, and in the weekly report. On Friday the rule changes, and you repair two of them.

A **function** gives a piece of work a name, so that it lives in one place.

```python run
def price_to_pay(total):
    if total > 20:
        return total * 0.9
    return total

print(price_to_pay(30))
print(price_to_pay(12))
```

```output
27.0
12
```

`def` makes the function. Nothing inside it runs yet. It runs when you **call** it, by writing its name with brackets. The value you put between the brackets arrives in `total`, and `return` sends the answer back to the place of the call. `return` also ends the function. That is why the last line needs no `else`: with a total of 30, Python never gets there.

You have been calling functions since page one. `print`, `len` and `input` work in exactly this way, except that somebody else wrote them.

### Print is not return

```python run
def double(n):
    print(n * 2)

answer = double(4)
print("The answer is", answer)
```

```output
8
The answer is None
```

The 8 appeared on the screen, but the program got nothing. A function without `return` gives back `None`. Let functions calculate and return, and do the printing in one place outside. A result you have can still be printed, saved or added up. A result you printed is gone.

### More than one value in, and defaults

```python run
def label(drink, size="small", sugar=False):
    text = f"{size} {drink}"
    if sugar:
        text += " with sugar"
    return text

print(label("tea"))
print(label("tea", "large"))
print(label("coffee", sugar=True))
```

```output
small tea
large tea
small coffee with sugar
```

`size` and `sugar` have **default values**, so you may leave them out. In the last call, `sugar=True` names the one it is for and skips `size`. Use names when a call would otherwise be a riddle. `label("tea", "large", True)` works, but nobody knows what is true.

### What happens inside stays inside

```python run fail
def bill(cups):
    subtotal = cups * 2.5
    return subtotal

print(bill(4))
print(subtotal)
```

```output
10.0
Traceback (most recent call last):
  File "main.py", line 6, in <module>
    print(subtotal)
          ^^^^^^^^
NameError: name 'subtotal' is not defined
```

`subtotal` exists only while the function runs. This is a good thing. You can call a variable `total` in twenty functions and they’ll never get in each other’s way. The place where a name can be used is called its **scope**.

A function can read names from outside. It should seldom depend on them. If it needs a value, pass it in. Then you can see in the call what the answer depends on.

### The default that remembers

This is the best-known trap in Python. AI tools still write it, because so much old code has it.

```python run
def add_order(item, orders=[]):
    orders.append(item)
    return orders

print(add_order("tea"))
print(add_order("cake"))
```

```output
['tea']
['tea', 'cake']
```

The second call should give a list with only cake. But the default is made once, when Python reads the `def` line, and every call shares that one list. Use `None` as the default and make the list inside:

```python run
def add_order(item, orders=None):
    if orders is None:
        orders = []
    orders.append(item)
    return orders

print(add_order("tea"))
print(add_order("cake"))
```

```output
['tea']
['cake']
```

Numbers, text and `None` are safe as defaults, since they can’t change. Lists, dictionaries and sets aren’t.

### Say what it does

A text on the first line of a function is its **docstring**. Editors show it when you point at the name, and `help` prints it.

```python run
def split_bill(total, people):
    """Return what each person pays, in cents, rounded up."""
    return -(-total // people)

help(split_bill)
print(split_bill(2000, 3))
```

```output
Help on function split_bill in module __main__:

split_bill(total, people)
    Return what each person pays, in cents, rounded up.

667
```

The minus signs are a small trick, and exactly the kind of line that needs a comment. `//` always rounds down. Turn the number negative, round down, turn it back, and you’ve rounded up.

### Any number of values

```python run
def total(*prices, discount=0):
    return sum(prices) * (1 - discount)

print(total(2.5, 4))
print(total(2.5, 4, 3, 3, discount=0.1))
```

```output
6.5
11.25
```

A star collects all the loose values into a tuple. Two stars, usually written `**options`, collect the named ones into a dictionary, which is two chapters away. You’ll read these more often than you write them.

### Build it: a quiz that keeps score

You have enough for a real program. A quiz asks questions, checks answers, and reports a score. Start with the smallest piece that can be right or wrong, checking one answer. People type spaces and capitals, so clean both sides first.

```python run
def is_right(given, correct):
    return given.strip().lower() == correct.lower()

print(is_right("  paris ", "Paris"))
print(is_right("Lyon", "Paris"))
```

```output
True
False
```

`strip` takes the spaces off both ends and `lower` makes the letters small. Test this piece before you go on, as here, with one answer that should pass and one that shouldn’t.

Now the questions. Each is a tuple with the question and its answer, and all of them go in a list. To add a question you add a line, and no other code changes.

```python run in="paris|7|H2O"
QUESTIONS = [
    ("What is the capital of France?", "Paris"),
    ("How many legs does a spider have?", "8"),
    ("What is the chemical formula for water?", "H2O"),
]

def is_right(given, correct):
    return given.strip().lower() == correct.lower()

def ask(question, correct):
    """Ask one question. Return 1 point or 0."""
    given = input(f"{question} ")
    if is_right(given, correct):
        print("Right!")
        return 1
    print(f"No, it is {correct}.")
    return 0

def play(questions):
    score = 0
    for question, correct in questions:
        score += ask(question, correct)
    return score

score = play(QUESTIONS)
print(f"You scored {score} out of {len(QUESTIONS)}.")
```

```output
What is the capital of France? Right!
How many legs does a spider have? No, it is 8.
What is the chemical formula for water? Right!
You scored 2 out of 3.
```

Read the last two lines first. They tell you the whole story, and each function below that tells one part of it. The capital letters in `QUESTIONS` mean “this doesn’t change while the program runs”. Python doesn’t enforce it. It’s a promise to other people.

### Practice

1. What does this print, and why isn’t it 11?

   ```python
   def add_one(n):
       n = n + 1

   x = 10
   add_one(x)
   print(x)
   ```

2. Write `is_even(n)` that returns `True` or `False`. It can be done in one line.
3. Write `longest(words)` that returns the longest word in a list. What should it do with an empty list? Decide, and write it in the docstring.
4. Give the quiz two tries for each question.
5. Let the quiz ask the wrong ones again at the end. Change `play` so that it returns the questions that were missed.
6. This function is meant to say whether a list contains a negative number. It gives the wrong answer for `[3, -1]`. Find out why.

   ```python
   def has_negative(numbers):
       for n in numbers:
           if n < 0:
               return True
           else:
               return False
   ```

## Text

People wrote their names on a sheet for the tea stand’s birthday party. Somebody typed the sheet in, and it looks like this:

```python run
raw = "  sara JONES;omar   Haddad ; LINA berg  "

for part in raw.split(";"):
    words = part.split()
    name = " ".join(words).title()
    print(repr(name))
```

```output
'Sara Jones'
'Omar Haddad'
'Lina Berg'
```

`split(";")` cuts a string at every semicolon and gives you a list. With nothing between the brackets, `split()` cuts at any amount of white space and drops the empty pieces, which deals with the double spaces. `join` is the way back: the string in front is the glue between the pieces. `title` gives every word a capital.

It isn’t perfect. `title` turns `McDonald` into `Mcdonald`. Names are harder than they look, and the safest program is the one that leaves a name as the person wrote it.

### Strings don’t change

```python run
word = "tea"
word.upper()
print(word)

word = word.upper()
print(word)
```

```output
tea
TEA
```

No method changes a string. Each one gives you a new string, and if you don’t store it, it’s lost. The first line that calls `upper` does its work for nobody.

The methods you’ll use most:

| Method | What it gives you |
| --- | --- |
| `s.strip()` | without white space at both ends |
| `s.lower()`, `s.upper()` | in small letters, in capitals |
| `s.replace("a", "b")` | every `a` replaced |
| `s.split(",")` | a list of pieces |
| `",".join(parts)` | the pieces glued together |
| `s.startswith("x")` | `True` or `False` |
| `s.find("x")` | the position, or -1 |
| `s.isdigit()` | `True` if it’s all digits |

### Pieces of a string

Numbers and slices work as they do for lists.

```python run
code = "LK-2026-0042"
print(code[:2], code[3:7], code[-4:])
print(code[::-1])

prefix, year, number = code.split("-")
print(prefix, year, int(number))
```

```output
LK 2026 0042
2400-6202-KL
LK 2026 42
```

`[::-1]` walks backwards. Everybody uses it to find words that read the same both ways, and hardly ever for anything else. When a text has a separator, split it. Counting characters breaks on the day that the number gets a fifth digit.

### Quotes, new lines and long text

```python run
print("It's six o'clock")
print('She said "two teas"')
print("One\nTwo\tThree")
print(r"C:\new\table")

sign = """Tea stand
Open 9 to 18
Closed on Sunday"""
print(sign)
print(len(sign.splitlines()), "lines")
```

```output
It's six o'clock
She said "two teas"
One
Two	Three
C:\new\table
Tea stand
Open 9 to 18
Closed on Sunday
3 lines
```

The backslash starts a special character: `\n` is a new line and `\t` a tab. An `r` before the quotes switches that off, which you want for Windows folders. Three quotes let the text run over several lines.

### Make columns

What follows the colon in an f-string is a small language of its own.

```python run
rows = [("Tea", 128, 320.0), ("Cake", 41, 164.0), ("Soup", 7, 24.5)]

print(f"{'Item':<8}{'Sold':>6}{'Money':>10}")
print("-" * 24)
for item, sold, money in rows:
    print(f"{item:<8}{sold:>6}{money:>10.2f}")

print(f"{1234567.891:,.1f}")
print(f"{0.256:.0%}")
print(f"{7:03}")
```

```output
Item      Sold     Money
------------------------
Tea        128    320.00
Cake        41    164.00
Soup         7     24.50
1,234,567.9
26%
007
```

| After the colon | Meaning |
| --- | --- |
| `<8` `>8` `^8` | left, right or centre in 8 places |
| `.2f` | two decimals |
| `,` | commas between the thousands |
| `.0%` | as a percentage, no decimals |
| `03` | fill up with zeros to 3 places |

### More letters than A to Z

A Python string can hold any script, and emoji too. `len` counts code points, which are usually characters.

```python run
for word in ["tea", "thé", "شاي", "茶"]:
    print(len(word), len(word.encode("utf-8")), word)
```

```output
3 3 tea
3 4 thé
3 6 شاي
1 3 茶
```

Files and networks carry bytes, not characters. An **encoding** is the rule for turning one into the other, and `encode` applies it. In UTF-8, plain English letters take one byte each and other characters take two to four. You’ll meet this again with files, and there the advice is short: always say `utf-8`.

When you see `thÃ©` somewhere, text was written with one encoding and read with another:

```python run
print("thé".encode("utf-8").decode("latin-1"))
```

```output
thÃ©
```

### Build it: count the words

How often does each word appear? First get clean words, then count them. The counting needs two lists here. The next chapter does it with one dictionary, and you’ll be glad.

```python run
text = """The tea was hot. The cake was not.
"Is the tea free?" asked the man in the hat."""

words = []
for word in text.lower().split():
    words.append(word.strip('.,?!"'))

seen = []
for word in words:
    if word not in seen:
        seen.append(word)
        if words.count(word) > 1:
            print(word, words.count(word))
```

```output
the 5
tea 2
was 2
```

`strip` with an argument removes any of those characters from both ends, and leaves the middle alone. So `"hat."` becomes `hat`, and `don't` would keep its apostrophe.

### Practice

1. What does `"tea,,cake".split(",")` give? And `"tea  cake".split()`? Say it before you try.
2. Write `is_palindrome(text)`. It should say yes to `Never odd or even`.
3. Hide a card number: turn `1234567812345678` into `************5678`. It should work for any length above four.
4. Turn `total_cups_sold` into `totalCupsSold`.
5. Someone wants to check that a phone number has only digits and wrote `if phone.isdigit`. The test always says yes. What’s missing?
6. Print a receipt for `[("Tea", 2, 2.5), ("Cake", 1, 4)]` with the name, the count and the amount in straight columns, and a total under the amounts.

## Dictionaries and sets

What does a cocoa cost? With two lists, you’d find the position of cocoa in one and look in the same place in the other. A **dictionary** holds the pair together.

```python run
prices = {"tea": 2.5, "cocoa": 3.5, "cake": 4}

print(prices["cocoa"])
prices["soup"] = 5
prices["tea"] = 2.75
del prices["cake"]
print(prices)
print(len(prices), "soup" in prices)
```

```output
3.5
{'tea': 2.75, 'cocoa': 3.5, 'soup': 5}
3 True
```

Before each colon is a **key**, and after it is the **value**. You ask by key and get the value. Giving a value to a key that exists replaces it, and a new key is added. Keys are unique. Most are strings or numbers, but anything that can’t change will do, so a tuple can be a key and a list can’t.

### When the key isn’t there

```python run fail
prices = {"tea": 2.5, "cocoa": 3.5}
print(prices["juice"])
```

```output
Traceback (most recent call last):
  File "main.py", line 2, in <module>
    print(prices["juice"])
          ~~~~~~^^^^^^^^^
KeyError: 'juice'
```

A `KeyError` shows the key that was missing. When a missing key is normal, use `get`, which returns `None` or whatever you give it as the second value.

```python run
prices = {"tea": 2.5, "cocoa": 3.5}
print(prices.get("juice"))
print(prices.get("juice", 0))
```

```output
None
0
```

Choose with care. `get` with a default is right when “not there” has a sensible meaning, such as a count of zero. For a price, 0 is a dangerous answer. The stand would give away free juice, and no error would ever tell you.

### Walk through it

```python run
prices = {"tea": 2.5, "cocoa": 3.5, "cake": 4}

for name in prices:
    print(name)

for name, price in prices.items():
    print(f"{name:<8}{price:>5.2f}")

print(max(prices.values()))
```

```output
tea
cocoa
cake
tea      2.50
cocoa    3.50
cake     4.00
4
```

A loop over a dictionary gives you the keys, in the order in which they were added. `items()` gives pairs, `values()` only the values.

### Count things

The word counter from the last chapter looked through the whole list again for every word. With a dictionary, once is enough.

```python run
orders = ["tea", "cake", "tea", "soup", "tea", "cake"]

counts = {}
for item in orders:
    counts[item] = counts.get(item, 0) + 1
print(counts)
```

```output
{'tea': 3, 'cake': 2, 'soup': 1}
```

The first time a word comes by, `get` says 0 and the line stores 1. After that it adds. Because everybody needs this, Python has it ready in a module, a file of code you can borrow with `import`:

```python run
from collections import Counter

orders = ["tea", "cake", "tea", "soup", "tea", "cake"]
counts = Counter(orders)
print(counts.most_common(2))
print(counts["juice"])
```

```output
[('tea', 3), ('cake', 2)]
0
```

A `Counter` is a dictionary that answers 0 for a key it has never seen.

### Group things

Who ordered what? Now each value is a list.

```python run
orders = [("Sara", "tea"), ("Omar", "cake"), ("Sara", "soup")]

by_person = {}
for person, item in orders:
    by_person.setdefault(person, []).append(item)

for person, items in by_person.items():
    print(person, "->", ", ".join(items))
```

```output
Sara -> tea, soup
Omar -> cake
```

`setdefault` looks up the key. If it’s missing, it stores the empty list first. Either way you get the list back, and `append` adds to it. `defaultdict(list)` from `collections` does the same thing with less writing, and you will see both.

### Dictionaries inside dictionaries

Data from the web nearly always looks like this: dictionaries and lists inside each other.

```python run
stand = {
    "name": "Corner tea",
    "open": {"from": 9, "to": 18},
    "menu": [
        {"item": "tea", "price": 2.5, "tags": ["hot", "vegan"]},
        {"item": "cake", "price": 4, "tags": ["sweet"]},
    ],
}

print(stand["open"]["to"])
print(stand["menu"][0]["tags"][1])
for entry in stand["menu"]:
    if "vegan" in entry["tags"]:
        print(entry["item"])
```

```output
18
vegan
tea
```

Read a long lookup from left to right, one step at a time. `stand["menu"]` is a list, `[0]` its first entry, `["tags"]` the list inside, `[1]` the second tag. If you lose your way, print the part you have so far. The `pprint` function from the module with the same name prints big structures over several lines.

### Put two together

```python run
defaults = {"size": "small", "sugar": 0, "milk": False}
order = {"sugar": 2}

final = defaults | order
print(final)
```

```output
{'size': 'small', 'sugar': 2, 'milk': False}
```

`|` makes a new dictionary with the pairs from both. If a key is in both, the right one wins, so put the defaults on the left.

### Sets

A **set** is a bag of values without order and without doubles. It answers two questions very quickly: is this in it, and what do these groups share?

```python run
saturday = {"Sara", "Omar", "Lina"}
sunday = {"Omar", "Noor"}

print("Both days:", saturday & sunday)
print("Only Saturday:", sorted(saturday - sunday))
print("At least once:", len(saturday | sunday))

sunday.add("Omar")
print(len(sunday))
```

```output
Both days: {'Omar'}
Only Saturday: ['Lina', 'Sara']
At least once: 4
2
```

The set prints in no particular order, and the order can differ from one run to the next. That’s why the example sorts it before printing. Careful with the empty one: `{}` is an empty dictionary, and an empty set is `set()`.

### Practice

1. What does this print?

   ```python
   d = {"a": 1, "b": 2, "a": 3}
   print(len(d), d["a"])
   ```

2. Turn `prices = {"tea": 2.5, "cake": 4}` around, so that you can look up the item by its price. When does this go wrong?
3. Add up the bill for `order = {"tea": 2, "cake": 1}` with the prices from exercise 2.
4. Which letters appear in both `"programming"` and `"language"`? Print them in alphabetical order.
5. This program should remove everything that costs more than 3. Run it, read the error, and repair it.

   ```python run fail
   prices = {"tea": 2.5, "cocoa": 3.5, "cake": 4}
   for name in prices:
       if prices[name] > 3:
           del prices[name]
   ```

   ```output
   Traceback (most recent call last):
     File "main.py", line 2, in <module>
       for name in prices:
                   ^^^^^^
   RuntimeError: dictionary changed size during iteration
   ```

6. Two words are anagrams if they use the same letters, like *listen* and *silent*. Group these words by their letters: `["listen", "tea", "silent", "eat", "cake"]`.

## Comprehensions and sorting

A running club writes down the time of each run in minutes. You want the runs under half an hour. With a loop, that takes four lines:

```python run
runs = [31, 28, 45, 26, 30, 29]

fast = []
for minutes in runs:
    if minutes < 30:
        fast.append(minutes)
print(fast)

fast = [minutes for minutes in runs if minutes < 30]
print(fast)
```

```output
[28, 26, 29]
[28, 26, 29]
```

The last version is a **list comprehension**. It says the same thing in the order in which you’d say it aloud: *minutes, for each minutes in runs, if it’s under 30*. The first part is what goes into the new list. It can be any expression.

```python run
runs = [31, 28, 45]
print([m * 60 for m in runs])
print([f"{m} min" for m in runs])
print(["slow" if m > 40 else "fine" for m in runs])
```

```output
[1860, 1680, 2700]
['31 min', '28 min', '45 min']
['fine', 'fine', 'slow']
```

An `if` at the end chooses which items take part. An `if` with `else` at the front chooses what to write for each one, and every item takes part. They look alike and do different jobs.

### Dictionaries and sets too

```python run
times = {"Sara": 28, "Omar": 31, "Lina": 26}

seconds = {name: m * 60 for name, m in times.items()}
print(seconds)

fast = {name: m for name, m in times.items() if m < 30}
print(fast)

print({name[0] for name in ["Sara", "Sam", "Omar"]} == {"S", "O"})
```

```output
{'Sara': 1680, 'Omar': 1860, 'Lina': 1560}
{'Sara': 28, 'Lina': 26}
True
```

Curly brackets with a colon make a dictionary, and without a colon a set.

### Questions about a whole list

`sum`, `max`, `any` and `all` can take a comprehension without the square brackets. No list is built. The values go in one at a time.

```python run
runs = [31, 28, 45, 26]

print(sum(m for m in runs if m < 30))
print(sum(m < 30 for m in runs))
print(any(m > 60 for m in runs))
print(all(m > 20 for m in runs))
```

```output
54
2
False
True
```

The second line counts. `True` is worth 1 in a sum and `False` is worth 0, so adding up the answers tells you how many were yes. `any` and `all` stop as soon as they know the answer.

### Sort by what you like

```python run
runners = [("Sara", 28), ("Omar", 31), ("Lina", 26), ("Ben", 28)]

def by_time(runner):
    return runner[1]

print(sorted(runners, key=by_time))
print(min(runners, key=by_time))
```

```output
[('Lina', 26), ('Sara', 28), ('Ben', 28), ('Omar', 31)]
('Lina', 26)
```

`key` takes a function. Python calls it once for each item and sorts by the answers. You hand over the function itself, without brackets, because `sorted` is the one who will call it. Sara and Ben tie, and they stay in the order they had. Python promises that.

For a function this small, there’s a short form without a name:

```python run
runners = [("Sara", 28), ("Omar", 31), ("Lina", 26), ("Ben", 28)]

print(sorted(runners, key=lambda r: r[1]))
print(sorted(runners, key=lambda r: (r[1], r[0])))
print(sorted(runners, key=lambda r: (-r[1], r[0])))
```

```output
[('Lina', 26), ('Sara', 28), ('Ben', 28), ('Omar', 31)]
[('Lina', 26), ('Ben', 28), ('Sara', 28), ('Omar', 31)]
[('Omar', 31), ('Ben', 28), ('Sara', 28), ('Lina', 26)]
```

`lambda r: r[1]` is a function that takes `r` and returns `r[1]`. If the key is a tuple, Python compares the first parts and uses the second for a tie. The minus sign turns one part around, for numbers only. The last line is the slowest first, with ties in alphabetical order.

A dictionary can be sorted through its items:

```python run
counts = {"tea": 12, "cake": 30, "soup": 7}
for name, n in sorted(counts.items(), key=lambda pair: -pair[1]):
    print(name, n)
```

```output
cake 30
tea 12
soup 7
```

### When to stop

A comprehension can have two loops. This one flattens a list of lists:

```python run
weeks = [[31, 28], [45], [26, 30, 29]]
print([m for week in weeks for m in week])
```

```output
[31, 28, 45, 26, 30, 29]
```

The loops stand in the same order as they would on separate lines. That’s about as far as it should go. If you need two loops and two conditions, or if you can’t say the line aloud in one breath, write the loop. It costs three lines and nobody will curse you.

Don’t use a comprehension only to do something, such as `[print(m) for m in runs]`. It builds a list of `None`s that no one wants. A loop is the honest way to write it.

### Build it: the club’s results

```python run
results = [
    ("Sara", "week 1", 28), ("Omar", "week 1", 31),
    ("Sara", "week 2", 27), ("Lina", "week 2", 26),
    ("Omar", "week 2", 29), ("Sara", "week 3", 29),
]

times = {}
for name, _, minutes in results:
    times.setdefault(name, []).append(minutes)

table = [(name, min(ts), sum(ts) / len(ts), len(ts))
         for name, ts in times.items()]
table.sort(key=lambda row: (row[1], row[0]))

print(f"{'Name':<8}{'Best':>5}{'Mean':>7}{'Runs':>6}")
for name, best, mean, count in table:
    print(f"{name:<8}{best:>5}{mean:>7.1f}{count:>6}")

regulars = [name for name, _, _, count in table if count >= 3]
print("Came every week:", ", ".join(regulars))
```

```output
Name     Best   Mean  Runs
Lina       26   26.0     1
Sara       27   28.0     3
Omar       29   30.0     2
Came every week: Sara
```

There are three steps here: group, calculate, show. A great deal of working with data has this shape. The middle step is one comprehension that makes a row for each person, and the last step has no arithmetic in it at all.

### Practice

1. What are `[n * n for n in range(4)]` and `[n for n in range(10) if n % 3 == 0]`?
2. Write as a comprehension:

   ```python
   names = []
   for name in people:
       if name:
           names.append(name.strip().title())
   ```

3. From `{"tea": 2.5, "cake": 4, "soup": 5}`, make a dictionary with all prices raised by 10%, rounded to two decimals.
4. Sort `["Bus", "apple", "cherry", "Date"]` so that capitals don’t matter. Then sort it by length, and by alphabet within the same length.
5. A teacher has `marks = {"Sara": [7, 8], "Omar": [5, 9, 9], "Lina": []}`. Make a dictionary with everyone’s average. What about Lina?
6. Rewrite `[[row[i] for row in table] for i in range(len(table[0]))]` as ordinary loops, and find out what it does to `[[1, 2, 3], [4, 5, 6]]`.

## When things go wrong

The electricity company asks you to type in your meter reading once a month. Here is the program that checks it, on the day that somebody types a comma.

```python run fail in="48210|48,395"
def used(old, new):
    return new - old

def ask_reading(question):
    return int(input(question))

old = ask_reading("Last month: ")
new = ask_reading("This month: ")
print("Used:", used(old, new))
```

```output
Last month: This month: Traceback (most recent call last):
  File "main.py", line 8, in <module>
    new = ask_reading("This month: ")
  File "main.py", line 5, in ask_reading
    return int(input(question))
ValueError: invalid literal for int() with base 10: '48,395'
```

A traceback is the route Python took to the problem. Read the last line first: `int` could not make a number of `'48,395'`. Then go up. The lowest place is where it broke, in `ask_reading`. The one above is who called it, line 8. In a long traceback, look for the lowest line that is in *your* file. Library code is seldom to blame.

### Catch it

An error that happens while the program runs is an **exception**. You can catch it and carry on.

```python run in="48,395|48395"
def ask_reading(question):
    while True:
        answer = input(question)
        try:
            return int(answer)
        except ValueError:
            print(f"{answer!r} is not a whole number. Try again.")

print("Got", ask_reading("This month: "))
```

```output
This month: '48,395' is not a whole number. Try again.
This month: Got 48395
```

Python tries the lines under `try`. If one of them raises a `ValueError`, it jumps to the `except` part. If nothing goes wrong, the `except` part is skipped. The `!r` in the f-string shows the value with its quotes, which helps when the problem is a stray space.

Two habits keep this useful. Put as little as you can under `try`, so that you know which line you’re guarding. And name the exception you expect. Look at what happens without a name:

```python run
def average(readings):
    try:
        return sum(readings) / len(raedings)
    except:
        return 0

print(average([210, 185, 240]))
```

```output
0
```

There’s a typing mistake in there, and the program answers 0 with a straight face. A bare `except` catches your own mistakes too. It even catches Ctrl and C.

### Different errors, different answers

```python run
def per_day(text, days):
    try:
        return int(text) / days
    except ValueError:
        return "that is not a number"
    except ZeroDivisionError as error:
        return f"no days to divide by ({error})"

print(per_day("185", 30))
print(per_day("lots", 30))
print(per_day("185", 0))
```

```output
6.166666666666667
that is not a number
no days to divide by (division by zero)
```

`as error` gives you the exception itself, and printing it shows its message. To treat several kinds in the same way, put them in a tuple: `except (ValueError, TypeError):`.

There are two more parts. `else` runs when nothing went wrong, and `finally` runs in any case, even when the function returns or the error travels on.

```python run
def read(text):
    print("start", text)
    try:
        value = int(text)
    except ValueError:
        print("bad")
    else:
        print("good", value)
    finally:
        print("done")

read("12")
read("x")
```

```output
start 12
good 12
done
start x
bad
done
```

### Raise your own

What should `used(48395, 48210)` give? The meter can’t run backwards. Returning -185 hides the problem in tomorrow’s bill. Stop here and say why.

```python run fail
def used(old, new):
    if new < old:
        raise ValueError(f"reading went down from {old} to {new}")
    return new - old

print(used(48395, 48210))
```

```output
Traceback (most recent call last):
  File "main.py", line 6, in <module>
    print(used(48395, 48210))
          ~~~~^^^^^^^^^^^^^^
  File "main.py", line 3, in used
    raise ValueError(f"reading went down from {old} to {new}")
ValueError: reading went down from 48395 to 48210
```

`raise` stops the function, and the error travels up through every caller until somebody catches it. If nobody does, the program ends with the traceback. The people who can solve the problem are often three calls away from the place where it was noticed, and that’s what this is for.

You can make a type of your own, so that callers can catch exactly this and nothing else:

```python run
class ReadingError(Exception):
    """The meter reading can't be right."""

def used(old, new):
    if new < old:
        raise ReadingError(f"went down from {old} to {new}")
    return new - old

for new in [48395, 48100]:
    try:
        print("Used", used(48210, new))
    except ReadingError as error:
        print("Please check:", error)
```

```output
Used 185
Please check: went down from 48210 to 48100
```

The `class` line is explained in a later chapter. For an exception, these two lines are all you need.

### Ask first, or try and see?

There are two ways to deal with a missing key:

```python run
readings = {"January": 210, "February": 185}

if "March" in readings:
    print(readings["March"])
else:
    print("no reading for March")

try:
    print(readings["March"])
except KeyError:
    print("no reading for March")
```

```output
no reading for March
no reading for March
```

Both are fine Python. Try and see is better for things that can change between the question and the act: a file that existed a moment ago may be gone when you open it.

### The ones you’ll meet most

| Exception | Usual reason |
| --- | --- |
| `NameError` | spelling, or used before it was made |
| `TypeError` | wrong type, or the wrong number of arguments |
| `ValueError` | right type, impossible content |
| `IndexError` | past the end of a list |
| `KeyError` | not in the dictionary |
| `AttributeError` | no such method; often the value is `None` |
| `FileNotFoundError` | wrong name, or the wrong folder |
| `ModuleNotFoundError` | not installed, or in another environment |

### Practice

1. What does this print?

   ```python
   try:
       print("a")
       print(1 / 0)
       print("b")
   except ZeroDivisionError:
       print("c")
   print("d")
   ```

2. Write `to_number(text, default)` that returns a float, or the default when the text isn’t a number.
3. This traceback ends with `AttributeError: 'NoneType' object has no attribute 'append'`. The line is `names = names.sort()` and then `names.append("Noor")`. What happened?
4. Read the lines `["210", "185", "", "24O", "199"]`. Add up the good ones and collect the bad ones with their line number. (The fourth has a letter O in it.)
5. A program has `except Exception: pass` around 80 lines. `pass` means “do nothing”. Name two things that can go wrong because of it.

## Files, CSV and JSON

Everything your programs knew so far was gone when they ended. A file stays. This one writes the month’s meter readings and reads them back.

```python run
with open("readings.txt", "w", encoding="utf-8") as file:
    file.write("January 210\n")
    file.write("February 185\n")

with open("readings.txt", encoding="utf-8") as file:
    for line in file:
        month, used = line.split()
        print(month, int(used))
```

```output
January 210
February 185
```

`open` needs the name of the file and what you plan to do: `"w"` to write, `"a"` to add at the end, `"r"` to read, which is also what you get when you leave it out. `with` closes the file when the indented part ends, even after an error. `write` doesn’t add a new line for you, so the `\n` is yours to put in.

**Careful:** `"w"` empties an existing file the moment you open it. There is no question and no undo. `"x"` creates a new file and refuses if the name is taken.

Each `line` still has its `\n` at the end. `split()` removed it here. When you want the line whole, use `line.rstrip("\n")`.

### Folders and paths

`pathlib` has a type for places on the disk. The `/` glues the parts together, with the right slash for your system.

```python run
from pathlib import Path

folder = Path("meter") / "2026"
folder.mkdir(parents=True, exist_ok=True)

file = folder / "january.txt"
file.write_text("210\n", encoding="utf-8")

print(file.name, file.suffix, file.stem)
print(file.exists(), file.stat().st_size)
print(file.read_text(encoding="utf-8").strip())

(folder / "february.txt").write_text("185\n", encoding="utf-8")
for path in sorted(folder.glob("*.txt")):
    print(path.as_posix())
```

```output
january.txt .txt january
True 4
210
meter/2026/february.txt
meter/2026/january.txt
```

`write_text` and `read_text` take the whole content in one go, fine for small files. `glob` finds names that fit a pattern, and `**/*.txt` looks in the folders below as well. The order it gives them in isn’t fixed, so sort.

A name without a folder means “in the folder where the program was started”, which isn’t always where the program is. A `FileNotFoundError` for a file you can see with your own eyes is nearly always this. Print `Path.cwd()` to see where Python is looking.

### CSV

Spreadsheets can save a table as **CSV**, a text file with commas between the cells. You could split each line at the commas. Then somebody writes a comma inside a cell.

```text file=meters.csv
place,month,used
"Mill Lane 4, back house",January,210
Station Road 9,January,185
"Mill Lane 4, back house",February,198
Station Road 9,February,
```

```python run
import csv

with open("meters.csv", encoding="utf-8", newline="") as file:
    for row in csv.DictReader(file):
        print(row["place"], "|", row["month"], "|", row["used"])
```

```output
Mill Lane 4, back house | January | 210
Station Road 9 | January | 185
Mill Lane 4, back house | February | 198
Station Road 9 | February |
```

`DictReader` uses the first line as keys and gives you one dictionary for each row after it. The module knows about the quotes. `newline=""` is needed in every `open` for CSV; without it, line ends inside a cell can be misread, and Windows gets empty lines when you write.

Everything you read is text, `"210"` included. The empty cell is an empty string. Decide what empty means before you count:

```python run
import csv

totals = {}
missing = []
with open("meters.csv", encoding="utf-8", newline="") as file:
    for number, row in enumerate(csv.DictReader(file), start=2):
        if not row["used"]:
            missing.append(number)
            continue
        place = row["place"]
        totals[place] = totals.get(place, 0) + int(row["used"])

with open("totals.csv", "w", encoding="utf-8", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(["place", "total"])
    writer.writerows(sorted(totals.items()))

with open("totals.csv", encoding="utf-8") as file:
    print(file.read())
print("No reading in rows:", missing)
```

```output
place,total
"Mill Lane 4, back house",408
Station Road 9,185

No reading in rows: [5]
```

The rows are counted from 2, because row 1 in the spreadsheet is the header. Someone will open that file and look for row 5, and it should be the right one. The writer put the quotes back where they were needed.

### JSON

**JSON** is text for data with a deeper shape. Websites and settings files use it everywhere, and it looks almost like Python.

```python run
import json

settings = {
    "owner": "Zoë",
    "alarm_above": 250,
    "email": None,
    "active": True,
    "meters": ["Mill Lane 4", "Station Road 9"],
}

text = json.dumps(settings, indent=2, ensure_ascii=False)
print(text)

back = json.loads(text)
print(back["meters"][0], back == settings)
```

```output
{
  "owner": "Zoë",
  "alarm_above": 250,
  "email": null,
  "active": true,
  "meters": [
    "Mill Lane 4",
    "Station Road 9"
  ]
}
Mill Lane 4 True
```

`dumps` makes a string from the data and `loads` goes the other way. The versions without the s, `json.dump(data, file)` and `json.load(file)`, work with an open file. `True` became `true` and `None` became `null`, because JSON has its own spelling. Without `ensure_ascii=False`, the ë would be written as `\u00eb`. That’s correct, but no fun to read.

JSON knows text, numbers, true, false, null, lists and dictionaries with text as keys. Nothing else fits. Number keys come back as strings and tuples come back as lists.

### Remember between runs

Load, change, save: with this pattern a program has a memory.

```python run
import json
from pathlib import Path

STORE = Path("readings.json")

def load():
    if not STORE.exists():
        return {}
    return json.loads(STORE.read_text(encoding="utf-8"))

def save(readings):
    temporary = STORE.with_suffix(".tmp")
    temporary.write_text(json.dumps(readings, indent=2),
                         encoding="utf-8")
    temporary.replace(STORE)

def add(month, used):
    readings = load()
    readings[month] = used
    save(readings)

add("January", 210)
add("February", 185)
print(load())
```

```output
{'January': 210, 'February': 185}
```

`save` writes to a second file and then puts it in the place of the first. If the program is stopped halfway, the old file is still whole. It costs one more line, and one day you’ll be pleased about it.

### Practice

1. A program opens `diary.txt` with `"w"` each evening and writes one line. What is in the file after a week? What should be changed?
2. Count the lines, words and characters in a text file that you write first.
3. Read `meters.csv` from this chapter and print the average for each month. Leave out the empty cells.
4. What does `json.loads(json.dumps({1: ("a", "b")}))` give? Why isn’t it what you put in?
5. Turn a CSV file into a JSON file with a list of dictionaries.
6. Write `tail(path, n)` that returns the last `n` lines of a file.

## Dates and times

The paper bin goes out every second Tuesday. Last time was 6 January 2026. When are the next four, and how long until then? Doing it with day numbers and a list of month lengths is a good way to lose an evening. Python has types for this.

```python run
from datetime import date, timedelta

last = date(2026, 1, 6)
for _ in range(4):
    last = last + timedelta(days=14)
    print(last, last.strftime("%a %d %B"))
```

```output
2026-01-20 Tue 20 January
2026-02-03 Tue 03 February
2026-02-17 Tue 17 February
2026-03-03 Tue 03 March
```

A `date` is a year, a month and a day. A `timedelta` is a length of time. Add one to a date and you get a date, and months and leap years are taken care of. Subtract two dates and you get a `timedelta`:

```python run
from datetime import date

start = date(2026, 1, 6)
summer = date(2026, 7, 15)

gap = summer - start
print(gap)
print(gap.days, "days, or", gap.days // 7, "weeks")
print(start < summer, summer.weekday(), summer.year)
```

```output
190 days, 0:00:00
190 days, or 27 weeks
True 2 2026
```

`weekday()` counts from Monday as 0. For today’s date, write `date.today()`. The examples here use fixed dates, because a book that prints today’s date is wrong tomorrow.

There’s no `timedelta(months=1)`. What is one month after 31 January? People give different answers, so Python makes you decide.

### From text and back

```python run
from datetime import date, datetime

print(date.fromisoformat("2026-01-20"))

moment = datetime.strptime("20/01/2026 07:45", "%d/%m/%Y %H:%M")
print(moment)
print(moment.isoformat())
print(moment.strftime("%A %d %B %Y, %H:%M"))
print(f"{moment:%d %b}")
```

```output
2026-01-20
2026-01-20 07:45:00
2026-01-20T07:45:00
Tuesday 20 January 2026, 07:45
20 Jan
```

A `datetime` has the time as well. `strptime` reads text by a pattern, and `strftime` writes text by one. The p is for *parse* and the f for *format*. A text that doesn’t fit the pattern raises a `ValueError`.

| Code | Meaning | Code | Meaning |
| --- | --- | --- | --- |
| `%Y` | 2026 | `%H` | hour, 00 to 23 |
| `%m` | month, 01 to 12 | `%M` | minute |
| `%d` | day, 01 to 31 | `%S` | second |
| `%B` `%b` | January, Jan | `%A` `%a` | Tuesday, Tue |

Is `03/04/2026` in March or in April? It depends on who wrote it. When you store a date, write the year first: `2026-04-03`. Everyone reads that in the same way, and as text it sorts in the right order too.

### Around the world

A video call starts at 15:00 in London. What time is that in Cairo and in New York?

```python run
from datetime import datetime
from zoneinfo import ZoneInfo

call = datetime(2026, 7, 15, 15, 0, tzinfo=ZoneInfo("Europe/London"))

for place in ["UTC", "Africa/Cairo", "America/New_York"]:
    local = call.astimezone(ZoneInfo(place))
    print(f"{place:<18}{local:%H:%M}  {local.isoformat()}")
```

```output
UTC               14:00  2026-07-15T14:00:00+00:00
Africa/Cairo      17:00  2026-07-15T17:00:00+03:00
America/New_York  10:00  2026-07-15T10:00:00-04:00
```

Without `tzinfo`, a `datetime` is **naive**: a time on a clock, with no idea whose clock. With it, it’s **aware**. The `+03:00` at the end is the distance to UTC, the world’s reference time. It changes when a country moves its clocks, and `ZoneInfo` knows those dates. On Windows, it may need an extra package named `tzdata`; the next chapter shows how to install one.

The two kinds don’t mix:

```python run fail
from datetime import datetime, timezone

plan = datetime(2026, 7, 15, 15, 0)
sent = datetime(2026, 7, 15, 14, 0, tzinfo=timezone.utc)
print(plan - sent)
```

```output
Traceback (most recent call last):
  File "main.py", line 5, in <module>
    print(plan - sent)
          ~~~~~^~~~~~
TypeError: can't subtract offset-naive and offset-aware datetimes
```

A rule that saves a lot of trouble: store moments in UTC, with `datetime.now(timezone.utc)`, and turn them into local time only when you show them. Birthdays are different. They have no time zone, so a `date` is right for them.

### Build it: the bin calendar

Three bins, each with its own rhythm. The program lists what goes out in a given week.

```python run
from datetime import date, timedelta

BINS = [
    ("paper", date(2026, 1, 6), 14),
    ("glass", date(2026, 1, 8), 28),
    ("garden", date(2026, 1, 6), 7),
]

def next_day(first, every, today):
    """Return the first collection on or after today."""
    if today <= first:
        return first
    late = (today - first).days % every
    return today if late == 0 else today + timedelta(every - late)

def coming(today, days=7):
    end = today + timedelta(days=days)
    found = []
    for name, first, every in BINS:
        day = next_day(first, every, today)
        if day < end:
            found.append((day, name))
    return sorted(found)

for day, name in coming(date(2026, 2, 2)):
    print(f"{day:%A %d %B}: {name}")
```

```output
Tuesday 03 February: garden
Tuesday 03 February: paper
Thursday 05 February: glass
```

The `%` operator does the work in `next_day`. It says how many days have passed since the last collection. If that’s zero, the bin goes out today. If not, wait for the rest of the round.

`coming` takes `today` as an argument instead of calling `date.today()` inside. Now you can ask it about any day, and you can test it. A function that looks at the clock by itself gives another answer each day.

### Practice

1. How many days old were you on 1 January 2026? Write it for a birthday on 29 February 2004.
2. What does `date(2026, 2, 30)` do? And `date(2026, 2, 28) + timedelta(days=1)`?
3. Print all the Friday the 13ths of 2026.
4. A log has the lines `"08:15 in"` and `"16:50 out"`. Print how long the person was there.
5. Write `month_end(day)` that returns the last day of the month of a date. It has to work in December and in leap years.

## Modules, pip and environments

At a parcel counter, the price depends on the weight. Two programs need the rule: the one at the counter and the one that prints the monthly bill. Put the rule in a file of its own.

```python file=postage.py
"""Prices for parcels."""

STEPS = [(1, 4.50), (5, 7.00), (20, 12.50)]

def price(kilos):
    for limit, amount in STEPS:
        if kilos <= limit:
            return amount
    raise ValueError(f"{kilos} kg is too heavy")

if __name__ == "__main__":
    print("Quick test:", price(0.5), price(3))
```

```python run
import postage

print(postage.price(3))
print(len(postage.STEPS), "price steps")
```

```output
7.0
3 price steps
```

The first file is saved as `postage.py`, in the same folder as the program. A Python file that others import is a **module**. `import postage` runs that file once and gives you the module under its name, and `postage.price` means “the `price` in there”.

The last two lines of `postage.py` didn’t print anything. Python sets `__name__` to `"__main__"` only in the file you started. So the part under that `if` runs with `python3 postage.py`, and stays quiet when someone imports it. You’ll see this in nearly every Python program that has more than one file.

### Four ways to import

```python run
import postage
import statistics as st
from postage import price
from pathlib import Path

print(price(1), postage.price(1))
print(st.mean([4.5, 7, 12.5]))
print(Path("a") / "b" == Path("a/b"))
```

```output
4.5 4.5
8.0
True
```

Use `import x` when it’s good to see where a name comes from. Use `from x import y` for a few names you need all the time. There’s also `from x import *`, which brings in everything and leaves the reader guessing. Avoid it.

When the files become many, put them in a folder. A folder with modules is a **package**, and a dot goes one level down: `from shop.postage import price`. An empty file called `__init__.py` in the folder marks it as one.

### What comes with Python

The **standard library** is installed already. Before you write something general, look there.

```python run
import math
import random
import textwrap

print(math.ceil(7.1), math.sqrt(144), round(math.pi, 4))

dice = random.Random(7)
print([dice.randint(1, 6) for _ in range(8)])
print(dice.choice(["left", "right"]))

print(textwrap.fill("Parcels over 20 kg go by lorry.", width=16))
```

```output
8 12.0 3.1416
[3, 2, 4, 6, 1, 1, 5, 1]
right
Parcels over 20
kg go by lorry.
```

`random.Random(7)` starts the dice from a fixed **seed**, so the “random” numbers are the same in every run. That’s handy for tests, and for books. For a game, use `random.randint` directly. For passwords, use the module `secrets`, because the numbers from `random` can be predicted.

| Need | Module |
| --- | --- |
| Dates, time zones | `datetime`, `zoneinfo` |
| Files and folders | `pathlib`, `shutil` |
| Counting, queues | `collections` |
| Averages, median | `statistics` |
| Exact decimals | `decimal` |
| Data files | `csv`, `json`, `sqlite3`, `tomllib` |
| Running other programs | `subprocess` |

### Your own file in the way

```python file=random.py
print("Hello from my own file")
```

```python run
import random
print(hasattr(random, "randint"))
```

```output
Hello from my own file
False
```

`hasattr` asks whether something has a certain name in it, and here the answer is no. Python looks in the program’s own folder first, and there it found your `random.py`. A call to `random.randint` would stop with an `AttributeError`. New versions add a hint to that message to rename the file, and older ones leave you wondering. Don’t name a file `random.py`, `csv.py`, `email.py` or `test.py`.

### Other people’s packages

Most of what Python is loved for is not in the standard library. It’s on PyPI, the Python Package Index at pypi.org, and `pip` installs it. Before the first `pip install`, make a **virtual environment**: a folder with its own set of packages for one project. Without it, all projects share one set, and the day comes when two of them need different versions of the same thing.

```console
cd parcels
python3 -m venv .venv
source .venv/bin/activate
python -m pip install requests
```

On Windows, the third line is `.venv\Scripts\activate`. If PowerShell refuses to run it, type `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` once and try again. The prompt then shows `(.venv)`, and `python` and `pip` mean the ones in the folder until you type `deactivate` or close the window. Do the activation again each time you open a terminal. If you forget, you get a `ModuleNotFoundError` for a package you know you installed.

Some systems refuse a `pip install` outside an environment with the message `externally-managed-environment`. They’re protecting the Python that the system itself uses. Make an environment, as above, and the message is gone.

Write down what the project needs, in a file called `requirements.txt`:

```text
requests>=2.32
```

A friend then types `python -m pip install -r requirements.txt` and has the same packages. `pip freeze` lists everything that’s installed now, with exact versions. Don’t put the `.venv` folder in Git or send it to anyone. It’s large, it works only on your computer, and three commands make it again.

### Before you install

Anyone can put a package on PyPI, and installing one can run its code on your computer. AI tools sometimes suggest packages that don’t exist, and there are people who register such names and wait. So take a minute first. Look the name up on pypi.org, follow the link to its source code, and see if people use it and if anyone has worked on it lately. Check the spelling letter by letter.

And ask whether you need it. A package that saves you ten lines is one more thing that can break.

### Practice

1. You have `tools.py` with the line `print("loading")` at the top, and your program has `import tools` twice. How often do you see `loading`?
2. Make a module `convert.py` with `km_to_miles(km)` and `miles_to_km(miles)`, and a small test that runs only when the file is started directly. One mile is 1.609344 km.
3. Your program says `ModuleNotFoundError: No module named 'requests'`, but you installed it yesterday. Name two causes.
4. Use the standard library to print the median of `[3, 9, 4, 30, 5]`. Then print the mean. Why are they so far apart?
5. An AI assistant tells you to run `pip install python-csv-tools-pro`. What do you do?

## Classes

A bicycle shop rents out bikes. Each bike has a name, a price per hour, and is either out or in. You could use a dictionary for each one. Then the functions that work with those dictionaries are scattered over your files, and nothing stops somebody from renting out a bike that’s already gone.

A **class** keeps the data and the functions that belong to it in one place.

```python run
class Bike:
    def __init__(self, name, per_hour):
        self.name = name
        self.per_hour = per_hour
        self.rented = False

    def rent(self):
        if self.rented:
            raise ValueError(f"{self.name} is already out")
        self.rented = True

    def bring_back(self, hours):
        self.rented = False
        return hours * self.per_hour

red = Bike("Red", 4)
old = Bike("Old faithful", 2.5)

red.rent()
print(red.rented, old.rented)
print("To pay:", red.bring_back(3))
```

```output
True False
To pay: 12
```

`class Bike:` describes what a bike is. `Bike("Red", 4)` makes one, and that one is an **object**, also called an instance. You can make as many as you like, each with its own data.

`__init__` runs when a new object is made. (People say “dunder init”, for the double underscores.) `self` is the object it’s about. In `red.rent()`, Python puts `red` into `self` for you. That is why the method has one more name between its brackets than the call has values. Forget it, and the error message counts in a surprising way:

```python run fail
class Bell:
    def ring(volume):
        print("ding" * volume)

Bell().ring(2)
```

```output
Traceback (most recent call last):
  File "main.py", line 5, in <module>
    Bell().ring(2)
    ~~~~~~~~~~~^^^
TypeError: Bell.ring() takes 1 positional argument but 2 were given
```

You gave one argument. Python counts the object too, so it says 2.

### Make it print well

```python run
class Bike:
    def __init__(self, name, per_hour):
        self.name = name
        self.per_hour = per_hour

    def __repr__(self):
        return f"Bike({self.name!r}, {self.per_hour})"

    def __eq__(self, other):
        if not isinstance(other, Bike):
            return NotImplemented
        return self.name == other.name

bikes = [Bike("Red", 4), Bike("Blue", 3)]
print(bikes)
print(Bike("Red", 4) == Bike("Red", 5))
```

```output
[Bike('Red', 4), Bike('Blue', 3)]
True
```

Without `__repr__`, a list of bikes prints as `<__main__.Bike object at 0x…>` for each, which tells you nothing. Python calls certain double-underscore methods at certain moments: `__repr__` to show an object, `__eq__` for `==`, `__len__` for `len`, `__lt__` for `<`. Without `__eq__`, two objects are equal only if they are the same object. `NotImplemented` tells Python that you can’t answer, and that it should try the other side.

### A value that is worked out

```python run
class Rental:
    def __init__(self, bike, hours):
        self.bike = bike
        self.hours = hours

    @property
    def hours(self):
        return self._hours

    @hours.setter
    def hours(self, value):
        if value <= 0:
            raise ValueError("hours must be above zero")
        self._hours = value

    @property
    def is_long(self):
        return self.hours >= 8

rental = Rental("Red", 3)
rental.hours = 9
print(rental.hours, rental.is_long)
try:
    rental.hours = -1
except ValueError as error:
    print("No:", error)
```

```output
9 True
No: hours must be above zero
```

A **property** looks like plain data from outside, without brackets, and runs a method. Here it guards the hours and works out `is_long`, which can never be out of date. Start with plain attributes. When you need a check later, turn one into a property, and no code outside has to change.

The underscore in `_hours` says “internal, please don’t touch”. Python doesn’t lock the door. It trusts you to read the sign.

### Shared by all

What does this print?

```python run
class Basket:
    items = []

    def add(self, item):
        self.items.append(item)

a = Basket()
b = Basket()
a.add("helmet")
print(b.items)
```

```output
['helmet']
```

A name set directly in the class belongs to the class, and all objects share it. It’s the default list all over again. Data for each object goes in `__init__`, as `self.items = []`. The shared place is right for constants.

### A special kind of bike

An electric bike is a bike with a battery. It can **inherit** everything from `Bike` and add its own part.

```python run
class Bike:
    def __init__(self, name, per_hour):
        self.name = name
        self.per_hour = per_hour

    def cost(self, hours):
        return hours * self.per_hour

class ElectricBike(Bike):
    def __init__(self, name, per_hour, range_km):
        super().__init__(name, per_hour)
        self.range_km = range_km

    def cost(self, hours):
        return super().cost(hours) + 5

for bike in [Bike("Red", 4), ElectricBike("Spark", 6, 60)]:
    print(bike.name, bike.cost(2), isinstance(bike, Bike))
```

```output
Red 8 True
Spark 17 True
```

`super()` reaches the version of the class above. The loop at the end doesn’t care which kind it has. It asks for the cost, and each bike knows how to work out its own.

Inheritance is right when you can say “is a”. An electric bike is a bike. A shop is not a bike. It *has* bikes, so it keeps them in a list:

```python run
class Shop:
    def __init__(self):
        self._free = {}
        self._out = {}

    def add(self, name):
        self._free[name] = True

    def rent(self, name, customer):
        if name not in self._free:
            raise KeyError(f"{name} is not here")
        del self._free[name]
        self._out[name] = customer

    def __len__(self):
        return len(self._free)

    def __contains__(self, name):
        return name in self._free

shop = Shop()
shop.add("Red")
shop.add("Blue")
shop.rent("Red", "Sara")
print(len(shop), "Red" in shop, "Blue" in shop)
```

```output
1 False True
```

With `__len__` and `__contains__`, your own class works with `len` and `in` like a list does.

When is a class worth it? When several functions keep passing the same bundle of data around, or when that data has rules that must always hold. If your class has only `__init__` and one other method, a function would do.

### Practice

1. What is wrong here, and what does the error say?

   ```python
   class Dog:
       def __init__(self, name):
           name = name

   print(Dog("Rex").name)
   ```

2. Write a class `Counter3` that counts up with `press()` and starts again at 0 after 3. Give it a `value`.
3. Write a class `Account` with a balance, `deposit` and `withdraw`. The balance must never go below zero. Which method should check that?
4. Give `Account` a list of all its movements. Where do you create the list?
5. Someone writes `class Garage(list)` because a garage holds cars. What can people do with a garage now that makes no sense?

## Data classes and type hints

A recipe for four people has to feed ten. Each ingredient has a name, an amount and a unit. Written as an ordinary class, that is an `__init__` with three boring lines, and then a `__repr__` and an `__eq__`. A **data class** writes them for you.

```python run
from dataclasses import dataclass

@dataclass
class Ingredient:
    name: str
    amount: float
    unit: str = "g"

flour = Ingredient("flour", 500)
eggs = Ingredient("eggs", 3, "pieces")
print(flour)
print(flour == Ingredient("flour", 500))
print(eggs.amount * 2, eggs.unit)
```

```output
Ingredient(name='flour', amount=500, unit='g')
True
6 pieces
```

The line with `@` changes the class below it; there’s a chapter about that soon. List the fields with their types, and those with a default come last. You get creating, printing and comparing for free. You can still add methods of your own.

### Lists as defaults, and things that can’t change

```python run
from dataclasses import dataclass, field, replace

@dataclass(frozen=True)
class Ingredient:
    name: str
    amount: float
    unit: str = "g"

    def scaled(self, factor):
        return replace(self, amount=self.amount * factor)

@dataclass
class Recipe:
    title: str
    serves: int
    ingredients: list[Ingredient] = field(default_factory=list)

    def for_people(self, people):
        factor = people / self.serves
        return Recipe(self.title, people,
                      [i.scaled(factor) for i in self.ingredients])

pancakes = Recipe("Pancakes", 4)
pancakes.ingredients.append(Ingredient("flour", 250))
pancakes.ingredients.append(Ingredient("milk", 500, "ml"))

for item in pancakes.for_people(10).ingredients:
    print(f"{item.amount:g} {item.unit} {item.name}")
print(pancakes.ingredients[0])
```

```output
625 g flour
1250 ml milk
Ingredient(name='flour', amount=250, unit='g')
```

`default_factory=list` makes a fresh list for each recipe. If you write `= []`, a data class refuses to start and says so, which is more than a plain class does.

`frozen=True` makes objects that can’t be changed. To change an amount you make a new ingredient with `replace`. It sounds strict, and it removes a whole kind of mistake: the original recipe is certain to be as it was, however many times you scale it. Frozen objects can also be keys in a dictionary.

### Notes that tools can check

The `name: str` in those classes is a **type hint**. You can put them on functions too.

```python run
def scale(amounts: list[float], factor: float = 1) -> list[float]:
    return [a * factor for a in amounts]

def find(names: list[str], start: str) -> str | None:
    for name in names:
        if name.startswith(start):
            return name
    return None

print(scale([250, 500], 2.5))
print(find(["flour", "milk"], "m"), find(["flour"], "x"))
print(scale("ab", 2))
```

```output
[625.0, 1250.0]
milk None
['aa', 'bb']
```

`-> list[float]` says what comes back. `str | None` means text or nothing. Now look at the last line. It breaks the promise, and Python runs it without a word. **Hints are not checked when the program runs.** They’re for people, for your editor, and for programs that read your code and look for contradictions.

The best-known of those is mypy. Install it in your environment and point it at a file:

```console
python -m pip install mypy
mypy recipe.py
```

For the program above, it reports the line with `scale("ab", 2)` and says that a `str` was given where a `list[float]` was expected. It didn’t run the program to find that out. Editors do the same while you type, with a red line under the word. `find` is the more valuable case. Its answer can be `None`, so a checker complains about `find(names, "m").upper()` until you have dealt with the `None`. That catches a very common crash before it happens.

| Hint | Means |
| --- | --- |
| `int`, `float`, `str`, `bool` | one plain value |
| `list[str]`, `set[int]` | all items of that type |
| `dict[str, float]` | text keys, number values |
| `tuple[str, int]` | exactly two, in that order |
| `str \| None` | text, or nothing |
| `Callable[[int], str]` | a function from int to str |
| `Iterable[str]` | anything you can loop over |

The last two come from `collections.abc`. Older code writes `Optional[str]`, `Union[...]` and `List[str]` from the module `typing`. They mean the same as the new forms.

Do you need hints everywhere? No. A script of 30 lines doesn’t gain much. Put them on the functions that other files use.

### A fixed set of choices

What stops someone from writing the unit as `"gram"`? With plain text, nothing. An **enum** is a type with a fixed list of values.

```python run
from dataclasses import dataclass
from enum import Enum

class Unit(Enum):
    GRAM = "g"
    MILLILITRE = "ml"
    PIECE = "pc"

@dataclass
class Ingredient:
    name: str
    amount: float
    unit: Unit

milk = Ingredient("milk", 500, Unit("ml"))
print(milk.unit, milk.unit.value)
print([unit.value for unit in Unit])
try:
    Unit("gram")
except ValueError as error:
    print(error)
```

```output
Unit.MILLILITRE ml
['g', 'ml', 'pc']
'gram' is not a valid Unit
```

`Unit("ml")` looks up the member with that value, and an unknown one raises an error at the door, where the wrong data came in.

### Check at the edge

Since hints don’t check anything, data from a file or a person still needs a real check. A good place for it is one function that turns raw data into your class.

```python run
import json
from dataclasses import dataclass, asdict

@dataclass(frozen=True, order=True)
class Ingredient:
    name: str
    amount: float

def from_dict(raw: dict) -> Ingredient:
    amount = float(raw["amount"])
    if amount <= 0:
        raise ValueError(f"amount must be positive: {raw}")
    return Ingredient(str(raw["name"]).strip(), amount)

text = '[{"name": " milk", "amount": "500"},' \
       ' {"name": "flour", "amount": 250}]'
items = sorted(from_dict(raw) for raw in json.loads(text))
for item in items:
    print(item)
print(json.dumps(asdict(items[0])))
```

```output
Ingredient(name='flour', amount=250.0)
Ingredient(name='milk', amount=500.0)
{"name": "flour", "amount": 250.0}
```

After `from_dict`, the rest of the program may trust that an ingredient has a clean name and a positive amount. `order=True` allows sorting, field by field from the top. `asdict` goes back to a dictionary.

### Practice

1. What does `Ingredient("salt", 5) == Ingredient("salt", 5.0)` give for the data class at the start of this chapter? And for an ordinary class with only `__init__`?
2. Make a frozen data class `Point` with `x` and `y`, and a method `distance_to(other)`. `math.hypot(a, b)` gives the length of the long side of a right-angled triangle.
3. Add type hints to this function. What does it return for an empty list, and does your hint say so?

   ```python
   def longest(words):
       best = None
       for word in words:
           if best is None or len(word) > len(best):
               best = word
       return best
   ```

4. What happens when you create `Ingredient(5, "flour")` with name and amount swapped? Who would notice?
5. Write a data class `Task` with a title, a `done` that starts as `False`, and a list of tags. Make two tasks and check that they don’t share their tags.

## Tests and debugging

A car park charges 2 per hour, every started hour counts, the first 15 minutes are free, and a day never costs more than 12. You wrote the function and tried it with 90 minutes. It looked fine. Then a driver who stayed for exactly an hour paid for two.

```python run
def fee(minutes):
    if minutes <= 15:
        return 0
    hours = minutes // 60 + 1
    return min(hours * 2, 12)

print(fee(90), fee(60))
```

```output
4 4
```

The mistake sits at the edge, where the hour is exactly full. Trying one comfortable value in the middle will never find it. A **test** is a piece of code that checks other code, and you keep it, so the check is repeated after every change.

```python run fail
def fee(minutes):
    if minutes <= 15:
        return 0
    hours = minutes // 60 + 1
    return min(hours * 2, 12)

assert fee(90) == 4
assert fee(60) == 2, f"60 minutes gave {fee(60)}"
```

```output
Traceback (most recent call last):
  File "main.py", line 8, in <module>
    assert fee(60) == 2, f"60 minutes gave {fee(60)}"
           ^^^^^^^^^^^^
AssertionError: 60 minutes gave 4
```

`assert` does nothing when the condition is true, and raises an `AssertionError` when it’s false. The text after the comma is shown with the error.

### Tests as functions

Loose asserts stop at the first problem and hide the rest. Put each check in a function with a name that says what should be true, and let a small loop run them all.

```python file=parking.py
def fee(minutes):
    """Return the price for a stay, in whole euros."""
    if minutes < 0:
        raise ValueError("minutes can't be negative")
    if minutes <= 15:
        return 0
    hours = -(-minutes // 60)
    return min(hours * 2, 12)
```

```python run
from parking import fee

def test_first_quarter_is_free():
    assert fee(0) == 0
    assert fee(15) == 0

def test_a_started_hour_counts():
    assert fee(16) == 2
    assert fee(60) == 2
    assert fee(61) == 4

def test_a_day_has_a_maximum():
    assert fee(24 * 60) == 12

for name, test in list(globals().items()):
    if name.startswith("test_"):
        try:
            test()
            print("ok    ", name)
        except AssertionError:
            print("FAILED", name)
```

```output
ok     test_first_quarter_is_free
ok     test_a_started_hour_counts
ok     test_a_day_has_a_maximum
```

Look at the numbers in the tests: 15 and 16, 60 and 61. Test on both sides of every edge, then nothing, and then something absurd.

`globals()` is the dictionary of all names in the file, so the loop finds the tests by their names. Those few lines at the bottom are a test runner. You won’t write your own again, because there’s a much better one.

### pytest

**pytest** does the same as our loop, with better reports. Install it in your environment. Put the tests in a file whose name starts with `test_`, without the loop, and run it from the project folder:

```console
python -m pip install pytest
pytest
```

It finds the files and the functions by their names. Each dot in the report is a test that passed, and an `F` one that failed. For a failure it shows the line, with the values of both sides filled in, so a plain `assert` is all you need.

Two of its tools are worth learning on the first day. `parametrize` runs one test with many values, and `pytest.raises` checks that an error comes when it should:

```python
import pytest
from parking import fee

@pytest.mark.parametrize("minutes, expected", [
    (0, 0), (15, 0), (16, 2), (60, 2), (61, 4), (1440, 12),
])
def test_fee(minutes, expected):
    assert fee(minutes) == expected

def test_negative_minutes_are_refused():
    with pytest.raises(ValueError):
        fee(-5)
```

If one row fails, pytest names that row and still runs the others. And when a test needs a file, give the function an argument called `tmp_path`. pytest then hands it a fresh, empty folder as a `Path`.

### The one that comes with Python

The standard library has `unittest`. It’s older, wants classes, and you’ll meet it in a lot of projects. pytest runs these tests too.

```python run
import unittest
from parking import fee

class FeeTest(unittest.TestCase):
    def test_full_hour(self):
        self.assertEqual(fee(60), 2)

    def test_negative(self):
        with self.assertRaises(ValueError):
            fee(-5)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(FeeTest)
result = suite.run(unittest.TestResult())
print(result.testsRun, "tests,", len(result.failures), "failures")
```

```output
2 tests, 0 failures
```

Normally you’d end the file with `unittest.main()` or type `python -m unittest`. That report includes the time it took, so this page counts for itself.

### Examples that check themselves

A docstring can hold an example as you’d see it in Python’s own prompt. `doctest` runs it and compares.

```python run
import doctest

def hours(minutes):
    """Round up to started hours.

    >>> hours(61)
    2
    >>> hours(60)
    1
    """
    return -(-minutes // 60)

print(doctest.testmod())
```

```output
TestResults(failed=0, attempted=2)
```

It keeps the examples in your documentation honest. For real testing, use pytest.

### When a test fails

First make the problem small. Which one input goes wrong? Put exactly that into a test, and watch it fail. Now you know when you’re done.

Then find the first moment where the program does something you didn’t expect. Printing with `{name=}` works well for that. For a closer look, put `breakpoint()` on a line of its own. The program stops there and gives you a prompt, where you can type the names of variables and these commands:

| Command | What it does |
| --- | --- |
| `n` | run the next line |
| `s` | step into the function that’s called |
| `c` | continue to the next stop |
| `p name` | print a value |
| `l` | show the code around here |
| `q` | quit |

Your editor has the same thing with buttons. Click next to a line number to set a stop, and start the program with the debug command.

If you’re still lost, explain the code aloud, line by line, to someone patient. A rubber duck will do. You’ll hear yourself say something that isn’t true.

Change one thing at a time, and take it back if it didn’t help. After the repair, keep the test. The mistake has shown that it can happen, and it likes to return.

### Code that’s hard to test

A function that reads the clock, asks a question, calculates and prints is hard to test, because you can’t get at the calculation. Cut it: one part gathers the input, one calculates and returns, one shows the result. The middle part needs no tricks to test. This is why the bin calendar took `today` as an argument.

### Practice

1. Which values would you test for “children under 12 travel free, from 65 there’s half price, everyone else pays 8”?
2. Write that function and test it with a list of pairs.
3. A colleague’s test is `assert fee(90)`. It passes, even with the wrong function. Why?
4. This function should return the middle one of three numbers. Find an input that breaks it.

   ```python
   def middle(a, b, c):
       if a < b < c:
           return b
       if b < a < c:
           return a
       return c
   ```

5. Write a test that checks `middle` for all orders of 1, 2 and 3. `itertools.permutations([1, 2, 3])` gives you every order.

## Generators

The bus company’s log has a line for each stop of each bus: millions of lines. You want to see a few delays of more than ten minutes. Reading the whole log into a list to look at the first few would be a waste, and the computer may run out of memory before it’s done.

```python run
def big_delays(lines):
    for line in lines:
        bus, stop, minutes = line.split(",")
        if int(minutes) > 10:
            yield bus, stop, int(minutes)

log = ["12,Harbour,3", "7,Station,14", "12,Park,11", "9,School,0"]

for bus, stop, minutes in big_delays(log):
    print(f"Bus {bus} was {minutes} minutes late at {stop}")
```

```output
Bus 7 was 14 minutes late at Station
Bus 12 was 11 minutes late at Park
```

There is no `return` and no list. `yield` hands out one value and pauses the function right there. When the loop asks for the next value, the function goes on from the line after `yield`, with all its variables as they were. A function with `yield` in it is a **generator**.

You can see it pause:

```python run
def count():
    print("  starting")
    yield 1
    print("  going on")
    yield 2
    print("  finished")

numbers = count()
print("made, nothing has run yet")
print("got", next(numbers))
print("got", next(numbers))
print("nothing more:", next(numbers, None))
```

```output
made, nothing has run yet
  starting
got 1
  going on
got 2
  finished
nothing more: None
```

`next` asks for one value. After the last one, a plain `next(numbers)` raises `StopIteration`. A `for` loop catches that for you and stops, and here the second argument is given back instead.

### Used up

```python run
delays = (d for d in [3, 14, 11, 0] if d > 10)
print(sum(delays))
print(sum(delays))
```

```output
25
0
```

A comprehension in round brackets makes a generator without a function. You can walk through it once. The second `sum` finds nothing left, and gives 0 with no warning at all. If you need the values twice, store them in a list.

### Without an end

A list must have an end. A generator doesn’t, since it works out a value only when asked.

```python run
from itertools import count, islice, takewhile

def departures(first, every):
    minute = first
    while True:
        yield f"{minute // 60:02}:{minute % 60:02}"
        minute += every

print(list(islice(departures(6 * 60, 25), 4)))
print(list(takewhile(lambda t: t < "07:00", departures(355, 20))))
print(next(n for n in count(1) if n % 7 == 0 and n % 9 == 0))
```

```output
['06:00', '06:25', '06:50', '07:15']
['05:55', '06:15', '06:35', '06:55']
63
```

`islice` takes the first few, `takewhile` goes on as long as a condition holds, and `count` counts for ever. Never write `list(departures(360, 25))`. It would run until the memory is full.

The last line is a good one to remember: `next` with a generator gives you the first thing that fits.

### One step after another

Generators can feed each other. Each does one small job, and one line at a time travels through all of them.

```python run
LOG = """\
# bus,stop,minutes late
12,Harbour,3
7,Station,14

12,Park,11
7,Park,broken
9,Station,22
"""

def clean(lines):
    for line in lines:
        line = line.strip()
        if line and not line.startswith("#"):
            yield line

def parse(lines):
    for line in lines:
        bus, stop, minutes = line.split(",")
        try:
            yield bus, stop, int(minutes)
        except ValueError:
            print("skipped:", line)

rows = parse(clean(LOG.splitlines()))
late = [row for row in rows if row[2] > 10]
print(late)
```

```output
skipped: 7,Park,broken
[('7', 'Station', 14), ('12', 'Park', 11), ('9', 'Station', 22)]
```

Replace `LOG.splitlines()` with an open file, and it works for a file of any size, because an open file gives its lines one at a time as well. No step needs to know how many there are.

### Neighbours, groups and chains

The module `itertools` has the common loops ready made.

```python run
from itertools import batched, chain, groupby, pairwise

times = [360, 385, 401, 440]
print([b - a for a, b in pairwise(times)])
print(list(batched("ABCDEFG", 3)))
print(list(chain(["tram"], ["bus", "boat"])))

stops = [("7", "Park"), ("7", "Station"), ("12", "Park")]
for bus, group in groupby(stops, key=lambda s: s[0]):
    print(bus, [stop for _, stop in group])
```

```output
[25, 16, 39]
[('A', 'B', 'C'), ('D', 'E', 'F'), ('G',)]
['tram', 'bus', 'boat']
7 ['Park', 'Station']
12 ['Park']
```

`groupby` only puts together what’s already next to each other. Sort by the same key first, or the same bus appears in several groups. `batched` came with Python 3.12.

### Your own thing to loop over

Give a class an `__iter__` that yields, and `for` works on its objects.

```python run
class Line:
    def __init__(self, number, stops):
        self.number = number
        self.stops = stops

    def __iter__(self):
        yield from self.stops
        yield from reversed(self.stops[:-1])

ferry = Line("F1", ["Harbour", "Island", "Lighthouse"])
print(" > ".join(ferry))
print("Island" in ferry, len(list(ferry)))
```

```output
Harbour > Island > Lighthouse > Island > Harbour
True 5
```

`yield from` hands out everything from another row of values. The ferry goes there and back. Each loop calls `__iter__` again and starts afresh, so this object isn’t used up after one round.

### Practice

1. How many times does this print `working`?

   ```python
   def work():
       for n in range(5):
           print("working")
           yield n

   for value in work():
       if value == 1:
           break
   ```

2. Write a generator `countdown(n)` that gives n, n-1, down to 1, and then the word `Go`.
3. Write `numbered(lines)` that yields each line with its number in front, without `enumerate`.
4. This prints `0` for the count. Why?

   ```python
   words = (w for w in text.split() if len(w) > 3)
   print("longest:", max(words, key=len))
   print("count:", len(list(words)))
   ```

5. Write a generator that gives the running total of a row of numbers, so `[4, 9, 2]` gives 4, 13, 15. Then look for `accumulate` in the documentation of `itertools`.

## Decorators and with

A theatre’s booking program has twelve functions, and the manager wants to know whenever one of them is called. You could add a `print` to all twelve. Or you could wrap them.

```python run
def announce(function):
    def wrapper(*args, **kwargs):
        print(f"calling {function.__name__} with {args}")
        result = function(*args, **kwargs)
        print(f"{function.__name__} gave {result!r}")
        return result
    return wrapper

@announce
def book(seat, name):
    return f"{seat} for {name}"

book("C7", "Sara")
```

```output
calling book with ('C7', 'Sara')
book gave 'C7 for Sara'
```

To see how this works, take it in two steps.

### Functions are values

You’ve passed functions to `sorted` already. A function can also be made inside another one and be returned.

```python run
def make_discount(percent):
    def apply(price):
        return price * (100 - percent) / 100
    return apply

student = make_discount(40)
senior = make_discount(25)
print(student(20), senior(20))
```

```output
12.0 15.0
```

`make_discount` has finished by the time `student(20)` runs, and still `apply` knows that `percent` was 40. An inner function remembers the names around it. That’s called a **closure**.

A **decorator** is a function that takes a function and returns one to use in its place. This:

```python
@announce
def book(seat, name):
    ...
```

means the same as writing `book = announce(book)` below the function. From then on, the name `book` stands for `wrapper`. `*args` and `**kwargs` catch whatever arguments come in, by position and by name, and pass them on, so the decorator fits any function.

### Do it properly

The wrapped function has lost its name and its docstring. `functools.wraps` copies them over. If the decorator needs a setting of its own, add one more layer:

```python run
import functools

def retry(times):
    def decorate(function):
        @functools.wraps(function)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return function(*args, **kwargs)
                except ConnectionError as error:
                    print(f"attempt {attempt}: {error}")
            raise ConnectionError(f"gave up after {times} attempts")
        return wrapper
    return decorate

answers = [False, False, True]

@retry(times=3)
def reserve(seat):
    if not answers.pop(0):
        raise ConnectionError("no answer from the box office")
    return f"{seat} reserved"

print(reserve("C7"))
print(reserve.__name__)
```

```output
attempt 1: no answer from the box office
attempt 2: no answer from the box office
C7 reserved
reserve
```

Three levels deep is hard to read for everyone. Read it from outside: `retry(times=3)` gives you `decorate`, which gets the function and gives you `wrapper`, which runs at each call.

### Decorators you can take off the shelf

You’ve used `@dataclass` and `@property`. Another good one is `functools.cache`, which remembers answers.

```python run
import functools

calls = 0

@functools.cache
def ways(steps):
    """Ways to climb stairs, one or two steps at a time."""
    global calls
    calls += 1
    if steps < 2:
        return 1
    return ways(steps - 1) + ways(steps - 2)

print(ways(80), "ways, found with", calls, "calls")
```

```output
37889062373143906 ways, found with 81 calls
```

Without the cache, `ways` asks the same questions again and again, and `ways(80)` wouldn’t finish in your lifetime. Use it only for functions that always give the same answer for the same input. The arguments must be usable as dictionary keys. `global` lets a function change a name outside it. It’s fine for counting calls in a small demonstration, and a bad habit elsewhere.

A function that calls itself, like `ways`, is **recursive**. It needs a case where it stops, here `steps < 2`. Without one, you’d get a `RecursionError`.

### Things that must be put back

`with` closes a file whatever happens. You can make your own objects that clean up in the same way. Give a class two methods:

```python run
class Lights:
    def __enter__(self):
        print("lights down")
        return self

    def __exit__(self, error_type, error, traceback):
        print("lights up")
        return False

try:
    with Lights():
        print("the play")
        raise RuntimeError("fire alarm")
except RuntimeError as error:
    print("stopped:", error)
```

```output
lights down
the play
lights up
stopped: fire alarm
```

`__enter__` runs at the start, and what it returns goes into the name after `as`. `__exit__` runs at the end, on every way out. If it returned `True`, the error would be swallowed, which is seldom a good idea.

With a generator, it gets shorter:

```python run
from contextlib import contextmanager

@contextmanager
def hold(seats, seat):
    """Take a seat, and give it back if the payment fails."""
    seats.remove(seat)
    try:
        yield seat
    except Exception:
        seats.append(seat)
        raise

free = ["C6", "C7"]
try:
    with hold(free, "C7") as seat:
        print("free now:", free)
        raise ValueError("card refused")
except ValueError as error:
    print(error)
print("free after:", free)
```

```output
free now: ['C6']
card refused
free after: ['C6', 'C7']
```

What’s above `yield` is the start and what’s below is the end. The indented lines under `with` run while the generator is paused. `raise` on its own sends the same error on its way again.

If you need clean-up whether there was an error or not, use `finally` instead of `except`. Look in the library before you write one: `tempfile.TemporaryDirectory()` gives you a folder that is deleted afterwards, and `contextlib.suppress(FileNotFoundError)` ignores one kind of error on purpose, in plain sight.

### Is it worth it?

Write a decorator when the same thing is wrapped around many functions and has nothing to do with what they do: logging, retrying, permission checks. For two functions, call a helper. Each decorator is one more thing between the reader and the code, and an error in it shows up everywhere at once.

### Practice

1. In what order do these print?

   ```python
   def deco(f):
       print("A")
       def wrapper():
           print("B")
           f()
       return wrapper

   @deco
   def hello():
       print("C")

   print("D")
   hello()
   ```

2. Write a decorator `count_calls` that keeps the number of calls in `wrapper.calls`.
3. A friend’s decorated function always returns `None`. What did they forget?
4. Write a decorator `needs_positive` that raises a `ValueError` if any argument is below zero.
5. Write a context manager `indent(prefix)` that yields a function for printing, so that the lines get the prefix in front.

## Regular expressions

A notice board has hundreds of small ads. You want the prices out of them, and people write prices as they please.

```python run
import re

ads = """Blue bike, 85 euro, call 06-1234 5678
Desk 120 EUR. Pick up in Mill Lane 4
Free: two chairs
Lamp (10euro) or swap for a clock"""

for amount in re.findall(r"(\d+) ?eur", ads, re.IGNORECASE):
    print(int(amount))
```

```output
85
120
10
```

A **regular expression**, or regex, is a pattern for text. `\d+` means one or more digits, ` ?` a space that may be missing, and `eur` is itself. The round brackets mark the part you want to have. The house number 4 and the telephone number don’t fit, since there is no `eur` behind them.

Always write patterns as raw strings, with an `r` in front, so that Python leaves the backslashes alone.

### The pieces

| Pattern | Matches |
| --- | --- |
| `.` | any one character |
| `\d` `\w` `\s` | a digit; a letter, digit or `_`; white space |
| `\D` `\W` `\S` | the opposite of each |
| `[aeiou]` `[^,]` | one of these; anything but a comma |
| `*` `+` `?` | 0 or more, 1 or more, 0 or 1 |
| `{3}` `{2,4}` | exactly 3, between 2 and 4 |
| `^` `$` `\b` | start, end, edge of a word |
| `(...)` | a group you can take out |
| `a\|b` | a or b |

If you need one of these characters itself, put a backslash before it: `\.` is a full stop.

### Four functions

```python run
import re

line = "Desk 120 EUR. Pick up in Mill Lane 4"

match = re.search(r"(\w+) (\d+) EUR", line)
if match:
    print(match[0], "|", match[1], "|", match[2])
    print(match.start(), match.end())

print(re.search(r"sofa", line))
print(re.fullmatch(r"\d{4}", "2026") is not None)
print(re.sub(r"\d", "#", line))
print(re.split(r"[.,;]\s*", "red; blue,green. grey"))
```

```output
Desk 120 EUR | Desk | 120
0 12
None
True
Desk ### EUR. Pick up in Mill Lane #
['red', 'blue', 'green', 'grey']
```

`search` finds the first place that fits, and gives you a match object or `None`. Test for `None` before you use it. `match[0]` is all of the match and the numbers after it are the groups. `fullmatch` needs the whole text to fit, which is what you want when you check input. `sub` replaces and `split` cuts.

### Greedy

```python run
import re

html = "<b>Desk</b> and <b>lamp</b>"
print(re.findall(r"<b>.*</b>", html))
print(re.findall(r"<b>.*?</b>", html))
print(re.findall(r"<b>([^<]*)</b>", html))
```

```output
['<b>Desk</b> and <b>lamp</b>']
['<b>Desk</b>', '<b>lamp</b>']
['Desk', 'lamp']
```

`*` and `+` take as much as they can. The first pattern runs from the first `<b>` to the last `</b>`. A question mark after them makes them take as little as possible. The third pattern says what’s really meant: anything except a `<`. For a whole web page, use `html.parser` or a package made for it. Patterns lose their way in nested tags.

### Names and notes

A long pattern is hard to read a week later. Two things help: names for the groups, and the `VERBOSE` flag, which lets you spread the pattern over several lines with comments.

```python run
import re

AD = re.compile(r"""
    ^(?P<item>[^,\d]+?)      # words up to the price
    ,?\s*
    (?P<price>\d+)\s*eur     # the price
    .*?
    (?P<phone>06[-\s\d]+\d)? # maybe a phone number
    $
""", re.VERBOSE | re.IGNORECASE)

for line in ["Blue bike, 85 euro", "Desk 120 EUR call 06-1234 5678",
             "Free chairs"]:
    match = AD.match(line)
    print(match.groupdict() if match else f"no price: {line}")
```

```output
{'item': 'Blue bike', 'price': '85', 'phone': None}
{'item': 'Desk', 'price': '120', 'phone': '06-1234 5678'}
no price: Free chairs
```

`compile` prepares a pattern that’s used many times and gives it a name. In verbose mode, spaces in the pattern are ignored, so write `\s` where you mean one.

### Replace with a function

`sub` also accepts a function. It gets each match and returns the text to put there.

```python run
import re

def cheaper(match):
    return f"{int(match[1]) * 9 // 10} euro"

ad = "Bike 80 euro, lock 20 euro"
print(re.sub(r"(\d+) euro", cheaper, ad))
print(re.sub(r"(\w+) (\d+)", r"\2 for the \1", "bike 80"))
```

```output
Bike 72 euro, lock 18 euro
80 for the bike
```

In a replacement text, `\1` and `\2` stand for the groups.

### When not to use one

If a string method can do it, let it. `line.startswith("Free")` and `"eur" in line.lower()` can be read by anyone. For CSV, JSON, dates and web addresses, Python has modules that know the odd cases you haven’t thought of. And don’t try to check email addresses with a clever pattern. See if there’s an `@` in the middle, and send a message to find out the rest.

Build a pattern in small steps. Start with a piece that matches, add the next piece, run it again. When it stops matching, you know which piece did it.

### Practice

1. Which of these does `\b\d{2,3}\b` find in `"7 42 365 2026 x99"`?
2. Find all the hashtags in `"Selling a #bike and a #desk2, no #"`.
3. Check whether a text is a time between 00:00 and 23:59.
4. Turn the dates in `"Sold 2026-03-01, paid 2026-03-15"` into the form `01/03/2026`.
5. A pattern `r"cat"` finds something in `"concatenate"`. How do you find only the animal?

## A database in one file

A garden club swaps seeds. Members bring packets, others take them, and everybody wants to know what’s left. With a JSON file, you’d load everything, change one number and write everything back. Two people at once, and one of them loses their change. A **database** is made for this, and Python comes with one called SQLite.

```python run
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("""
    CREATE TABLE seeds (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        packets INTEGER NOT NULL CHECK (packets >= 0)
    )""")
db.execute("INSERT INTO seeds (name, packets) VALUES ('basil', 12)")
db.execute("INSERT INTO seeds (name, packets) VALUES ('kale', 3)")

for row in db.execute("SELECT name, packets FROM seeds"):
    print(row)
```

```output
('basil', 12)
('kale', 3)
```

The text inside `execute` is SQL, the language of databases. There’s a whole part about it in this book, and a little is enough here. `CREATE TABLE` describes the columns. `INSERT` adds a row and `SELECT` asks for rows, which come back as tuples. `id INTEGER PRIMARY KEY` numbers the rows by itself.

`":memory:"` keeps the database in memory, good for trying things out. Give a file name instead, such as `"seeds.db"`, and it’s stored on disk.

### Never build SQL out of text

Someone types a name, and you look it up. This is the wrong way:

```python run
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE members (name TEXT, phone TEXT)")
db.execute("INSERT INTO members VALUES ('Sara', '555-1234')")
db.execute("INSERT INTO members VALUES ('Omar', '555-9876')")

typed = "x' OR 'a' = 'a"

wrong = f"SELECT * FROM members WHERE name = '{typed}'"
print(db.execute(wrong).fetchall())

right = "SELECT * FROM members WHERE name = ?"
print(db.execute(right, (typed,)).fetchall())
```

```output
[('Sara', '555-1234'), ('Omar', '555-9876')]
[]
```

The typed text closed the quote and added a condition that’s always true, and out came all the telephone numbers. This is **SQL injection**, an old attack that still works on sites whose makers glued text together. With a `?`, the value travels separately and can never become part of the command. Use it always, even when you trust the input. A member called O’Brien would break the first version without meaning any harm.

The values go in a tuple, and a tuple with one item needs its comma: `(typed,)`.

### All or nothing

Sara gives Omar two packets of kale. That’s two changes: minus two here, plus two there. If the program stops in between, two packets have disappeared.

```python run
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("""CREATE TABLE stock (
    who TEXT PRIMARY KEY, kale INTEGER CHECK (kale >= 0))""")
db.executemany("INSERT INTO stock VALUES (?, ?)",
               [("Sara", 3), ("Omar", 0)])
db.commit()

def give(giver, taker, packets):
    change = "UPDATE stock SET kale = kale + ? WHERE who = ?"
    with db:
        db.execute(change, (packets, taker))
        db.execute(change, (-packets, giver))

give("Sara", "Omar", 2)
try:
    give("Sara", "Omar", 2)
except sqlite3.IntegrityError as error:
    print("refused:", error)

print(db.execute("SELECT * FROM stock").fetchall())
```

```output
refused: CHECK constraint failed: kale >= 0
[('Sara', 1), ('Omar', 2)]
```

`with db:` makes a **transaction**. If everything under it goes well, the changes are saved with a commit. After an error, all of them are undone. The second gift first added two packets to Omar and then failed on Sara’s side, and still Omar has two and not four.

Outside a `with db:`, changes to a file are kept only after `db.commit()`. Forgetting it is the most common reason for an empty database the next morning. And `with db:` doesn’t close the connection. Call `db.close()` when the program is finished with it.

### Rows with names, and tables that belong together

```python run
import sqlite3

db = sqlite3.connect(":memory:")
db.row_factory = sqlite3.Row
db.executescript("""
    CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT);
    CREATE TABLE swaps (
        member_id INTEGER REFERENCES members(id),
        seed TEXT, packets INTEGER);
    INSERT INTO members VALUES (1, 'Sara'), (2, 'Omar'), (3, 'Lina');
    INSERT INTO swaps VALUES
        (1, 'kale', 2), (1, 'basil', 1), (2, 'kale', 4);
""")

rows = db.execute("""
    SELECT members.name, SUM(swaps.packets) AS total
    FROM members
    JOIN swaps ON swaps.member_id = members.id
    GROUP BY members.id
    ORDER BY total DESC
""")
for row in rows:
    print(row["name"], row["total"])
```

```output
Omar 4
Sara 3
```

With `sqlite3.Row`, you ask for a column by its name. `JOIN` puts each swap next to its member, and `GROUP BY` with `SUM` adds up per person. The database does the counting, so only two short rows travel to your program. Lina has no swaps, and an ordinary join leaves her out.

### Build it: the seed box

A class can hide the SQL, so that the rest of the program talks about seeds.

```python run
import sqlite3

class SeedBox:
    def __init__(self, path=":memory:"):
        self.db = sqlite3.connect(path)
        self.db.execute("""CREATE TABLE IF NOT EXISTS seeds (
            name TEXT PRIMARY KEY,
            packets INTEGER NOT NULL CHECK (packets >= 0))""")

    def bring(self, name, packets):
        with self.db:
            self.db.execute("""
                INSERT INTO seeds VALUES (?, ?)
                ON CONFLICT (name) DO UPDATE
                SET packets = packets + excluded.packets
                """, (name.strip().lower(), packets))

    def take(self, name, packets=1):
        with self.db:
            done = self.db.execute("""
                UPDATE seeds SET packets = packets - ?
                WHERE name = ? AND packets >= ?
                """, (packets, name.strip().lower(), packets))
        return done.rowcount == 1

    def low(self, limit=3):
        return self.db.execute("""
            SELECT name, packets FROM seeds
            WHERE packets < ? ORDER BY packets, name
            """, (limit,)).fetchall()

box = SeedBox()
box.bring("Basil", 5)
box.bring("kale", 2)
box.bring("basil ", 1)
print(box.take("basil", 5), box.take("kale", 9), box.take("mint"))
print(box.low())
```

```output
True False False
[('basil', 1), ('kale', 2)]
```

`bring` adds a new seed or raises the number of one that’s there. `excluded` is the row that couldn’t go in. `take` checks and changes in one command, so nobody can slip in between, and `rowcount` tells you whether a row was changed.

### Practice

1. Why does `db.execute("SELECT * FROM seeds WHERE name = ?", ("kale"))` fail?
2. A program stores ten seeds in `seeds.db` and shows them. When it’s started again the table is empty. What was forgotten?
3. Write the query for the names of all seeds with more than five packets, in alphabetical order.
4. Add a method `total()` to `SeedBox` that returns the number of packets in the box. What does it give for an empty box?
5. In the example with members and swaps, change the query so that Lina appears with 0.

## Talking to the web

You’d like a page that shows the weather. The weather itself comes from an **API**, an address on the web that answers programs with data and not with a page for people.

An address in a book can be gone by the time you read it. So these programs bring their own weather service, a small one that runs on your computer while the program runs. Save it as `station.py`:

```python file=station.py
"""A tiny weather service for practice."""
import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlsplit

DATA = {
    "cairo": {"city": "Cairo", "now": 31, "days": [33, 34, 32]},
    "oslo": {"city": "Oslo", "now": 4, "days": [6, 3, 5]},
}

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        url = urlsplit(self.path)
        city = parse_qs(url.query).get("city", [""])[0].lower()
        if url.path != "/weather":
            self.answer(404, {"error": "no such page"})
        elif city not in DATA:
            self.answer(404, {"error": f"unknown city: {city}"})
        else:
            self.answer(200, DATA[city])

    def answer(self, status, data):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass  # keep the terminal quiet

def start():
    """Start the service and return its address."""
    server = HTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{server.server_port}"
```

You don’t need to follow every line of it now. For each request, `do_GET` runs, looks at the address, and sends an answer. `127.0.0.1` is always your own computer, so nobody outside can reach this.

### One request

```python run
import json
from urllib.request import urlopen
import station

base = station.start()

with urlopen(f"{base}/weather?city=cairo", timeout=5) as answer:
    print(answer.status, answer.headers["Content-Type"])
    text = answer.read().decode("utf-8")

print(text)
weather = json.loads(text)
print(f"{weather['city']}: {weather['now']} degrees")
```

```output
200 application/json
{"city": "Cairo", "now": 31, "days": [33, 34, 32]}
Cairo: 31 degrees
```

You send a **request** to an address, and you get a **response** with three parts: a status number, headers that describe the content, and the body. The body arrives as bytes. `decode` turns it into text, and `json.loads` into dictionaries and lists.

The part of the address after the `?` is the **query**. Don’t glue it together by hand when the values come from people. A space or an `&` in a city name would break the address. `urlencode` takes care of that:

```python run
from urllib.parse import urlencode

print(urlencode({"city": "New York", "units": "°C", "q": "a&b"}))
```

```output
city=New+York&units=%C2%B0C&q=a%26b
```

**Always give a `timeout`.** Without it, a server that never answers keeps your program waiting for ever.

### What can go wrong

Everything, and none of it is under your control.

```python run
import json
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import urlopen
import station

def get_weather(base, city):
    url = f"{base}/weather?{urlencode({'city': city})}"
    try:
        with urlopen(url, timeout=5) as answer:
            return json.load(answer)
    except HTTPError as error:
        details = json.load(error)
        print(f"{error.code}: {details['error']}")
    except (URLError, TimeoutError):
        print("can't reach the weather service")
    return None

base = station.start()
print(get_weather(base, "oslo"))
print(get_weather(base, "Atlantis"))
print(get_weather("http://127.0.0.1:1", "oslo"))
```

```output
{'city': 'Oslo', 'now': 4, 'days': [6, 3, 5]}
404: unknown city: atlantis
None
can't reach the weather service
None
```

An `HTTPError` means that the server answered, and the answer was no. A `URLError` means that there was no answer at all, and a `TimeoutError` that it took too long. `HTTPError` is a kind of `URLError`, so it has to come first.

| Status | Meaning | What to do |
| --- | --- | --- |
| 200 | fine | read the body |
| 401, 403 | not allowed | check your key |
| 404 | not found | check the address |
| 429 | too many requests | wait, then ask less often |
| 500 to 599 | trouble on their side | try again later |

### The package most people use

`urllib` comes with Python and shows you each step. Most programs use the package `requests` from PyPI, which is friendlier:

```python
import requests

answer = requests.get(url, params={"city": "cairo"}, timeout=5)
answer.raise_for_status()
weather = answer.json()
```

It makes the query for you, `json()` does the decoding, and `raise_for_status` raises an error for the 400s and 500s. Without that line, `requests` goes on cheerfully with a 404 page.

### Build it: a weather page

The program asks for the weather and writes an HTML page that you can open in a browser.

```python run
import html
import json
from pathlib import Path
from urllib.request import urlopen
import station

def bar(degrees, width=20, top=40):
    return "█" * max(0, round(degrees / top * width))

def page(weather):
    rows = "\n".join(
        f"  <li>Day {n}: {bar(t)} {t}°</li>"
        for n, t in enumerate(weather["days"], start=1))
    city = html.escape(weather["city"])
    return f"""<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Weather in {city}</title>
<h1>{city}: {weather["now"]}° now</h1>
<ul>
{rows}
</ul>
</html>
"""

base = station.start()
with urlopen(f"{base}/weather?city=cairo", timeout=5) as answer:
    weather = json.load(answer)

Path("weather.html").write_text(page(weather), encoding="utf-8")
print(page(weather))
```

```output
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Weather in Cairo</title>
<h1>Cairo: 31° now</h1>
<ul>
  <li>Day 1: ████████████████ 33°</li>
  <li>Day 2: █████████████████ 34°</li>
  <li>Day 3: ████████████████ 32°</li>
</ul>
</html>
```

`html.escape` turns `<` and `&` into harmless codes. Do that with every text that comes from outside. Otherwise a city called `<script>…` would run as a program in the reader’s browser. It’s SQL injection again, in another language.

The function `page` only turns data into text. It knows nothing about the network, so you can test it with a dictionary that you made up.

### Now the real thing

Open-Meteo at open-meteo.com offers weather data without a key for non-commercial use (last checked: 2026-12-30). Its answers have other names than ours, so read its documentation, print the first answer in full, and change `page` to fit. Here is the start:

```python
url = "https://api.open-meteo.com/v1/forecast?" + urlencode({
    "latitude": 52.52,
    "longitude": 13.41,
    "current": "temperature_2m",
    "daily": "temperature_2m_max",
    "timezone": "auto",
})
```

Be a good guest. Read the rules of the service, don’t ask more often than the data changes, and keep the last answer in a file. Many services want a **key**, a password for your program. Never write it in the code, because code gets shared. Put it in an environment variable and read it with `os.environ["WEATHER_KEY"]`.

### Practice

1. What’s the difference between a 404 and a `URLError`, in terms of who is to blame?
2. Print a table with the current temperature of Cairo and Oslo, warmest first.
3. Write `retry_get(get, tries)` that calls the function `get` until it doesn’t raise `URLError`. After each failure it waits twice as long as before. Which errors shouldn’t be repeated?
4. Save each answer in a file, and use the file if the service can’t be reached.
5. A page contains `f"<p>{comment}</p>"`, and visitors write the comments. What is wrong with it?

## Command-line tools and logging

Your downloads folder has 900 files in it. You want to type `tidy downloads` and find the pictures in one folder and the documents in another. That needs a program that takes words from the command line, is careful with other people’s files, and leaves a record of what it did.

### Words after the name

```python run args="downloads --dry-run"
import sys

print(sys.argv)
```

```output
['main.py', 'downloads', '--dry-run']
```

`sys.argv` is the list of words with which the program was started, and its own name comes first. This run was `python3 main.py downloads --dry-run`. You could take that list apart yourself. `argparse` does it better, and writes the help text too.

```python run args="--help"
import argparse

parser = argparse.ArgumentParser(
    prog="tidy", description="Sort the files in a folder by type.")
parser.add_argument("folder", help="the folder to tidy")
parser.add_argument("-n", "--dry-run", action="store_true",
                    help="show what would happen, move nothing")
parser.add_argument("--min-size", type=int, default=0,
                    metavar="BYTES", help="skip smaller files")
args = parser.parse_args()
print(args.folder, args.dry_run, args.min_size)
```

```output
usage: tidy [-h] [-n] [--min-size BYTES] folder

Sort the files in a folder by type.

positional arguments:
  folder            the folder to tidy

options:
  -h, --help        show this help message and exit
  -n, --dry-run     show what would happen, move nothing
  --min-size BYTES  skip smaller files
```

A name without dashes must be given. Names with dashes are options. `action="store_true"` makes a switch that’s either there or not, and `type=int` converts the text and checks it. With wrong input, the user gets a short message instead of a traceback:

```python run fail args="downloads --min-size big"
import argparse

parser = argparse.ArgumentParser(prog="tidy")
parser.add_argument("folder")
parser.add_argument("--min-size", type=int, default=0)
args = parser.parse_args()
```

```output
usage: tidy [-h] [--min-size MIN_SIZE] folder
tidy: error: argument --min-size: invalid int value: 'big'
```

### Two ways out

A program has two channels to the screen. Results go to **standard output**, where `print` writes. Complaints go to **standard error**. They look the same in the terminal, but if someone types `tidy downloads > report.txt`, only the results go in the file, and the errors stay visible. When it ends, a program also hands back a number, the **exit code**: 0 for success, anything else for trouble. Other programs look at it.

```python run fail
import sys

print("3 files moved")
print("could not move old.zip", file=sys.stderr)
sys.exit(1)
```

```output
3 files moved
could not move old.zip
```

### Leave a record

`print` is for the user. For yourself, use `logging`. Each message has a level, and you choose at the start how much you want to see.

```python run
import logging
import sys

logging.basicConfig(
    level=logging.INFO, stream=sys.stdout,
    format="%(levelname)-8s%(name)s: %(message)s")
log = logging.getLogger("tidy")

log.debug("looking at %s", "photo.jpg")
log.info("moved %s", "photo.jpg")
log.warning("%s exists already, renamed", "song.mp3")

try:
    1 / 0
except ZeroDivisionError:
    log.exception("this should never happen")
```

```output
INFO    tidy: moved photo.jpg
WARNING tidy: song.mp3 exists already, renamed
ERROR   tidy: this should never happen
Traceback (most recent call last):
  File "main.py", line 14, in <module>
    1 / 0
    ~~^~~
ZeroDivisionError: division by zero
```

The `debug` line is missing because the level is INFO. Set it to `logging.DEBUG` and it appears, without any other change. `log.exception` adds the traceback, and belongs in an `except` part. Give the values after the text, as here, and the message is put together only if it’s going to be shown.

For a program that runs at night, write to a file and add the time: `filename="tidy.log"` and `%(asctime)s` in the format. This page leaves the time out, because it’s different in each run. Without `stream` or `filename`, log messages go to standard error. Don’t log passwords or keys. Log files get copied and mailed around.

### Build it: tidy a downloads folder

The rules come first, in a file of their own.

```python file=rules.py
"""Where does a file go, and under which name?"""

KINDS = {
    "pictures": {".jpg", ".jpeg", ".png", ".gif", ".webp"},
    "documents": {".pdf", ".docx", ".txt", ".xlsx"},
    "music": {".mp3", ".flac", ".wav"},
    "archives": {".zip", ".gz"},
}

def kind_of(path):
    for kind, endings in KINDS.items():
        if path.suffix.lower() in endings:
            return kind
    return "other"

def free_name(path):
    """Return path, or 'name (2).ext' if it is taken, and so on."""
    candidate, number = path, 2
    while candidate.exists():
        candidate = path.with_name(
            f"{path.stem} ({number}){path.suffix}")
        number += 1
    return candidate
```

`free_name` is there because of the worst thing this program could do: put a new `report.pdf` over an old one. Nobody will thank you for the 899 files that went well.

The second file makes the plan, carries it out, and talks to the person at the keyboard.

```python file=tidy.py
import argparse, logging, shutil, sys
from pathlib import Path
from rules import free_name, kind_of

log = logging.getLogger("tidy")

def plan(folder):
    """Return (file, new folder) for every loose file."""
    files = [p for p in sorted(folder.iterdir())
             if p.is_file() and not p.name.startswith(".")]
    return [(p, folder / kind_of(p)) for p in files]

def move(file, target):
    target.mkdir(exist_ok=True)
    goal = free_name(target / file.name)
    shutil.move(file, goal)
    log.info("%s -> %s/%s", file.name, target.name, goal.name)

def main(argv=None):
    parser = argparse.ArgumentParser(prog="tidy")
    parser.add_argument("folder", type=Path)
    parser.add_argument("-n", "--dry-run", action="store_true")
    args = parser.parse_args(argv)
    if not args.folder.is_dir():
        print(f"tidy: no folder {args.folder}", file=sys.stderr)
        return 1
    for file, target in plan(args.folder):
        if args.dry_run:
            print(f"would move {file.name} to {target.name}")
        else:
            move(file, target)
    return 0
```

`plan` decides and `move` acts. Because they are apart, a dry run can print the plan and stop there.

`main` takes a list of words, and with `None`, `argparse` uses the real command line. So another program, or a test, can call it. To start it from the terminal, add the two lines you know from the chapter on modules: `if __name__ == "__main__":` and `sys.exit(main())`.

Try it on a folder that you can afford to lose:

```python run
import logging, sys
from pathlib import Path
import tidy

logging.basicConfig(level=logging.INFO, stream=sys.stdout,
                    format="%(message)s")

folder = Path("practice")
(folder / "pictures").mkdir(parents=True)
(folder / "pictures" / "cat.jpg").write_text("the old cat")
for name in ["cat.jpg", "bill.PDF", "notes.txt", "odd.xyz"]:
    (folder / name).write_text(f"this is {name}")

tidy.main(["practice", "--dry-run"])
print("---")
tidy.main(["practice"])
print("---")
for path in sorted(folder.rglob("*")):
    if path.is_file():
        print(path.relative_to(folder).as_posix())
```

```output
would move bill.PDF to documents
would move cat.jpg to pictures
would move notes.txt to documents
would move odd.xyz to other
---
bill.PDF -> documents/bill.PDF
cat.jpg -> pictures/cat (2).jpg
notes.txt -> documents/notes.txt
odd.xyz -> other/odd.xyz
---
documents/bill.PDF
documents/notes.txt
other/odd.xyz
pictures/cat (2).jpg
pictures/cat.jpg
```

The old cat is still there, and the new one is `cat (2).jpg`. `.PDF` in capitals went to the right place as well, thanks to `lower`.

### Practice

1. Why is a dry run worth the extra lines? Think of the first time a friend uses your program.
2. Add an option `--only` that takes one kind, such as `pictures`, and refuses any other word. (Look up `choices` in `argparse`.)
3. A program prints its result and also `Loading...` with `print`. What goes wrong with `program > result.csv`?
4. How would you let `tidy` undo its last run? Describe what has to be stored, and when.
5. Write a program `count` that takes any number of file names and prints the number of lines in each, and a total if there’s more than one. (`nargs="+"` collects one or more words.)

## Waiting for many things at once

A museum’s app checks three ticket offices. Each answer takes a while, and the program does nothing in that time except wait. One after another, the waits add up. Started together, they take only as long as the slowest.

```python run
import asyncio

async def check(office, seconds):
    print("asking", office)
    await asyncio.sleep(seconds)
    print("answer from", office)
    return f"{office}: open"

async def main():
    results = await asyncio.gather(
        check("North", 0.3), check("South", 0.1),
        check("East", 0.2))
    print(results)

asyncio.run(main())
```

```output
asking North
asking South
asking East
answer from South
answer from East
answer from North
['North: open', 'South: open', 'East: open']
```

All the questions went out before the first answer came back. The answers arrived in their own order, and `gather` still returned the results in the order of the calls.

`asyncio.sleep` stands in for a slow answer from the network. `async def` makes a **coroutine**, a function that can pause. At `await` it says “I’m waiting for this, somebody else can go on”. There is only one worker. It’s like a cook who puts the soup on and cuts bread while it heats up. `asyncio.run` starts the whole thing, once per program.

### Forgetting await

```python run
import asyncio

async def price():
    await asyncio.sleep(0.01)
    return 12

async def main():
    answer = price()
    print(type(answer).__name__)
    answer.close()
    print(await price())

asyncio.run(main())
```

```output
coroutine
12
```

Calling a coroutine doesn’t run it. You get an object that waits to be awaited. Without the `close` in this example, Python would also warn that the coroutine was *never awaited*. When you see those words, look for a missing `await`.

### One slow line stops everyone

There’s only one worker, so a line that doesn’t pause holds up all the rest.

```python run
import asyncio
import time

async def tick():
    for _ in range(3):
        print("tick")
        await asyncio.sleep(0.02)

async def bad():
    time.sleep(0.2)
    print("bad is finished")

async def good():
    await asyncio.to_thread(time.sleep, 0.2)
    print("good is finished")

async def main():
    await asyncio.gather(tick(), bad())
    print("---")
    await asyncio.gather(tick(), good())

asyncio.run(main())
```

```output
tick
bad is finished
tick
tick
---
tick
tick
tick
good is finished
```

In the first round, `time.sleep` keeps the worker busy, and the ticks have to wait for it. `asyncio.to_thread` moves an ordinary slow function to a side room, and the ticks go on. `urlopen` and `requests` are ordinary slow functions too. Packages such as `httpx` and `aiohttp` have versions made for `await`.

### Errors and time limits

```python run
import asyncio

async def check(office, seconds):
    await asyncio.sleep(seconds)
    if office == "South":
        raise ConnectionError("line is dead")
    return "open"

async def ask(office, seconds):
    try:
        async with asyncio.timeout(0.2):
            return office, await check(office, seconds)
    except TimeoutError:
        return office, "too slow"
    except ConnectionError as error:
        return office, str(error)

async def main():
    offices = {"North": 0.05, "South": 0.01, "East": 5}
    async with asyncio.TaskGroup() as group:
        tasks = [group.create_task(ask(name, seconds))
                 for name, seconds in offices.items()]
    for task in tasks:
        print(*task.result())

asyncio.run(main())
```

```output
North open
South line is dead
East too slow
```

A `TaskGroup` starts tasks and waits for all of them at the end of its `with`. If one fails with an error nobody caught, the group cancels the others and passes the error on. Nothing keeps running unseen. Here `ask` deals with the troubles we expect, so one dead line doesn’t stop the rest. `timeout` and `TaskGroup` need Python 3.11.

### Not all at the same moment

A thousand requests in one second is an attack, even when you mean well. A **semaphore** lets a limited number through.

```python run
import asyncio

busy = 0
most = 0

async def fetch(page, gate):
    global busy, most
    async with gate:
        busy += 1
        most = max(most, busy)
        await asyncio.sleep(0.01)
        busy -= 1
    return page * 10

async def main():
    gate = asyncio.Semaphore(3)
    jobs = [fetch(page, gate) for page in range(12)]
    print(sum(await asyncio.gather(*jobs)))
    print("never more than", most, "at once")

asyncio.run(main())
```

```output
660
never more than 3 at once
```

### Threads, for ordinary functions

If your program has a few slow calls and isn’t written with `async`, threads are less work:

```python run
import time
from concurrent.futures import ThreadPoolExecutor

def check(office):
    time.sleep(0.1)
    return f"{office}: open"

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=4) as pool:
    for line in pool.map(check, ["North", "South", "East", "West"]):
        print(line)
print("quicker than one by one:", time.perf_counter() - start < 0.4)
```

```output
North: open
South: open
East: open
West: open
quicker than one by one: True
```

`pool.map` runs the function for each item in up to four threads, and gives the results in order.

Two threads that change the same variable can get in each other’s way. Let each one return its result, as here, and put the results together afterwards.

### Which one?

| The program is slow because it... | Use |
| --- | --- |
| waits for a few answers | threads |
| waits for hundreds of answers | `asyncio` |
| calculates | processes: `ProcessPoolExecutor` |
| does it in a clumsy way | the next chapter |

In ordinary Python, only one thread runs Python code at a time, so threads don’t make calculations faster. Separate processes do, with a copy of the data for each.

And if the whole job takes two seconds, leave it as it is. A program that does one thing after another is easier to write and far easier to repair.

### Practice

1. Three tasks sleep 1, 2 and 3 seconds. How long does `gather` take? How long do three lines with `await` take, one after another?
2. In what order do the letters appear?

   ```python
   async def show(letter, seconds):
       await asyncio.sleep(seconds)
       print(letter)

   async def main():
       await show("A", 0.2)
       await asyncio.gather(show("B", 0.2), show("C", 0.1))
   ```

3. Print the results of `check` in the order in which they arrive. Look up `asyncio.as_completed`.
4. A friend put `async` before all of his functions, and his program that sorts a big file isn’t any faster. Why not?
5. Rewrite the museum check with `ThreadPoolExecutor`, so that an office that fails gives a text and not an error.

## Making it faster

A crossword helper checks a thousand words against a list of 20,000. It works, and you have time to make coffee. Which part is slow? You have a guess. Programmers’ guesses about this are wrong so often that there’s a rule: measure first.

### Measure

```python run
import time

words = [f"word{n}" for n in range(20_000)]
known = set(words)
wanted = [f"word{n}" for n in range(0, 40_000, 40)]

def time_it(collection):
    start = time.perf_counter()
    found = sum(1 for word in wanted if word in collection)
    return found, time.perf_counter() - start

found, slow = time_it(words)
same, fast = time_it(known)
print(found, same)
print("the set is over 20 times faster:", slow > 20 * fast)
```

```output
500 500
the set is over 20 times faster: True
```

`perf_counter` is a stopwatch. The exact times differ from one computer to the next, and even between two runs, so this program prints only a comparison.

For small pieces of code, use the module `timeit`, which repeats the work many times to get a steady number. It also works from the terminal:

```console
python -m timeit "'-'.join(str(n) for n in range(100))"
```

### Find the slow part

For a whole program, use a **profiler**. It counts how often each function was called and how long it took. From the terminal, that is `python -m cProfile -s cumtime crossword.py`. The list starts with the functions that took the most time, everything they called included.

This program asks the profiler only for the number of calls, since those are the same each time:

```python run
import cProfile
import pstats

def clean(word):
    return word.strip().lower()

def is_known(word, dictionary):
    return clean(word) in [clean(w) for w in dictionary]

def check(words, dictionary):
    return [w for w in words if is_known(w, dictionary)]

dictionary = ["Tea", "Cake", "Soup ", "Rice"] * 25
words = ["tea", "sand", "RICE"] * 10

profile = cProfile.Profile()
profile.runcall(check, words, dictionary)
for (_, _, name), row in pstats.Stats(profile).stats.items():
    if name in ("clean", "is_known", "check"):
        print(f"{name:<10}{row[1]:>6} calls")
```

```output
clean       3030 calls
check          1 calls
is_known      30 calls
```

There are 30 words to check, and `clean` ran thousands of times. The dictionary is cleaned again for every word. That number tells you what to repair, and you wouldn’t see it by looking at `clean`, which is fine.

```python run
def clean(word):
    return word.strip().lower()

def check(words, dictionary):
    known = {clean(w) for w in dictionary}
    return [w for w in words if clean(w) in known]

dictionary = ["Tea", "Cake", "Soup ", "Rice"] * 25
words = ["tea", "sand", "RICE"] * 10
print(len(check(words, dictionary)))
```

```output
20
```

Clean the dictionary once, before the loop, and keep it in a set. That’s 130 calls.

### How the work grows

What happens when the data gets ten times bigger? Count the steps.

```python run
def pairs_with_loops(numbers, target):
    steps = 0
    for i, a in enumerate(numbers):
        for b in numbers[i + 1:]:
            steps += 1
            if a + b == target:
                return steps
    return steps

def pairs_with_set(numbers, target):
    steps = 0
    seen = set()
    for a in numbers:
        steps += 1
        if target - a in seen:
            return steps
        seen.add(a)
    return steps

for size in [10, 100, 1000]:
    numbers = list(range(size))
    print(size, pairs_with_loops(numbers, -1),
          pairs_with_set(numbers, -1))
```

```output
10 45 10
100 4950 100
1000 499500 1000
```

Both look for two numbers with a given sum, and here there are none, the worst case. With a loop in a loop, ten times the data means about a hundred times the work. With a set, it’s ten times. People write this as O(n²) and O(n), and say “n squared” and “linear”. For ten numbers nobody will notice. For a million, one finishes before you’ve put down your pen, and the other keeps you waiting for hours.

| Action | List | Set or dictionary |
| --- | --- | --- |
| `x in c` | looks at each item | goes straight there |
| add at the end | fast | fast |
| remove the first | moves all the others | fast, by key |
| get number 500 | fast | not possible |

For a queue, where you add on one side and take from the other, use `collections.deque`. Its `popleft` is fast.

### Things that often help

- Do work once, before the loop, and not in every round.
- Look things up in a set or dictionary.
- Build long texts with `"".join(parts)`, not with `+=` in a loop.
- Use what’s built in. `sum`, `sorted`, `Counter` and `str.replace` do their work in C, much faster than a loop in Python.
- Remember answers with `functools.cache`.
- Read big files line by line, so that memory doesn’t fill up.

When you have large tables of numbers, the package numpy does a calculation on a whole column at once, and pandas builds on it. That’s how a slow language became the favourite of people with a lot of data.

### When to stop

A script that runs once a night may take four minutes. Nobody’s waiting. Faster code is often harder to read, and you pay for that each time you change it. Choose a goal beforehand (“the page opens within a second”), stop when you’ve reached it, and keep the tests running while you work. A wrong answer in half the time is no improvement.

### Practice

1. This is slow for long lists. Why? Repair it.

   ```python
   def unique(items):
       result = []
       for item in items:
           if item not in result:
               result.append(item)
       return result
   ```

2. How many times does the inner line run for 1,000 names in `for a in names: for b in names: ...`? And for 10,000?
3. A program reads the same settings file in a function that’s called 50,000 times. Give two ways to repair it.
4. You make a function twice as fast, and the whole program runs 1% faster. How can that be?
5. Write a function that finds the longest word in a list that can be made from the letters of another word. First make it right, then decide whether it needs to be fast.

## Reading other people’s code

You’ve joined a choir, and somebody heard that you know Python. The treasurer hands you a script that works out who still has to pay. The man who wrote it has moved away. You’ll read far more code in your life than you write, and nobody practises it.

```text file=members.csv
Sara,2025-09,45
Omar,2025-12,0
Lina,2026-02,20
Ben,2024-01,60
Noor,2025-06,15
```

```python run
import sys, os
def f(p, y, m):
    r = []
    for l in open(p).readlines():
        l = l.strip().split(',')
        a, b = l[1].split('-')
        n = (y - int(a)) * 12 + (m - int(b)) + 1
        if n > 12: n = 12
        d = n * 5 - int(l[2])
        if d > 0:
            r.append((d, l[0]))
    r.sort()
    r.reverse()
    return r
x = f('members.csv', 2026, 3)
for i in range(0, len(x)):
    print('%-10s %6.2f' % (x[i][1], x[i][0]))
```

```output
Noor        35.00
Omar        20.00
```

Don’t start at line 1 and read to the end. You’d be asking what `d` is before you know what the program is for.

### Run it first

See what goes in and what comes out. Here a file with a name, a month and a number goes in, and a list of names with amounts comes out, highest first. You already know more than the first ten lines would have told you.

### Find the entrance

Look for the place where it starts: the lines at the edge of the file, `main()`, or the part under `if __name__ == "__main__":`. Here it’s the last three lines. They call `f` once and print the result. So `f` is where the thinking happens.

### Follow one piece of data

Take one line of the file and be the computer. For `Omar,2025-12,0`:

| Line | What you know now |
| --- | --- |
| `split(',')` | `l` is `['Omar', '2025-12', '0']` |
| `split('-')` | `a` is `'2025'`, `b` is `'12'` |
| `n = ...` | from December to March, both included: 4 |
| `d = ...` | 4 × 5 − 0 = 20 |

So `n` counts the months, 5 is the monthly fee, the third column is what’s been paid, and `d` is the debt. The line with 12 says that a member never owes more than a year. Is that a rule of the choir, or a mistake? The code can’t tell you. Write the question down and ask the treasurer.

### Write a test before you touch it

Before you change anything, record what the program does today, right or wrong. Then you’ll know when you’ve changed it. After that, improve one thing at a time: names first, since they cost nothing and help the most.

```python file=dues.py
import csv
from dataclasses import dataclass

FEE = 5           # per month
MAX_MONTHS = 12   # nobody owes more than a year (ask Ines!)

@dataclass(frozen=True)
class Debt:
    name: str
    amount: int

def months_between(joined, year, month):
    """Count the months from 'YYYY-MM', both ends included."""
    start_year, start_month = map(int, joined.split("-"))
    return (year - start_year) * 12 + month - start_month + 1

def debts(path, year, month):
    found = []
    with open(path, encoding="utf-8", newline="") as file:
        for name, joined, paid in csv.reader(file):
            months = months_between(joined, year, month)
            owed = min(months, MAX_MONTHS) * FEE - int(paid)
            if owed > 0:
                found.append(Debt(name, owed))
    return sorted(found, key=lambda d: (-d.amount, d.name))
```

```python run
from dues import debts, months_between

assert months_between("2025-12", 2026, 3) == 4
assert months_between("2026-03", 2026, 3) == 1

for debt in debts("members.csv", 2026, 3):
    print(f"{debt.name:<10} {debt.amount:6.2f}")
```

```output
Noor        35.00
Omar        20.00
```

The output is the same as before for this file. It’s not the same for every file. With equal amounts, the old version sorted the names backwards, because it reversed the whole list. That was hardly on purpose, but it is a change, so mention it when you hand the program over.

### Old ways of writing things

You’ll find these in older code. They still work.

| You see | Today people write |
| --- | --- |
| `'%s is %d' % (name, n)` | `f"{name} is {n}"` |
| `'{} is {}'.format(name, n)` | `f"{name} is {n}"` |
| `os.path.join(a, b)` | `Path(a) / b` |
| `for i in range(len(x)):` | `for item in x:` |
| `class A(object):` | `class A:` |
| `super(A, self).__init__()` | `super().__init__()` |

`print "hello"` without brackets is Python 2. It no longer runs, and the program needs more than new brackets.

### Look inside the library

Python’s own library is code that other people wrote, and you can read it. Your editor jumps to a function when you hold Ctrl (Cmd on a Mac) and click on its name. A program can do it too:

```python run
import functools
import inspect

print(inspect.getsource(functools.cache))
print(inspect.signature(functools.lru_cache))
```

```output
def cache(user_function, /):
    'Simple lightweight unbounded cache.  Sometimes called "memoize".'
    return lru_cache(maxsize=None)(user_function)

(maxsize=128, typed=False)
```

The whole decorator is one line. It calls another function, `lru_cache`, without a limit on the size.

### A strange project

With a project of 200 files, read in this order: the README, then the file that starts it, then the tests. Tests show how the author thinks each part should be used. Search for a text that you see on the screen, and you’ve found the place that prints it. Draw the folders and arrows on paper.

In Git, `git log -p file.py` shows how a file came to be, and `git blame file.py` who last changed each line and in which commit. The message of that commit often has the reason that the code leaves out.

### Code that a machine wrote

AI writes code that looks tidy, with good names and polite comments. Read it as you’d read the script from the man who moved away. Does each function it calls exist? What does it do with an empty list, a missing file, a wrong password? Does an `except` hide something? And could you explain each line to the treasurer? If not, ask until you can, or don’t use it. When it breaks, you’re the one they’ll call.

### Practice

1. In the old script, what do the letters `p`, `y`, `m` and `r` stand for? What does `import sys, os` do for it?
2. Suppose the choir says there is no yearly limit after all. Which member is missing from the output, and how much does he owe?
3. What does this do? Give it a better name, and names for its variables.

   ```python
   def g(s):
       d = {}
       for c in s:
           d[c] = d.get(c, 0) + 1
       return [k for k in d if d[k] == 1]
   ```

4. The treasurer’s file has an empty line at the end. What does the old version do? And the new one?
5. This was written by an AI as an answer to “read a number from a file”. Find two problems.

   ```python
   def read_number(path):
       try:
           return int(open(path).read())
       except:
           return 0
   ```

## Project: who has my drill?

You lent your drill to somebody in spring. Was it Omar? You’ll build `lent`, a small tool that remembers. By the end a friend can install it and type this:

```console
lent out drill Omar --days 14
lent list
lent back drill
```

It uses most of what this part has covered: a database, classes, dates, the command line, tests. And it ends with something new, making a package that others can install.

### Decide what it does, and what it doesn’t

Write that down before the first line of code. A thing is lent to one person, on a day, and is due back on another. You can lend something, get it back, list what’s out, and see what’s late. One thing can’t be lent twice at the same time. No photos, no reminders by email, no accounts. Every one of those is a good idea, and with all of them you’d never finish.

These are the files:

```text
lent-project/
    pyproject.toml
    README.md
    lent/
        __init__.py
        store.py
        cli.py
    tests/
        test_store.py
```

`store.py` knows the rules and the database. `cli.py` talks to the person. Neither does the other’s job, so you could put a web page on top of the same store next year.

### Step 1: one loan

```python file=lent/__init__.py
"""Remember what you lent, and to whom."""

__version__ = "0.1.0"
```

```python file=lent/loan.py
from dataclasses import dataclass
from datetime import date

class LentError(Exception):
    """Something the user should hear about."""

@dataclass(frozen=True)
class Loan:
    thing: str
    person: str
    since: date
    due: date

    def days_late(self, today: date) -> int:
        return max(0, (today - self.due).days)
```

```python run
from datetime import date
from lent.loan import Loan

loan = Loan("drill", "Omar", date(2026, 4, 1), date(2026, 4, 15))
print(loan.days_late(date(2026, 4, 10)))
print(loan.days_late(date(2026, 4, 20)))
```

```output
0
5
```

The smallest piece first, and it can be tried at once. It got a file of its own, `loan.py`, which wasn’t in the plan above. Plans are for that. The class has no database in it and doesn’t look at the clock, so there’s nothing to set up when you test it.

### Step 2: remember it

```python file=lent/store.py
import sqlite3
from datetime import date, timedelta
from .loan import LentError, Loan

class Store:
    def __init__(self, path=":memory:"):
        self.db = sqlite3.connect(path)
        self.db.execute("""CREATE TABLE IF NOT EXISTS loans (
            thing TEXT PRIMARY KEY, person TEXT NOT NULL,
            since TEXT NOT NULL, due TEXT NOT NULL)""")

    def close(self):
        self.db.close()

    def lend(self, thing, person, today, days=30):
        if days < 1:
            raise LentError("days must be at least 1")
        loan = Loan(thing.strip().lower(), person.strip(),
                    today, today + timedelta(days=days))
        try:
            with self.db:
                self.db.execute(
                    "INSERT INTO loans VALUES (?, ?, ?, ?)",
                    (loan.thing, loan.person,
                     loan.since.isoformat(), loan.due.isoformat()))
        except sqlite3.IntegrityError:
            raise LentError(f"{loan.thing} is already out") from None
        return loan

    def take_back(self, thing):
        with self.db:
            done = self.db.execute("DELETE FROM loans WHERE thing = ?",
                                   (thing.strip().lower(),))
        if done.rowcount == 0:
            raise LentError(f"{thing} was not lent to anyone")

    def loans(self):
        rows = self.db.execute("""SELECT thing, person, since, due
                                  FROM loans ORDER BY due, thing""")
        return [Loan(thing, person, date.fromisoformat(since),
                     date.fromisoformat(due))
                for thing, person, since, due in rows]
```

A few choices here need a reason.

- The dot in `from .loan import` means “from the same package”.
- `thing` is the primary key, so the database itself refuses to lend the same drill twice. The program turns that refusal into a sentence that a person understands. `from None` leaves the SQL error out of the traceback.
- Dates are stored as text in the form `2026-04-15`. That form sorts correctly, and `ORDER BY due` relies on it.
- `today` is passed in. You know why by now.

```python run
from datetime import date
from lent.loan import LentError
from lent.store import Store

store = Store()
store.lend("Drill", "Omar", date(2026, 4, 1), days=14)
store.lend("tent", "Lina", date(2026, 4, 3), days=7)
try:
    store.lend("drill ", "Sara", date(2026, 4, 4))
except LentError as error:
    print("No:", error)

for loan in store.loans():
    print(loan.thing, loan.person, loan.due)
store.close()
```

```output
No: drill is already out
tent Lina 2026-04-10
drill Omar 2026-04-15
```

### Step 3: tests

Three rules are worth guarding: no double lending, a thing that comes back can go out again, and data survives when the program ends. The last one needs a real file.

```python file=tests/test_store.py
from datetime import date
from lent.loan import LentError
from lent.store import Store

DAY = date(2026, 4, 1)

def test_lent_twice_is_refused():
    store = Store()
    store.lend("drill", "Omar", DAY)
    try:
        store.lend(" DRILL", "Sara", DAY)
    except LentError:
        return
    raise AssertionError("the second loan went through")

def test_back_and_out_again():
    store = Store()
    store.lend("drill", "Omar", DAY)
    store.take_back("Drill")
    store.lend("drill", "Sara", DAY)
    assert [loan.person for loan in store.loans()] == ["Sara"]

def test_loans_survive_a_restart(tmp_path):
    first = Store(tmp_path / "lent.db")
    first.lend("tent", "Lina", DAY, days=7)
    first.close()
    second = Store(tmp_path / "lent.db")
    assert second.loans()[0].due == date(2026, 4, 8)
    second.close()
```

With pytest, type `python -m pytest` in the project folder. Here they run without it, with a folder made by hand for the last one:

```python run
import tempfile
from pathlib import Path
from tests import test_store as t

t.test_lent_twice_is_refused()
t.test_back_and_out_again()
with tempfile.TemporaryDirectory() as folder:
    t.test_loans_survive_a_restart(Path(folder))
print("3 tests passed")
```

```output
3 tests passed
```

With pytest you’d write the first test more briefly, using `pytest.raises(LentError)`.

### Step 4: the command line

Each command gets a **subparser**, with its own arguments.

```python file=lent/cli.py
import argparse
import sys
from datetime import date
from pathlib import Path
from . import __version__
from .loan import LentError
from .store import Store

def build_parser():
    parser = argparse.ArgumentParser(
        prog="lent", description="Remember what you lent.")
    parser.add_argument("--version", action="version",
                        version=__version__)
    parser.add_argument("--db", type=Path,
                        default=Path.home() / ".lent.db")
    commands = parser.add_subparsers(dest="command", required=True)
    out = commands.add_parser("out", help="lend something")
    out.add_argument("thing")
    out.add_argument("person")
    out.add_argument("--days", type=int, default=30)
    back = commands.add_parser("back", help="it came back")
    back.add_argument("thing")
    commands.add_parser("list", help="show what is out")
    return parser

def show(loans, today):
    if not loans:
        print("Everything is at home.")
    for loan in loans:
        late = loan.days_late(today)
        note = f"  {late} days late!" if late else ""
        print(f"{loan.thing:<10}{loan.person:<10}{loan.due}{note}")

def main(argv=None, today=None):
    args = build_parser().parse_args(argv)
    today = today or date.today()
    store = Store(args.db)
    try:
        if args.command == "out":
            loan = store.lend(args.thing, args.person, today, args.days)
            print(f"{loan.thing} is due back on {loan.due}")
        elif args.command == "back":
            store.take_back(args.thing)
            print(f"Welcome home, {args.thing}")
        else:
            show(store.loans(), today)
    except LentError as error:
        print(f"lent: {error}", file=sys.stderr)
        return 1
    finally:
        store.close()
    return 0
```

`main` catches `LentError` and nothing else. Those are the errors that the user can do something about. Any other error is a mistake in the program, and then a full traceback is what you want to see.

Here’s a month in the life of the tool:

```python run
from datetime import date
from lent.cli import main

def lent(line, day):
    print(f"$ lent {line}")
    code = main(["--db", "test.db", *line.split()], today=day)
    if code:
        print(f"(exit code {code})")

lent("out drill Omar --days 14", date(2026, 4, 1))
lent("out tent Lina", date(2026, 4, 3))
lent("list", date(2026, 4, 20))
lent("back drill", date(2026, 4, 21))
lent("back drill", date(2026, 4, 21))
lent("list", date(2026, 4, 21))
```

```output
$ lent out drill Omar --days 14
drill is due back on 2026-04-15
$ lent out tent Lina
tent is due back on 2026-05-03
$ lent list
drill     Omar      2026-04-15  5 days late!
tent      Lina      2026-05-03
$ lent back drill
Welcome home, drill
$ lent back drill
(exit code 1)
$ lent list
tent      Lina      2026-05-03
lent: drill was not lent to anyone
```

The complaint stands at the end of this output because it went to the other channel, standard error. In your terminal, it appears in its place.

### Step 5: let a friend install it

One file tells Python’s tools how to install your project. It’s written in TOML, a format for settings.

```toml
[build-system]
requires = ["setuptools>=77"]
build-backend = "setuptools.build_meta"

[project]
name = "lent-yourname"
version = "0.1.0"
description = "Remember what you lent, and to whom"
readme = "README.md"
requires-python = ">=3.10"
license = "MIT"
dependencies = []

[project.scripts]
lent = "lent.cli:main"

[tool.setuptools]
packages = ["lent"]
```

The line under `[project.scripts]` makes the command. It says: when someone types `lent`, call `main` in `lent/cli.py`, and use its return value as the exit code. `name` is what people type after `pip install`, and it has to be unique if you ever put it on PyPI. The name of the folder, which people import, may be different.

Write a `README.md` with what the tool is for, how to install it, and one example. Then install it in a fresh environment:

```console
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -e .
lent --version
```

The `-e` stands for *editable*. The command uses the files in your folder, so a change works at once. To make something you can send, build it:

```console
python -m pip install build
python -m build
```

Two files appear in the folder `dist`. The one that ends in `.whl` is a **wheel**. Send it to your friend, who types `python -m pip install` followed by the name of the file. If the project is on GitHub, `python -m pip install git+` followed by its address works too. For a tool that should be there in every terminal, people use `pipx install`, which makes a separate environment for each tool.

Putting it on PyPI takes an account and one more command, and then everyone in the world can install it. Try test.pypi.org first, a copy made for practising. And raise the version number each time. PyPI never lets you replace a file that’s been published.

### Practice

1. Let `lent list` accept `--late`, which shows only the things that are late.
2. `lent out drill Omar` followed by `lent out drill Sara` is refused. Suggest a better message, one that says who has the drill. Where do you change the code?
3. A returned loan is deleted. What would you change to keep the history? What happens to the primary key?
4. Your friend says: “I ran it and there’s a traceback with `sqlite3.OperationalError: unable to open database file`.” She used `--db backups/lent.db`. What happened, and what should the program do?
5. Pick something that annoys you every week, and write down in five lines what a tool for it does and what it doesn’t. Then build step 1.

## Quick reference

### Values

| Write | Get |
| --- | --- |
| `int("7")`, `float("2.5")`, `str(7)` | change the type |
| `7 // 2`, `7 % 2`, `2 ** 3` | 3, 1, 8 |
| `round(2.567, 2)` | 2.57 |
| `f"{x:.2f}"`, `f"{x:>8}"`, `f"{x:,}"` | 2 decimals, right, thousands |
| `a if test else b` | one of two values |
| `x is None` | is there nothing? |

### Text

| Write | Get |
| --- | --- |
| `s.strip()`, `s.lower()` | no outer spaces, small letters |
| `s.split(",")`, `",".join(items)` | cut, glue |
| `s.replace("a", "b")` | a new string |
| `s[0]`, `s[-1]`, `s[2:5]`, `s[::-1]` | first, last, slice, backwards |
| `"x" in s`, `s.startswith("x")` | `True` or `False` |

### Lists, dictionaries and sets

| List | Dictionary | Set |
| --- | --- | --- |
| `[1, 2]` | `{"a": 1}` | `{1, 2}`, empty: `set()` |
| `x.append(3)` | `d["b"] = 2` | `s.add(3)` |
| `x.pop()`, `x.pop(0)` | `d.pop("a", None)` | `s.discard(3)` |
| `x[0]` | `d["a"]`, `d.get("a", 0)` | `3 in s` |
| `x.sort()`, `sorted(x)` | `d.items()`, `d.values()` | `a & b`, `a \| b`, `a - b` |
| `[f(v) for v in x if v]` | `{k: f(v) for k, v in d.items()}` | `{f(v) for v in x}` |

### Shapes

```python
for number, item in enumerate(items, start=1): ...
for a, b in zip(first, second, strict=True): ...
for key, value in table.items(): ...
while True: ...            # and break to get out

def name(a, b=1, *rest, key=None, **options): ...
sorted(items, key=lambda item: (item.age, item.name))

try: ...
except (ValueError, KeyError) as error: ...
else: ...                  # nothing went wrong
finally: ...               # always

with open(path, encoding="utf-8") as file: ...
if __name__ == "__main__": main()
```

### Files and data

| Need | Write |
| --- | --- |
| Whole file | `Path(p).read_text(encoding="utf-8")` |
| Line by line | `for line in file:` |
| Write, add, new only | `open(p, "w")`, `"a"`, `"x"` |
| Files in a folder | `Path(p).glob("*.txt")` |
| JSON | `json.loads(text)`, `json.dumps(data)` |
| CSV | `csv.DictReader(file)`, `csv.writer(file)` |
| SQLite | `db.execute("... WHERE x = ?", (x,))` |

### In the terminal

| Type | To |
| --- | --- |
| `python3 file.py` | run a program |
| `python3 -i file.py` | run it, then keep the prompt |
| `python3 -m venv .venv` | make an environment |
| `source .venv/bin/activate` | use it |
| `python -m pip install name` | install a package |
| `python -m pytest` | run the tests |
| `python -m http.server` | show this folder in a browser |
| `python -m json.tool file.json` | print JSON neatly |

## Answers

### Your first program

1. It shows `2 + 2 = 4`. The first part is text and stays as it is. The second part has no quotes, so Python adds the numbers.
2. `Print` has a capital letter. Python sees `print` and `Print` as two different names, and it only knows the first one. The second line is missing its closing bracket. Python reports the bracket first, because it checks that the file can be read before it runs any line.
3. The multiplications happen before the addition, so no extra brackets are needed.

   ```python run
   print("Cost:", 5 * 2 + 2 * 4)
   ```

   ```output
   Cost: 18
   ```

4. Yours will differ. If it printed three lines in the order you wrote them, it is right.

### Names, numbers and questions

1. It prints `8 5`. The line `b = a` gives `b` the value that `a` has at that moment, which is 5. It does not tie the two names together, so the later change to `a` doesn’t reach `b`.
2. Both sums use the same two numbers. `//` counts the full boxes and `%` counts what is left.

   ```python run in="230"
   cups = int(input("How many cups? "))
   print(f"Full boxes: {cups // 50}")
   print(f"Loose cups: {cups % 50}")
   ```

   ```output
   How many cups? Full boxes: 4
   Loose cups: 30
   ```

3. Between two strings, `+` glues. The program never had numbers, only the texts `"3"` and `"4"`, and together they make `"34"`. Put `int( )` around both calls to `input`. There is no error message here, which makes this version of the mistake worse than the one in the chapter.
4. Each pays 6.67, and three times 6.67 is 20.01. Nothing went missing, a cent was added. Someone has to pay one cent less, and a program that splits money must decide who.

   ```python run
   share = round(20 / 3, 2)
   print(f"Each pays {share:.2f}")
   print(f"Together {share * 3:.2f}")
   ```

   ```output
   Each pays 6.67
   Together 20.01
   ```

5. Use `float`, because temperatures often have decimals.

   ```python run in="21.5"
   celsius = float(input("Celsius? "))
   print(f"{celsius * 9 / 5 + 32:.1f} Fahrenheit")
   ```

   ```output
   Celsius? 70.7 Fahrenheit
   ```

### Making choices

1. For 12 it prints both `Child price` and `Normal price`. The two `if` lines are separate questions, and 12 is a yes for both. For 70 it prints `Senior price`, which happens to be right.
2. Change the second `if` to `elif`. Now the three branches are one chain, and Python stops at the first yes.
3. The rule has two halves joined by `or`: divisible by 400, or divisible by 4 while not by 100. Try 2000, 1900, 2024 and 2025, since each one takes a different way through.

   ```python run in="1900"
   year = int(input("Year? "))
   if year % 400 == 0 or (year % 4 == 0 and year % 100 != 0):
       print(f"{year} is a leap year")
   else:
       print(f"{year} is not a leap year")
   ```

   ```output
   Year? 1900 is not a leap year
   ```

4. Test the better discount first. A card holder with a total of 30 should get 10%, and in the other order she would be stuck with 5%.

   ```python run in="30|y"
   total = float(input("Total? "))
   card = input("Card, y or n? ")

   if total > 20:
       discount = 0.10
   elif card == "y":
       discount = 0.05
   else:
       discount = 0

   print(f"To pay: {total * (1 - discount):.2f}")
   ```

   ```output
   Total? Card, y or n? To pay: 27.00
   ```

5. Something like: “Python asks two questions here, and the second one is only the text `"y"`, which always counts as a yes. Write `answer in ("yes", "y")`.” If you mentioned that text which isn’t empty counts as true, you have it.

### Doing things again

1. Three lines, and the last is `2 1`. When `a` is 0, `range(0)` is empty and the inner loop does nothing. When `a` is 1 there is one line, and when `a` is 2 there are two.
2. The f-string does the sum while it builds the line.

   ```python run
   for n in range(1, 11):
       print(f"{n} x 7 = {n * 7}")
   ```

   ```output
   1 x 7 = 7
   2 x 7 = 14
   3 x 7 = 21
   4 x 7 = 28
   5 x 7 = 35
   6 x 7 = 42
   7 x 7 = 49
   8 x 7 = 56
   9 x 7 = 63
   10 x 7 = 70
   ```

3. You don’t know the number of rounds beforehand, so it’s a job for `while`.

   ```python run
   saved = 0
   weeks = 0
   while saved < 200:
       saved += 15
       weeks += 1
   print(f"{weeks} weeks, {saved - 200} left over")
   ```

   ```output
   14 weeks, 10 left over
   ```

4. `range(1, 10)` stops before 10. It needs `range(1, 11)`, which gives 55. Being one off at the end of a range is common enough to have a name, the off-by-one error.
5. The count goes up before the test, so the right guess is counted too.

   ```python run in="50|25|37"
   secret = 37
   guesses = 0
   while True:
       guess = int(input("Your guess? "))
       guesses += 1
       if guess == secret:
           break
       print("Lower" if guess > secret else "Higher")

   print(f"Yes! You needed {guesses} guesses.")
   ```

   ```output
   Your guess? Lower
   Your guess? Higher
   Your guess? Yes! You needed 3 guesses.
   ```

6. Multiplying text repeats it, so one loop is enough.

   ```python run
   for n in range(1, 6):
       print("*" * n)
   ```

   ```output
   *
   **
   ***
   ****
   *****
   ```

### Lists

1. `b` is `None`, and `a` is `[1, 2, 3]`. The method `sort` changes the list in place and hands nothing back. For a sorted copy, write `b = sorted(a)`.
2. An empty string counts as false, so `if not item` spots the empty line.

   ```python run in="milk|bread|apples|"
   items = []
   while True:
       item = input("Item: ")
       if not item:
           break
       items.append(item)

   print()
   for number, item in enumerate(sorted(items), start=1):
       print(number, item)
   ```

   ```output
   Item: Item: Item: Item:
   1 apples
   2 bread
   3 milk
   ```

3. Sort it and take the last but one: `sorted(numbers)[-2]`, which is 11. If the highest number appears twice, this gives the highest again. Whether that’s right depends on what you mean by second.
4. There are five numbers, not four. Counting by hand will go wrong again tomorrow, when there are six. `sum(cups) / len(cups)` gives 9.0 and stays correct.
5. Walk through both lists together.

   ```python run
   names = ["Sara", "Omar", "Lina"]
   paid = [True, False, True]
   for name, done in zip(names, paid, strict=True):
       if not done:
           print(name)
   ```

   ```output
   Omar
   ```

6. Make a new list, and add only what isn’t in it yet. Removing from the old list during the loop would skip items, as the old cake showed.

   ```python run
   orders = ["tea", "cake", "tea", "soup", "cake"]
   unique = []
   for order in orders:
       if order not in unique:
           unique.append(order)
   print(unique)
   ```

   ```output
   ['tea', 'cake', 'soup']
   ```

### Functions

1. It prints 10. Inside the function, `n` is a name of its own. Giving it a new value doesn’t touch `x`. To get the new number out, the function must `return n + 1` and the caller must store it: `x = add_one(x)`.
2. The comparison is already `True` or `False`, so return that. You don’t need an `if`.

   ```python run
   def is_even(n):
       return n % 2 == 0

   print(is_even(4), is_even(7))
   ```

   ```output
   True False
   ```

3. Returning an empty string is a reasonable choice, because the caller can go on without a special case. Stopping with an error is reasonable too. Not deciding is the bad option.

   ```python run
   def longest(words):
       """Return the longest word, or "" for an empty list."""
       best = ""
       for word in words:
           if len(word) > len(best):
               best = word
       return best

   print(longest(["tea", "biscuit", "cake"]))
   print(repr(longest([])))
   ```

   ```output
   biscuit
   ''
   ```

   `repr` shows a value the way you’d write it in a program, with its quotes. Without it, an empty string prints as nothing at all.

4. Only `ask` has to change, which is the reward for cutting the program into pieces. The right answer appears after the second miss.

   ```python run in="7|8"
   def ask(question, correct, tries=2):
       for left in range(tries - 1, -1, -1):
           given = input(f"{question} ")
           if given.strip().lower() == correct.lower():
               print("Right!")
               return 1
           if left:
               print("Try again.")
       print(f"No, it is {correct}.")
       return 0

   print(ask("How many legs does a spider have?", "8"))
   ```

   ```output
   How many legs does a spider have? Try again.
   How many legs does a spider have? Right!
   1
   ```

5. Collect the missed pairs in a list and return it. The same function can then play the second round, because what it returns has the same shape as what it takes. `ask` returns 1 or 0, and 0 counts as false.

   ```python
   def play(questions):
       missed = []
       for question, correct in questions:
           if not ask(question, correct):
               missed.append((question, correct))
       return missed

   missed = play(QUESTIONS)
   if missed:
       print("Once more:")
       play(missed)
   ```

6. `return` ends the function, and here both branches return, so the loop never gets past the first number. Say `False` only after the loop, when all the numbers have been seen.

   ```python run
   def has_negative(numbers):
       for n in numbers:
           if n < 0:
               return True
       return False

   print(has_negative([3, -1]), has_negative([3, 1]))
   ```

   ```output
   True False
   ```

### Text

1. The first gives `['tea', '', 'cake']`, with an empty string between the two commas. The second gives `['tea', 'cake']`. An empty `split()` treats a run of spaces as one gap. A `split` with a separator counts every single one.
2. Clean first, then compare with the backwards version. Only letters and digits should count.

   ```python run
   def is_palindrome(text):
       clean = ""
       for letter in text.lower():
           if letter.isalnum():
               clean += letter
       return clean == clean[::-1]

   print(is_palindrome("Never odd or even"))
   print(is_palindrome("Tea stand"))
   ```

   ```output
   True
   False
   ```

3. The number of stars depends on the length. `card[-4:]` is right for any length.

   ```python run
   card = "1234567812345678"
   print("*" * (len(card) - 4) + card[-4:])
   ```

   ```output
   ************5678
   ```

4. The first word stays small and the others get a capital. The slice `words[1:]` is everything but the first.

   ```python run
   words = "total_cups_sold".split("_")
   result = words[0]
   for word in words[1:]:
       result += word.title()
   print(result)
   ```

   ```output
   totalCupsSold
   ```

5. The brackets. `phone.isdigit` is the method itself, a thing that exists, and things that exist count as true. `phone.isdigit()` calls it. Python gives no warning, so look for missing brackets whenever a test always says yes.
6. Give the total the same width as the column above it, and the decimal points line up.

   ```python run
   total = 0
   for name, count, price in [("Tea", 2, 2.5), ("Cake", 1, 4)]:
       amount = count * price
       total += amount
       print(f"{name:<10}{count:>3}{amount:>8.2f}")
   print(f"{'Total':<13}{total:>8.2f}")
   ```

   ```output
   Tea         2    5.00
   Cake        1    4.00
   Total            9.00
   ```

### Dictionaries and sets

1. It prints `2 3`. A key can be there only once, and the last value wins. Python doesn’t warn you about the double key.
2. Swap each pair in a loop. If two items have the same price, the second replaces the first, and one item is lost without a message.

   ```python run
   prices = {"tea": 2.5, "cake": 4}
   by_price = {}
   for name, price in prices.items():
       by_price[price] = name
   print(by_price)
   ```

   ```output
   {2.5: 'tea', 4: 'cake'}
   ```

3. The order holds the counts, the other dictionary holds the prices, and the name of the item connects them.

   ```python run
   prices = {"tea": 2.5, "cake": 4}
   order = {"tea": 2, "cake": 1}
   total = 0
   for name, count in order.items():
       total += count * prices[name]
   print(total)
   ```

   ```output
   9.0
   ```

   Square brackets are right here. An item without a price should stop the program.

4. `set` on a string gives its letters without doubles, and `&` keeps what both have.

   ```python run
   print(sorted(set("programming") & set("language")))
   ```

   ```output
   ['a', 'g', 'n']
   ```

5. The size of a dictionary may not change while a loop walks through it. Lists let you do this and give a wrong result, so the error is a kindness. Loop over a copy of the keys: `for name in list(prices):`.
6. Sorting the letters gives the same result for every anagram of a word, which makes it a good key. `sorted` returns a list, and a list can’t be a key, so join it to a string.

   ```python run
   groups = {}
   for word in ["listen", "tea", "silent", "eat", "cake"]:
       key = "".join(sorted(word))
       groups.setdefault(key, []).append(word)
   print(list(groups.values()))
   ```

   ```output
   [['listen', 'silent'], ['tea', 'eat'], ['cake']]
   ```

### Comprehensions and sorting

1. `[0, 1, 4, 9]` and `[0, 3, 6, 9]`. The first range stops before 4. In the second, 0 takes part as well, because `0 % 3` is 0.
2. `[name.strip().title() for name in people if name]`. The part that was inside `append` goes to the front. A name of only spaces still gets through and becomes an empty string. If that can happen, write `if name.strip()`.
3. The keys stay and the values change.

   ```python run
   prices = {"tea": 2.5, "cake": 4, "soup": 5}
   print({name: round(p * 1.1, 2) for name, p in prices.items()})
   ```

   ```output
   {'tea': 2.75, 'cake': 4.4, 'soup': 5.5}
   ```

4. `str.lower` is the method seen as an ordinary function, so it can be a key as it is. Without a key, all capitals come before all small letters.

   ```python run
   words = ["Bus", "apple", "cherry", "Date"]
   print(sorted(words))
   print(sorted(words, key=str.lower))
   print(sorted(words, key=lambda w: (len(w), w.lower())))
   ```

   ```output
   ['Bus', 'Date', 'apple', 'cherry']
   ['apple', 'Bus', 'cherry', 'Date']
   ['Bus', 'Date', 'apple', 'cherry']
   ```

5. Lina has no marks, and dividing by `len([])` is dividing by zero. Leave her out, or give her `None`. Giving her 0 would be a lie about her work.

   ```python run
   marks = {"Sara": [7, 8], "Omar": [5, 9, 9], "Lina": []}
   averages = {name: round(sum(m) / len(m), 1) if m else None
               for name, m in marks.items()}
   print(averages)
   ```

   ```output
   {'Sara': 7.5, 'Omar': 7.7, 'Lina': None}
   ```

6. It turns rows into columns.

   ```python run
   table = [[1, 2, 3], [4, 5, 6]]
   columns = []
   for i in range(len(table[0])):
       column = []
       for row in table:
           column.append(row[i])
       columns.append(column)
   print(columns)
   print(list(zip(*table)))
   ```

   ```output
   [[1, 4], [2, 5], [3, 6]]
   [(1, 4), (2, 5), (3, 6)]
   ```

   The last line is the way most people write it. The star hands each row to `zip` as a separate value, and you get tuples instead of lists.

### When things go wrong

1. It prints `a`, `c` and `d`. The division raises the exception, so `print("b")` never runs. After the `except` part the program goes on below it, and doesn’t go back into the `try`.
2. `float` raises a `ValueError` for text like `"abc"`. Only that call is under `try`.

   ```python run
   def to_number(text, default=0.0):
       try:
           return float(text)
       except ValueError:
           return default

   print(to_number("2.5"), to_number("tea"), to_number("", None))
   ```

   ```output
   2.5 0.0 None
   ```

3. `sort` puts the list in order and returns `None`, and that `None` was stored in `names`. The error appears one line later, at the first use. When you see `NoneType` in a message, ask which function gave you nothing.
4. Keep the bad lines. A program that drops them without a word gives a total that’s wrong and looks right.

   ```python run
   lines = ["210", "185", "", "24O", "199"]
   total = 0
   bad = []
   for number, line in enumerate(lines, start=1):
       try:
           total += int(line)
       except ValueError:
           bad.append((number, line))

   print("Total:", total)
   for number, line in bad:
       print(f"Line {number}: can't read {line!r}")
   ```

   ```output
   Total: 594
   Line 3: can't read ''
   Line 4: can't read '24O'
   ```

5. A misspelled name in those 80 lines will go unnoticed for years. And after an error in line 3, lines 4 to 80 are skipped, so half of the work is done and nobody is told. You may also have thought of the person who has to find the cause later, without a message or a line number.

### Files, CSV and JSON

1. One line, the last one. `"w"` empties the file every evening. With `"a"` each new line goes at the end.
2. `split()` without a separator is good enough for counting words.

   ```python run
   from pathlib import Path

   path = Path("note.txt")
   path.write_text("Two teas.\nOne cake.\n", encoding="utf-8")

   text = path.read_text(encoding="utf-8")
   print(len(text.splitlines()), len(text.split()), len(text))
   ```

   ```output
   2 4 20
   ```

   The two line ends are characters too, and they’re in the count.

3. Collect the numbers for each month first. The average can only be worked out when you have them all.

   ```text file=meters.csv
   place,month,used
   "Mill Lane 4, back house",January,210
   Station Road 9,January,185
   "Mill Lane 4, back house",February,198
   Station Road 9,February,
   ```

   ```python run
   import csv

   months = {}
   with open("meters.csv", encoding="utf-8", newline="") as file:
       for row in csv.DictReader(file):
           if row["used"]:
               months.setdefault(row["month"], []).append(
                   int(row["used"]))

   for month, used in months.items():
       print(month, sum(used) / len(used))
   ```

   ```output
   January 197.5
   February 198.0
   ```

4. You get `{'1': ['a', 'b']}`. Keys in JSON are always text, and it has no tuples, only lists. If the difference matters, turn them back after loading.
5. `DictReader` gives dictionaries already, so `list` collects them and `json.dump` writes them. All the values are text. If you want real numbers in the JSON, convert them on the way.

   ```python run
   import csv, json

   with open("meters.csv", encoding="utf-8", newline="") as file:
       rows = list(csv.DictReader(file))
   with open("meters.json", "w", encoding="utf-8") as file:
       json.dump(rows, file, indent=2)
   print(len(rows), rows[1])
   ```

   ```output
   4 {'place': 'Station Road 9', 'month': 'January', 'used': '185'}
   ```

6. A slice with a negative start does it.

   ```python run
   from pathlib import Path

   def tail(path, n):
       lines = Path(path).read_text(encoding="utf-8").splitlines()
       return lines[-n:]

   Path("log.txt").write_text("one\ntwo\nthree\nfour\n",
                              encoding="utf-8")
   print(tail("log.txt", 2))
   ```

   ```output
   ['three', 'four']
   ```

   It reads the whole file. For a file of many gigabytes, `collections.deque(file, maxlen=n)` keeps only the last lines in memory. And check `n = 0`: the slice `[-0:]` is the whole list.

### Dates and times

1. Subtract the dates and look at `days`.

   ```python run
   from datetime import date
   print((date(2026, 1, 1) - date(2004, 2, 29)).days)
   ```

   ```output
   7977
   ```

2. The first raises a `ValueError`, since February has no day 30. The second gives 1 March 2026. The type refuses impossible dates and steps over the end of the month correctly.
3. You could check every day of the year, but there are only twelve 13ths. Friday is weekday 4.

   ```python run
   from datetime import date
   for month in range(1, 13):
       day = date(2026, month, 13)
       if day.weekday() == 4:
           print(day)
   ```

   ```output
   2026-02-13
   2026-03-13
   2026-11-13
   ```

4. Read both with `strptime`. With no date in the text, Python fills in the same one for both, so the difference is right.

   ```python run
   from datetime import datetime

   lines = ["08:15 in", "16:50 out"]
   start, end = [datetime.strptime(line.split()[0], "%H:%M")
                 for line in lines]
   print(end - start)
   ```

   ```output
   8:35:00
   ```

   Someone who comes at 22:00 and leaves at 06:00 gets a negative time. For that you need the date in the log.

5. Go to a day that is surely in the next month, step back to its first day, and take off one more. From the 1st, 32 days on is always in the next month and never in the one after.

   ```python run
   from datetime import date, timedelta

   def month_end(day):
       later = day.replace(day=1) + timedelta(days=32)
       return later.replace(day=1) - timedelta(days=1)

   for day in [date(2026, 12, 5), date(2028, 2, 10)]:
       print(month_end(day))
   ```

   ```output
   2026-12-31
   2028-02-29
   ```

### Modules, pip and environments

1. Once. Python runs a module at the first import and remembers it. The second `import` only gives you the name again. This is also why a change in a module isn’t seen by a Python session that’s already open.
2. The two functions share one constant, so they can’t disagree.

   ```python file=convert.py
   KM_PER_MILE = 1.609344

   def km_to_miles(km):
       return km / KM_PER_MILE

   def miles_to_km(miles):
       return miles * KM_PER_MILE

   if __name__ == "__main__":
       print(miles_to_km(km_to_miles(10)))
   ```

   ```python run
   from convert import km_to_miles
   print(round(km_to_miles(42.195), 2))
   ```

   ```output
   26.22
   ```

3. The environment isn’t active in this terminal, or `pip` belonged to another Python than the one that runs your program. `python -m pip install requests` avoids the second, because it always uses the pip of that same `python`. Your editor may also be using a different Python; it shows which one in a corner of the window.
4. `statistics` has both.

   ```python run
   import statistics
   numbers = [3, 9, 4, 30, 5]
   print(statistics.median(numbers), statistics.mean(numbers))
   ```

   ```output
   5 10.2
   ```

   The median is the middle one after sorting, so the 30 counts as one high number and no more. The mean feels its full size. For house prices and waiting times, the median usually says more about the ordinary case.

5. Look it up on pypi.org before you type anything. If it isn’t there, the assistant made it up. If it is there but has one version, no source link and no users, leave it alone. In this case you need no package at all, because `csv` comes with Python.

### Classes

1. `name = name` gives the local name its own value and stores nothing in the object. It should be `self.name = name`. The program stops with `AttributeError: 'Dog' object has no attribute 'name'`.
2. The remainder does the turning back.

   ```python run
   class Counter3:
       def __init__(self):
           self.value = 0

       def press(self):
           self.value = (self.value + 1) % 4

   counter = Counter3()
   for _ in range(5):
       counter.press()
       print(counter.value, end=" ")
   print()
   ```

   ```output
   1 2 3 0 1
   ```

   `% 4` allows the values 0, 1, 2 and 3. With `% 3` you’d never see the 3.

3. `withdraw` must check, before it changes anything. `deposit` needs a check as well, because a deposit of -50 is a withdrawal in disguise.

   ```python run
   class Account:
       def __init__(self):
           self.balance = 0
           self.movements = []

       def _move(self, amount):
           self.balance += amount
           self.movements.append(amount)

       def deposit(self, amount):
           if amount <= 0:
               raise ValueError("deposit must be above zero")
           self._move(amount)

       def withdraw(self, amount):
           if not 0 < amount <= self.balance:
               raise ValueError(f"can't take out {amount}")
           self._move(-amount)

   account = Account()
   account.deposit(50)
   account.withdraw(20)
   try:
       account.withdraw(100)
   except ValueError as error:
       print(error)
   print(account.balance, account.movements)
   ```

   ```output
   can't take out 100
   30 [50, -20]
   ```

4. In `__init__`, as in the answer above. In the class body, all accounts would share one list, and every customer would see the money of all the others.
5. They can sort it, multiply it by three, or insert the number 7 in the middle, since it has all the methods of a list. A garage *has* a list of cars. Keep the list in an attribute and offer only the methods that a garage should have.

### Data classes and type hints

1. `True` for the data class, because it compares the fields, and 5 equals 5.0. An ordinary class without `__eq__` compares whether both are the very same object, so it gives `False`.
2. Frozen fits, since a point that moves is another point.

   ```python run
   import math
   from dataclasses import dataclass

   @dataclass(frozen=True)
   class Point:
       x: float
       y: float

       def distance_to(self, other: "Point") -> float:
           return math.hypot(self.x - other.x, self.y - other.y)

   print(Point(0, 0).distance_to(Point(3, 4)))
   ```

   ```output
   5.0
   ```

   The hint `"Point"` is in quotes because the class isn’t finished yet when Python reads that line. New versions no longer need the quotes, and they do no harm.

3. `def longest(words: list[str]) -> str | None:`. An empty list gives `None`. With `-> str` you’d be promising something that isn’t always true, and a checker would tell you so at the `return`.
4. Python makes the object without complaint. The mistake surfaces much later, for example when `scaled` multiplies the text `"flour"` by a number. A type checker reports it at once, on the right line.
5. `field(default_factory=list)` gives each task its own list.

   ```python run
   from dataclasses import dataclass, field

   @dataclass
   class Task:
       title: str
       done: bool = False
       tags: list[str] = field(default_factory=list)

   first = Task("Buy paint")
   second = Task("Paint door")
   first.tags.append("shop")
   print(first)
   print(second)
   ```

   ```output
   Task(title='Buy paint', done=False, tags=['shop'])
   Task(title='Paint door', done=False, tags=[])
   ```

### Tests and debugging

1. The edges are 12 and 65, so test 11, 12, 64 and 65. Add 0 for a baby and something in the middle, like 30. A negative age should be refused, and that’s a test as well.
2. Pairs of input and expected answer read like the rule itself.

   ```python run
   def fare(age):
       if age < 0:
           raise ValueError("age can't be negative")
       if age < 12:
           return 0
       return 4 if age >= 65 else 8

   for age, expected in [(0, 0), (11, 0), (12, 8), (30, 8),
                         (64, 8), (65, 4)]:
       assert fare(age) == expected, f"{age}: got {fare(age)}"
   print("all good")
   ```

   ```output
   all good
   ```

3. It only asks whether the answer counts as true, and any number except 0 does. It should compare: `assert fee(90) == 4`. To be sure that a test can fail, break the function on purpose for a moment and watch.
4. Try `middle(3, 2, 1)`. Neither question gets a yes, so it returns `c`, which is 1. Equal numbers are a second weak spot: `middle(2, 2, 5)` gives 5. The repair is `return sorted([a, b, c])[1]`.
5. Three numbers have six orders, so test them all.

   ```python run
   from itertools import permutations

   def middle(a, b, c):
       if a < b < c:
           return b
       if b < a < c:
           return a
       return c

   for numbers in permutations([1, 2, 3]):
       answer = middle(*numbers)
       print(numbers, answer, "ok" if answer == 2 else "WRONG")
   ```

   ```output
   (1, 2, 3) 2 ok
   (1, 3, 2) 2 ok
   (2, 1, 3) 2 ok
   (2, 3, 1) 1 WRONG
   (3, 1, 2) 2 ok
   (3, 2, 1) 1 WRONG
   ```

   Two of the six are wrong. The star in `middle(*numbers)` spreads the tuple over the three arguments.

### Generators

1. Twice. The generator runs only as far as the loop asks. After the value 1 the loop breaks, and the other three rounds never happen.
2. Code after the loop belongs to the generator too.

   ```python run
   def countdown(n):
       while n > 0:
           yield n
           n -= 1
       yield "Go"

   print(*countdown(3))
   ```

   ```output
   3 2 1 Go
   ```

   The star spreads the values out, so `print` gets each one as a separate argument.

3. The counter is an ordinary variable. It keeps its value while the function is paused.

   ```python run
   def numbered(lines):
       number = 1
       for line in lines:
           yield f"{number:>3} {line}"
           number += 1

   for line in numbered(["first", "second"]):
       print(line)
   ```

   ```output
     1 first
     2 second
   ```

4. `max` walked through the whole generator to find the longest word, so there was nothing left to count. Square brackets instead of the round ones make it a list, and both lines work.
5. Your version and the ready-made one give the same.

   ```python run
   from itertools import accumulate

   def running_total(numbers):
       total = 0
       for n in numbers:
           total += n
           yield total

   print(list(running_total([4, 9, 2])))
   print(list(accumulate([4, 9, 2])))
   ```

   ```output
   [4, 13, 15]
   [4, 13, 15]
   ```

### Decorators and with

1. `A`, `D`, `B`, `C`. The decorator runs when Python reads the `def`, long before anyone calls `hello`. The wrapper runs at the call.
2. Functions are objects, and you can hang an attribute on them.

   ```python run
   import functools

   def count_calls(function):
       @functools.wraps(function)
       def wrapper(*args, **kwargs):
           wrapper.calls += 1
           return function(*args, **kwargs)
       wrapper.calls = 0
       return wrapper

   @count_calls
   def clap():
       return "clap"

   clap()
   clap()
   print(clap.calls)
   ```

   ```output
   2
   ```

3. The `return` in the wrapper. He calls `function(*args, **kwargs)` and drops the result, so the caller gets what `wrapper` returns: nothing.
4. Check before the call. `kwargs.values()` covers the arguments that were given by name.

   ```python run
   import functools

   def needs_positive(function):
       @functools.wraps(function)
       def wrapper(*args, **kwargs):
           for value in [*args, *kwargs.values()]:
               if value < 0:
                   raise ValueError(f"{value} is below zero")
           return function(*args, **kwargs)
       return wrapper

   @needs_positive
   def area(width, height):
       return width * height

   print(area(3, height=4))
   try:
       area(3, height=-4)
   except ValueError as error:
       print(error)
   ```

   ```output
   12
   -4 is below zero
   ```

5. What you `yield` is what the caller gets after `as`, and it may be a function.

   ```python run
   from contextlib import contextmanager

   @contextmanager
   def indent(prefix):
       def say(text):
           print(prefix + text)
       yield say

   with indent("  | ") as say:
       say("Row C is full.")
       say("Row D has two seats.")
   ```

   ```output
     | Row C is full.
     | Row D has two seats.
   ```

   Nothing has to be cleaned up here, so an ordinary function that returns `say` would do as well. That’s a fair criticism of this exercise.

### Regular expressions

1. `42` and `365`. The 7 has too few digits and 2026 too many. In `x99` there is no word edge between the letter and the digits, because both count as word characters.
2. `#\w+` wants at least one character after the sign, so the lonely one at the end is left out.

   ```python run
   import re
   print(re.findall(r"#\w+", "Selling a #bike and a #desk2, no #"))
   ```

   ```output
   ['#bike', '#desk2']
   ```

3. `\d\d:\d\d` would accept 99:99. The hours need two cases: 00 to 19, and 20 to 23.

   ```python run
   import re

   def is_time(text):
       return bool(re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", text))

   for text in ["00:00", "23:59", "24:00", "9:30", "12:60"]:
       print(text, is_time(text))
   ```

   ```output
   00:00 True
   23:59 True
   24:00 False
   9:30 False
   12:60 False
   ```

   `strptime` from the chapter on dates can do this check too, though it accepts `9:30`.

4. Three groups, put back in another order.

   ```python run
   import re
   text = "Sold 2026-03-01, paid 2026-03-15"
   print(re.sub(r"(\d{4})-(\d\d)-(\d\d)", r"\3/\2/\1", text))
   ```

   ```output
   Sold 01/03/2026, paid 15/03/2026
   ```

5. Put word edges on both sides: `r"\bcat\b"`. That also misses `cats`. If you want those, write `r"\bcats?\b"`.

### A database in one file

1. `("kale")` is the text `"kale"` with brackets around it. A string is a row of characters, so SQLite counts four values for one question mark and complains. Write `("kale",)` or `["kale"]`.
2. `db.commit()`, or a `with db:` around the inserts. The program could see its own changes until it ended, and that’s why everything looked right.
3. `SELECT name FROM seeds WHERE packets > 5 ORDER BY name`. If the 5 comes from a user, put a `?` there.
4. For an empty table, `SUM` gives NULL, which becomes `None` in Python. `COALESCE` takes the first value that isn’t NULL.

   ```python run
   import sqlite3

   def total(db):
       query = "SELECT COALESCE(SUM(packets), 0) FROM seeds"
       return db.execute(query).fetchone()[0]

   db = sqlite3.connect(":memory:")
   db.execute("CREATE TABLE seeds (name TEXT, packets INTEGER)")
   print(total(db))
   db.execute("INSERT INTO seeds VALUES ('kale', 3), ('basil', 9)")
   print(total(db))
   ```

   ```output
   0
   12
   ```

   `fetchone` gives one row, and the row is a tuple, so `[0]` takes the number out.

5. `LEFT JOIN` keeps every member, with or without swaps. The missing sum is NULL again.

   ```python run
   import sqlite3

   db = sqlite3.connect(":memory:")
   db.executescript("""
       CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT);
       CREATE TABLE swaps (member_id INTEGER, packets INTEGER);
       INSERT INTO members VALUES (1, 'Sara'), (3, 'Lina');
       INSERT INTO swaps VALUES (1, 2), (1, 1);
   """)
   for row in db.execute("""
           SELECT name, COALESCE(SUM(packets), 0)
           FROM members LEFT JOIN swaps ON member_id = members.id
           GROUP BY members.id"""):
       print(row)
   ```

   ```output
   ('Sara', 3)
   ('Lina', 0)
   ```

### Talking to the web

1. With a 404, the connection works and the server is there. You asked for something it doesn’t have, so look at your address first. With a `URLError`, you never got to speak to it. The network may be down, the name misspelled, or the server switched off.
2. Get both, then sort by the number.

   ```python file=weather_data.py
   def get_weather(city):
       return {"Cairo": {"city": "Cairo", "now": 31},
               "Oslo": {"city": "Oslo", "now": 4}}[city]
   ```

   ```python run
   from weather_data import get_weather

   reports = [get_weather(city) for city in ["Oslo", "Cairo"]]
   reports.sort(key=lambda r: r["now"], reverse=True)
   for report in reports:
       print(f"{report['city']:<8}{report['now']:>3}°")
   ```

   ```output
   Cairo    31°
   Oslo      4°
   ```

   This `weather_data.py` is a stand-in with fixed answers, so that the example shows only the sorting. In your version, `get_weather` is the one from the chapter.

3. Pass in the function that waits, and a test doesn’t have to wait.

   ```python run
   import time
   from urllib.error import HTTPError, URLError

   def retry_get(get, tries=4, sleep=time.sleep):
       wait = 1
       for attempt in range(1, tries + 1):
           try:
               return get()
           except HTTPError:
               raise
           except (URLError, TimeoutError):
               if attempt == tries:
                   raise
               sleep(wait)
               wait *= 2

   results = [URLError("down"), URLError("down"), "sunny"]

   def fake_get():
       result = results.pop(0)
       if isinstance(result, Exception):
           raise result
       return result

   print(retry_get(fake_get, sleep=lambda s: print("wait", s)))
   ```

   ```output
   wait 1
   wait 2
   sunny
   ```

   A 404 or a 403 will be the same the next time, so `HTTPError` goes straight up. You could make an exception for 429 and the 500s, where waiting does help.

4. Write the file after every success, and read it in the `except` part. Show the reader how old the data is, because old weather looks exactly like new weather.

   ```python
   try:
       weather = download(city)
       store.write_text(json.dumps(weather), encoding="utf-8")
   except (URLError, TimeoutError):
       if not store.exists():
           raise
       weather = json.loads(store.read_text(encoding="utf-8"))
       print("No connection. This is the last known weather.")
   ```

5. Someone can write a comment with a `<script>` in it, and it will run in the browser of everyone who reads the page. Use `html.escape(comment)`. This attack is called cross-site scripting.

### Command-line tools and logging

1. She can see what will happen before it happens, and say no. A wrong rule shows up as a strange line on the screen and not as a folder she has to put right by hand. It also helps you, because you can run it on real files while you’re still changing the rules.
2. `choices` checks the word and puts the list in the help text and in the error message.

   ```python run args="--help"
   import argparse

   parser = argparse.ArgumentParser(prog="tidy")
   parser.add_argument("folder")
   parser.add_argument("--only", choices=["pictures", "music"])
   args = parser.parse_args()
   ```

   ```output
   usage: tidy [-h] [--only {pictures,music}] folder

   positional arguments:
     folder

   options:
     -h, --help            show this help message and exit
     --only {pictures,music}
   ```

   `tidy downloads --only films` now ends with *invalid choice* and the list of words it does take.

   In `main`, skip each file whose `target.name` isn’t `args.only`, if one was given.

3. `Loading...` ends up in the CSV file as a first line, and the spreadsheet is confused. Send it to `sys.stderr`, or log it.
4. Store the old and the new place of each file, one line per move, and write that line right after the move. If you wait until the end and the program breaks off, you have moved files and no record. To undo, read the list backwards, and check for each file that the old place is still free.
5. `args.files` is a list, however many names were given.

   ```text file=a.txt
   one
   two
   ```

   ```text file=b.txt
   three
   ```

   ```python run args="a.txt b.txt"
   import argparse
   from pathlib import Path

   parser = argparse.ArgumentParser(prog="count")
   parser.add_argument("files", nargs="+", type=Path)
   args = parser.parse_args()

   total = 0
   for path in args.files:
       with open(path, encoding="utf-8") as file:
           lines = sum(1 for _ in file)
       total += lines
       print(f"{lines:>6} {path}")
   if len(args.files) > 1:
       print(f"{total:>6} total")
   ```

   ```output
        2 a.txt
        1 b.txt
        3 total
   ```

   The generator inside `sum` gives a 1 for each line, so the file is never in memory as a whole.

### Waiting for many things at once

1. `gather` takes 3 seconds, the longest of them. One after another, it’s 1 + 2 + 3 = 6.
2. `A`, `C`, `B`. The first `await` finishes completely before the next line starts. Then B and C start together, and C is ready first.
3. `as_completed` hands them out as they finish.

   ```python run
   import asyncio

   async def check(office, seconds):
       await asyncio.sleep(seconds)
       return office

   async def main():
       jobs = [check("North", 0.15), check("South", 0.02),
               check("East", 0.08)]
       for job in asyncio.as_completed(jobs):
           print(await job)

   asyncio.run(main())
   ```

   ```output
   South
   East
   North
   ```

4. `async` helps while a program waits for something outside. Sorting is work, and the one worker has to do it anyway. There is also no `await` in the middle of a sort, so nothing else gets a turn.
5. Catch the error inside the function that runs in the thread.

   ```python run
   from concurrent.futures import ThreadPoolExecutor

   def check(office):
       if office == "South":
           raise ConnectionError("line is dead")
       return "open"

   def safe_check(office):
       try:
           return f"{office}: {check(office)}"
       except ConnectionError as error:
           return f"{office}: {error}"

   with ThreadPoolExecutor() as pool:
       print(*pool.map(safe_check, ["North", "South"]), sep="\n")
   ```

   ```output
   North: open
   South: line is dead
   ```

   If you don’t catch it there, `pool.map` raises it again in your loop when it comes to that result, and you lose the ones behind it.

### Making it faster

1. `item not in result` looks through the result from the start for each item, so the work grows with the square of the length. Keep a set of what you’ve seen next to it. The list is still needed for the order.

   ```python run
   def unique(items):
       seen = set()
       result = []
       for item in items:
           if item not in seen:
               seen.add(item)
               result.append(item)
       return result

   print(unique(["tea", "cake", "tea"]))
   print(list(dict.fromkeys(["tea", "cake", "tea"])))
   ```

   ```output
   ['tea', 'cake']
   ['tea', 'cake']
   ```

   The last line does the same thing with a dictionary, which keeps its keys unique and in order.

2. A million, and a hundred million. Ten times the names, a hundred times the work.
3. Read it once at the start and pass the settings in as an argument, or put `@functools.cache` on the function that reads the file. The first is clearer. With the second, the program won’t notice when the file changes.
4. The function took only 2% of the time. Half of 2% is 1%. Even if it took no time at all, you’d win 2%. That’s why you ask the profiler where the time goes before you start.
5. A `Counter` can be subtracted from another. If nothing is left over, all the letters were there.

   ```python run
   from collections import Counter

   def longest_from(letters, words):
       have = Counter(letters)
       fits = [w for w in words if not Counter(w) - have]
       return max(fits, key=len, default=None)

   words = ["tea", "team", "steam", "mates", "meets"]
   print(longest_from("masters", words))
   print(longest_from("xyz", words))
   ```

   ```output
   steam
   None
   ```

   For a list of a few thousand words this is quick enough. If you call it all day with a big dictionary, throw out the words that are too long before counting letters.

### Reading other people’s code

1. Path, year, month and result. The import does nothing, because neither `sys` nor `os` is used. It’s left over from something that was removed. An editor shows such imports in grey, and you can delete them.
2. Ben, who joined in January 2024. By March 2026 that’s 27 months, so 135, and he has paid 60. Without the limit he owes 75. The script leaves him out, because twelve months are 60 and he paid exactly that. A quick look at the output wouldn’t show you that somebody is missing.
3. It returns the characters that appear exactly once. `unique_letters(text)` is a good name, with `counts` for `d` and `letter` for `c` and `k`. It works for lists as well as for strings, so `items_seen_once(items)` would be even better.
4. The old one stops with an `IndexError`: the line splits into a list with one empty string, and `l[1]` isn’t there. `csv.reader` gives an empty list for an empty line, and taking that apart into three names raises a `ValueError`. Add `if not row: continue`, or remove the empty line and tell the treasurer.
5. A missing file, a wrong folder and a file full of letters all give 0, which is also a possible real number, so the caller can’t tell. The bare `except` even hides typing mistakes. And the file isn’t closed with `with`. The honest version has no `try` at all: `return int(Path(path).read_text())`, and lets the caller decide what to do about an error.

### Project: who has my drill?

1. Add `add_argument("--late", action="store_true")` to the parser of `list`, and choose the loans before you show them:

   ```python
   loans = store.loans()
   if args.late:
       loans = [loan for loan in loans if loan.days_late(today)]
   show(loans, today)
   ```

   `days_late` gives 0 for a loan that’s on time, and 0 counts as no. For the option you have to store the new parser in a variable first, as was done for `out` and `back`. The message “Everything is at home” would be a lie here, so give `show` another text for this case.

2. In `store.py`, since only the store can find out who has it. In the `except` part, ask the database for the row and put the name into the message: `drill is with Omar until 2026-04-15`. The command line shows whatever text the error carries, so `cli.py` stays as it is.
3. Add a column `returned` that’s empty while the thing is out, and let `back` fill in the date where it now deletes the row. `thing` can’t be the primary key any longer, because the drill will be in the table many times. Use a numbered `id`, and let SQLite guard the old rule with an index that covers only the open loans:

   ```python run
   import sqlite3

   db = sqlite3.connect(":memory:")
   db.executescript("""
       CREATE TABLE loans (id INTEGER PRIMARY KEY, thing TEXT,
                           person TEXT, returned TEXT);
       CREATE UNIQUE INDEX one_open_loan ON loans(thing)
           WHERE returned IS NULL;
   """)
   add = "INSERT INTO loans (thing, person) VALUES (?, ?)"
   db.execute(add, ("drill", "Omar"))
   db.execute("UPDATE loans SET returned = '2026-04-21'")
   db.execute(add, ("drill", "Sara"))
   try:
       db.execute(add, ("drill", "Lina"))
   except sqlite3.IntegrityError as error:
       print("refused:", error)
   print(db.execute("SELECT person, returned FROM loans").fetchall())
   ```

   ```output
   refused: UNIQUE constraint failed: loans.thing
   [('Omar', '2026-04-21'), ('Sara', None)]
   ```

4. The folder `backups` doesn’t exist. SQLite creates the file but not the folder. Either make the folder before connecting, with `args.db.parent.mkdir(parents=True, exist_ok=True)`, or turn the error into a sentence. The first is kinder, though it also makes a folder when she mistypes the name.
5. There’s no right answer, but there’s a test for a good one. Could somebody else tell from your five lines whether a feature belongs in it? If you wrote more than five, cut it until step 1 fits in an evening.
