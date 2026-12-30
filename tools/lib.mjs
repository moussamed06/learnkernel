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
export const code = s => esc(s).replace(/`([^`]+)`/g, (_, c) => `<code>${c.replace(/[“”]/g, '&quot;').replace(/[‘’]/g, '&#39;')}</code>`); // straight quotes, so commands can be copied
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
// Fields with a page. DEEP ones also have their own demo and a free lesson for every topic.
export const PAGES = FIELDS.map(f => f[0]);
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
  ['rust', 'Rust', 'red', ['cybersecurity', 'blockchain', 'backend']], ['assembly', 'Assembly', 'pink', ['cybersecurity', 'games', 'red-teaming']], ['gdscript', 'GDScript', 'yellow', ['games', 'frontend', 'data-structures']],
].map(([id, name, color, fields]) => ({ id, name, color, fields }));
// Frameworks: id, name, colour, language, fields. Each has a page, <id>.html, from docs/research/frameworks/<id>.md.
export const FRAMES = [
  ['Websites people click', 'React is the one most people use. Tailwind is for the looks, and works with all of them.', [
    ['react', 'React', 'blue', 'javascript', ['frontend', 'full-stack', 'vibe-coding']], ['nextjs', 'Next.js', 'green', 'typescript', ['full-stack', 'frontend', 'vibe-coding']],
    ['vue', 'Vue', 'green', 'javascript', ['frontend', 'full-stack', 'vibe-coding']], ['svelte', 'Svelte', 'red', 'javascript', ['frontend', 'full-stack', 'vibe-coding']],
    ['angular', 'Angular', 'pink', 'typescript', ['frontend', 'full-stack', 'software-architecture']], ['tailwind', 'Tailwind CSS', 'blue', 'html-css', ['frontend', 'full-stack', 'vibe-coding']]]],
  ['Servers and APIs', 'Pick the one in the language you already know.', [
    ['nodejs', 'Node.js', 'green', 'javascript', ['backend', 'full-stack', 'devops']], ['express', 'Express', 'yellow', 'javascript', ['backend', 'full-stack', 'software-architecture']],
    ['django', 'Django', 'green', 'python', ['backend', 'full-stack', 'software-architecture']], ['flask', 'Flask', 'blue', 'python', ['backend', 'full-stack', 'python-science']],
    ['fastapi', 'FastAPI', 'pink', 'python', ['backend', 'ai-engineering', 'machine-learning']], ['laravel', 'Laravel', 'red', 'php', ['backend', 'full-stack', 'software-architecture']],
    ['spring-boot', 'Spring Boot', 'green', 'java', ['backend', 'software-architecture', 'devops']], ['aspnet-core', 'ASP.NET Core', 'pink', 'csharp', ['backend', 'full-stack', 'software-architecture']]]],
  ['Phone apps', 'One set of code for Android and iPhone.', [
    ['react-native', 'React Native', 'blue', 'javascript', ['frontend', 'full-stack', 'vibe-coding']], ['flutter', 'Flutter', 'yellow', 'dart', ['frontend', 'full-stack', 'games']]]],
  ['Games', 'Godot is free and open source. Unity uses C#, and Unreal uses C++.', [
    ['godot', 'Godot', 'blue', 'gdscript', ['games', 'software-architecture', 'data-structures']], ['unity', 'Unity', 'yellow', 'csharp', ['games', 'software-architecture', 'data-structures']],
    ['unreal', 'Unreal Engine', 'red', 'cpp', ['games', 'software-architecture', 'data-structures']]]],
  ['Data and AI', 'Start with NumPy and pandas. The others build on what they teach you.', [
    ['numpy', 'NumPy', 'blue', 'python', ['python-science', 'machine-learning', 'data-structures']], ['pandas', 'pandas', 'pink', 'python', ['python-science', 'machine-learning', 'backend']],
    ['scikit-learn', 'scikit-learn', 'yellow', 'python', ['machine-learning', 'python-science', 'ai-engineering']], ['pytorch', 'PyTorch', 'red', 'python', ['machine-learning', 'ai-engineering', 'python-science']],
    ['langchain', 'LangChain', 'green', 'python', ['ai-agents', 'ai-engineering', 'prompt-engineering']]]],
].map(([name, note, list]) => ({ name, note, list: list.map(([id, name, color, lang, fields]) => ({ id, name, color, lang, fields })) }));
export const FRAMEWORKS = FRAMES.flatMap(g => g.list);
// How it works: id, name, colour, the fields that lean on it most, a peek. Each has a page, <id>.html, from docs/research/computer.
const topic = ([id, name, color, fields, peek]) => ({ id, name, color, fields, peek });
export const HOW = [
  ['Inside the machine', 'From one switch to a chip with billions of them.', [
    ['transistor', 'Transistor', 'yellow', ['cybersecurity', 'data-structures', 'games'], 'on or off'], ['binary', 'Binary', 'green', ['cybersecurity', 'data-structures', 'python-science'], '01000001'],
    ['compiler', 'Compiler', 'blue', ['software-architecture', 'cybersecurity', 'data-structures'], 'if becomes cmp'], ['gpu', 'GPU', 'pink', ['games', 'machine-learning', 'ai-engineering'], '168 at once']]],
  ['While your program runs', 'What it holds, what it lets go, and what went wrong.', [
    ['garbage-collector', 'Garbage collector', 'green', ['backend', 'games', 'python-science'], 'kept 4, freed 2'], ['memory-safety', 'Memory safety', 'red', ['cybersecurity', 'red-teaming', 'software-architecture'], 'box 5 of 4'],
    ['debugging', 'Debugging', 'yellow', ['frontend', 'backend', 'software-architecture'], '< or <= ?']]],
  ['Between machines', 'How they find each other, and who answers.', [
    ['internet', 'Internet', 'red', ['full-stack', 'devops', 'cybersecurity'], 'example.com'], ['networking', 'Networking', 'blue', ['devops', 'cybersecurity', 'red-teaming'], '192.168.1.1'],
    ['servers', 'Servers', 'green', ['backend', 'devops', 'full-stack'], '200 OK'], ['virtual-machines', 'Virtual machines', 'pink', ['devops', 'cybersecurity', 'software-architecture'], '3 inside 1']]],
  ['Between people', 'Every field uses this one.', [['git', 'Git and GitHub', 'red', ['frontend', 'full-stack', 'vibe-coding'], 'git commit']]],
].map(([name, note, list]) => ({ name, note, list: list.map(topic) }));
export const TOPICS = HOW.flatMap(g => g.list);
// The language's own logo on a white tile. The name is always written next to it, so it needs no alt text.
export const mark = id => `<i class="mark">${(id === 'html-css' ? ['html', 'css'] : [id]).map(n => `<img src="assets/lang/${n}.svg" alt="" width="32" height="32">`).join('')}</i>`;
// How wide the longest word of a title is, in letters. m, w and g count for more.
export const wide = name => Math.max(4, ...name.split(' ').map(w => +(w.length + .5 * (w.match(/[mw]/gi) ?? []).length + .3 * (w.match(/g/g) ?? []).length).toFixed(1)));
const raw = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// The line that decides what gets printed, so it's easy to find in every language
const DECIDES = /<= ?3|-le 3|\.cheap \{|\], 3$/;
export const editor = l => `<div class="win code">${bar(l.name, l.color)}<pre tabindex="0" aria-label="The program in ${l.name}">${l.code.split('\n').map(x => DECIDES.test(x) ? `<mark>${raw(x)}</mark>` : raw(x)).join('\n')}</pre><pre class="out" aria-label="What it shows">${raw(l.out)}</pre></div>`;
// What a language and a framework page both start with
export const intro = md => {
  const what = section(md, 'What it is'), [, code, out, say] = section(md, 'The same small program').match(/```[a-z-]+\n([\s\S]*?)\n```\n\n```output\n([\s\S]*?)\n```\n\n(.+)/), bit = name => what.match(new RegExp(`\\*\\*${name}:\\*\\* (.+)`))?.[1];
  return { md, line: md.split('\n')[2], what: what.split('\n')[2], good: bit('Good for'), not: bit('Not for'), before: bit('Before you start'), code, out, say };
};
export const chips = (title, list, at = '') => list.length ? `
    <p class="other">${title}</p>
    <ul class="chips">${list.map(x => `<li><a href="${x.id}.html${at}">${x.fields && (x.lang || LANGS.includes(x)) ? mark(x.id) : ''}${x.name}</a></li>`).join('')}</ul>` : '';
export const dots = '<div class="top"><i></i><i></i><i></i></div>';
export const modes = '<div class="modes" role="group" aria-label="How the site looks"><button type="button" data-mode="dark" aria-pressed="true" title="Dark"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.6A7.5 7.5 0 0 1 7.4 3.5a7.5 7.5 0 1 0 9.1 9.1z" fill="currentColor"/></svg><span>Dark</span></button><button type="button" data-mode="calm" aria-pressed="false" title="Calm: less colour"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor"/></svg><span>Calm</span></button></div>';
export const KOFI = 'https://ko-fi.com/moussamed';
// The end of every page. Both logos come from the sites' own icons
export const credits = `<div class="wrap credits">
    <p class="same">By the same creator</p>
    <div class="sites">
      <a href="https://arderica.site/"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M0 0L16 0L16 4.25L11 5.5L11 3L5 3L5 7L0 8.25ZM0 10.25L16 6.25L16 16L11 16L11 10.5L5 12L5 16L0 16Z"/></svg><span><b>Arderica</b>Open and study reservoir models in your browser</span></a>
      <a href="https://www.kerogenix.site/"><img src="assets/img/kerogenix.svg" width="48" height="48" loading="lazy" alt=""><span><b>Kerogenix</b>A free guide for petroleum engineering students</span></a>
    </div>
    <p class="give">LearnKernel is free. If it helps you, you can <a href="${KOFI}">support us on Ko-fi</a>.</p>
  </div>`;
export const SITE = 'https://www.learnkernel.site/';
// inline: put the styles in the page itself, so it draws without waiting for more files
export const page = ({ file = '', title, description, color = '#141414', inline, css = '', js, body, made, id }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="${color}">
<link rel="canonical" href="${SITE}${file}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="LearnKernel">
<meta property="og:url" content="${SITE}${file}">
<meta property="og:title" content="${title.replace(' | LearnKernel', '')}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE}assets/img/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Get to the core of programming. A map where every field is a line and every skill is a stop.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.ico?v=2" sizes="32x32">
<link rel="icon" href="assets/logo/icon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/logo/apple-touch-icon.png?v=2">
${inline ? `<script>${read('assets/js/theme.js').trim()}</script>` : '<script src="assets/js/theme.js"></script>'}
<link rel="preload" href="assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
${inline ? `<style>\n${['tokens', 'site'].map(c => read(`assets/css/${c}.css`).trim().replaceAll('../fonts/', 'assets/fonts/')).join('\n')}\n</style>` : `<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/site.css">`}${[css].flat().filter(Boolean).map(c => `\n<link rel="stylesheet" href="assets/css/${c}">`).join('')}
${[js].flat().map(j => `<script src="assets/js/${j}" defer></script>`).join('\n')}
</head>
<body${id ? ` data-page="${id}"` : ''}>
<!-- Made by tools/${made}. Change that file, not this one. -->
<a class="skip" href="#main">Skip to content</a>
${body}
</body>
</html>
`;
