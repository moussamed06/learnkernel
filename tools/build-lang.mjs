// Writes <id>.html for every language in LANGS (tools/lib.mjs), and languages.html, which compares them.
// Everything comes from docs/research/languages/<id>.md. Run: node tools/build-lang.mjs
import { writeFileSync } from 'node:fs';
import { picture } from './windows.mjs';
import { root, read, CHECKED, SURVEY, by, esc, RINGS, VC, PAGES, LANGS, mark, section, table, link, links, a, host, slug, box, bar, logo, dots, modes, page } from './lib.mjs';

const raw = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// The line that decides what gets printed, so it's easy to find in every language
const DECIDES = /<= ?3|-le 3|\.cheap \{/;
const show = code => code.split('\n').map(l => DECIDES.test(l) ? `<mark>${raw(l)}</mark>` : raw(l)).join('\n');
const L = LANGS.map(l => {
  const md = read(`docs/research/languages/${l.id}.md`), what = section(md, 'What it is'), same = section(md, 'The same small program');
  const [, code, out] = same.match(/```[a-z-]+\n([\s\S]*?)\n```\n\n```output\n([\s\S]*?)\n```/);
  return { ...l, md, line: md.split('\n')[2], what: what.split('\n')[2], good: what.match(/\*\*Good for:\*\* (.+)/)[1], not: what.match(/\*\*Not for:\*\* (.+)/)[1], code, out, say: same.trim().split('\n').at(-1), used: +md.match(/^- ([\d.]+)% of respondents/m)[1] };
});
const editor = (l, tag = 'span') => `<div class="win code">${bar(l.name, l.color)}<pre tabindex="0" aria-label="The program in ${l.name}">${show(l.code)}</pre><pre class="out" aria-label="What it shows">${raw(l.out)}</pre></div>`;
const nav = rest => `<nav aria-label="Main"><a class="logo" href="index.html">${logo}</a>${rest}<a href="languages.html">All languages</a>${modes}</nav>`;

for (const l of L) {
  const { md } = l, path = section(md, 'Path').split(/^### /m).slice(1);
  let total = 0;
  const road = path.map((s, i) => {
    const [, n, name] = s.match(/^Ring (\d): (.+)/), rows = table(s); total += rows.length;
    return `
        <li class="hub win ${RINGS[i][3]}" id="ring-${n}"><span class="num">${n}</span><div><h3>${esc(name)}</h3><p class="make"><b>Build this:</b> ${esc(s.match(/^Project: (.+)/m)[1])}.</p></div></li>
        <li class="stretch"><ul class="parts short">${rows.map(([stop, v, why]) => { const t = link(stop); return `<li class="v-${v.toLowerCase()}"><label><input type="checkbox" value="${slug(t.name)}"><span class="stop" aria-hidden="true"></span><span><b>${esc(t.name)}</b> <span class="tag ${VC[v]}">${v}</span></span></label><p>${esc(why)}. <a href="${t.url}" aria-label="Learn ${esc(t.name)} on ${host(t.url)}">${host(t.url)}</a></p></li>`; }).join('')}</ul></li>`;
  }).join('');
  const wrong = section(md, 'What AI gets wrong'), traps = wrong.split('\n').filter(x => x.startsWith('- ')).map(x => x.match(/^- (.+) \(\[source\]\((.+)\)\)\.$/));
  const free = links(section(md, 'Free courses')), first = free[0];
  const list = name => links(section(md, name)).map(x => `<li>${a(x)}${x.rest ? `<span>${esc(x.rest)}</span>` : ''}</li>`).join('');
  const repos = name => table(section(md, name)).map(([r, why, stars]) => `<li>${a(link(r))}<span>${esc(why)}</span><small>${stars} stars</small></li>`).join('');
  const paid = table(section(md, 'Paid courses')).map(([c, why, price, src]) => `<li>${a(link(c))}<span>${esc(why)}</span><small>${esc(price)}, from <a href="${link(src).url}">${link(src).name}</a></small></li>`).join('');
  const videos = links(section(md, 'YouTube')).map(x => { const [who, ...note] = x.rest.split('. '); return `<li>${a(x)}<span>${esc(note.join('. '))}</span><small>${esc(who)}, on YouTube</small></li>`; }).join('');
  const used = section(md, 'How much it is used').split('\n').filter(x => x.startsWith('- ')).map(x => `<li>${esc(x.slice(2)).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2">$1</a>')}</li>`).join('');
  const body = `<header class="fhero ${l.color}">
  <div class="wrap">
    ${nav('<a href="#path">Path</a><a href="#ai">AI</a><a href="#courses">Courses</a><a href="#history">History</a>')}
    <div class="fcols" id="main" tabindex="-1">
      <div>
        ${mark(l.id)}
        <h1 style="--w:${Math.max(4, ...l.name.split(' ').map(w => w.length))}">${l.name}</h1>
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
      <ul class="facts">${used}</ul>
    </div>
  </section>
  <section class="sheet paper" id="path">
    ${dots}
    <div class="wrap">
      <h2>From zero to useful.</h2>
      <p class="lead">Four rings, one small project in each. Every stop opens a free place to learn it.</p>
      <ul class="key"><li class="v-learn"><b>Learn</b> this now</li><li class="v-later"><b>Later</b>, when something needs it</li></ul>
      <p class="count" hidden><output>0</output> of ${total} stops ticked. Saved in this browser only.</p>
      <ol class="road ${l.color}">${road}
      </ol>
      <p class="note">The order and the projects are our own.</p>
    </div>
  </section>
  <section class="sheet pink" id="ai">
    ${dots}
    <div class="wrap">
      <h2>What AI gets wrong here.</h2>
      <p class="lead">AI writes ${l.name} quickly. These are the mistakes worth looking for before you trust it.</p>
      <ul class="facts">${traps.map(([, t, u]) => `<li>${esc(t)}. <a href="${u}">${host(u)}</a></li>`).join('')}</ul>
      <div class="ask"><p><b>Something to ask today</b></p><blockquote>${esc(wrong.match(/^Ask today: (.+)$/m)[1])}</blockquote><button type="button" class="btn plain copy-ask" hidden>Copy</button></div>
      <p class="note">The sources explain each mistake. That AI makes them often is our judgement, not a statistic.</p>
    </div>
  </section>
  <section class="sheet green" id="courses">
    ${dots}
    <div class="wrap">
      <h2>One course. Then stop looking.</h2>
      <p class="lead">If you don’t know which, take ours.</p>
      <div class="win first"><div><p><b>Start here</b></p><h3>${esc(first.name)}</h3><p>${esc(first.rest)}.</p></div><a class="btn" href="${first.url}">Open the course</a></div>
      <div class="vault">
        ${box('Free courses', 'yellow', free.slice(1).map(x => `<li>${a(x)}<span>${esc(x.rest)}</span></li>`).join(''))}
        ${box('Videos', 'red', videos)}
        ${box('Books', 'green', list('Books'))}
        ${box('Frameworks and libraries', 'blue', repos('Frameworks and libraries'))}
        ${box('Paid courses', 'pink', paid)}
        ${box('Code to learn from', 'yellow', repos('Repositories'))}
        ${box('Official guides', 'blue', list('Official sources'))}
      </div>
      <p class="note">We compared reviews and course pages. We haven’t taken the courses. Prices and stars last checked ${CHECKED}, so look again before you pay.${md.includes('†') ? ' Some of these sites block automatic checks.' : ''}</p>
    </div>
  </section>
  <section class="sheet paper" id="history">
    ${dots}
    <div class="wrap">
      <h2>How it got here.</h2>
      <ol class="years">${table(section(md, 'History')).map(([y, t, s]) => `<li><b>${y}</b><p>${esc(t)}.</p><a href="${link(s).url}">${link(s).name}</a></li>`).join('')}</ol>
    </div>
  </section>
</main>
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
  ['Games and close to the machine', 'Fast, and less forgiving. GDScript is the kind one.', ['gdscript', 'cpp', 'c', 'rust']],
];
const body = `<header class="fhero yellow lhero">
  <div class="wrap">
    ${nav('<a href="index.html#fields">Fields</a>')}
    <div id="main" tabindex="-1">
      <h1>Same program, 18 languages.</h1>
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
    <p class="note">The logos belong to their owners, who don’t endorse this site. SQL has no logo, so that symbol is ours. GDScript shows the logo of Godot, the engine it belongs to.</p>
    <a class="btn" href="index.html#finder">Answer three questions</a>
    <div class="big">${logo}</div>
  </div>
</footer>`;
writeFileSync(new URL('languages.html', root), page({ title: 'Same program, 18 languages | LearnKernel', description: 'One tiny program in 18 programming languages, side by side, with a page for each: path, history, courses and books.', css: 'field.css', js: [], made: 'build-lang.mjs', body }));
console.log(`${L.length} language pages and languages.html`);
