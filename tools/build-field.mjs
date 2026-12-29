// Writes <id>.html for every field in PAGES (tools/lib.mjs).
// Facts come from docs/research, the rest from tools/fields/<id>.mjs.
// Run: node tools/build-field.mjs
import { writeFileSync } from 'node:fs';
import { picture } from './windows.mjs';
import { root, read, CHECKED, SURVEY, by, esc, cap, fix, cells, RINGS, VC, PAGES, DEEP, bar, logo, dots, modes, page } from './lib.mjs';

const plain = s => s.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').replace(/\s+/g, ' ').trim();
const section = (md, name) => { const m = md.split(/^## /m).find(s => s.startsWith(name + '\n')); if (!m) throw new Error('No section: ' + name); return m; };
const table = s => s.split('\n').filter(l => l.startsWith('|')).slice(2).map(cells);
// "[name](url) †. note" or "[name](url), channel. note"
const link = s => { const m = s.match(/^\[(.+?)\]\((\S+)\)(?=$|[\s.,†])(.*)$/); if (!m) throw new Error('Not a link: ' + s); return { name: plain(m[1]), url: m[2], rest: m[3].replace(/^[\s†]*[.,]\s*/, '') }; };
const links = s => s.split('\n').filter(l => l.startsWith('- ')).map(l => link(l.slice(2)));
const a = (l, text = l.name) => `<a href="${l.url.replace(/&/g, '&amp;')}">${esc(text)}</a>`;
const host = u => new URL(u).hostname.replace(/^(www|en)\./, '');
const code = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
// Topics are separated by ";" outside brackets, and may be links
const topics = s => s.split(/;\s*(?![^()]*\)(?!\())/).map(x => x.trim()).filter(Boolean).map(x => {
  const m = x.match(/^\[(.+?)\]\((https?:[^)]*(?:\([^)]*\)[^)]*)*)\)(.*)$/);
  return `<li>${m ? a({ name: m[1], url: m[2] }) + code(m[3]) : code(x)}</li>`;
}).join('');
const ORDER = ['Learn', 'Later', 'Skip'];
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Where to go next, for pages without a file in tools/fields
const NEXT = {
  games: ['frontend', 'data-structures', 'software-architecture'], 'machine-learning': ['python-science', 'ai-engineering', 'data-structures'],
  'ai-engineering': ['ai-agents', 'prompt-engineering', 'backend'], 'ai-agents': ['ai-engineering', 'vibe-coding', 'red-teaming'],
  'prompt-engineering': ['vibe-coding', 'ai-engineering', 'ai-agents'], 'vibe-coding': ['prompt-engineering', 'frontend', 'ai-agents'],
  'python-science': ['machine-learning', 'data-structures', 'ai-engineering'], cybersecurity: ['red-teaming', 'devops', 'backend'],
  'red-teaming': ['cybersecurity', 'ai-agents', 'prompt-engineering'], devops: ['backend', 'cybersecurity', 'software-architecture'],
  'software-architecture': ['backend', 'devops', 'data-structures'], 'data-structures': ['backend', 'machine-learning', 'games'], blockchain: ['backend', 'cybersecurity', 'full-stack'],
};
const build = async id => {
  const f = by[id], own = DEEP.includes(id) ? (await import(`./fields/${id}.mjs`)).default : {
    title: `${f.name} for beginners: what to learn, in what order`, next: NEXT[id],
    hero: `\n      <div class="lab"><div class="win pic">${bar('Something you could build', f.color)}${picture(id)}</div></div>`,
  };
  const md = read(`docs/research/fields/${id}.md`), cur = read(`docs/research/curriculum/${id}.md`);

  // Path: four rings, with every part from the curriculum
  const extra = cur.includes('\n## What the roadmap misses\n') ? table(section(cur, 'What the roadmap misses')) : [];
  for (const e of extra) if (!/^[0-3]$/.test(e[5])) throw new Error(`Give "${e[0]}" a ring in docs/research/curriculum/${id}.md`);
  const parts = [3, 2, 1, 0].map(n => {
    const s = cur.split(/^## /m).find(s => s.startsWith(`Ring ${n}:`));
    return { name: cap(s.split('\n')[0].split(': ')[1]), rows: [...table(s), ...extra.filter(e => +e[5] === n)].sort((x, y) => ORDER.indexOf(x[1]) - ORDER.indexOf(y[1])) };
  });
  const total = parts.reduce((t, p) => t + p.rows.length, 0);
  // The roadmap: a line with a stop for every part. Its topics are smaller stops on a branch.
  const ring = (p, i) => `
        <li class="hub win ${RINGS[i][3]}" id="ring-${3 - i}"><span class="num">${3 - i}</span><div><h3>${esc(p.name)}</h3><p>${esc(f.rings[i][0])}.</p><p class="make"><b>Build this:</b> ${esc(fix(f.rings[i][1]))}.</p></div></li>
        <li class="stretch"><ul class="parts">${p.rows.map(([name, v, why, list, src]) => `<li class="v-${v.toLowerCase()}"><label><input type="checkbox" value="${slug(name)}"><span class="stop" aria-hidden="true"></span><span><b>${esc(name)}</b> <span class="tag ${VC[v]}">${v}</span></span></label><p>${code(why)}${src ? `. <a href="${link(src).url}">Added by us</a>` : ''}</p><ul class="branch">${topics(list)}</ul></li>`).join('')}</ul></li>`;
  const from = section(cur, 'Where the topics come from').match(/\[[^\]]*roadmap\.sh[^\]]*\]\([^)]+\)/), origin = from && link(from[0]);
  const changed = cur.includes('\n## Changed since the roadmap\n') ? section(cur, 'Changed since the roadmap').split('\n').filter(l => l.startsWith('- ')).map(l => `<li>${code(l.slice(2)).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>')}</li>`).join('') : '';

  // Tools: how many people use each one, where the survey has a single figure
  const stack = table(section(md, 'Stack')).map(([tool, v, used, why]) => {
    const m = used.match(/^([\d.]+)% \((.+)\)$/);
    return `<tr><th scope="row">${esc(tool)}</th><td><span class="tag ${VC[v]}">${v}</span></td><td>${esc(fix(why))}</td><td class="use">${m ? `<span class="meter ${VC[v]}" style="--v:${m[1]}%"></span>${m[1]}% <small>${m[2] === 'web' ? 'among web tools' : `among ${m[2]}`}</small>` : '<small>No figure</small>'}</td></tr>`;
  }).join('');

  const ai = section(md, 'How it is adapting to AI').split('Our view:')[0].split('\n').filter(l => l.startsWith('- ')).map(l => { const m = l.match(/^- (.+) \(\[source\]\((.+)\)\)\.$/); return [m[1], m[2]]; });
  const repos = name => table(section(md, name)).map(([r, why, stars]) => `<li>${a(link(r))}<span>${esc(why)}</span><small>${stars} stars</small></li>`).join('');
  const list = name => links(section(md, name)).map(l => `<li>${a(l)}${l.rest ? `<span>${esc(l.rest)}</span>` : ''}</li>`).join('');
  const free = links(section(md, 'Free courses')), first = own.start ? free.find(l => l.name === own.start[0]) : free[0];
  const paid = table(section(md, 'Paid courses')).map(([c, why, price, src]) => `<li>${a(link(c))}<span>${esc(why)}</span><small>${esc(price)}, from <a href="${link(src).url}">${link(src).name}</a></small></li>`).join('');
  const videos = links(section(md, 'YouTube')).map(l => { const [who, ...note] = l.rest.split('. '); return `<li>${a(l)}<span>${esc(note.join('. '))}</span><small>${esc(who)}, on YouTube</small></li>`; }).join('');
  const langs = section(md, 'Languages').split('\n').filter(l => l.startsWith('- ')).map(l => l.match(/^- \[(.+?)\]\(\.\.\/languages\/(.+?)\.md\)\. (.+)$/)).map(([, name, file, note]) => {
    const m = links(section(read(`docs/research/languages/${file}.md`), 'Official sources'))[0];
    return `<li>${a(m, name)}<span>${esc(note)}</span><small>${host(m.url)}</small></li>`;
  }).join('');
  const books = md.includes('\n## Books\n') ? list('Books') : '';
  const box = (name, color, items, cls = '') => `<div class="win ${cls}">${bar(name, color)}<ul class="shelf">${items}</ul></div>`;

  const body = `<header class="fhero ${f.color}">
  <div class="wrap">
    <nav aria-label="Main"><a class="logo" href="index.html">${logo}</a><a href="#path">Path</a><a href="#tools">Tools</a><a href="#ai">AI</a><a href="#courses">Courses</a><a href="index.html#fields">All fields</a>${modes}</nav>
    <div class="fcols" id="main" tabindex="-1">
      <div>
        <h1 style="--w:${Math.max(...f.name.split(" ").map(w => w.length))}">${f.name}</h1>
        <p class="fwhat">${esc(f.what)}</p>
        <div class="acts"><a class="btn" href="#path">Start the path</a><a class="btn plain" href="#courses">Find a course</a></div>
      </div>${own.hero}
    </div>
  </div>
</header>
<main>
${own.job ? `  <section class="sheet yellow" id="job">
    ${dots}
    <div class="wrap job"><h2>${own.job.title}</h2><div>${own.job.text.map(t => `<p>${t}</p>`).join('')}</div></div>
  </section>
` : ''}  <section class="sheet paper" id="path">
    ${dots}
    <div class="wrap">
      <h2>The whole line, stop by stop.</h2>
      <p class="lead">Get on at ring 3 and ride to ring 0. You’re done with a ring when its project works, not when every stop is ticked.</p>
      <ul class="key"><li class="v-learn"><b>Learn</b> this now</li><li class="v-later"><b>Later</b>, when something needs it</li><li class="v-skip"><b>Skip</b> it for now</li></ul>
      <p class="count" hidden><output>0</output> of ${total} stops ticked. Saved in this browser only.</p>
      <ol class="road ${f.color}">${parts.map(ring).join('')}
      </ol>
      ${changed ? `<div class="win since">${bar('Changed since the roadmap was drawn', 'ink')}<ul>${changed}</ul></div>` : ''}
      <p class="note">${origin ? `We checked the topics against ${a(origin)}. ` : 'We put this roadmap together ourselves. '}The order, the grouping and the advice are ours.</p>
    </div>
  </section>
  <section class="sheet blue" id="tools">
    ${dots}
    <div class="wrap">
      <h2>What to learn, and what to leave.</h2>
      <p class="lead">Popular isn’t the same as first. The bar shows how many developers use a tool. The label shows when we’d learn it.</p>
      <div class="win stack"><table><thead><tr><th scope="col">Tool</th><th scope="col">When</th><th scope="col">Why</th><th scope="col">Used by</th></tr></thead><tbody>${stack}</tbody></table></div>
      <p class="note">Labels are our opinion. Percentages are from the <a href="${SURVEY}/technology/data">Stack Overflow 2026 survey</a>, which asks about languages and web tools separately, so compare within a group. Last checked ${CHECKED}.</p>
    </div>
  </section>
  <section class="sheet pink" id="ai">
    ${dots}
    <div class="wrap">
      <h2>AI makes it look finished. You make it finished.</h2>
      <div class="duo">
        <div class="win">${bar('AI helps with', 'green')}<p>${esc(cap(f.helps))}</p></div>
        <div class="win">${bar('Still your job', 'ink')}<p>${esc(cap(f.yours))}</p></div>
      </div>
      ${own.rules ? `<h3 class="sub">How to use it and still learn</h3>
      <ol class="rules">${own.rules.map(([r, t, d], i) => `<li><span class="ring ${RINGS[i][3]}" aria-label="${r}">${3 - i}</span><div><h4>${t}</h4><p>${d}</p></div></li>`).join('')}</ol>
      <div class="ask"><p><b>Something to ask today</b></p><blockquote>${own.ask}</blockquote><button type="button" class="btn plain copy-ask" hidden>Copy</button></div>` : ''}
      <h3 class="sub">What the numbers say</h3>
      <ul class="facts">${ai.map(([t, u]) => `<li>${esc(t)}. <a href="${u}">${host(u)}</a></li>`).join('')}</ul>
      <p class="note">Numbers last checked ${CHECKED}. The advice is our own.</p>
    </div>
  </section>
  <section class="sheet green" id="courses">
    ${dots}
    <div class="wrap">
      <h2>One course. Then stop looking.</h2>
      <p class="lead">Choosing a course can feel like learning. It isn’t. If you don’t know which, take ours.</p>
      <div class="win first"><div><p><b>Start here</b></p><h3>${esc(first.name)}</h3><p>${esc(own.start?.[1] ?? first.rest)}</p></div><a class="btn" href="${first.url}">Open the course</a></div>
      <div class="vault">
        ${box('Free courses', 'yellow', free.filter(l => l !== first).map(l => `<li>${a(l)}<span>${esc(l.rest)}</span></li>`).join(''))}
        ${box('Videos, in order', 'red', videos)}
        ${box('Paid courses', 'pink', paid)}
        ${books && box('Books', 'green', books)}
        ${box('Libraries and tools', 'blue', repos('Libraries and tools'))}
        ${box('Code to learn from', 'yellow', repos('Repositories to learn from'))}
        ${box('Languages and official guides', 'pink', langs + list('Official sources'))}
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
    <p class="last">Not this one?</p>
    <div class="next">${own.next.map(n => `<a class="win" href="${PAGES.includes(n) ? `${n}.html` : `index.html#${n}`}">${bar(by[n].name, by[n].color)}${picture(n)}</a>`).join('')}</div>
    <a class="btn" href="index.html#finder">Answer three questions</a>
    <div class="big">${logo}</div>
  </div>
</footer>`;
  const html = page({ title: `${own.title} | LearnKernel`, description: `${esc(f.what)} The path, the tools, courses, videos and what AI changed.`, css: 'field.css', js: DEEP.includes(id) ? ['field.js', `lab-${id}.js`] : 'field.js', made: 'build-field.mjs', body });
  writeFileSync(new URL(`${id}.html`, root), html);
  console.log(`${id}.html: ${total} parts, ${(html.length / 1024).toFixed(0)} KB`);
};
for (const id of PAGES) await build(id);
