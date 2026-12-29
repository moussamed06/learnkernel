// Writes index.html from docs/research/fields/*.md and tools/windows.mjs.
// Run: node tools/build-home.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { picture } from './windows.mjs';

const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const CHECKED = '29 December 2026';
const SURVEY = 'https://survey.stackoverflow.co/2026';

// id, name, title-bar colour. The order is the order on the page.
const FIELDS = [
  ['frontend', 'Frontend', 'red'], ['backend', 'Backend', 'green'], ['full-stack', 'Full stack', 'pink'],
  ['games', 'Games', 'blue'], ['data', 'Data', 'yellow'], ['machine-learning', 'Machine learning', 'red'],
  ['ai-engineering', 'AI engineering', 'pink'], ['ai-agents', 'AI agents', 'green'], ['prompt-engineering', 'Prompt engineering', 'yellow'],
  ['vibe-coding', 'Vibe coding', 'blue'], ['python-science', 'Python for science', 'yellow'], ['cybersecurity', 'Cybersecurity', 'red'],
  ['red-teaming', 'Red teaming', 'pink'], ['devops', 'DevOps', 'blue'], ['software-architecture', 'Software architecture', 'green'],
  ['data-structures', 'Data structures', 'pink'], ['blockchain', 'Blockchain', 'yellow'],
];

// These two have no research page yet. Move them to docs/research/fields when they do.
const DRAFTS = {
  'data-structures': {
    what: 'You learn to store things so they are quick to find again.',
    rings: [['Use lists, sets and dictionaries well', 'A counter that finds the most used words in a book'], ['Measure why one way is slower', 'Two ways to search a million names, timed'], ['Work with trees and graphs', 'The shortest route across a map of your town'], ['Pick the right one and defend it', 'A spell checker that answers as you type']],
    stack: [['One language you know', 'Learn', 'Python is fine. This is about ideas'], ['Arrays and hash maps', 'Learn', 'They solve most everyday problems'], ['Big O', 'Learn', 'How to say "slow" and mean it'], ['Trees and graphs', 'Later', 'After arrays and hash maps feel easy'], ['Interview puzzles', 'Later', 'When you have interviews'], ['Memorising solutions', 'Skip', 'The next question will be different']],
    helps: 'explaining a solution step by step, writing test cases, drawing what a loop does.',
    yours: 'choosing. AI will give you an answer that works on ten items. You check what happens with ten million.',
  },
  'blockchain': {
    what: 'You write small programs that hold money and that nobody can quietly change.',
    rings: [['Explain what a blockchain does, and what it doesn’t', 'Test coins, sent between two wallets you made'], ['Write a small contract in Solidity', 'A ticket contract on a test network'], ['Test it and connect a page', 'A page where friends claim a ticket'], ['Find the holes before a thief does', 'Your own contract, attacked by you, with a report']],
    stack: [['JavaScript', 'Learn', 'Contracts need tests and a page'], ['Solidity', 'Learn', 'The usual language for Ethereum contracts'], ['Foundry or Hardhat 3', 'Learn', 'To test contracts on your own computer'], ['OpenZeppelin Contracts', 'Later', 'Reviewed building blocks, once you can read them'], ['Slither', 'Later', 'Finds common mistakes in Solidity'], ['Truffle', 'Skip', 'Its repository is archived. Old tutorials still use it']],
    helps: 'explaining a contract line by line, drafting tests, spotting common mistakes.',
    yours: 'security. A contract is hard to change once it is live, and stolen money rarely comes back.',
  },
};
// Lines that point at pages the site doesn't have
const FIX = { 'That\'s the LLMs page, and rarely the first answer': 'Rarely the first answer. Try better prompts first', 'The first rings of the cybersecurity page': 'The first two projects from Cybersecurity' };

const esc = s => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/'/g, '’').replace(/"([^"]*)"/g, '“$1”');
const cells = l => l.split('|').slice(1, -1).map(s => s.trim());
const load = id => {
  if (DRAFTS[id]) return DRAFTS[id];
  const md = read(`docs/research/fields/${id}.md`), lines = md.split('\n');
  const need = (v, what) => { if (!v || !v.length) throw new Error(`${id}: no ${what}`); return v; };
  return {
    what: need(lines[2], 'description'),
    rings: need(lines.filter(l => /^\| Ring [0-3] /.test(l)).map(l => cells(l).slice(1)), 'rings'),
    stack: need(lines.filter(l => /\| (Learn|Later|Skip) \|/.test(l)).map(cells).map(c => [c[0], c[1], FIX[c.at(-1)] ?? c.at(-1)]), 'stack'),
    helps: need(md.match(/\*\*AI helps with:\*\* (.+)/)?.[1], 'AI helps'),
    yours: need(md.match(/\*\*Still your job:\*\* (.+)/)?.[1], 'your job'),
  };
};
const F = FIELDS.map(([id, name, color]) => ({ id, name, color, ...load(id) }));
const by = Object.fromEntries(F.map(f => [f.id, f]));
const cap = s => s[0].toUpperCase() + s.slice(1);
const fix = s => FIX[s] ?? s;

const RINGS = [['3', 'Explore', 'Is this field for you?', 'red'], ['2', 'Basics', 'First language and tools', 'blue'], ['1', 'Build', 'Frameworks and real projects', 'pink'], ['0', 'Kernel', 'Job-ready, using AI well', 'green']];
const bar = (name, color) => `<span class="bar ${color}"><i></i><i></i><i></i><span>${name}</span></span>`;
const file = read('assets/logo/logo-on-light.svg');
const [caret, pointer, word] = [...file.matchAll(/ d="([^"]+)"/g)].map(m => m[1]);
const vw = file.match(/viewBox="0 0 (\d+)/)[1];
const logo = `<svg viewBox="0 0 ${vw} 100" role="img" aria-label="LearnKernel"><path class="caret" d="${caret}"/><path class="pointer" d="${pointer}"/><path class="word" d="${word}"/></svg>`;

// Hero: four columns of windows. Decoration for the mouse; the same windows are real controls in the fields section.
const COLS = [['frontend', 'data-structures', 'machine-learning', 'devops'], ['games', 'backend', 'python-science', 'red-teaming', 'full-stack'], ['ai-agents', 'data', 'blockchain', 'software-architecture'], ['vibe-coding', 'prompt-engineering', 'ai-engineering', 'cybersecurity']];
const wall = COLS.map(c => `<div>${c.map(id => `<a class="win" href="#${id}" tabindex="-1">${bar(by[id].name, by[id].color)}${picture(id)}</a>`).join('')}</div>`).join('');

const pick = (id, tool) => { const s = by[id].stack.find(s => s[0] === tool); if (!s) throw new Error(`${id}: no ${tool}`); return { tool, verdict: s[1], why: fix(s[2]), field: by[id].name }; };
const CALLS = {
  Learn: [pick('backend', 'SQL'), pick('machine-learning', 'Statistics'), pick('vibe-coding', 'Reading code'), pick('red-teaming', 'Report writing')],
  Later: [pick('frontend', 'TypeScript'), pick('games', 'Blender'), pick('ai-agents', 'LangChain'), pick('backend', 'Docker')],
  Skip: [pick('backend', 'Kubernetes'), pick('games', 'Building your own engine'), pick('software-architecture', 'Microservices first'), pick('cybersecurity', 'An expensive certificate first')],
};
for (const [v, l] of Object.entries(CALLS)) for (const c of l) if (c.verdict !== v) throw new Error(`${c.tool} is ${c.verdict}, not ${v}`);
const VC = { Learn: 'blue', Later: 'yellow', Skip: 'red' };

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
          <p class="what">${esc(f.what)}</p>
          <div class="cols">
            <div><h3>What you’ll build</h3><ol class="path">${f.rings.map((r, i) => `<li><span class="ring ${RINGS[i][3]}">${3 - i}</span><span><b>${esc(fix(r[1]))}</b> ${esc(r[0])}</span></li>`).join('')}</ol></div>
            <div><h3>What to learn</h3><div class="calls">${verdicts(f)}</div></div>
            <div><h3>And AI?</h3><p><b>AI helps with</b> ${esc(f.helps)}</p><p><b>Still your job:</b> ${esc(f.yours)}</p></div>
          </div>
        </div>
      </details>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LearnKernel: get to the core of programming</title>
<meta name="description" content="What to learn, what to skip and what AI changed, for ${F.length} fields of programming. Free, for beginners.">
<meta name="theme-color" content="#F5F5F2">
<link rel="icon" href="assets/logo/icon.svg" type="image/svg+xml">
<link rel="icon" href="assets/logo/icon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="assets/logo/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/home.css">
<script src="assets/js/home.js" defer></script>
</head>
<body>
<!-- Made by tools/build-home.mjs. Change that file, not this one. -->
<a class="skip" href="#main">Skip to content</a>
<header class="hero">
  <div class="wall" aria-hidden="true">${wall}</div>
  <div class="wrap">
    <nav aria-label="Main"><a class="logo" href="#main">${logo}</a><a href="#verdicts">What to learn</a><a href="#ai">AI check</a><a href="#fields">Fields</a></nav>
    <div class="copy" id="main" tabindex="-1">
      <h1>Every window is&nbsp;something you&nbsp;can&nbsp;build.</h1>
      <p>What to learn, what to skip and what AI changed, for every field of programming. Free, and made for beginners.</p>
      <div class="acts"><a class="btn" href="#finder">Find your path</a><a class="btn plain" href="#fields">Open a window</a></div>
    </div>
  </div>
</header>
<main>
  <section class="sheet yellow" id="rings">
    <div class="top"><i></i><i></i><i></i></div>
    <div class="wrap rings">
      <div class="nest" aria-hidden="true"><div class="n red" data-r="3"><span>3</span><div class="n blue" data-r="2"><span>2</span><div class="n pink" data-r="1"><span>1</span><div class="n green" data-r="0"><span>0</span></div></div></div></div></div>
      <div>
        <h2>Get to the core of programming.</h2>
        <p class="lead">Computers keep their most important code in the middle and call it the kernel. Every field here works the same way. You start at the edge, in ring 3, and build your way in. This is Frontend:</p>
        <ol class="steps">${RINGS.map(([n, name, q, c], i) => `<li data-r="${n}"><span class="ring ${c}">${n}</span><div><h3>${name}</h3><p>${q}</p><p class="make"><b>You make:</b> ${esc(by.frontend.rings[i][1][0].toLowerCase() + by.frontend.rings[i][1].slice(1))}.</p></div></li>`).join('')}</ol>
      </div>
    </div>
  </section>
  <section class="sheet blue" id="verdicts">
    <div class="top"><i></i><i></i><i></i></div>
    <div class="wrap">
      <h2>Learn this. Not yet. Not that.</h2>
      <p class="lead">Most beginners don’t learn too little. They start too much. So every tool gets one of three answers, and a reason.</p>
      <div class="three">${Object.entries(CALLS).map(([v, l]) => `<div class="win">${bar(v, VC[v])}<ul>${l.map(c => `<li><h3>${esc(c.tool)}</h3><p>${esc(c.why)}.</p><small>${c.field}</small></li>`).join('')}</ul></div>`).join('')}</div>
      <p class="note">These calls are our opinion, last checked ${CHECKED}. Where we say a tool is the most used, the number comes from the <a href="${SURVEY}/technology/data">Stack Overflow 2026 survey</a>.</p>
    </div>
  </section>
  <section class="sheet pink" id="ai">
    <div class="top"><i></i><i></i><i></i></div>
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
    <div class="top"><i></i><i></i><i></i></div>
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
    <div class="top"><i></i><i></i><i></i></div>
    <div class="wrap">
      <h2>Go on, open one.</h2>
      <p class="lead">${F.length} fields. Each window holds the projects, what to learn, what to skip and where AI fits. Full pages with courses, repositories and videos are planned next.</p>
      <div class="grid">${F.map(field).join('')}
      </div>
      <p class="note">Verdicts are our opinion. Last checked ${CHECKED}.</p>
    </div>
  </section>
</main>
<footer class="sheet ink">
  <div class="top"><i></i><i></i><i></i></div>
  <div class="wrap"><p class="last">Pick one.<br>Build something small.</p><a class="btn" href="#finder">Find your path</a><div class="big">${logo}</div></div>
</footer>
</body>
</html>
`;
writeFileSync(new URL('index.html', root), html);
console.log(`index.html: ${F.length} fields, ${(html.length / 1024).toFixed(0)} KB`);
