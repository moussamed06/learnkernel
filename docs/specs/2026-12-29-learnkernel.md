# LearnKernel: site brief

## Decided

- A free website that shows beginners how to learn programming, field by field.
- International audience, English first.
- Name, logo and look: see `docs/brand.md`.
- The homepage is built in Claude Code.

## Proposed, not confirmed yet

- Plain HTML, CSS and JavaScript, with facts in `data/*.json`. No framework.
- Launch with three fields (web, AI and data, mobile), then add backend and cloud, cybersecurity, games, embedded, and desktop and systems.
- Hosting on Vercel from this repo.

## Every field page

1. The field in 100 seconds: what the job really is.
2. The stack: top languages and frameworks, each marked Learn, Later or Skip with a one-line reason.
3. The path: ring 3 to ring 0, with a project at each ring.
4. AI reality check: what AI does well, what still needs you, how to use it without staying a beginner.
5. The vault: about five each of the best libraries, repos, videos, free courses and open source tools.

Every ranking and AI claim needs a source link and a "last checked" date. Don't invent statistics.

## Homepage

Built. `index.html` is made by `node tools/build-home.mjs` from `docs/research/fields/`. Two things differ from the list below, at the owner's request: the hero is a map where every field is a line and every skill is a stop (`tools/map.mjs`), followed by a wall of windows, "Every window is something you can build.", and the rings are windows inside windows.

The 19 languages have pages too, plus `languages.html`, which shows the same small program in all of them. `node tools/build-lang.mjs` makes them from `docs/research/languages/`. Frameworks have pages in the same shape, plus `frameworks.html`: `node tools/build-frameworks.mjs` makes them from `docs/research/frameworks/`. The list is `FRAMES` in `tools/lib.mjs`.

Twelve pages explain how things work underneath (transistor, binary, compiler, GPU, garbage collector, memory safety, debugging, internet, networking, servers, virtual machines) and how to use Git and GitHub. `how-it-works.html` lists them. `node tools/build-how.mjs` makes them from `docs/research/computer/`; the things to play with are in `tools/demos.mjs` and `assets/js/how.js`.

Every field except Data has a page, made by `node tools/build-field.mjs` from `docs/research/`. The roadmap is drawn as a line: a stop for every part, its topics on the branch (blue learn, yellow later, red skip). The `Ring` column in `docs/research/curriculum/<id>.md` places the parts we added.

`frontend.html`, `backend.html` and `full-stack.html` are the deep ones: nearly every topic links to a free place to learn it, and each has its own demo and advice. To make another page deep: research its topic links, add its id to `DEEP` in `tools/lib.mjs`, write `tools/fields/<id>.mjs` and `assets/js/lab-<id>.js`, then run both build scripts.

1. **Hero.** "Get to the core of programming." One line under it: "What to learn, what to skip and what AI changed, for every field." Button: "Find your path".
2. **Scroll through the rings.** The rings sit beside the text and stay in view. Each scroll step turns a ring until its gap opens, and a small dot moves inward: ring 3, 2, 1, then the core lights up. Each ring turns amber once passed.
3. **Verdicts sample.** A few real Learn / Later / Skip calls for the launch fields, each with its reason.
4. **AI reality check.** What AI does well next to what is still your job.
5. **Path finder.** Three quick questions that end in one field and one first step.
6. **All fields.** Show which are ready and which are planned. No links to pages that don't exist.

## Must work

- Phone (390 px) and desktop (1440 px), with no sideways scrolling.
- With reduced motion turned on, the rings show their final state and nothing animates.
- All text is readable without JavaScript or scrolling effects.
- Text contrast of at least 4.5:1, visible keyboard focus, 44 px touch targets.
