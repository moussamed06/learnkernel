# Sample lesson: Let the program choose

Text only. It shows the proposed format with real content. Nothing on the site was built.

- Path: Python, first steps. Lesson 5 of 8
- Before this: lesson 4, "Ask a question" (`input` and `int`)
- Time: about 15 minutes. This is a guess until real beginners try it
- Written for LearnKernel from scratch. No text was copied from another course
- Last checked: 2026-12-30. Every program below was run in Python 3.13.18 and in the browser with Brython 3.15.1. Both gave the same results. The checks accepted all 6 correct answers and refused all 15 wrong ones we tried

Notes in *italics* are for the builder. The learner does not see them.

---

## Let the program choose

**After this lesson you can** make a program do one thing or another, depending on an answer.

### 1. Explain

So far, your programs run every line, from top to bottom. Real programs choose. A shop shows "Sold out" only when nothing is left.

In Python, you choose with `if`. You write a question that is either true or false. If it is true, Python runs the lines under it. If not, Python skips them.

`else` means "in every other case". It has no question of its own.

### 2. Show

Tea costs 2, bread costs 3 and cake costs 4. We only buy things that cost 3 or less.

```python
price = 3

if price <= 3:
    print("Buy it")
else:
    print("Too expensive")
```

```output
Buy it
```

What each part does:

1. **Keep the value.** `price = 3` stores the number.
2. **Ask.** `price <= 3` means "is the price 3 or less?" The line ends with a colon.
3. **If yes.** The line pushed to the right belongs to the `if`. Use four spaces.
4. **If no.** The line under `else` runs instead. `else` starts at the left edge, like `if`, and also ends with a colon.

*The four labels are the same in every lesson that uses `if`. The program is in an editor with a Run button.*

| You write | It asks |
| --- | --- |
| `a < b` | Is a less than b? |
| `a <= b` | Is a less than b, or the same? |
| `a == b` | Are they the same? Two equals signs |
| `a != b` | Are they different? |

**One equals sign stores a value. Two equals signs ask a question.**

### 3. Guess first

Change the first line to `price = 4`. Don't run it yet. What will the program show?

- **Buy it.** *Not this time. 4 is not 3 or less, so Python skips the line under `if`.*
- **Too expensive.** *Yes. The answer to the question is no, so Python runs the line under `else`.*
- **Both lines.** *Python never runs both. It runs the `if` part or the `else` part.*
- **Nothing.** *That would happen without `else`. Here, `else` catches every other case.*

Now run it and see if you were right.

### 4. Try

A cinema is free for children under 12. One part is missing. Replace the `...` with your question.

```python starter
age = int(input("How old are you? "))

if ...:
    print("Free")
else:
    print("Please buy a ticket")
```

*The learner types test answers in a box called "What you will type", one answer per line. It starts with `10`.*

**The check** runs the program four times, with four ages:

| Age typed | Must show |
| --- | --- |
| 10 | Free |
| 11 | Free |
| 12 | Please buy a ticket |
| 30 | Please buy a ticket |

*The check looks at the last line only. The question "How old are you?" does not count. Capital letters and extra spaces do not matter.*

**If it is wrong, the learner sees the reason:**

| What the learner wrote | What the page says |
| --- | --- |
| `age <= 12` | Nearly. At age 12 your program said "Free". Under 12 does not include 12. Which sign leaves 12 out? |
| `age > 12` | Your program does the opposite. At age 10 it said "Please buy a ticket". Read your question aloud: is it asking for young or old people? |
| `age < 11`, `age <= 10` or `age == 10` | Nearly. At age 11 your program said "Please buy a ticket". An 11-year-old is under 12 too. |
| `age = 12` | Python stopped: one `=` stores a value. To ask a question here, use a sign from the table. |
| `...` unchanged | The `...` is still there. Replace it with a question about `age`. |
| The colon was deleted | Python stopped at the `if` line. The line that asks the question must end with a colon `:`. |
| Anything else that fails | With age **(the first age that failed)** your program showed **(their last line)**. We expected **(the right line)**. |

*Python's own message is always shown too, under "What Python said", because learners must learn to read it.*

**Hints.** The learner opens them one at a time:

1. You need three things: the name `age`, a sign, and a number.
2. Say it in words: "is the age less than 12?"
3. It starts like this: `age <`

"Show an answer" appears after the first real try:

```python answer
age = int(input("How old are you? "))

if age < 12:
    print("Free")
else:
    print("Please buy a ticket")
```

### 5. Check yourself

Three questions. Answer without looking up.

**1. What is wrong with this line?** `if name = "Ana":`

- **It needs two equals signs.** *Yes. One stores, two ask.*
- **Names can't go in quotes.** *They can. "Ana" is text, and text needs quotes. Look at the equals sign.*
- **Nothing is wrong.** *Python stops here with a SyntaxError. One equals sign can't ask a question.*

**2. `price` is 3. What does `price < 3` say?**

- **True.** *3 is not less than 3. You may be thinking of `<=`.*
- **False.** *Yes. `<` leaves out the number itself.*

**3. From lesson 4: someone types 7 at an `input`. What does Python give you?**

- **The number 7.** *Not yet. `input` always gives text. That is why we write `int(input(...))`.*
- **The text "7".** *Yes. Use `int` to turn it into a number.*

*Question 3 is always from an older lesson. After the pilot, a "Warm up" at the start of a lesson can bring back questions that went wrong.*

### 6. Small project: one quiz question

Start with an empty editor. Write a program that:

1. asks **What is the capital of Japan?**
2. shows **Right!** if the answer is Tokyo
3. shows **Not quite. It is Tokyo.** for anything else

Keep it. You will use it again in lesson 6, when we count points.

**The check** types `Tokyo` and then `Paris`, and looks at the last line each time.

| What happens | What the page says |
| --- | --- |
| Shows "Right!" for both | Your program says "Right!" even for Paris. Check that your question compares the answer with "Tokyo". |
| Shows "Not quite" for both | "Tokyo" was not accepted. Compare the spelling and the capital T. |
| Python says `NameError: name 'Tokyo' is not defined` | Python looks for something stored as Tokyo and finds nothing. Tokyo is text, so put it in quotes: `"Tokyo"`. |
| Never asks | We didn't see a question. Start with `input(...)` and store the answer. |

Hints:

1. Which lines from the cinema program can you use again?
2. You don't need `int` here. The answer is text.
3. The question to ask is `answer == "Tokyo"`.

One possible answer:

```python project
answer = input("What is the capital of Japan? ")

if answer == "Tokyo":
    print("Right!")
else:
    print("Not quite. It is Tokyo.")
```

**Want more?** Make it accept `tokyo` too. Look back at `.lower()` in lesson 3.

### Done

You are done when the cinema check and the project check are both green. The three questions don't block you.

- **Saved.** This lesson is ticked in this browser.
- **Say it in your own words:** what is the difference between `=` and `==`?
- **Next:** lesson 6, "Repeat, and keep score"

New words in this lesson: **condition** (a question that is true or false), **indent** (spaces at the start of a line).

---

## Notes for the builder

| Part | What it is for | Evidence |
| --- | --- | --- |
| Show, with numbered labels | Worked example with named steps | [findings.md, question 2](findings.md#2-how-people-learn) |
| Guess first | Read and predict before writing | Same |
| Try, then an empty editor | Help that fades | Same |
| Reasons for each wrong answer | Explaining beats "wrong, try again" | Same |
| Question 3 | Recall and spacing | Same |

- Length: the learner reads about 600 words, spread over six short parts.
- The empty page is a small step. The project uses the same shape as the cinema program.
- The lesson needs lesson 3 to teach `.lower()` and lesson 4 to teach `int(input())`.
