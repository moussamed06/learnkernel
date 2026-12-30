// Writes index.html from docs/research/fields/*.md and tools/windows.mjs.
// Run: node tools/build-home.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { picture } from './windows.mjs';
import { map } from './map.mjs';
import { root, read, CHECKED, SURVEY, F, by, esc, cap, fix, RINGS, VC, PAGES, LANGS, TOPICS, FRAMEWORKS, mark, bar, logo, caret, dots, credits, KOFI, modes, page } from './lib.mjs';
// Fields where nearly every part of the roadmap links to a lesson

// Four columns of windows. Decoration for the mouse; the same windows are real controls in the fields section.
const COLS = [['frontend', 'data-structures', 'machine-learning', 'devops'], ['games', 'backend', 'python-science', 'red-teaming', 'full-stack'], ['ai-agents', 'data', 'blockchain', 'software-architecture'], ['vibe-coding', 'prompt-engineering', 'ai-engineering', 'cybersecurity']];
const wall = COLS.map(c => `<div>${c.map(id => `<a class="win" href="#${id}" tabindex="-1">${bar(by[id].name, by[id].color)}${picture(id)}</a>`).join('')}</div>`).join('');

const pick = (id, tool) => { const s = by[id].stack.find(s => s[0] === tool); if (!s) throw new Error(`${id}: no ${tool}`); return { tool, verdict: s[1], why: fix(s[2]), field: by[id].name }; };
const CALLS = {
  Learn: [pick('backend', 'SQL'), pick('machine-learning', 'Statistics'), pick('vibe-coding', 'Reading code'), pick('red-teaming', 'Report writing')],
  Later: [pick('frontend', 'TypeScript'), pick('games', 'Blender'), pick('ai-agents', 'LangChain'), pick('backend', 'Docker')],
  Skip: [pick('backend', 'Kubernetes'), pick('games', 'Building your own engine'), pick('software-architecture', 'Microservices first'), pick('cybersecurity', 'An expensive certificate first')],
};
for (const [v, l] of Object.entries(CALLS)) for (const c of l) if (c.verdict !== v) throw new Error(`${c.tool} is ${c.verdict}, not ${v}`);

const Q = [
  ['What sounds like a good evening?', [['Making something people click on', 'see'], ['Making a small game', 'play'], ['Finding out what the numbers say', 'count'], ['Getting an AI to do a job', 'ai'], ['Working out how to break in', 'break']]],
  ['Which of these would annoy you least?', [['Nudging a button until it looks right', 'pixel'], ['Hunting for one wrong number', 'number'], ['Reading a long error message', 'log'], ['Rewriting a sentence five times', 'words']]],
  ['Where are you starting from?', [['I want to see something today', 'today'], ['I want to understand it properly', 'slow'], ['I can already code a little', 'some']]],
];

const verdicts = f => ['Learn', 'Later', 'Skip'].map(v => `<div><h4><span class="tag ${VC[v]}">${v}</span></h4><ul>${f.stack.filter(s => s[1] === v).map(s => `<li><b>${esc(s[0])}</b> ${esc(fix(s[2]))}</li>`).join('')}</ul></div>`).join('');
const field = f => `
      <details class="win" id="${f.id}" name="field">
        <summary>${bar(f.name, f.color)}<span class="pic">${picture(f.id)}</span><span class="cap"><b>${f.name}</b> First project: ${esc(fix(f.rings[0][1]))}</span></summary>
        <div class="open">
          <p class="what">${esc(f.what)}</p>${PAGES.includes(f.id) ? `\n          <a class="btn" href="${f.id}.html">See the ${f.name} roadmap</a>` : ''}
          <div class="cols">
            <div><h3>What you’ll build</h3><ol class="path">${f.rings.map((r, i) => `<li><span class="ring ${RINGS[i][3]}">${3 - i}</span><span><b>${esc(fix(r[1]))}</b> ${esc(r[0])}</span></li>`).join('')}</ol></div>
            <div><h3>What to learn</h3><div class="calls">${verdicts(f)}</div></div>
            <div><h3>And AI?</h3><p><b>AI helps with</b> ${esc(f.helps)}</p><p><b>Still your job:</b> ${esc(f.yours)}</p></div>
          </div>
        </div>
      </details>`;

const html = page({
  title: 'LearnKernel: get to the core of programming',
  description: `What to learn, what to skip and what AI changed, for ${F.length} fields of programming. Free, for beginners.`,
  inline: true, js: 'home.js', made: 'build-home.mjs', body: `<header class="hero">
  <div class="wrap">
    <nav aria-label="Main"><a class="logo" href="#main">${logo}</a><a href="#verdicts">What to learn</a><a href="#ai">AI check</a><a href="#fields">Fields</a><a href="languages.html">Languages</a><a href="how-it-works.html">How it works</a>${modes}</nav>
    <div class="copy" id="main" tabindex="-1">
      <h1>Get to the core of programming</h1>
      <script>${readFileSync(new URL('assets/js/decode.js', root), 'utf8').replace(/^\s*\/\/.*\n/gm, '').trim()}</script>
      <p><b>Every field is a line. Every skill is a stop.</b> <span class="soft">See where to get on, what you can skip, and what AI changed on the way.</span></p>
      <div class="acts"><a class="btn" href="#finder">Find your line</a><a class="btn plain" href="#fields">See all ${F.length} fields</a></div>
    </div>
  </div>
  ${map}
</header>
<main>
  <section class="sheet paper show" id="windows">
    ${dots}
    <div class="view">
      <div class="wall" aria-hidden="true">${wall}</div>
      <div class="wrap"><div class="copy">
        <h2>Every window is&nbsp;<span class="soft">something you&nbsp;can&nbsp;build.</span></h2>
        <p>This is what waits along the lines. <span class="soft">Pick the one you wish you had made, and we’ll show you how to get there.</span></p>
        <div class="acts"><a class="btn plain" href="#fields">Open a window</a></div>
      </div></div>
    </div>
  </section>
  <section class="sheet yellow" id="rings">
    ${dots}
    <div class="wrap rings">
      <div class="nest" aria-hidden="true"><div class="n red" data-r="3"><span>3</span><div class="n blue" data-r="2"><span>2</span><div class="n pink" data-r="1"><span>1</span><div class="n green" data-r="0"><span>0</span></div></div></div></div></div>
      <div>
        <h2>Start at the edge. Build your way in.</h2>
        <p class="lead">Computers keep their most important code in the middle and call it the kernel. Every field here works the same way, from ring 3 at the edge to ring 0. This is Frontend:</p>
        <ol class="steps">${RINGS.map(([n, name, q, c], i) => `<li data-r="${n}"><span class="ring ${c}">${n}</span><div><h3>${name}</h3><p>${q}</p><p class="make"><b>You make:</b> ${esc(by.frontend.rings[i][1][0].toLowerCase() + by.frontend.rings[i][1].slice(1))}.</p></div></li>`).join('')}</ol>
      </div>
    </div>
  </section>
  <section class="sheet blue" id="verdicts">
    ${dots}
    <div class="wrap">
      <h2>Learn this. Not yet. Not that.</h2>
      <p class="lead">Most beginners don’t learn too little. They start too much. So every tool gets one of three answers, and a reason.</p>
      <div class="three">${Object.entries(CALLS).map(([v, l]) => `<div class="win">${bar(v, VC[v])}<ul>${l.map(c => `<li><h3>${esc(c.tool)}</h3><p>${esc(c.why)}.</p><small>${c.field}</small></li>`).join('')}</ul></div>`).join('')}</div>
      <p class="note">These calls are our opinion, last checked ${CHECKED}. Where we say a tool is the most used, the number comes from the <a href="${SURVEY}/technology/data">Stack Overflow 2026 survey</a>.</p>
    </div>
  </section>
  <section class="sheet pink" id="ai">
    ${dots}
    <div class="wrap">
      <h2>AI writes code now. You still have to know if it’s right.</h2>
      <p class="lead">48% of developers trust AI when the answer is easy to check. Learning to program is how you become able to check.</p>
      <table>
        <thead><tr><th scope="col">Field</th><th scope="col">AI helps with</th><th scope="col">Still your job</th></tr></thead>
        <tbody>${['frontend', 'data', 'games', 'cybersecurity'].map(id => `<tr><th scope="row">${by[id].name}</th><td>${esc(cap(by[id].helps))}</td><td>${esc(cap(by[id].yours))}</td></tr>`).join('')}</tbody>
      </table>
      <p class="note">Source for the 48%: <a href="${SURVEY}/ai">Stack Overflow 2026 survey, AI section</a>. Last checked ${CHECKED}. The rest is our own judgement.</p>
    </div>
  </section>
  <section class="sheet green" id="finder">
    ${dots}
    <div class="wrap find">
      <div>
        <h2>Which one is yours?</h2>
        <p class="lead">Three questions. No email, no score.</p>
        <noscript><p class="lead">The questions need JavaScript. You can <a href="#fields">open every window</a> without it.</p></noscript>
        <form>${Q.map(([q, a], i) => `<fieldset><legend>${q}</legend>${a.map(([t, v]) => `<label><input type="radio" name="q${i}" value="${v}"><span>${t}</span></label>`).join('')}</fieldset>`).join('')}</form>
      </div>
      <div class="answer" aria-live="polite"><div class="win wait">${bar('Your window', 'paper')}<div class="blank"><svg viewBox="0 0 100 100" aria-hidden="true"><path class="caret" d="${caret}"/></svg><p>Answer all three and your field opens here.</p></div></div></div>
    </div>
  </section>
  <section class="sheet paper" id="fields">
    ${dots}
    <div class="wrap">
      <h2>Go on, open one.</h2>
      <p class="lead">${F.length} fields. Each window holds the projects, what to learn, what to skip and where AI fits. Every field has its own page with the whole roadmap, courses, videos and code. Most topics open a free lesson.</p>
      <div class="grid">${F.map(field).join('')}
      </div>
      <p class="note">Verdicts are our opinion. Last checked ${CHECKED}.</p>
    </div>
  </section>
  <section class="sheet yellow" id="languages">
    ${dots}
    <div class="wrap">
      <h2>Same program, ${LANGS.length} languages.</h2>
      <p class="lead">Every language page solves the same tiny problem, so you can see how they differ before you pick one. Each has its history, a path, courses, books and what AI gets wrong.</p>
      <ul class="chips">${LANGS.map(l => `<li><a href="${l.id}.html">${mark(l.id)}${l.name}</a></li>`).join('')}</ul>
      <a class="btn" href="languages.html">Compare them</a>
      <h3 class="sub">And what people build with them</h3>
      <ul class="chips">${FRAMEWORKS.map(f => `<li><a href="${f.id}.html">${mark(f.id)}${f.name}</a></li>`).join('')}</ul>
      <a class="btn" href="frameworks.html">See the frameworks</a>
    </div>
  </section>

  <section class="sheet paper" id="how">
    ${dots}
    <div class="wrap">
      <h2>And what happens underneath?</h2>
      <p class="lead">How a transistor, a compiler or the internet works, and how to use Git. Each page starts with something to play with.</p>
      <ul class="chips">${TOPICS.map(t => `<li><a href="${t.id}.html">${t.name}</a></li>`).join('')}</ul>
      <a class="btn" href="how-it-works.html">See them all</a>
    </div>
  </section>

  <section class="sheet pink" id="book">
    ${dots}
    <div class="wrap maker">
      <div>
        <h2>Rather read a book?</h2>
        <p class="lead">Lessons for all ${LANGS.length} languages, from the first program to a finished project, with exercises and answers. Read it here, download it or print it. It’s free.</p>
        <a class="btn" href="book/index.html">Open the book</a>
      </div>
      <div class="win photo">${bar('The book', 'yellow')}<img src="assets/img/book-cover.jpg" width="721" height="1030" loading="lazy" alt="The book’s cover: Get to the Core of Programming, with five coloured lines that meet in the middle"></div>
    </div>
  </section>

  <section class="sheet blue" id="who">
    ${dots}
    <div class="wrap maker">
      <div>
        <h2>Who made this?</h2>
        <p class="name">Moussa Mohamed Sid’Ahmed</p>
        <p class="lead">LearnKernel is free. No account, no email, no score. If it helps you, you can support it.</p>
        <a class="btn plain" href="${KOFI}">Support us on Ko-fi</a>
      </div>
      <div class="win photo">${bar('Hello', 'yellow')}<img src="assets/img/moussa.jpg" width="540" height="660" loading="lazy" alt="Moussa Mohamed Sid’Ahmed, in a blue robe with gold embroidery over a white shirt"></div>
    </div>
  </section>
</main>
<footer class="sheet ink">
  ${dots}
  <div class="wrap"><p class="last">Pick one.<br>Build something small.</p><a class="btn" href="#finder">Find your path</a><div class="big">${logo}</div></div>
  ${credits}
</footer>` });
writeFileSync(new URL('index.html', root), html);
console.log(`index.html: ${F.length} fields, ${(html.length / 1024).toFixed(0)} KB`);
