// Writes <id>.html for every framework in FRAMES (tools/lib.mjs), and frameworks.html, which shows them side by side.
// Everything comes from docs/research/frameworks/<id>.md. Run: node tools/build-frameworks.mjs
import { writeFileSync } from 'node:fs';
import { picture } from './windows.mjs';
import { parts } from './parts.mjs';
import { root, read, CHECKED, by, esc, LANGS, FRAMES, FRAMEWORKS, mark, slug, wide, bar, editor, intro, chips, logo, dots, credits, modes, page } from './lib.mjs';

const nav = rest => `<nav aria-label="Main"><a class="logo" href="index.html">${logo}</a>${rest}${modes}</nav>`;
const W = FRAMEWORKS.map(f => { const md = read(`docs/research/frameworks/${f.id}.md`); return { ...f, ...intro(md), tested: md.match(/^Tested: (.+)$/m)[1] }; });
const lang = f => LANGS.find(l => l.id === f.lang);
// Say so when the code couldn't run the way a reader would run it
const honest = { langchain: 'We ran the tool, not the model, because a model needs a paid key.', unity: 'We ran this outside Unity, with stand-ins for its parts. We haven’t tried it in the editor.', 'react-native': 'We ran this in a test, not on a phone.', unreal: 'We haven’t compiled this one. We only checked it against Epic’s documentation.' };

for (const f of W) {
  const p = parts(f.md, f), l = lang(f);
  const body = `<header class="fhero ${f.color}">
  <div class="wrap">
    ${nav('<a href="#path">Path</a><a href="#ai">AI</a><a href="#courses">Courses</a><a href="#history">History</a><a href="frameworks.html">All frameworks</a>')}
    <div class="fcols" id="main" tabindex="-1">
      <div>
        ${mark(f.id)}
        <h1 style="--w:${wide(f.name)}">${f.name}</h1>
        <p class="fwhat">${esc(f.line)}</p>
        <div class="acts"><a class="btn" href="#path">Start the path</a><a class="btn plain" href="${l.id}.html">Learn ${l.name} first</a></div>
      </div>
      <div class="lab" id="same">
        ${editor(f)}
        <p class="legend">Show what costs 3 or less.</p>
        <p class="tell">${esc(f.say)}${honest[f.id] ? ` ${honest[f.id]}` : ''}</p>
      </div>
    </div>
  </div>
</header>
<main>
  <section class="sheet yellow" id="what">
    ${dots}
    <div class="wrap">
      <div class="job"><h2>What it is.</h2><div><p>${esc(f.what)}</p></div></div>
      <div class="duo"><div class="win">${bar('Good for', 'green')}<p>${esc(f.good)}</p></div><div class="win">${bar('Not for', 'ink')}<p>${esc(f.not)}</p></div></div>
      <h3 class="sub">Before you start</h3>
      <p class="lead">${esc(f.before)}</p>
      <h3 class="sub">How much it’s used${f.id === 'unreal' ? ', and what’s changing' : ''}</h3>
      <ul class="facts">${p.used}</ul>
    </div>
  </section>
${p.path}${p.ai}${p.courses}${p.history}</main>
<footer class="sheet ink">
  ${dots}
  <div class="wrap">
    <p class="last">Where you’d use it</p>
    <div class="next">${f.fields.map(n => `<a class="win" href="${n}.html">${bar(by[n].name, by[n].color)}${picture(n)}</a>`).join('')}</div>${chips('Written in', [l])}${chips('Others like it', FRAMES.find(g => g.list.some(x => x.id === f.id)).list.filter(x => x.id !== f.id))}
    <div class="big">${logo}</div>
  </div>
  ${credits}
</footer>`;
  writeFileSync(new URL(`${f.id}.html`, root), page({ file: `${f.id}.html`, title: `${f.name} for beginners: path, history and courses | LearnKernel`, description: `${esc(f.line)} What it is, a path from zero, courses, books, history and what AI gets wrong.`, css: 'field.css', js: 'field.js', made: 'build-frameworks.mjs', body }));
}

const body = `<header class="fhero green lhero">
  <div class="wrap">
    ${nav('<a href="index.html#fields">Fields</a><a href="languages.html">Languages</a><a href="how-it-works.html">How it works</a>')}
    <div id="main" tabindex="-1">
      <h1>Same list, ${W.length} frameworks.</h1>
      <p class="fwhat">A framework is code others wrote, so you can start further along. Learn its language first, then pick one.</p>
    </div>
  </div>
</header>
<main>
${FRAMES.map((g, i) => `  <section class="sheet ${['paper', 'blue', 'yellow', 'pink', 'paper'][i]}" id="${slug(g.name)}">
    ${dots}
    <div class="wrap">
      <h2>${g.name}.</h2>
      <p class="lead">${g.note}</p>
      <div class="langs">${g.list.map(x => W.find(f => f.id === x.id)).map(f => `<article><h3>${mark(f.id)}<a href="${f.id}.html">${f.name}</a></h3><p>${esc(f.line)}</p>${editor(f)}<p class="use">Written in ${lang(f).name}</p></article>`).join('')}</div>
    </div>
  </section>`).join('\n')}
</main>
<footer class="sheet ink">
  ${dots}
  <div class="wrap">
    <p class="last">One is enough.</p>
    <p class="note">What you learn in the first one carries over to the next. Tailwind can’t compare prices, so there we marked the cheap items by hand. Links last checked ${CHECKED}.</p>
    <p class="note">The logos belong to their owners, who don’t endorse this site. The LangChain symbol is ours, not their logo.</p>
    <a class="btn" href="index.html#finder">Find your field</a>
    <div class="big">${logo}</div>
  </div>
  ${credits}
</footer>`;
writeFileSync(new URL('frameworks.html', root), page({ file: 'frameworks.html', title: `Same list, ${W.length} frameworks | LearnKernel`, description: `One small program in ${W.length} frameworks, side by side, with a page for each: path, history, courses and books.`, css: 'field.css', js: [], made: 'build-frameworks.mjs', body }));
console.log(`${W.length} framework pages and frameworks.html`);
