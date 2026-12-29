const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
document.documentElement.classList.add('js');

// Hero windows open one after another
$$('.wall .win').forEach((w, i) => w.style.setProperty('--i', (i * 7) % 17));

// A link to a field opens its window
const openField = () => {
  const d = document.getElementById(location.hash.slice(1));
  if (d?.matches('details')) { d.open = true; d.scrollIntoView(); $('summary', d).focus({ preventScroll: true }); }
};
addEventListener('hashchange', openField);
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) openField(); });
openField();
// Opening one window closes another, which can move the page: keep the new one in view
$$('details').forEach(d => d.addEventListener('toggle', () => { if (d.open) { const t = d.getBoundingClientRect().top; if (t < 0 || t > innerHeight * .6) d.scrollIntoView(); } }));

// Rings light up from the outside in as the steps pass
const rings = $$('.n'), steps = $$('.steps li');
const light = () => { const passed = steps.filter(s => s.getBoundingClientRect().top < innerHeight * .72).length; rings.forEach((r, i) => r.classList.toggle('on', i < Math.max(passed, 1))); };
if (matchMedia('(prefers-reduced-motion: reduce), (max-width: 820px)').matches) rings.forEach(r => r.classList.add('on'));
else { addEventListener('scroll', light, { passive: true }); light(); }

// Path finder: answer 1, answer 2, then [see something today, understand it properly, can already code]
const PATHS = {
  see: { pixel: ['frontend', 'frontend', 'full-stack'], number: ['full-stack', 'backend', 'backend'], log: ['frontend', 'backend', 'devops'], words: ['vibe-coding', 'frontend', 'software-architecture'] },
  play: { pixel: ['games', 'games', 'games'], number: ['games', 'games', 'games'], log: ['games', 'games', 'games'], words: ['games', 'games', 'games'] },
  count: { pixel: ['data', 'data', 'python-science'], number: ['data', 'python-science', 'machine-learning'], log: ['python-science', 'data-structures', 'data-structures'], words: ['data', 'data', 'machine-learning'] },
  ai: { pixel: ['vibe-coding', 'ai-engineering', 'ai-engineering'], number: ['prompt-engineering', 'machine-learning', 'machine-learning'], log: ['vibe-coding', 'ai-engineering', 'ai-agents'], words: ['prompt-engineering', 'prompt-engineering', 'ai-agents'] },
  break: { pixel: ['cybersecurity', 'cybersecurity', 'red-teaming'], number: ['cybersecurity', 'cybersecurity', 'blockchain'], log: ['cybersecurity', 'cybersecurity', 'red-teaming'], words: ['cybersecurity', 'red-teaming', 'red-teaming'] },
};
$('#finder form').addEventListener('change', e => {
  const v = new FormData(e.currentTarget), a = v.get('q0'), b = v.get('q1'), c = v.get('q2');
  if (!a || !b || !c) return;
  const id = PATHS[a][b][['today', 'slow', 'some'].indexOf(c)], d = document.getElementById(id);
  const win = document.createElement('div'); win.className = 'win';
  win.append($('.bar', d).cloneNode(true), $('.pic svg', d).cloneNode(true));
  const f = document.createElement('div'); f.className = 'found';
  f.innerHTML = '<h3></h3><p></p><p><b>Start with:</b> <span></span></p><a class="btn">Open this window</a>';
  $('h3', f).textContent = $('.cap b', d).textContent; $('p', f).textContent = $('.what', d).textContent;
  $('span', f).textContent = $('.path b', d).textContent; $('a', f).href = '#' + id;
  win.append(f); $('.answer').replaceChildren(win);
  if (matchMedia('(max-width: 820px)').matches) win.scrollIntoView({ block: 'nearest' });
});
