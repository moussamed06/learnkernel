# The plan

Last checked: 2026-12-30. This is a proposal. **Nothing gets built until you approve it.** Facts and sources are in [findings.md](findings.md). Targets and hours here are our judgement or guesses.

## Recommendation

**Build one small pilot: "Your first Python program", eight lessons, from never coded to a working quiz game.** Test it with five real beginners. Then decide about more.

Why Python first:

- Beginners there have the clearest problem: our links lead to a tutorial that says it is not for people new to programming.
- The project already exists on the page: "A quiz that keeps score".
- It runs in the browser with a 1.2 MB download, hosted by us.
- Basic Python changes slowly, so lessons stay correct for longer.

HTML would need no download. But its pages can look right in many ways, so checking answers fairly is harder. It comes second.

---

## Phase 1: the pilot

### What the learner sees

A button on the home page and the Python page: **"Write your first program"**. It opens the path.

| # | Lesson | New idea | Small project |
| --- | --- | --- | --- |
| 1 | Say something | `print`, running code, a first error | Introduce yourself in three lines |
| 2 | Keep a value | Variables, numbers | A small shopping total |
| 3 | Work with text | Joining text, `.lower()` | A name badge |
| 4 | Ask a question | `input`, `int` | Your age in ten years |
| 5 | [Let the program choose](sample-lesson.md) | `if`, `else` | One quiz question |
| 6 | Repeat, and keep score | `for`, `while`, adding up | Three tries to guess |
| 7 | Read an error | The last line, the line number | Repair three broken programs |
| 8 | Build the quiz | Nothing new | **A quiz that keeps score** |

After lesson 8, the page says honestly: "That's all we teach here so far. Next, these places are good." Then today's links follow.

### In the pilot, and not in it

| In | Not yet |
| --- | --- |
| Eight lessons, with hints and reasons | Search |
| Run, stop, and check code | Colours in the editor |
| Continue button | Offline use |
| Save progress to a file, and open it again | Glossary page. New words are explained in the lesson |
| One old question per lesson | The "Warm up" that brings back wrong answers |
| "Report a mistake" link | Translations |

### Lesson template

Every lesson is one Markdown file. This is the shape. The [sample lesson](sample-lesson.md) shows it filled in, written to be read by people. The build format will be stricter.

````markdown
---
id: python-choose          # never changes, so progress survives a new title
title: Let the program choose
path: python-first
order: 5
goal: Make a program do one thing or another, depending on an answer.
needs: [python-ask]
words: [condition, indent]
python: "3.13"
checked: 2026-12-30        # last checked by a person
checked_by: name
sources: []                # link and licence of anything adapted
---

## Explain        One idea, 120 words at most
## Show           One complete example, its output, and its named steps
## Guess first    One question. A reason for every choice
## Try            Task, starter code, checks, likely mistakes, 3 hints, answer
## Check          3 questions. One has `from:` with an older lesson's id
## Project        Task, checks, likely mistakes, 3 hints, one answer
## Done           What is saved, and the next lesson
````

**Rules the build enforces:** all seven parts exist. Every wrong choice has a reason. Every task has three hints and an answer. The example has 12 lines at most. The date is there.

**Done means:** the Try task and the project both pass. Questions never block. "I know this already" also counts, and is shown differently.

### Files to change

New:

| File | What it does |
| --- | --- |
| `docs/lessons/python/*.md` | The eight lessons |
| `tools/build-lessons.mjs` | Turns them into pages, using `page()` from `tools/lib.mjs` |
| `learn-python.html`, and one `learn-python-….html` per lesson | Built pages, in the main folder like all others |
| `assets/js/lesson.js` | Run, check, hints, save, continue |
| `assets/js/run-python.js` | The background worker that runs Python |
| `assets/vendor/brython/` | Two Brython files and its licence |
| `assets/css/lesson.css` | Uses only the variables in `tokens.css` |
| `tests/lessons/` | The tests below |
| `.github/workflows/lessons.yml` | Runs the tests on every pull request |
| `package.json` | Test tools only. The site itself needs none |

Changed:

| File | Change |
| --- | --- |
| `tools/build-home.mjs`, `index.html` | The start button |
| `docs/research/languages/python.md`, `tools/parts.mjs`, `python.html` | The first four stops point to our lessons. Outside links stay as "Read more" |
| `.vercelignore` | Keep `tests` and `package.json` off the site |
| `docs/specs/2026-12-29-learnkernel.md` | Add lessons to the spec, after your approval |

Nothing else changes. The other 74 pages stay as they are.

### How the code runs

1. The page shows all text at once. Python is not loaded yet.
2. The learner taps **Run**. The page loads Python once and shows progress: "Getting Python, 1.2 MB".
3. A background worker runs the code. The page stays usable.
4. After 5 seconds, or when the learner taps **Stop**, the worker ends. The page says: "Your program did not finish. Is there a loop that never stops?"
5. Checks run the program with hidden inputs and compare the last line. The question text of `input()` is left out of the comparison.

`input()` reads from a box, "What you will type". Real back-and-forth typing worked in our test with Pyodide, but only with two extra server settings ([cross-origin isolation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer)). We did not try it with Brython. We leave it for later.

### Tests

Run on every pull request. A red test blocks the merge if you turn that setting on.

1. Every example gives the stated output in real Python.
2. The same in Brython, in a real browser.
3. Every model answer passes. At least two other correct answers pass too.
4. Every listed mistake fails, with the right message.
5. The starter code fails.
6. Endless loops and endless printing stop within 6 seconds.
7. Progress can be saved, deleted, and opened again.
8. No requests to other hosts.
9. Pages work at 390 and 1440 px, with the keyboard only, with contrast of 4.5:1, and readable without JavaScript.

By hand, before launch: **a real iPhone with Safari, a real Android phone, VoiceOver and TalkBack.** We could not test these.

### Who does what

| Step | Who | Time (guess) |
| --- | --- | --- |
| Build the runner, the template and the tests | Claude | One or two sessions |
| Write eight lessons | Claude | One session |
| Check facts in a separate session | Claude, new session | Same day |
| Read and do every lesson | **You, or someone you trust** | 4 hours |
| Watch five beginners | **You, or someone you trust** | 5 to 8 hours |

### How we will know it worked, without tracking

We ask people. We don't measure visitors.

**Before launch: watch five beginners.** They have never coded. At least two don't have English as a first language, and at least two use a phone. Sit beside them, or use a call. Don't help. Write down where they stop.

| Question | Pass |
| --- | --- |
| Do they finish without leaving the site? | 4 of 5 |
| Do they ask for help? | At most once per lesson, on average |
| **A few days later, on an empty page:** can they write a program that asks a question and answers in two ways? | 3 of 5 |
| Can they say what `if` does, in their own words? | 4 of 5 |
| Did the page ever refuse a correct answer? | Never. Each one is a bug |

Five people can't prove that a lesson works for everyone. They can show the worst problems. The pass marks are our judgement.

**After launch,** two voluntary signals: reports through the "Report a mistake" link, and an optional question on the last page that opens a GitHub issue. Reporting needs a GitHub account, and many beginners don't have one. So expect few.

**Stop or change if:** fewer than 3 of 5 finish, or an iPhone can't run the lessons.

---

## Phase 2: a full beginner's start

Only if the pilot passes. One path at a time, each finished and tested before the next.

1. **Python, second ring.** Lists, functions, modules. File lessons need Pyodide, so decide then.
2. **Your first web page.** HTML and CSS, with a preview in a sealed frame.
3. **First JavaScript.** The same preview, with a loop limit.
4. **First SQL.** sql.js.

Add with it: search, a glossary, warm-up questions, and "Save this path for offline".

**Limit:** never more than one unfinished path. If checking falls behind, stop writing.

## Phase 3: decide again

Look at which paths people finish and what they report. Then choose: Git with a practice terminal, more Python, or Arabic.

**Always link out for:** Rust, C, installing tools, GitHub accounts, and professional topics. The site is already good at this.

---

## Main risks

| Risk | What we do |
| --- | --- |
| iPhone Safari fails | Test on a real iPhone in the first week, before writing all eight lessons |
| Brython differs from real Python | Every example runs in both. A difference blocks the lesson |
| Brython needs a loose security setting (`unsafe-eval`) | The site has no such rules today, so nothing gets weaker. If you want strict rules later, allow it only for the lesson worker |
| Brython stops being maintained | Lessons are normal Python. Pyodide can replace it |
| A lesson is wrong | Tests, a separate review, a person, and a report link |
| Safari deletes progress after 7 days of use without a visit | Say it on the page. Offer the progress file |
| The checks refuse correct answers | Compare results, not code. Test several correct answers |
