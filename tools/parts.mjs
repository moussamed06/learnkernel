// The sections every language, framework and "how it works" page shares. md is its research file, l its name and colour.
import { CHECKED, esc, RINGS, VC, section, table, link, links, a, host, slug, box, bar, dots } from './lib.mjs';

export const parts = (md, l) => {
  const path = section(md, 'Path').split(/^### /m).slice(1);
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
  const has = name => md.includes(`## ${name}\n`), paidPart = section(md, 'Paid courses');
  const paid = !/^\|/m.test(paidPart) ? list('Paid courses') : table(paidPart).map(([c, why, price, src]) => `<li>${a(link(c))}<span>${esc(why)}</span><small>${esc(price)}, from <a href="${link(src).url}">${link(src).name}</a></small></li>`).join('');
  const videos = links(section(md, 'YouTube')).map(x => { const [who, ...note] = x.rest.split('. '); return `<li>${a(x)}<span>${esc(note.join('. '))}</span><small>${esc(who)}, on YouTube</small></li>`; }).join('');
  const facts = name => section(md, name).split('\n').filter(x => x.startsWith('- ')).map(x => `<li>${esc(x.slice(2)).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2">$1</a>')}</li>`).join('');
  const some = (name, color, items) => items && box(name, color, items);
  return {
    path: `  <section class="sheet paper" id="path">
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
`,
    ai: `  <section class="sheet pink" id="ai">
    ${dots}
    <div class="wrap">
      <h2>What AI gets wrong here.</h2>
      <p class="lead">${l.lead ?? `AI writes ${l.name} quickly. These are the mistakes worth looking for before you trust it.`}</p>
      <ul class="facts">${traps.map(([, t, u]) => `<li>${esc(t)}. <a href="${u}">${host(u)}</a></li>`).join('')}</ul>
      <div class="ask"><p><b>Something to ask today</b></p><blockquote>${esc(wrong.match(/^Ask today: (.+)$/m)[1])}</blockquote><button type="button" class="btn plain copy-ask" hidden>Copy</button></div>
      <p class="note">The sources explain each mistake. That AI makes them often is our judgement, not a statistic.</p>
    </div>
  </section>
`,
    courses: `  <section class="sheet green" id="courses">
    ${dots}
    <div class="wrap">
      <h2>One course. Then stop looking.</h2>
      <p class="lead">If you don’t know which, take ours.</p>
      <div class="win first"><div><p><b>Start here</b></p><h3>${esc(first.name)}</h3><p>${esc(first.rest)}.</p></div><a class="btn" href="${first.url}">Open the course</a></div>
      <div class="vault">
        ${box('Free courses', 'yellow', free.slice(1).map(x => `<li>${a(x)}<span>${esc(x.rest)}</span></li>`).join(''))}
        ${box('Videos', 'red', videos)}
        ${box('Books', 'green', list('Books'))}
        ${has('Frameworks and libraries') && some('Frameworks and libraries', 'blue', repos('Frameworks and libraries')) || ''}
        ${some('Paid courses', 'pink', paid)}
        ${box('Code to learn from', 'yellow', repos('Repositories'))}
        ${has('Sources') ? box('Look it up', 'blue', list('Sources')) : box('Official guides', 'blue', list('Official sources'))}
      </div>
      <p class="note">We compared reviews and course pages. We haven’t taken the courses. Prices and stars last checked ${CHECKED}, so look again before you pay.${md.includes('†') ? ' Some of these sites block automatic checks.' : ''}</p>
    </div>
  </section>
`,
    history: `  <section class="sheet paper" id="history">
    ${dots}
    <div class="wrap">
      <h2>How it got here.</h2>
      <ol class="years">${table(section(md, 'History')).map(([y, t, s]) => `<li><b>${y}</b><p>${esc(t)}.</p><a href="${link(s).url}">${link(s).name}</a></li>`).join('')}</ol>
    </div>
  </section>
`,
    used: md.includes('## How much it is used') ? facts('How much it is used') : '',
    know: md.includes('## Good to know') ? facts('Good to know') : '',
  };
};
