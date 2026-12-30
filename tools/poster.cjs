// Makes the A3 poster in docs/poster: .pdf for printing, .svg with the lettering as shapes, .png for sharing.
// Needs Playwright and pdftocairo. Run: node tools/poster.cjs. One unit is a tenth of a millimetre.
// The page is drawn 5 mm bigger on every side, then trimmed to A3, so no white shows at the edges.
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'docs/poster'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const B = '#2456FF', R = '#FF4B26', Y = '#FFC300', G = '#00A56A', P = '#FF8FCB', K = '#141414', W = '#fff', PAPER = '#F5F5F2';

const round = (p, r) => {
  const near = (m, n) => { const l = Math.hypot(n[0] - m[0], n[1] - m[1]), k = Math.min(r, l / 2) / l; return m.map((v, i) => +(v + (n[i] - v) * k).toFixed(1)); };
  return `M${p[0]}` + p.slice(1, -1).map((b, i) => `L${near(b, p[i])}Q${b} ${near(b, p[i + 2])}`).join('') + `L${p.at(-1)}`;
};
const TOP = 1310, GAP = 78, CORE = [1330, 2830]; // middle of the core
const LINES = [ // column, color, name, first stop at the bottom
  [200, P, 'Ship it', ['Vibe coding', 'DevOps', 'Software|architecture']],
  [765, R, 'AI', ['Prompt|engineering', 'AI engineering', 'AI agents', 'Machine|learning']],
  [1330, B, 'Build', ['Frontend', 'Backend', 'Full stack', 'Games', 'Blockchain']],
  [1895, Y, 'Data', ['Data', 'Data|structures', 'Python for|science']],
  [2335, G, 'Security', ['Cybersecurity', 'Red teaming']],
];
const lines = LINES.map(([x, c], i) => {
  const cx = CORE[0] + (i - 2) * GAP, low = 3230 + (i - 2) * GAP, out = Math.abs(i - 2), way = Math.sign(i - 2), turn = CORE[1] - 222 + out * 32, side = Math.abs(x - cx);
  const p = [[-60, low], [cx, low], [cx, turn], ...(out === 1 ? [[x, turn - side]] : out ? [[cx + way * 420, turn - 420], [x - way * 200, turn - 420], [x, turn - 620]] : []), [x, TOP]];
  return `<path d="${round(p, 150)}" fill="none" stroke="${c}" stroke-width="60"/>`;
}).join('');
const stops = LINES.map(([x, c, name, list]) => {
  const w = name.length * 40 + 90;
  return `<rect x="${x - 30}" y="${TOP - 70}" width="${w}" height="108" rx="20" fill="${c}"/><text x="${x - 30 + w / 2}" y="${TOP + 7}" text-anchor="middle" font-size="66" font-weight="800" fill="${c === B ? W : K}">${name}</text>`
    + list.toReversed().map((t, j) => { const y = TOP + 165 + j * 168, two = t.split('|');
      return `<circle cx="${x}" cy="${y}" r="33" fill="${W}" stroke="${K}" stroke-width="14"/><text font-size="60" font-weight="700" fill="${PAPER}">${two.map((s, k) => `<tspan x="${x + 62}" y="${y + 21 + (k - (two.length - 1) / 2) * 62}">${s}</tspan>`).join('')}</text>`; }).join('');
}).join('');
const half = 2 * GAP + 104;
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Archivo; src: url(data:font/woff2;base64,${fs.readFileSync(path.join(root, 'assets/fonts/archivo-latin.woff2')).toString('base64')}); font-weight: 100 900; font-stretch: 62% 125%; }
@page { size: 307mm 430mm; margin: 0; } * { margin: 0; box-sizing: border-box; }
html, body { width: 307mm; height: 430mm; overflow: hidden; } body > svg { display: block; width: 307mm; height: 430mm; font-family: Archivo; font-stretch: 104%; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
</style><svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 3070 4300">
<rect x="-60" y="-60" width="3090" height="4320" fill="${K}"/>
<svg x="170" y="170" width="885" height="150" viewBox="0 0 590 100">${read('assets/logo/logo-on-dark.svg').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')}</svg>
<g font-weight="850" font-size="336" letter-spacing="-17" fill="${PAPER}"><text x="156" y="700">Get to the core</text><text x="156" y="1008">of programming</text></g>
${lines}${stops}
<rect x="${CORE[0] - half}" y="${CORE[1] - 105}" width="${half * 2}" height="210" rx="105" fill="${W}" stroke="${K}" stroke-width="26"/>
<text x="${CORE[0]}" y="${CORE[1] + 27}" text-anchor="middle" font-size="78" font-weight="850" letter-spacing="-2" fill="${K}">Start here</text>
<g fill="${PAPER}"><text x="1660" y="2805" font-size="78" font-weight="850" letter-spacing="-1">The core</text><text font-size="60" font-weight="500"><tspan x="1660" y="2888">Variables, loops and functions.</tspan><tspan x="1660" y="2962">Every line passes through them.</tspan></text></g>
<clipPath id="win"><rect x="1660" y="3040" width="370" height="400" rx="34"/></clipPath>
<g clip-path="url(#win)"><rect x="1660" y="3040" width="370" height="400" fill="${B}"/>
<svg x="1660" y="3096" width="370" height="344" viewBox="35 22 470 437"><image width="540" height="660" href="data:image/png;base64,${fs.readFileSync(path.join(out, 'photo.png')).toString('base64')}"/></svg></g>
${[0, 1, 2].map(i => `<circle cx="${1700 + i * 38}" cy="3069" r="11" fill="none" stroke="${W}" stroke-width="6"/>`).join('')}
<rect x="1660" y="3040" width="370" height="400" rx="34" fill="none" stroke="${PAPER}" stroke-width="10"/>
<g fill="${PAPER}"><text x="2090" y="3190" font-size="60" font-weight="500">Made by</text><text font-size="78" font-weight="850" letter-spacing="-1"><tspan x="2090" y="3282">Moussa Mohamed</tspan><tspan x="2090" y="3368">Sid’Ahmed</tspan></text></g>
<path d="M0 4210V3570a80 80 0 0 1 80-80H2890a80 80 0 0 1 80 80V4210Z" fill="${Y}"/><path d="M-60 3569H3030V4260H-60Z" fill="${Y}"/><path d="M-60 3625H3030" stroke="${K}" stroke-width="10"/>
${[0, 1, 2].map(i => `<circle cx="${190 + i * 68}" cy="3558" r="21" fill="none" stroke="${K}" stroke-width="10"/>`).join('')}
<g fill="${K}"><text x="160" y="3895" font-size="262" font-weight="850" letter-spacing="-13">learnkernel.site</text>
<text font-size="70" font-weight="600"><tspan x="168" y="4018">What to learn, what to skip and what AI changed.</tspan><tspan x="168" y="4106">17 fields, 19 languages. Free, no account.</tspan></text></g>
<rect x="2370" y="3695" width="430" height="430" rx="34" fill="${W}" stroke="${K}" stroke-width="10"/>
<svg x="2424" y="3749" width="322" height="322" viewBox="0 0 29 29" shape-rendering="crispEdges">${read('docs/poster/qr.svg').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')}</svg>
</svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1170, height: 1640 }, deviceScaleFactor: 2 });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  const wide = await p.evaluate(() => [...document.querySelectorAll('text')].map(t => { const r = t.getBBox(); return [t.textContent, Math.round(r.x), Math.round(r.x + r.width)]; }).filter(r => r[1] < 100 || r[2] > 2870));
  if (wide.length) console.log('Too close to the edge:', JSON.stringify(wide));
  const pdf = `${out}/learnkernel-a3.pdf`, svg = `${out}/learnkernel-a3.svg`, mm = 72 / 25.4, n = v => (v * mm).toFixed(2);
  await p.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
  execFileSync('pdftocairo', ['-svg', pdf, svg], { stdio: 'ignore' });
  fs.writeFileSync(svg, fs.readFileSync(svg, 'utf8').replace(/width="[^"]+" height="[^"]+" viewBox="[^"]+"/, `width="297mm" height="420mm" viewBox="${n(5)} ${n(5)} ${n(297)} ${n(420)}"`));
  // Trim the PDF by rewriting its page box at the same length, so nothing else in the file moves (the unused /Tabs entry makes room)
  const raw = fs.readFileSync(pdf, 'latin1'), [old, high, middle] = raw.match(/\/MediaBox \[0 0 [\d.]+ ([\d.]+)\](\s\/Contents \d+ 0 R)\s\/Tabs \/S/), top = high - 5 * mm;
  const cut = `/MediaBox [${[5 * mm, top - 420 * mm, 302 * mm, top].map(v => v.toFixed(1)).join(' ')}]${middle}`;
  if (cut.length > old.length) throw new Error('No room for the page box');
  fs.writeFileSync(pdf, raw.replace(old, cut.padEnd(old.length)), 'latin1');
  await p.screenshot({ path: `${out}/learnkernel-a3.png`, clip: { x: 19, y: 19, width: 1122, height: 1587 } });
  await b.close();
})();
