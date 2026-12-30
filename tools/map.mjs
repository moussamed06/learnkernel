// The map at the top of the homepage: every field is a line, every skill is a stop.
// Drawn on a 1440 x 900 sheet. Phones show the right-hand part (site.css).
const B = '#2456FF', R = '#FF4B26', Y = '#FFC300', G = '#00A56A', P = '#FF8FCB', K = '#141414', W = '#fff';

// A line through points, with rounded corners
const round = (p, r = 44) => {
  const near = (m, n) => { const l = Math.hypot(n[0] - m[0], n[1] - m[1]), k = Math.min(r, l / 2) / l; return m.map((v, i) => +(v + (n[i] - v) * k).toFixed(1)); };
  return `M${p[0]}` + p.slice(1, -1).map((b, i) => `L${near(b, p[i])}Q${b} ${near(b, p[i + 2])}`).join('') + `L${p.at(-1)}`;
};
const LINES = [
  [G, [[858, -30], [858, 170], [979, 291], [979, 940]]],
  [P, [[1480, 150], [1290, 150], [1005, 435], [1005, 700], [1119, 814], [1480, 814]]],
  [Y, [[-2000, 824], [640, 824], [912, 552], [1080, 552], [1240, 712], [1240, 940]]],
  [R, [[-2000, 798], [629, 798], [901, 526], [1480, 526]]],
  [B, [[-2000, 772], [618, 772], [890, 500], [1080, 500], [1200, 380], [1200, -30]]],
];
// x, y, skill, where its name goes
const STOPS = [
  [1200, 170, 'React', 'left'], [1200, 250, 'JavaScript'], [1200, 330, 'HTML and CSS'],
  [1140, 526, 'Python', 'over'], [1262, 526, 'pandas', 'over'], [1380, 526, 'PyTorch', 'over'],
  [1160, 632, 'C#'], [1240, 716, 'Unity'], [979, 650, 'Linux', 'left'], [979, 745, 'Networks', 'left'],
  [1140, 814, 'SQL', 'under'], [1300, 814, 'APIs', 'under'], [1390, 814, 'Docker', 'under'],
];
const NAME = { right: ['start', 22, 6], left: ['end', -24, 6], over: ['middle', 0, -26], under: ['middle', 0, 40] };
// middle of the label, color, text, field it opens
const LABELS = [[1284, 112, B, 'Frontend', 'frontend'], [1352, 574, R, 'AI and data', 'machine-learning'], [1330, 655, Y, 'Games', 'games'], [900, 842, G, 'Security', 'cybersecurity'], [1366, 768, P, 'Backend', 'backend']];

export const map = `<svg class="map" viewBox="0 0 1440 900" role="group" aria-label="A map of five fields, drawn as lines that all pass through the basics">
    <g aria-hidden="true">${LINES.map(([c, p]) => `<path class="line" pathLength="1" d="${round(p)}" stroke="${c}"/>`).join('')}
    <rect x="955" y="476" width="74" height="100" rx="37" fill="${W}" stroke="${K}" stroke-width="9"/>
    <text class="core" x="944" y="418" text-anchor="end">The core</text><g class="more"><text x="944" y="442" text-anchor="end">variables, loops,</text><text x="944" y="466" text-anchor="end">functions</text></g>
    ${STOPS.map(([x, y, t, side = 'right']) => { const [a, dx, dy] = NAME[side]; return `<circle cx="${x}" cy="${y}" r="9.5" fill="${W}" stroke="${K}" stroke-width="5"/><text x="${x + dx}" y="${y + dy}" text-anchor="${a}">${t}</text>`; }).join('')}</g>
    ${LABELS.map(([x, y, c, t, id]) => { const w = t.length * 10.4 + 26; return `<a href="#${id}" transform="translate(${x} ${y})"><g class="label"><rect x="${-w / 2}" y="-26" width="${w}" height="52" fill="transparent"/><rect class="tab" x="${-w / 2}" y="-16" width="${w}" height="32" rx="6" fill="${c}"/><text y="6.5" text-anchor="middle" fill="${c === B ? W : K}">${t}</text></g></a>`; }).join('')}
  </svg>`;
