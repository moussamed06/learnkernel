// Shared by build-home.mjs and build-field.mjs: the research, the logo and the page frame.
import { readFileSync } from 'node:fs';

// Reading the research files
export const plain = s => s.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').replace(/\s+/g, ' ').trim();
export const section = (md, name) => { const m = md.split(/^## /m).find(s => s.startsWith(name + '\n')); if (!m) throw new Error('No section: ' + name); return m; };
export const table = s => s.split('\n').filter(l => l.startsWith('|')).slice(2).map(cells);
// "[name](url) †. note" or "[name](url), channel. note"
export const link = s => { const m = s.match(/^\[(.+?)\]\((\S+)\)(?=$|[\s.,†])(.*)$/); if (!m) throw new Error('Not a link: ' + s); return { name: plain(m[1]), url: m[2], rest: m[3].replace(/^[\s†]*[.,]\s*/, '') }; };
export const links = s => s.split('\n').filter(l => l.startsWith('- ')).map(l => link(l.slice(2)));
export const a = (l, text = l.name) => `<a href="${l.url.replace(/&/g, '&amp;')}">${esc(text)}</a>`;
export const host = u => new URL(u).hostname.replace(/^(www|en)\./, '');
export const code = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
export const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const box = (name, color, items, cls = '') => `<div class="win ${cls}">${bar(name, color)}<ul class="shelf">${items}</ul></div>`;

export const root = new URL('../', import.meta.url);
export const read = p => readFileSync(new URL(p, root), 'utf8');
export const CHECKED = '29 December 2026';
export const SURVEY = 'https://survey.stackoverflow.co/2026';

// id, name, title-bar colour. The order is the order on the page.
export const FIELDS = [
  ['frontend', 'Frontend', 'blue'], ['backend', 'Backend', 'pink'], ['full-stack', 'Full stack', 'green'],
  ['games', 'Games', 'yellow'], ['data', 'Data', 'blue'], ['machine-learning', 'Machine learning', 'red'],
  ['ai-engineering', 'AI engineering', 'pink'], ['ai-agents', 'AI agents', 'green'], ['prompt-engineering', 'Prompt engineering', 'yellow'],
  ['vibe-coding', 'Vibe coding', 'blue'], ['python-science', 'Python for science', 'yellow'], ['cybersecurity', 'Cybersecurity', 'green'],
  ['red-teaming', 'Red teaming', 'pink'], ['devops', 'DevOps', 'blue'], ['software-architecture', 'Software architecture', 'red'],
  ['data-structures', 'Data structures', 'pink'], ['blockchain', 'Blockchain', 'yellow'],
];

const FIX = { 'The first rings of the cybersecurity page': 'The first two projects from Cybersecurity' };

export const esc = s => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/'/g, '’').replace(/"([^"]*)"/g, '“$1”');
export const cells = l => l.split('|').slice(1, -1).map(s => s.trim());
const load = id => {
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
export const F = FIELDS.map(([id, name, color]) => ({ id, name, color, ...load(id) }));
export const by = Object.fromEntries(F.map(f => [f.id, f]));
export const cap = s => s[0].toUpperCase() + s.slice(1);
export const fix = s => FIX[s] ?? s;

export const RINGS = [['3', 'Explore', 'Is this field for you?', 'red'], ['2', 'Basics', 'First language and tools', 'blue'], ['1', 'Build', 'Frameworks and real projects', 'pink'], ['0', 'Kernel', 'Job-ready, using AI well', 'green']];
export const bar = (name, color) => `<span class="bar ${color}"><i></i><i></i><i></i><span>${name}</span></span>`;
const file = read('assets/logo/logo-on-light.svg');
export const [caret, pointer, word] = [...file.matchAll(/ d="([^"]+)"/g)].map(m => m[1]);
const vw = file.match(/viewBox="0 0 (\d+)/)[1];
export const logo = `<svg viewBox="0 0 ${vw} 100" role="img" aria-label="LearnKernel"><path class="caret" d="${caret}"/><path class="pointer" d="${pointer}"/><path class="word" d="${word}"/></svg>`;

export const VC = { Learn: 'blue', Later: 'yellow', Skip: 'red' };
// Fields with a full page: <id>.html
// Fields with a page. DEEP ones also have their own demo, advice and a free lesson for every topic.
export const PAGES = FIELDS.map(f => f[0]).filter(id => id !== 'data');
export const DEEP = ['frontend', 'backend', 'full-stack'];
// Languages: id, name, colour, the fields that use it most. Each has a page, <id>.html, from docs/research/languages.
export const LANGS = [
  ['python', 'Python', 'yellow', ['python-science', 'machine-learning', 'backend']], ['javascript', 'JavaScript', 'blue', ['frontend', 'full-stack', 'backend']],
  ['html-css', 'HTML and CSS', 'red', ['frontend', 'full-stack', 'vibe-coding']], ['typescript', 'TypeScript', 'blue', ['frontend', 'full-stack', 'ai-agents']],
  ['php', 'PHP', 'pink', ['backend', 'full-stack', 'software-architecture']], ['go', 'Go', 'blue', ['devops', 'backend', 'software-architecture']],
  ['java', 'Java', 'red', ['software-architecture', 'backend', 'data-structures']], ['csharp', 'C#', 'pink', ['games', 'backend', 'software-architecture']],
  ['sql', 'SQL', 'green', ['data', 'backend', 'python-science']], ['r', 'R', 'blue', ['data', 'python-science', 'machine-learning']],
  ['bash', 'Bash', 'green', ['devops', 'cybersecurity', 'vibe-coding']], ['swift', 'Swift', 'red', ['full-stack', 'games', 'backend']],
  ['kotlin', 'Kotlin', 'pink', ['full-stack', 'backend', 'games']], ['dart', 'Dart', 'blue', ['full-stack', 'games', 'frontend']],
  ['c', 'C', 'blue', ['cybersecurity', 'python-science', 'red-teaming']], ['cpp', 'C++', 'red', ['games', 'data-structures', 'cybersecurity']],
  ['rust', 'Rust', 'red', ['cybersecurity', 'blockchain', 'backend']], ['gdscript', 'GDScript', 'yellow', ['games', 'frontend', 'data-structures']],
].map(([id, name, color, fields]) => ({ id, name, color, fields }));
// The language's own logo on a white tile. The name is always written next to it, so it needs no alt text.
export const mark = id => `<i class="mark">${(id === 'html-css' ? ['html', 'css'] : [id]).map(n => `<img src="assets/lang/${n}.svg" alt="" width="32" height="32">`).join('')}</i>`;
export const dots = '<div class="top"><i></i><i></i><i></i></div>';
export const modes = '<div class="modes" role="group" aria-label="How the site looks"><button type="button" data-mode="dark" aria-pressed="true" title="Dark"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.6A7.5 7.5 0 0 1 7.4 3.5a7.5 7.5 0 1 0 9.1 9.1z" fill="currentColor"/></svg><span>Dark</span></button><button type="button" data-mode="calm" aria-pressed="false" title="Calm: less colour"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor"/></svg><span>Calm</span></button></div>';
export const page = ({ title, description, color = '#141414', css = '', js, body, made }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="${color}">
<link rel="icon" href="assets/logo/icon.svg" type="image/svg+xml">
<link rel="icon" href="assets/logo/icon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="assets/logo/apple-touch-icon.png">
<script src="assets/js/theme.js"></script>
<link rel="preload" href="assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/site.css">${css && `\n<link rel="stylesheet" href="assets/css/${css}">`}
${[js].flat().map(j => `<script src="assets/js/${j}" defer></script>`).join('\n')}
</head>
<body>
<!-- Made by tools/${made}. Change that file, not this one. -->
<a class="skip" href="#main">Skip to content</a>
${body}
</body>
</html>
`;
