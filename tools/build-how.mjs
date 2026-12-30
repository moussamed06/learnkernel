// Writes <id>.html for every topic in HOW (tools/lib.mjs), and how-it-works.html, which lists them.
// Words come from docs/research/computer/<id>.md, the demos from tools/demos.mjs. Run: node tools/build-how.mjs
import { writeFileSync } from 'node:fs';
import { picture } from './windows.mjs';
import { parts } from './parts.mjs';
import { DEMOS, REAL } from './demos.mjs';
import { root, read, CHECKED, by, esc, HOW, TOPICS, mark, section, slug, wide, bar, logo, dots, credits, modes, page } from './lib.mjs';

const nav = rest => `<nav aria-label="Main"><a class="logo" href="index.html">${logo}</a>${rest}${modes}</nav>`;
const T = TOPICS.map(t => { const md = read(`docs/research/computer/${t.id}.md`); return { ...t, md, line: md.split('\n')[2] }; });
const tile = t => `<a class="win" href="${t.id}.html"><span class="peek ${t.color}">${t.peek.replace(/</g, '&lt;')}</span><span class="txt"><h3>${t.name}</h3><p>${esc(t.line)}</p></span></a>`;
const bits = h => h.split(' ').map(b => parseInt(b, 16).toString(2).padStart(8, '0')).join(' ');
const EXTRA = {
  binary: `
      <h3 class="sub">A whole program, as it really is</h3>
      <p>This is the small program from the <a href="assembly.html">Assembly page</a>, which shows what costs 3 or less. We built it and copied out its instructions, 52 bytes in all. The marked line compares a price with 3. Look at its last byte: 00000011 is 3.</p>
      <div class="win code bytes">${bar('What the processor reads', 'green')}<ol>${REAL.map(([h, say, m]) => `<li><span>${say}</span><code>${m ? `<mark>${bits(h)}</mark>` : bits(h)}</code></li>`).join('')}</ol></div>`,
  compiler: `
      <p class="note">The assembly and the bits above are real. We compiled the four lines with GCC 13.3 for x86-64, once with -O0 and once with -O2.</p>`,
};

T.forEach((t, i) => {
  const { md } = t, what = section(md, 'What it is'), p = parts(md, { ...t, lead: 'AI explains this well. It also repeats a few half-truths, so keep these in mind.' });
  const flow = section(md, 'How it works').split('\n').filter(x => x.startsWith('- ')).map(x => x.match(/^- \*\*(.+)\.\*\* (.+)$/));
  const near = [T[i - 1] ?? T.at(-1), T[i + 1] ?? T[0]];
  const body = `<header class="fhero how ${t.color}">
  <div class="wrap">
    ${nav('<a href="#how">How it works</a><a href="#path">Path</a><a href="#courses">Courses</a><a href="how-it-works.html">All topics</a>')}
    <div class="fcols" id="main" tabindex="-1">
      <div>
        <h1 style="--w:${wide(t.name)}">${t.name}</h1>
        <p class="fwhat">${esc(t.line)}</p>
        <div class="acts"><a class="btn" href="#how">See how it works</a><a class="btn plain" href="#path">Start the path</a></div>
      </div>
      <div class="lab">${DEMOS[t.id]}</div>
    </div>
  </div>
</header>
<main>
  <section class="sheet yellow" id="what">
    ${dots}
    <div class="wrap">
      <div class="job"><h2>What it is.</h2><div><p>${esc(what.split('\n')[2])}</p></div></div>
      <div class="duo"><div class="win">${bar('You meet it in', 'green')}<p>${esc(what.match(/\*\*Good for:\*\* (.+)/)[1])}</p></div><div class="win">${bar('Good to know', 'ink')}<p>${esc(what.match(/\*\*Not for:\*\* (.+)/)[1])}</p></div></div>
    </div>
  </section>
  <section class="sheet blue" id="how">
    ${dots}
    <div class="wrap">
      <h2>Step by step.</h2>
      <ol class="flow">${flow.map(([, h, s]) => `<li><h3>${esc(h)}</h3><p>${esc(s)}</p></li>`).join('')}</ol>${EXTRA[t.id] ?? ''}
      <ul class="facts">${p.know}</ul>
    </div>
  </section>
${p.path}${p.ai}${p.courses}${p.history}</main>
<footer class="sheet ink">
  ${dots}
  <div class="wrap">
    <p class="last">Fields that lean on it</p>
    <div class="next">${t.fields.map(n => `<a class="win" href="${n}.html">${bar(by[n].name, by[n].color)}${picture(n)}</a>`).join('')}</div>
    <p class="other">More of how it works</p>
    <ul class="chips">${[...near, ...T.filter(x => x !== t && !near.includes(x))].map(x => `<li><a href="${x.id}.html">${x.name}</a></li>`).join('')}<li><a href="assembly.html">${mark('assembly')}Assembly</a></li></ul>
    <div class="big">${logo}</div>
  </div>
  ${credits}
</footer>`;
  writeFileSync(new URL(`${t.id}.html`, root), page({ file: `${t.id}.html`, id: t.id, title: `${t.name}, explained for beginners | LearnKernel`, description: `${esc(t.line)} Try it, see how it works step by step, then follow a free path.`, css: ['field.css', 'how.css'], js: ['field.js', 'how.js'], made: 'build-how.mjs', body }));
});

const body = `<header class="fhero blue lhero">
  <div class="wrap">
    ${nav('<a href="index.html#fields">Fields</a><a href="languages.html">Languages</a>')}
    <div id="main" tabindex="-1">
      <h1>How it works.</h1>
      <p class="fwhat">From one switch to the whole internet. Every page starts with something to play with.</p>
    </div>
  </div>
</header>
<main>
${HOW.map((g, i) => `  <section class="sheet ${['paper', 'yellow', 'green', 'pink'][i]}" id="${slug(g.name)}">
    ${dots}
    <div class="wrap">
      <h2>${g.name}.</h2>
      <p class="lead">${g.note}</p>
      <div class="topics">${g.list.map(x => tile(T.find(t => t.id === x.id))).join('')}${i ? '' : tile({ id: 'assembly', name: 'Assembly', color: 'red', peek: 'cmp eax, 3', line: read('docs/research/languages/assembly.md').split('\n')[2] })}</div>
    </div>
  </section>`).join('\n')}
</main>
<footer class="sheet ink">
  ${dots}
  <div class="wrap">
    <p class="last">You don’t need all of this first.</p>
    <p class="note">Pick a field and start building. Come back here when something makes you wonder. Links last checked ${CHECKED}.</p>
    <a class="btn" href="index.html#finder">Find your field</a>
    <div class="big">${logo}</div>
  </div>
  ${credits}
</footer>`;
writeFileSync(new URL('how-it-works.html', root), page({ file: 'how-it-works.html', title: 'How it works: from transistor to internet | LearnKernel', description: 'Transistors, binary, compilers, GPUs, memory, debugging, networks, servers, virtual machines and Git, explained for beginners with something to try on every page.', css: ['field.css', 'how.css'], js: [], made: 'build-how.mjs', body }));
console.log(`${T.length} topic pages and how-it-works.html`);
