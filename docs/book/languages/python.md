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

Go to python.org, open Downloads, and install the version it offers. On Windows, tick the box that adds Python to your PATH before you press Install. Without that box, the next step fails with a message that the command was not found.

Then open a terminal. On Windows it is called Terminal or PowerShell, and on a Mac it is called Terminal. Type this and press Enter:

```console
python3 --version
```

You should see the word Python and a number that starts with 3. On Windows the command may be `python` or `py` instead. Use whichever one answers, everywhere this book says `python3`.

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
