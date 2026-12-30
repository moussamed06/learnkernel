# Three ways to do it

Last checked: 2026-12-30. Facts and sources are in [findings.md](findings.md). Lesson counts and hours here are **guesses**, with the sums shown in [question 10](findings.md#10-effort). "Your time" assumes 30 minutes to read and do each lesson.

All three keep today's principles: no accounts, no tracking, our own files, works on a phone, no framework.

| | Small | Medium | Ambitious |
| --- | --- | --- | --- |
| **In one line** | One path, done well | A full beginner's start | Whole subjects |
| **Lessons** | 8 | about 50 | about 190 |
| **Topics** | First steps in Python | Python basics, a first web page, first JavaScript, first SQL | All of Python and Frontend, plus SQL, Git and more. Later Arabic |
| **Your checking time** | about 4 hours, plus 5 to 8 watching beginners | about 25 hours | about 95 hours, then every year again |
| **Largest download** | 1.2 MB, once | 1.2 MB for Python, 0.3 MB for SQL | 6 MB for some Python lessons |
| **Main risk** | Too small to impress | Quality drops as we speed up | Never finished, then out of date |

---

## Small: one path, done well

Eight Python lessons, from "never coded" to a working quiz game.

**The learner gets**

- A start button that needs no install and no account
- Eight short lessons, with code that runs and answers that explain
- One finished project they can keep
- A file to save their progress

**Benefits**

- It closes the largest gap: the first hour, for someone who has never coded.
- We learn if the format works before we write more.
- Easy to remove if it fails.

**Costs:** one lesson script, one Python worker, one style file, eight lessons, and automatic tests.

**Risks**

- After lesson 8, learners go back to outside links. We must say so clearly.
- iPhone Safari is untested. We must test it before launch.

---

## Medium: a full beginner's start

The small option, then three more first paths, one at a time.

| Path | Lessons (guess) | Runs with |
| --- | --- | --- |
| Python, first two rings | 16 | Brython |
| Your first web page: HTML and CSS | 16 | The browser |
| First JavaScript | 8 | The browser |
| Ask a database: SQL | 8 | sql.js |

It also adds search, a glossary, warm-up questions and offline use.

**The learner gets**

- A real choice of first subject, all on one site
- About 12 hours of learning, if a lesson takes 15 minutes
- Old questions that come back at the right time

**Benefits**

- "Learn the basics here, free, without an account" becomes a true sentence.
- All four topics run well in the browser. No server.

**Costs:** four kinds of checks to build: program output, finished page, JavaScript, and query results.

**Risks**

- Fifty lessons need steady checking. If you have no time, stop at a finished path.
- Lessons written fast by AI may sound right and be wrong.

---

## Ambitious: whole subjects

All of Python and Frontend, SQL, Git and a practice terminal. Later, Arabic.

**The learner gets**

- One place from the first line of code to a finished project

**Benefits**

- It would compete with the large free sites.

**Costs**

- About 190 lessons. The large free sites have teams or many volunteers. You would be checking alone (judgement).
- Some lessons need a 6 MB Python download. Our test showed 40 seconds on a slow phone.

**Risks**

- **It can't be complete.** Installing tools, GitHub, putting a site online and Python packages all need a real computer or an account.
- Rust and C can't be taught well without a server. Adding one breaks a principle and costs money every month.
- Frontend tools change quickly. Old lessons would hurt trust.

---

## Ideas we left out, because they break a principle

| Idea | Principle it breaks |
| --- | --- |
| A server that runs Rust, C or Java | No backend. It also costs money and needs protection against abuse |
| Embedded YouTube lessons | No requests to other hosts |
| CheerpJ for Java, free version | Files must be our own |
| Accounts to sync progress | No accounts |
| An AI tutor | Needs a server or an outside service. The evidence is mixed too |

If you want one of these, it is [your decision](decisions.md). We don't recommend any of them now.

---

## Which one?

**Start small. Go to medium only if the pilot passes its tests.** Don't promise the ambitious version. The [plan](plan.md) shows how.
