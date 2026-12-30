# How this book is written

For everyone who writes or edits a chapter. The voice is in `docs/brand.md`: short, honest, a little dry.

## The reader

Has never programmed, or knows one other language. Reads English as a second language. Learns alone, often on paper, with no teacher to ask. They are clever and busy.

## What good programming books do, and we do too

These are teaching techniques, not text to copy. Every sentence and every example here is our own.

1. **Start with a real thing.** Open a chapter with a small problem somebody has, then the program that solves it. Definitions come after the reader has seen the thing work.
2. **A complete program every time.** The reader can type it and get exactly the output on the page. Show the output.
3. **One new idea at a time.** Grow a program in steps. Say which line changed and why.
4. **Take the program apart.** After an example, walk through the lines that are new. Skip the lines the reader already knows.
5. **Break it on purpose.** Show the mistake everyone makes, the real error message, and how to read it.
6. **Ask before telling.** "What does this print?" A guess first, then the answer with its reason.
7. **Practice that matters.** Every exercise has a full answer, and the answer explains why. Never "left to the reader".
8. **Honest limits.** Say when something is ugly, slow, old, or not worth learning yet.

## Sentences

- Plain words. Explain a technical word the first time, in the same sentence.
- Mostly short sentences, but let them vary. A paragraph of five-word sentences sounds like a machine.
- Talk to the reader as "you". Use "we" only for things done together on the page.
- A dry joke is welcome. Explaining it is not.
- British spelling (colour, organise), except in code.
- Curly apostrophes in prose (’). Straight quotes in code.
- Bold only for a word being defined or a warning.

## Do not

The [humanizer](https://github.com/blader/humanizer) guide has 26 patterns that make writing sound automatic. `tools/book/check.py` looks for the common ones.

- No em dashes. No "not just X, but Y". No "Here’s the thing", "Let’s dive in", "Note that", "It’s worth noting".
- No closing sentence that repeats or praises the paragraph. Stop when you have said it.
- No chapter summary that lists what was just taught, and no "In this chapter you will learn".
- No groups of three for the sound of it.
- No "simply", "just", "easy" or "obviously" about something the reader may find hard.
- No powerful, elegant, robust, crucial, seamless, journey, under the hood.
- Don’t open every chapter, section or answer the same way. Read your first sentences one after another. If they have one shape, change them.

## Facts

- Teach the language version the examples were run with. Name features that need a newer or older one.
- No numbers, dates, prices, rankings, speed claims or quotes from memory. Those are in `docs/research` with their sources, and the book prints them after the lessons.
- If you are not sure how something behaves, run it. If you can’t run it, look in the official documentation, and leave it out if you can’t confirm it.
- Never copy text or examples from a book, course or website.

## Format of a language file

`docs/book/languages/<id>.md`. The first line is `# Name`. Each chapter is `## Title`, each section `### Title`. The last chapter is `## Answers`, with one `### Chapter title` for each chapter that has practice.

Code blocks: see the top of `tools/book/check.py`. Every program that can run is marked `run`, and the tool writes its output. Don’t type outputs yourself. Keep code and output under 72 characters wide, and one program under about 45 lines so it fits a page. For a longer project, show it in parts, then run the whole.

Exercises are a numbered list under `### Practice`: some to predict, some to repair, some to change, some to write. Tables are for looking things up, with at most four short columns.
