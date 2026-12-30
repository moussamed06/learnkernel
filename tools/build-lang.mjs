// Writes <id>.html for every language in LANGS (tools/lib.mjs), and languages.html, which compares them.
// Everything comes from docs/research/languages/<id>.md. Run: node tools/build-lang.mjs
import { writeFileSync } from 'node:fs';
import { picture } from './windows.mjs';
import { parts } from './parts.mjs';
import { root, read, CHECKED, SURVEY, by, esc, PAGES, LANGS, mark, section, slug, wide, bar, logo, dots, modes, page } from './lib.mjs';

const raw = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// The line that decides what gets printed, so it's easy to find in every language
const DECIDES = /<= ?3|-le 3|\.cheap \{|\], 3$/;
const show = code => code.split('\n').map(l => DECIDES.test(l) ? `<mark>${raw(l)}</mark>` : raw(l)).join('\n');
const L = LANGS.map(l => {
  const md = read(`docs/research/languages/${l.id}.md`), what = section(md, 'What it is'), same = section(md, 'The same small program');
  const [, code, out] = same.match(/```[a-z-]+\n([\s\S]*?)\n```\n\n```output\n([\s\S]*?)\n```/);
  return { ...l, md, line: md.split('\n')[2], what: what.split('\n')[2], good: what.match(/\*\*Good for:\*\* (.+)/)[1], not: what.match(/\*\*Not for:\*\* (.+)/)[1], code, out, say: same.trim().split('\n').at(-1), used: +md.match(/^- ([\d.]+)% of respondents/m)[1] };
});
const editor = (l, tag = 'span') => `<div class="win code">${bar(l.name, l.color)}<pre tabindex="0" aria-label="The program in ${l.name}">${show(l.code)}</pre><pre class="out" aria-label="What it shows">${raw(l.out)}</pre></div>`;
const nav = rest => `<nav aria-label="Main"><a class="logo" href="index.html">${logo}</a>${rest}${modes}</nav>`;

for (const l of L) {
  const { md } = l, p = parts(md, l);
  const body = `<header class="fhero ${l.color}">
  <div class="wrap">
    ${nav('<a href="#path">Path</a><a href="#ai">AI</a><a href="#courses">Courses</a><a href="#history">History</a><a href="languages.html">All languages</a>')}
    <div class="fcols" id="main" tabindex="-1">
      <div>
        ${mark(l.id)}
        <h1 style="--w:${wide(l.name)}">${l.name}</h1>
        <p class="fwhat">${esc(l.line)}</p>
        <div class="acts"><a class="btn" href="#path">Start the path</a><a class="btn plain" href="#courses">Find a course</a></div>
      </div>
      <div class="lab" id="same">
        ${editor(l)}
        <p class="legend">Show what costs 3 or less.</p>
        <p class="tell">${esc(l.say)}</p>
      </div>
    </div>
  </div>
</header>
<main>
  <section class="sheet yellow" id="what">
    ${dots}
    <div class="wrap">
      <div class="job"><h2>What it is.</h2><div><p>${esc(l.what)}</p></div></div>
      <div class="duo"><div class="win">${bar('Good for', 'green')}<p>${esc(l.good)}</p></div><div class="win">${bar('Not for', 'ink')}<p>${esc(l.not)}</p></div></div>
      <h3 class="sub">How many people use it</h3>
      <ul class="facts">${p.used}</ul>
    </div>
  </section>
${p.path}${p.ai}${p.courses}${p.history}</main>
<footer class="sheet ink">
  ${dots}
  <div class="wrap">
    <p class="last">Where you’d use it</p>
    <div class="next">${l.fields.map(n => `<a class="win" href="${PAGES.includes(n) ? `${n}.html` : `index.html#${n}`}">${bar(by[n].name, by[n].color)}${picture(n)}</a>`).join('')}</div>
    <p class="other">The same program in</p>
    <ul class="chips">${L.filter(x => x !== l).map(x => `<li><a href="${x.id}.html#same">${mark(x.id)}${x.name}</a></li>`).join('')}</ul>
    <div class="big">${logo}</div>
  </div>
</footer>`;
  writeFileSync(new URL(`${l.id}.html`, root), page({ title: `${l.name} for beginners: path, history and courses | LearnKernel`, description: `${esc(l.line)} What it is, a path from zero, courses, books, history and what AI gets wrong.`, css: 'field.css', js: 'field.js', made: 'build-lang.mjs', body }));
}

const GROUPS = [
  ['Start with one of these', 'Not sure? Python for data and small tools, JavaScript for things you can click.', ['python', 'javascript', 'html-css']],
  ['Websites and servers', 'What runs behind the page.', ['typescript', 'php', 'go', 'java', 'csharp']],
  ['Data and the terminal', 'Second languages that almost everyone ends up using.', ['sql', 'bash', 'r']],
  ['Phones', 'Pick by the phone in front of you.', ['swift', 'kotlin', 'dart']],
  ['Games and close to the machine', 'Fast, and less forgiving. GDScript is the kind one.', ['gdscript', 'cpp', 'c', 'rust', 'assembly']],
];
const body = `<header class="fhero yellow lhero">
  <div class="wrap">
    ${nav('<a href="index.html#fields">Fields</a><a href="how-it-works.html">How it works</a>')}
    <div id="main" tabindex="-1">
      <h1>Same program, ${L.length} languages.</h1>
      <p class="fwhat">Tea costs 2, cake 4, bread 3. Show what costs 3 or less. The marked line is the one that decides.</p>
    </div>
  </div>
</header>
<main>
${GROUPS.map(([name, note, ids], i) => `  <section class="sheet ${['paper', 'blue', 'green', 'pink', 'paper'][i]}" id="${slug(name)}">
    ${dots}
    <div class="wrap">
      <h2>${name}.</h2>
      <p class="lead">${note}</p>
      <div class="langs">${ids.map(id => L.find(l => l.id === id)).map(l => `<article><h3>${mark(l.id)}<a href="${l.id}.html">${l.name}</a></h3><p>${esc(l.line)}</p>${editor(l)}<p class="use"><span class="meter ${l.color}" style="--v:${l.used}%"></span>${l.used}% use it</p></article>`).join('')}</div>
    </div>
  </section>`).join('\n')}
</main>
<footer class="sheet ink">
  ${dots}
  <div class="wrap">
    <p class="last">Pick a field first.</p>
    <p class="note">The language usually follows from what you want to build. Percentages are from the <a href="${SURVEY}/technology/data/languages">Stack Overflow 2026 survey</a>. HTML and CSS count as one there, and Bash counts together with other shells. Last checked ${CHECKED}.</p>
    <p class="note">The logos belong to their owners, who don’t endorse this site. SQL and Assembly have no logo, so those symbols are ours. GDScript shows the logo of Godot, the engine it belongs to.</p>
    <a class="btn" href="index.html#finder">Answer three questions</a>
    <div class="big">${logo}</div>
  </div>
</footer>`;
writeFileSync(new URL('languages.html', root), page({ title: `Same program, ${L.length} languages | LearnKernel`, description: `One tiny program in ${L.length} programming languages, side by side, with a page for each: path, history, courses and books.`, css: 'field.css', js: [], made: 'build-lang.mjs', body }));
console.log(`${L.length} language pages and languages.html`);
