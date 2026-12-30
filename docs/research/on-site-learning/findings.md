# Can a beginner learn here without leaving? Findings

Last checked: **2026-12-30** for every link and every number on this page. The [link check](#link-check) is at the end.

How to read this page:

- **Fact**: comes from a linked source, from this repository, or from our own test.
- **Judgement**: our opinion, based on the facts.
- **Guess**: a number we could not check. The sum is shown.
- **Not verified**: we tried and could not confirm it.

The short answer (judgement): **yes, for a first path in Python, HTML, CSS, JavaScript or SQL.** All of these run in the browser, with files we host ourselves. The hard part is not the code. It is writing good lessons and having a person check them.

Contents: [1 Gaps](#1-gaps) · [2 How people learn](#2-how-people-learn) · [3 What others do](#3-what-others-do) · [4 Running code](#4-running-code-in-the-page) · [5 Lesson format](#5-lesson-format) · [6 Licences](#6-content-we-may-use) · [7 Accuracy](#7-accuracy) · [8 Finding and continuing](#8-finding-and-continuing) · [9 Access](#9-access) · [10 Effort](#10-effort) · [What we could not verify](#what-we-could-not-verify)

---

## 1. Gaps

### The site today (fact)

We counted the repository and opened six live pages at 390 px wide.

| Your description | What we found |
| --- | --- |
| 76 static pages | Correct: 17 fields, 19 languages, 24 frameworks, 12 "how it works", 4 overview pages |
| 92 research files | Correct, plus one README |
| Nearly every stop sends the learner away | Correct. All roadmap stops but one link to another site: 1,464 stops with 3,315 links. The exception is "Server side" on the games page |
| No lessons, editor, quizzes or search | Correct. Demos exist, but nothing checks an answer |
| No requests to other hosts | Correct on all six pages. No page scrolled sideways |

At phone width the six pages are 14,000 to 30,000 px tall. Frontend is the tallest, with 207 outgoing links.

### Outgoing links by type (fact, with a limit)

The site has 6,770 outgoing links to 4,957 different addresses. We sorted the 5,628 that help people learn: roadmap stops and the course shelf. We left out the rest, such as history, AI notes and price sources.

| Type | Whole site | Roadmap stops only | Python page | Frontend page |
| --- | --- | --- | --- | --- |
| Lesson or course | 2,036 | 1,485 | 14 | 73 |
| Docs | 2,185 | 1,669 | 13 | 78 |
| Tool or library | 485 | 5 | 6 | 14 |
| Video | 469 | 101 | 3 | 9 |
| Code to read | 367 | 0 | 5 | 10 |
| **Practice** | **86** | **55** | **1** | **0** |

*Limit: a script sorted the links by address and shelf. In a random sample of 40, we would move about 7. Most of those moves are between "lesson" and "docs". Read those two rows as rough. "Practice" was matched against a list of known practice sites, so some may be missed.*

**Judgement:** practice is the biggest gap. Under 2% of the learning links lead to practice.

### Beginner A: starts Python

Path: [python.html](https://www.learnkernel.site/python.html), first ring, project "A quiz that keeps score".

| Step | Must leave? | Why |
| --- | --- | --- |
| Read what Python is | No | The page explains it |
| Get a place to write code | **Yes** | The page shows code but cannot run it |
| Variables and text | **Yes** | Links to the official tutorial |
| if, for and while | **Yes** | Same tutorial |
| Input | **Yes** | Links to a reference page, not a lesson |
| Reading an error | **Yes** | Same tutorial |
| Practise | **Yes** | No exercises here |
| Build the quiz | **Yes** | One sentence describes it. No steps, no check |
| Know if it is right | **Yes** | Nothing checks it |
| Tick the stop | No | Saved in the browser |

**The most serious problem:** the official tutorial says it is "designed for programmers that are *new* to the Python language, *not* beginners who are new to programming" ([Python tutorial](https://docs.python.org/3/tutorial/index.html)). Yet 14 of the 16 Python stops go to docs.python.org. Our own page calls that tutorial better as a second read.

### Beginner B: starts Frontend

Path: [frontend.html](https://www.learnkernel.site/frontend.html), 32 stops with 123 links.

| Step | Must leave? | Why |
| --- | --- | --- |
| See what HTML, CSS and JavaScript each do | No | The demo at the top shows it |
| How the web works | **Yes** | Six links to other sites. Our own [internet page](https://www.learnkernel.site/internet.html) covers part of this |
| HTML and CSS basics | **Yes** | Links to MDN and web.dev |
| Write a first page and see it | **Yes** | No editor, no preview |
| Git and GitHub | **Yes** | Needs an install and an account. This comes in the first ring |
| JavaScript | **Yes** | One stop is a whole MDN module |
| Practise or check anything | **Yes** | No practice link on this page |
| Know what to skip | No | "Learn", "Later" and "Skip" labels help |

### Beginner C: has never coded

1. **Home page.** Three friendly questions suggest a field. This works well. Choosing the first answer to each gives Frontend.
2. **The field page.** It starts with "how the internet works", "HTTP" and "DNS", each on another site.
3. **Stuck.** We found no page for a first-time coder that says what a program is, where you type it, how you run it, and what to do when it breaks. The [debugging page](https://www.learnkernel.site/debugging.html) is useful, but for people who already code.

**Judgement:** this person has the largest gap. They need one button: "Write your first program now". The Python path in our plan starts there.

---

## 2. How people learn

"Strength" means strength **for beginner programmers**. Many good studies are about other subjects. For most papers we could read only the summary (abstract), so treat the details with care.

| Idea | Strength | What the evidence says | What we should do (judgement) |
| --- | --- | --- | --- |
| **Worked examples** | Weak to moderate | Across 60 studies in all subjects, people with little knowledge learn better with much help of any kind, not only examples (d = 0.505). People who know more do better with less ([Tetzlaff 2025](https://doi.org/10.1016/j.learninstruc.2025.102142)). In a programming course, named steps improved quizzes but not exams ([Margulieux 2020](https://stemeducationjournal.springeropen.com/articles/10.1186/s40594-020-00222-7)). Another programming study did not find the expected gain ([Morrison 2015](https://doi.org/10.1145/2787622.2787733)) | Start each lesson with a finished example and named steps |
| **Fading help** | Weak to moderate | Taking away steps one at a time helped with similar problems, less surely with new ones. That study was not about code ([Atkinson 2003](https://doi.org/10.1037/0022-0663.95.4.774)) | Full example, then one gap, then an empty editor |
| **Retrieval practice** (recall from memory) | Weak to moderate | Gains in school classes (g = 0.37, in a review of 53 studies of three methods, [Ruitenburg 2026](https://link.springer.com/article/10.1007/s10648-026-10225-5)). For programming we found only a link between practice and grades, not proof of cause ([YeckehZaare 2019](https://doi.org/10.1145/3291279.3339411)) | Three short questions per lesson |
| **Spacing** (review over days) | Weak to moderate | Two reviews of classrooms disagree on size: d = 0.54 ([Mawson & Kang 2025](https://www.mdpi.com/2076-328X/15/6/771)) and g = 0.20 in schools ([Ruitenburg 2026](https://link.springer.com/article/10.1007/s10648-026-10225-5)). In a test with 200 new programmers, practice every 3 days beat every 7 days ([Li 2021](https://doi.org/10.1177/18344909211008264)) | One old question in each lesson. A short warm up |
| **Feedback that explains** | Moderate | In computer lessons, explaining the answer had an effect of 0.49. Saying only right or wrong: 0.05 ([Van der Kleij 2015](https://doi.org/10.3102/0034654314564881)). Not about code | A reason for every wrong answer |
| **Immediate feedback** | Not settled | In the same review, delayed feedback had lower effects. Whether timing matters differently for simple and complex learning was not significant | Fast checks are useful, but the explanation matters more |
| **Rewritten error messages** | Mixed | One study found fewer errors ([Becker 2016](https://doi.org/10.1080/08993408.2016.1225464)). Two found no clear gain ([Denny 2014](https://doi.org/10.1145/2591708.2591748), [Pettit 2017](https://digitalcommons.acu.edu/info_tech_computing/6/)) | Always show Python's own message. Add one plain sentence |
| **Small projects** | Weak | One research group reports better grades with many small programs ([Allen 2019](https://peer.asee.org/33084.pdf)). A review of project learning is about groups with teachers ([Zhang & Ma 2023](https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1202728/full)) | Keep them small. Do not claim they are proven |
| **Predict, then run** | Weak | We found no test of predicting alone. 493 pupils aged 11 to 14 did better than a control group with PRIMM: predict, run, investigate, modify, make. They had teachers ([Sentance 2019](https://doi.org/10.1080/08993408.2019.1608781)). A small test (24 people) of reading code line by line also helped ([Xie 2018](https://doi.org/10.1145/3159450.3159527)) | A "Guess first" step in each lesson |
| **Putting lines in order** (Parsons problems) | Moderate for saving time | Faster than writing code, with no clear loss in learning ([Ericson 2017](https://doi.org/10.1145/3141880.3141895)). A review says more tests are needed ([Du 2020](https://doi.org/10.1145/3373165.3373187)) | Good on phones, where typing is slow. Add it after the pilot |

Three more findings:

- **Most people who sign up for large open online courses do not finish (strong).** The middle completion rate across 221 courses was 12.6% of those enrolled ([Jordan 2015](https://www.irrodl.org/index.php/irrodl/article/view/2112)). It can be much better: in a study of programming courses, 34% to 60.5% finished. There, weekly drop-out was highest in the first weeks ([Rõõm 2021](https://www.mdpi.com/2227-7102/11/10/643)). So the first lessons need the most care (judgement).
- **English is a real barrier (moderate).** In a survey with 840 answers, learners asked for simple English without slang, more pictures, and word lists ([Guo 2018](https://pg.ucsd.edu/publications/non-native-english-speakers-learning-programming_CHI-2018.pdf)). We found little proof of which fix works best.
- **AI help is mixed.** Across the 10 studies in one review that measured learning, AI had no clear effect ([Maier 2026](https://arxiv.org/abs/2605.04779), a preprint). Among 21 beginners, those who struggled could end up thinking they knew more than they did ([Prather 2024](https://doi.org/10.1145/3632620.3671116)). We do not suggest an AI tutor.

**Not found:** a study that compares video with text for programming, or proof of the best lesson length. A study of course videos found that the middle (median) watching time was 6 minutes or less, however long the video ([Guo 2014](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf)). It measured watching, not learning.

---

## 3. What others do

We opened real lessons where we could, without an account. **Complaints come from single people. They are not statistics.**

| Site | How a lesson works | Feedback on a wrong answer | Free? | A beginner's complaint |
| --- | --- | --- | --- | --- |
| **freeCodeCamp** | One tiny task per screen, with an editor ([example](https://www.freecodecamp.org/learn/python-v9/workshop-report-card-printer/step-2)) | A test with a written message: "You should call print() with name as its argument." | All free ([about](http://www.freecodecamp.org/about)) | Could pass steps, but not write from a blank page ([forum](https://forum.freecodecamp.org/t/am-i-learning-understanding/671880)) |
| **The Odin Project** | Long text, outside reading, then tasks on your own computer ([example](https://www.theodinproject.com/lessons/foundations-fundamentals-part-1)) | None on the page. A community helps | All free ([FAQ](https://www.theodinproject.com/faq)) | Confusing to read five different articles ([Reddit](https://www.reddit.com/r/learnprogramming/comments/107w0u5/the_odin_project_linking_to_so_many_inconsistent)) |
| **Scrimba** | A short recording inside a live editor ([example](https://scrimba.com/learn-javascript-c0v/~02)) | AI judges the code, and can be wrong ([Scrimba](https://scrimba.com/articles/instant-feedback)) | Intro courses, with few challenges ([prices](https://scrimba.com/pricing)) | Locked out after a few lessons ([Trustpilot](https://www.trustpilot.com/review/scrimba.com)) |
| **Exercism** | Reading, then an exercise with tests ([example](https://exercism.org/tracks/python/exercises/guidos-gorgeous-lasagna)) | Test results, then volunteers, who can take days ([docs](https://exercism.org/docs/using/feedback)) | All free. Account needed | "NOT for beginners" ([Trustpilot](https://www.trustpilot.com/review/exercism.org)) |
| **Khan Academy** | Read programs, then change them, then make your own ([course](https://en.khanacademy.org/computing/intro-to-python-fundamentals/x5279a44ae0ab15d6:computational-thinking-with-variables/x5279a44ae0ab15d6:the-programming-platform/a/course-intro)) | Step-by-step automatic checks. *The editor did not load for us* | Free ([page](https://www.khanacademy.org/downloads)). The AI tutor costs money | The checker refused code because of a site bug ([forum](https://support.khanacademy.org/hc/en-us/community/posts/26357044096013-Intro-to-computer-science-Python-question)) |
| **W3Schools** | Short text, example, "Try it Yourself" ([example](https://www.w3schools.com/python/python_variables.asp)) | "Wrong Answer! Try Again", with no reason ([exercise](https://www.w3schools.com/python/exercise.asp?x=xrcise_variables1)) | Tutorials free. Paid plans for more ([plans](https://www.w3schools.com/plus/index.php)) | The order seems random ([Reddit](https://www.reddit.com/r/learnprogramming/comments/tcxd7n/am_i_the_only_person_who_thinks_w3schools_isnt_a)) |
| **MDN** | Long article with goals at the top ([example](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables)) | No check on its own tasks. A "show solution" link ([tasks](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Test_your_skills/Variables)) | Articles free. Partner course partly paid ([about](https://developer.mozilla.org/en-US/docs/Learn_web_development/About)) | Overwhelming ([Reddit](https://www.reddit.com/r/webdev/comments/1l427ez/i_find_it_very_hard_to_read_through_mdn_docs)). That post is about MDN docs in general |
| **CS50P** | Lecture video, notes, then problems ([week 0](https://cs50.harvard.edu/python/weeks/0/)) | Shows input, expected output and your output ([problem](https://cs50.harvard.edu/python/psets/0/indoor/)) | Free. GitHub account needed to submit ([FAQ](https://cs50.harvard.edu/python/faqs/)) | Problems use things not yet taught ([Reddit](https://www.reddit.com/r/cs50/comments/vpqp6g/cs50p_problem_sets_are_so_hard/)) |
| **Codecademy** | *Site was down (503). From its help pages:* text, task, Run, next ([help](https://help.codecademy.com/hc/en-us/articles/14298560842267-How-Lessons-and-Projects-Differ-in-Codecademy-s-Learning-Environment)) | An error message, then "View Solution" | Part free. Python 3 course is paid ([help](https://help.codecademy.com/hc/en-us/articles/360022052834-Price-of-Codecademy)) | Later projects were out of reach ([old review](https://www.switchup.org/bootcamps/codecademy)) |
| **Brilliant** | *Lesson not opened: sign-up needed.* Its help page describes hands-on problems ([help](https://brilliant.org/help/courses-and-curriculum/what-subjects-does-brilliant-teach)) | Instant, with an AI tutor ([help](https://brilliant.org/help/features/how-does-koji-work)) | A daily free amount ([help](https://brilliant.org/help/pricing-and-plans/what-s-the-difference-between-free-and-premium)) | Not enough explanation in the Python part ([review](https://cedarlila.substack.com/p/a-review-brilliant)) |
| **futurecoder** (extra) | Text and an editor on one page, no account ([course](https://futurecoder.io/course/)) | Hints one by one, then the answer | Free, open source ([code](https://github.com/alexmojaki/futurecoder)) | Not checked |

**What to borrow (judgement)**

- freeCodeCamp: a test message that names what is missing
- CS50: typed, expected, and your result side by side
- Khan Academy: read, change, create
- futurecoder: a ladder of hints
- MDN: "after this you can" at the top

**What to avoid (judgement)**

- "Wrong, try again" with no reason
- Hundreds of fill-in steps with no blank page
- Outside reading for the core idea
- AI as the judge
- A jump from guided steps to a big project

---

## 4. Running code in the page

### How we tested

We built throwaway pages outside the repository and served all files ourselves.

- **Browser:** headless Chromium in a cloud container with 4 cores.
- **"Slow phone":** 1.6 Mbps, 150 ms delay, processor slowed 4 times. **"4G":** 9 Mbps, 60 ms, slowed 4 times.
- **Time:** from opening the page to the first printed result. "Again" means the files were already saved.
- **Size:** compressed download, unless marked.
- **Not tested: Safari, any iPhone, Firefox, any real phone.** The slow figures imitate a phone. They do not replace one.

### Results (fact)

| Language: tool | Licence | Download | Computer, first / again | Slow phone, first / again | 4G, first / again |
| --- | --- | --- | --- | --- | --- |
| JavaScript: the browser itself | none needed | 3 KB | 0.03 s / 0.03 s | 0.3 s / 0.1 s | 0.2 s / 0.1 s |
| Python: Brython 3.15.1, core only | BSD-3 | 217 KB | 0.1 s / 0.04 s | 1.7 s / 0.2 s | 0.7 s / 0.2 s |
| **Python: Brython with its library** | BSD-3 | 1.2 MB | 0.5 s / 0.4 s | 8.3 s / 1.5 s | 3.9 s / 1.7 s |
| Python: Pyodide 314.0.8 | MPL-2.0 | 5.9 MB | 2 s / 1.6 s | 39.6 s / 8.9 s | 15.4 s / 7.6 s |
| Python: MicroPython 1.29 | MIT | 219 KB | 0.05 s / 0.03 s | 1.7 s / 0.1 s | 0.5 s / 0.1 s |
| Python: Skulpt 1.2.0 | MIT | 216 KB | 0.07 s / 0.04 s | 1.7 s / 0.2 s | 0.6 s / 0.2 s |
| SQL: sql.js 1.17.0 (SQLite) | MIT | 339 KB | 0.06 s / 0.03 s | 2.3 s / 0.1 s | 0.7 s / 0.1 s |
| SQL: PGlite 0.6.4 (PostgreSQL) | Apache-2.0 | 9.6 MB | 2.1 s / 1.9 s | over 50 s, stopped | not measured |
| TypeScript 6, with type checks | Apache-2.0 | 0.9 MB | 0.4 s / 0.2 s | not measured | not measured |
| TypeScript: Sucrase, no type checks | MIT | 47 KB | 0.04 s / 0.01 s | 0.6 s / 0.05 s | 0.3 s / 0.04 s |
| Git: isomorphic-git 1.47.2 | MIT | 95 KB | 0.2 s / 0.1 s | 1.3 s / 0.4 s | 0.8 s / 0.5 s |
| Terminal: just-bash 3.6.5 (imitation) | Apache-2.0 | 346 KB | 0.1 s / 0.02 s | 2.3 s / 0.1 s | 0.8 s / 0.1 s |
| C: YoWASP clang 22 | Apache-2.0 in its README, ISC on npm. Ask before use | 20.8 MB | 1 s / 1 s | not measured | not measured |
| Go: yaegi 0.16.3 | Apache-2.0 | 7.2 MB | 0.6 s / 0.3 s | over 50 s, stopped | 8.1 s / 7.2 s |

*Computer times came from a local server, so they show start time, not download time. Read the phone and 4G columns for real life.*

### Python: which one? (fact, then judgement)

We ran 94 small beginner programs and compared them with normal Python 3.13.

| | Same result | Start in the background | Stops an endless loop | New start after that |
| --- | --- | --- | --- | --- |
| Pyodide | 94 of 94 | 2.9 s | Yes | about 2 s |
| Brython with library | 90 of 94 | 0.2 s | Yes | 0.1 s |

- Brython's four differences: writing a file, and the wording of three error messages.
- In an earlier set of 34 programs, MicroPython matched 21 and Skulpt 20. MicroPython printed our own site's dictionary example in a different order. We dropped both.
- Pyodide is tested with Safari 16.4 and recommends that version or newer ([Pyodide](https://pyodide.org/en/stable/usage/index.html)). Brython says it works in all modern browsers, "including on smartphones" ([Brython](https://www.brython.info/static_doc/3.15/en/faq.html)). **We did not test either claim.**

**Judgement:** use **Brython for first lessons**. It is a fifth of the size and starts fast. Use Pyodide later, only for lessons that need files or data libraries. Lessons must avoid the known differences, or explain them. Our automatic tests can enforce that.

### By language

| Language | In the browser? | Plain verdict |
| --- | --- | --- |
| HTML, CSS | Yes, no download | Do it. Use a sealed frame (`<iframe sandbox>`) |
| JavaScript | Yes, no download | Do it. Needs a stop for endless loops |
| Python | Yes | Do it, with Brython |
| SQL | Yes | Do it, with sql.js. It teaches SQLite, not PostgreSQL |
| TypeScript | Yes | Possible. The new TypeScript 7 package on npm holds native programs, not browser JavaScript, so we used version 6. That may become old |
| Git | Yes | Possible for add, commit, branch and conflicts. We tested a real conflict. GitHub itself cannot be copied |
| Terminal | Imitation only | Good for `ls`, `cd`, `cat`. It is not a real computer |
| Go | Partly | Heavy. yaegi's page says it supports Go 1.21 and 1.22 ([yaegi](https://raw.githubusercontent.com/traefik/yaegi/master/README.md)). The official playground runs on a server ([go.dev](https://go.dev/play/)) |
| Java | Partly | TeaVM's compiler ran "Hello, world!" on [its own page](https://teavm.org/playground.html). The three main files are 6.7 MB before compression. Apache-2.0, but it contains OpenJDK parts under GPLv2 with the Classpath Exception ([README](https://raw.githubusercontent.com/konsoletyper/teavm-javac/master/README.md)). CheerpJ's free version must load from its own servers ([licence](https://cheerpj.com/docs/licensing)), which breaks our self-hosting rule |
| C | It runs, but teaches wrong things | 20.8 MB. Two memory mistakes printed a number where a real computer may crash |
| Rust | **No** | The browser version calls itself a proof of concept and "extremely experimental" ([Rubri](https://raw.githubusercontent.com/LyonSyonII/rubri/main/README.md)) |

**Said plainly: Rust and C can't be taught well here without a server. Go and Java can run, but not well enough for a beginner on a phone.** For these, link out honestly, or show code with its output.

### Safety (fact, from our tests)

- **Endless loops.** Python in a background worker can be stopped. The page stays usable.
- **JavaScript lessons.** A sealed frame could not read our page or saved progress. But in one of our two Chromium builds, an endless loop in the frame froze the whole page. So run plain JavaScript in a worker, and add a loop limit for page lessons.
- **Never use `allow-scripts` and `allow-same-origin` together.** MDN strongly discourages it, because the frame can remove its own protection ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe)).
- **Security rules (CSP).** The live site sends none today. Pyodide ran under strict rules with one small exception, `'wasm-unsafe-eval'`. Brython needs a wider one, `'unsafe-eval'`. Without it, it did not start. With it, it ran.
- **A worker shares our web address.** Code in it can request files from our site. This is a low risk while learners run only code they typed. **Don't add "share my code" links that run by themselves** (judgement).

### Offline (fact)

A service worker saved the Brython page. We cut the network, reloaded, and code still ran. Service workers are made for this ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)). Safari was not tested.

---

## 5. Lesson format

This section is judgement, built on questions 2 and 3. See the [sample lesson](sample-lesson.md).

| Part | What happens | Limit |
| --- | --- | --- |
| **Goal** | "After this lesson you can…" One sentence | 20 words |
| **1. Explain** | One idea, with one everyday example | 120 words |
| **2. Show** | A complete example that runs. Each part has a named step | 12 lines of code |
| **3. Guess first** | Change one thing. Predict the result, then run it | 1 question |
| **4. Try** | The same shape, with one gap. Checked by the page | 1 task |
| **5. Check** | Three questions. One is from an older lesson | 3 questions |
| **6. Small project** | Empty editor. Use the idea again | 5 to 10 lines |

The brief asked for explain, show, try, check, small project. We added only "Guess first".

- **Length:** 10 to 20 minutes, about 600 words. This is a **guess**. No study gives a best length.
- **One new idea per lesson.** At most three new words, each explained where it first appears.
- **Reading level:** short sentences, about 15 words or fewer. Common words. No idioms and no jokes inside instructions. WCAG's strictest level asks for text that people can read after about nine years of school ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html)). Aim for that.
- **Hints:** three, opened one at a time. (1) What to think about. (2) The idea in words. (3) The start of the line. "Show an answer" appears after one real try, and does not punish.
- **Wrong answers:** every wrong choice has its own reason. Every code task lists its three to five most likely mistakes. Everything else shows: what we typed, what we expected, what you got.
- **Error messages:** show the original, plus one plain sentence.
- **Done means:** the Try task and the project both pass. Quiz answers never block. A learner may also tick "I know this already".

**Does it fit every topic?** Mostly.

| Topic | "Try" becomes | "Check" becomes |
| --- | --- | --- |
| Python, JavaScript | Complete a program | Run it with hidden inputs |
| HTML, CSS | Complete a page | Look at the finished page, not the text |
| SQL | Complete a query | Compare result tables |
| Git, terminal | Type commands | Look at the state of the folder |
| Ideas such as DNS or garbage collection | Put steps in order, or use one of our demos | Questions only |

---

## 6. Content we may use

This is a careful reading, not legal advice. All licence pages were opened on 2026-12-30.

**Two facts shape this section.** The site is free, but it has a Ko-fi donation link. And Creative Commons does not say whether donations count as commercial: its page on [NonCommercial](https://wiki.creativecommons.org/wiki/NonCommercial_interpretation) does not mention them.

### Safe to copy or adapt, with credit

| Source | Licence | Our duty |
| --- | --- | --- |
| [Python documentation](https://docs.python.org/3/license.html) | PSF License v2. Code examples also 0BSD | Text: keep the licence and copyright notice, and summarise changes. Code under 0BSD: nothing |
| [web.dev](https://developers.google.com/terms/site-policies) | CC BY 4.0. Code Apache 2.0 | Credit, link, licence, say what changed. Check each page's footer |
| [React docs](https://raw.githubusercontent.com/reactjs/react.dev/main/README.md) | CC BY 4.0 | Same |
| [TypeScript handbook](https://raw.githubusercontent.com/microsoft/TypeScript-Website/v2/README.md) | CC BY 4.0. Code MIT | Same, plus the MIT notice for code |
| [Go website](https://go.dev/copyright) | CC BY 4.0. Code BSD | Same, plus the BSD notice for code |
| [GitHub Docs](https://raw.githubusercontent.com/github/docs/main/LICENSE) | CC BY 4.0. [Code MIT](https://raw.githubusercontent.com/github/docs/main/LICENSE-CODE) | Same, plus the MIT notice for code |
| [Software Carpentry](https://swcarpentry.github.io/python-novice-inflammation/LICENSE.html) | CC BY 4.0. Code MIT | Credit "The Carpentries", link the source and the licence, say what changed. Plus the MIT notice for code |
| [Rust Book](https://raw.githubusercontent.com/rust-lang/book/main/COPYRIGHT) | MIT or Apache 2.0 | Keep the notice |
| [Node.js](https://raw.githubusercontent.com/nodejs/nodejs.org/main/LICENSE) | MIT | Keep the notice |
| [futurecoder](https://raw.githubusercontent.com/alexmojaki/futurecoder/master/LICENSE.txt) | MIT, course text included | Keep the notice |
| Exercism [Python](https://raw.githubusercontent.com/exercism/python/main/LICENSE) and [JavaScript](https://raw.githubusercontent.com/exercism/javascript/main/LICENSE) exercises | MIT | Keep the notice. Use the repositories, not the website text |
| [Learn Git Branching](https://raw.githubusercontent.com/pcottle/learnGitBranching/main/LICENSE.md) | MIT | Keep the notice |
| [SQLite docs](https://sqlite.org/copyright.html) | Public domain | Nothing |
| [PostgreSQL docs](https://www.postgresql.org/about/licence/) | PostgreSQL Licence | Keep the notice |
| [MDN code samples](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license) | CC0 since 20 August 2010 | Nothing. Older samples are MIT |

### Allowed, but the lesson must carry the same licence (share-alike)

| Source | Licence |
| --- | --- |
| [MDN text](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license) | CC BY-SA 2.5 or later |
| [Raspberry Pi projects](https://www.raspberrypi.org/creative-commons/) | CC BY-SA 4.0 |
| [Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Reusing_Wikipedia_content), [Wikibooks](https://en.wikibooks.org/wiki/Wikibooks:Copyrights) | CC BY-SA 4.0 |
| [A Byte of Python](https://python.swaroopch.com/) | CC BY-SA 4.0. Code BSD |
| [Dive Into Python 3](https://diveintopython3.net/about.html) | CC BY-SA 3.0. Code MIT |

If we rewrite such a text, our version must use the same licence, name the author, link the source, and say what changed ([licence text, section 3](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en)). A separate lesson beside it does not have to ([Creative Commons FAQ](https://creativecommons.org/faq/) on collections). **Judgement:** avoid these for now, to keep one simple licence.

### Avoid: non-commercial only

The donation link makes these uncertain. Link to them. Don't copy.

[Pro Git](https://raw.githubusercontent.com/progit/progit2/main/LICENSE.asc) · [Think Python](https://allendowney.github.io/ThinkPython/chap00.html) text (its code is MIT) · [Automate the Boring Stuff](https://automatetheboringstuff.com/2e/chapter0/) · [Eloquent JavaScript](https://eloquentjavascript.net/) text (its code is MIT) · [javascript.info](https://raw.githubusercontent.com/javascript-tutorial/en.javascript.info/master/LICENSE.md) · [CS50](https://cs50.harvard.edu/x/license/) · [MIT OpenCourseWare](https://ocw.mit.edu/pages/privacy-and-terms-of-use/) · [Missing Semester](https://raw.githubusercontent.com/missing-semester/missing-semester/master/license.md) · [Helsinki Python course](https://programming-26.mooc.fi/credits/) · [Full Stack Open](https://fullstackopen.com/en/) · [The Odin Project](https://raw.githubusercontent.com/TheOdinProject/curriculum/main/license.md) · [Composing Programs](https://composingprograms.com/3ed/) · [OpenStax Python](https://openstax.org/books/introduction-python-programming/pages/preface), which also forbids feeding its text to AI models without permission

### Not allowed, or not clear

| Source | Why |
| --- | --- |
| [freeCodeCamp lessons](https://raw.githubusercontent.com/freeCodeCamp/freeCodeCamp/main/README.md) | Only the software is open. The lessons are not |
| [W3Schools](https://www.w3schools.com/about/about_copyright.asp), [Launch School](https://launchschool.com/books/python/read/copyright), [Khan Academy](https://www.khanacademy.org/about/docs/khan-academy-terms-of-service), Codecademy | All rights reserved, unless a page says otherwise. Codecademy's terms were read from a saved copy |
| [Most W3C accessibility guides](https://www.w3.org/WAI/about/using-wai-material/) | May be copied whole, not changed |
| [Python for Everybody](https://www.py4e.com/book) | Says CC BY 4.0, but is adapted from Think Python. We could not confirm the chain |
| [Teach Computing Curriculum](https://teachcomputing.org/terms-conditions) (UK schools) | The terms conflict. They give teaching resources the Open Government Licence 3.0, but also forbid using downloaded files on another website without written consent. Ask first |
| [30 Days of Python](https://raw.githubusercontent.com/Asabeneh/30-Days-Of-Python/master/readme.md) | No licence found |
| [Exercism website text](https://exercism.org/docs/using/legal/terms-of-service) | Copyright Exercism |
| [Think CS (Runestone)](https://runestone.academy/ns/books/published/thinkcspy/FrontBackMatter/copyright.html) | GNU FDL. Allowed, but the rules are heavy |
| YouTube videos | The [terms](https://www.youtube.com/t/terms) forbid downloading. For [videos marked CC BY](https://support.google.com/youtube/answer/2797468), get the file from the author. Embedding would contact another host, which breaks our rule |

### What must we write ourselves? (judgement)

**All lesson text.** The safe sources are mostly reference texts or material for classes. None matches our format, our reading level or our four rings. Use the safe sources to check facts and to find exercise ideas. This also keeps the licence simple.

One open point from the existing research: roadmap.sh's terms ban derivative works, and [our README](../README.md) says to ask them before publishing the curricula. We did not settle that here.

---

## 7. Accuracy

### Automatic tests for every example

Each lesson is one Markdown file with marked code blocks. A script reads that file, so the lesson and its test cannot drift apart. We tried this on the sample lesson. Its checks accepted all 6 correct answers and refused all 15 wrong ones, in Python 3.13.18 and in Brython.

| Test | What it catches |
| --- | --- |
| Run every example in real Python | Wrong code, wrong output |
| Run it again in a real browser with Brython | Differences between the two |
| Run the model answer against the checks | A check that refuses a correct answer |
| Run each listed mistake against the checks | A wrong answer that passes, or the wrong explanation |
| Run the unfinished starter code | A task that is "done" before it starts |
| Try two or three different correct answers | A check that is too strict |
| Check the format | Missing hints, reasons or dates, or too many words |
| Check links, contrast and phone width | The rules the site already has |

The repository has no automatic checks on pull requests today (fact). GitHub Actions can run these. It is free for public repositories on standard machines ([GitHub](https://docs.github.com/en/billing/concepts/product-billing/github-actions)).

### Who checks lessons written by AI?

Tests can prove that code runs. They cannot prove that an explanation is true, clear or kind. Four steps, in order (judgement):

1. **Automatic tests.** All green, or the lesson stops here.
2. **A separate AI review.** A new session that did not write the lesson. It checks each statement against the official docs, with a link. It may only report problems. AI can miss mistakes too, so this is a filter, not approval.
3. **A person reads and does the lesson.** You, or someone you trust. Nothing goes live without this.
4. **A real beginner tries it** for every new path. See the [plan](plan.md).

Each lesson shows its "last checked" date, the Python version, and a "Report a mistake" link to GitHub.

---

## 8. Finding and continuing

| Need | Proposal | Facts behind it |
| --- | --- | --- |
| **Search** | One list of all pages and stops, made when the site is built. Search runs in the browser | We built one from today's 76 pages: 1,540 entries. The list is 32 KB and the small library [MiniSearch](https://registry.npmjs.org/minisearch/latest) (MIT) is 17 KB, both compressed. It loads only when someone opens search |
| **Continue where you left off** | Save the last lesson, step and code in the browser. Show one "Continue" button | The site already saves ticks in `localStorage` |
| **Review** | A "Warm up" of up to three questions at the start of a lesson. Wrong answers return first | See spacing in question 2. No reminders, no streaks |
| **Glossary** | One page. In lessons, a tap on a new word opens its meaning | Learners asked for this in [Guo 2018](https://pg.ucsd.edu/publications/non-native-english-speakers-learning-programming_CHI-2018.pdf) |
| **Move to another device** | A "Save my progress" button makes a small file. Open it on the other device. For ticks only, a short code can also work | No account, no server |

**An important problem that already exists.** Safari deletes data saved by a site's scripts after 7 days of Safari use without a visit to that site. This includes `localStorage` and offline files ([WebKit](https://webkit.org/tracking-prevention/)). So an iPhone user who takes a break can lose their ticks **today**. A site added to the home screen has its own counter ([WebKit](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/)). We can't switch this off. We can warn people, and offer the progress file.

---

## 9. Access

| Area | What we need |
| --- | --- |
| **Phones** | Text first, editor below, result under the editor. Buttons at least 44 px (already our rule). A row of keys for `:` `"` `(` `)` `=` and indent, because these are slow to find on a phone. Turn off automatic capitals and spelling in the editor |
| **Slow connections** | Text and questions work at once. Python loads after the text, or when the learner taps Run. Show the size and progress. Never block reading |
| **Offline** | A service worker saves the lesson path and Python after the first visit. Make this a clear choice: "Save this path for offline (about 1.5 MB)". *That size is a guess* |
| **Without JavaScript** | The lesson, example, output and answers stay readable |
| **Keyboard** | People must be able to leave the editor with the keyboard. This is a basic accessibility rule ([WCAG 2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)). CodeMirror leaves the Tab key alone by default for this reason ([CodeMirror](https://codemirror.net/examples/tab/)) |
| **Screen readers** | Results must be announced without moving the focus ([WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)). Use words, not only colour: "Passed" and "Not yet" |
| **Translation** | Keep the text apart from the code and checks. Give each lesson a fixed ID. Avoid text inside pictures |
| **Arabic** | Set `dir="rtl"` on the page and keep code `dir="ltr"` ([MDN on dir](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir)). Use CSS that says "start" and "end", not "left" and "right". Our two fonts are hosted with Latin letters only, so Arabic needs another font. That changes the brand, so you decide |

**The editor (judgement).** Start the pilot with a plain text box. It weighs nothing, works with screen readers and phone keyboards, and keeps the Tab key free. CodeMirror 6 (MIT) added 132 KB compressed in our test. Add it only if beginners in the pilot miss colours and line numbers.

Real testing with VoiceOver, TalkBack and an iPhone is still needed. We did none.

---

## 10. Effort

**Everything here is a guess unless marked as a fact.** The sums are shown so you can change them.

### How many lessons is "complete"?

Facts for comparison: Harvard's CS50P has ten weeks ([course](https://cs50.harvard.edu/python/)). Software Carpentry's Python lesson has 12 parts ([lesson](https://swcarpentry.github.io/python-novice-inflammation/)). Helsinki's two courses have 14 parts together ([course](https://programming-26.mooc.fi/)).

| Scope | Count | How we got there |
| --- | --- | --- |
| Pilot: Python, first ring | **8 lessons** | 4 stops, plus a start, a finish and the steps between |
| One language: all of Python | **about 32 lessons** | 14 "Learn" stops × 2 = 28, plus 4 project lessons |
| One field: Frontend | **about 80 to 100 lessons** | The curriculum marks 77 skills as "Learn". About one lesson each, plus projects |
| All 19 languages | about 550 lessons | 273 "Learn" stops × 2 |
| Medium option | **about 50** | Python, first two rings: 8 stops. HTML and CSS, first two rings: 8 stops. JavaScript and SQL, first ring: 4 stops each. 24 stops × 2 = 48 |
| Ambitious option | **about 190** | Python 32, Frontend 90, SQL about 32, Git about 36 (16 and 18 stops × 2) |
| All 17 fields | more than 1,000 | 589 stops × 2 = 1,178. The stops hold 2,440 linked topics, so the real number may be higher. **Not realistic, and we advise against it** |

### Work

Writing with AI is quick: minutes per lesson, not days. **Your checking time is the real limit.** We assume 30 minutes to read and do one lesson.

| Scope | Your checking time | Also needed |
| --- | --- | --- |
| Pilot | 8 × 30 min = **4 hours** | Watching 5 beginners, about 5 to 8 hours |
| All of Python | 32 × 30 min = **16 hours** | Pyodide for file lessons. The last ring needs a real computer |
| Frontend | 90 × 30 min = **45 hours** | Page preview, checks for finished pages, Git practice |

### Page weight

| | Size |
| --- | --- |
| Average page today, before compression (fact) | about 48 KB |
| One lesson page, compressed | 15 to 25 KB (guess) |
| Python, once per path (fact) | 1.2 MB, then saved in the browser |
| Search, once (fact) | about 50 KB |

**Hosting.** Vercel's free plan includes 100 GB of transfer a month ([limits](https://vercel.com/docs/limits/fair-use-guidelines)). At 1.5 MB per new learner, that is roughly 65,000 new learners a month. The free plan is only for "personal or non-commercial use" ([terms](https://vercel.com/legal/terms)). We don't know which plan you use, or how Vercel sees donations.

### Upkeep per year (guess)

- **Python and Brython updates:** run all tests with the new version. A few hours if they pass.
- **Lesson check:** 10 minutes each. About 5 hours for all of Python.
- **Fields age faster.** Frontend tools change more than basic Python. Another reason to start with Python.

---

## What we could not verify

- Anything on Safari, iPhone, Firefox, a real phone or a screen reader.
- Phone speed for TypeScript with type checks, PGlite, C and Java.
- A Codecademy lesson (site down), a Brilliant lesson (sign-up needed), Khan Academy's editor (did not load), and challenge screens on Scrimba and Exercism.
- The full text of most research papers. We read the abstracts, except Guo 2014 and Guo 2018.
- Whether donations are "commercial" for Creative Commons or for Vercel.
- The licence chain of Python for Everybody.
- Whether complaints about other sites are common. They are single voices.

## Link check

A script opened every link in these five files on 2026-12-30.

- Most opened normally.
- **12 research papers:** the publisher blocks scripts. We confirmed with the DOI registry that each address exists, and with [OpenAlex](https://openalex.org/) that the title matches. We read the abstracts there.
- **futurecoder on GitHub, Trustpilot, the Codecademy help pages and one Khan Academy forum page** also refused the final script. We read them earlier the same day with another tool.
- **Launch School** refuses simple scripts, but opens in a browser.
