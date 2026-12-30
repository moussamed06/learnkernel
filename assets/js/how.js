// "How it works" pages: the demo at the top. Loads after field.js, which brings $ and $$.
const lab = $('.lab'), page = document.body.dataset.page, tell = $('.tell[role=status]', lab), still = matchMedia('(prefers-reduced-motion: reduce)');
const on = (el, f) => el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) f(b); });
const picked = n => $(`[name=${n}]:checked`).value;

const demos = {
  binary() {
    const boxes = $$('.bits input');
    const show = () => {
      const up = boxes.filter(b => b.checked).map(b => +b.value), n = up.reduce((a, b) => a + b, 0);
      boxes.forEach(b => { $('b', b.nextElementSibling).textContent = +b.checked; });
      $('#num').textContent = n; $('#chr').textContent = n > 32 && n < 127 ? String.fromCharCode(n) : 'none'; $('#shade').style.setProperty('--v', n);
      tell.textContent = up.length ? (up[1] ? `${up.join(' + ')} = ${n}.` : `Only ${n} is on, so it’s ${n}.`) + (n > 32 && n < 127 ? '' : ' No English letter has this number.') : 'All off. That’s 0.';
    };
    $('.bits').addEventListener('change', show); show();
  },
  gpu() {
    const [slow, fast] = $$('.race .win').map(w => ({ cells: $$('rect', w), out: $('output', w) })); let timer;
    const paint = (s, n, turns) => { s.cells.forEach((c, i) => c.classList.toggle('wait', i >= n)); s.out.textContent = turns; };
    $('.go', lab).addEventListener('click', () => {
      clearInterval(timer); if (still.matches) { paint(slow, 168, 168); paint(fast, 168, 1); return; }
      let n = 0; paint(slow, 0, 0); paint(fast, 0, 0);
      timer = setInterval(() => { n++; paint(slow, n, n); if (n === 1) paint(fast, 168, 1); if (n === 168) clearInterval(timer); }, 28);
    });
  },
  'garbage-collector'() {
    const links = $$('.edge').map(p => [p.dataset.f, p.dataset.t, p]), objs = $$('.obj'), names = ['menu', 'user'], gone = new Set();
    const live = () => { const seen = new Set(names.filter(n => $('#g-' + n).checked)); for (let more = true; more;) { more = false; for (const [f, t] of links) if (seen.has(f) && !seen.has(t)) { seen.add(t); more = true; } } return seen; };
    const show = () => { const seen = live(); objs.forEach(o => { const id = o.dataset.id; o.classList.toggle('lost', !seen.has(id)); o.classList.toggle('gone', gone.has(id)); }); links.forEach(([f, t, p]) => { p.classList.toggle('lost', !seen.has(f)); p.classList.toggle('gone', gone.has(f) || gone.has(t)); }); return seen; };
    lab.addEventListener('change', e => {
      const n = e.target.id.slice(2); if (e.target.checked) { // bring a name back, with everything it led to
        gone.delete(n); for (let more = true; more;) { more = false; for (const [f, t] of links) if (live().has(f) && gone.has(t)) { gone.delete(t); more = true; } }
      }
      const seen = show(), out = objs.filter(o => !o.classList.contains('name') && !seen.has(o.dataset.id) && !gone.has(o.dataset.id)).length;
      tell.textContent = out ? `Nothing leads to ${out} ${out === 1 ? 'object' : 'objects'} any more. The memory is still taken until you collect.` + (n === 'menu' && !e.target.checked && seen.has('cake') ? ' The cake stays: Ada still points at it.' : '') : 'Everything left can still be reached.';
    });
    $('.go', lab).addEventListener('click', () => { const seen = live(), out = objs.filter(o => !seen.has(o.dataset.id) && !gone.has(o.dataset.id)); const n = out.filter(o => !o.classList.contains('name')).length; out.forEach(o => gone.add(o.dataset.id)); show(); tell.textContent = n ? `${n} ${n === 1 ? 'object' : 'objects'} freed. That space can be used again.` : 'Nothing to free. Everything left is in use.'; });
  },
  'memory-safety'() {
    const cells = $$('.cells li'), start = ['', '', '', '', 'k', 'e', 'y', '7'];
    const write = n => {
      const safe = picked('lang') === 'safe', stop = safe && n > 4;
      cells.forEach((c, i) => { const hit = i < n && !stop; c.textContent = hit ? 'x' : start[i] || '\u00a0'; c.classList.toggle('hit', hit && i > 3); });
      tell.textContent = !n ? 'You asked for four boxes.' : stop ? 'Stopped. Box 5 isn’t yours, so the program ends with an error. The password is untouched.' : n > 4 ? 'No warning at all. The password now starts with “xx”, and the program carries on.' : 'Four letters in four boxes. Fine in every language.';
    };
    on(lab, b => write(+b.dataset.n)); $('.pick').addEventListener('change', () => write(0));
  },
  debugging() {
    const rows = $$('.watch tbody tr'), src = $$('.src button'), next = $('.go', lab); let n = 0;
    const line = [0, 1, 2, 3, 1, 2, 1, 2]; // the line Python is on, step by step
    const say = ['Python makes the list of prices.', 'First item: tea, price 2.', 'Is 2 less than 3? Yes.', 'So tea is shown.', 'Next: cake, price 4.', 'Is 4 less than 3? No, skip it.', 'Next: bread, price 3.', 'Is 3 less than 3? No. But bread should be shown! Click the line you’d change.'];
    const seen = [[], [[0, 2]], [[0, 3]], [[0, 4]], [[0, 4], [1, 2]], [[0, 4], [1, 4]], [[0, 4], [1, 4], [2, 2]], [[0, 4], [1, 4], [2, 4]]];
    const show = () => { src.forEach((b, i) => b.classList.toggle('now', i === line[n])); rows.forEach((r, i) => { const to = (seen[n].find(s => s[0] === i) || [0, 0])[1]; [...r.cells].forEach((c, j) => { c.style.visibility = j < to ? '' : 'hidden'; }); }); tell.textContent = say[n]; next.disabled = n === 7; };
    on($('.turns', lab), b => { n = b === next ? Math.min(n + 1, 7) : 0; show(); }); show();
    on($('.src'), b => { tell.textContent = b.dataset.l === '2' ? 'Yes. “Less than 3” leaves out 3 itself. Write price <= 3, and bread is back.' : 'That line does what it should. Step through and watch the bread.'; });
  },
  internet() {
    const list = $$('.trip li'), next = $('.go', lab), packet = $('.packet'); let n = 0;
    $('.trip').setAttribute('role', 'status');
    const show = () => { list.forEach((l, i) => l.classList.toggle('now', i === n)); const at = +list[n].dataset.at; packet.style.setProperty('--at', at); $$('.hops b').forEach((b, i) => b.classList.toggle('now', i === at)); next.disabled = n === list.length - 1; };
    on(lab, b => { n = b === next ? Math.min(n + 1, list.length - 1) : 0; show(); }); show();
  },
  networking() {
    const to = {
      router: ['192.168.1.1, your router', 1, 'straight there, no router needed', '80, a website', 'Same network, so your computer can talk to it directly.'],
      printer: ['192.168.1.20, the printer', 1, 'straight there, no router needed', '631, printing', 'The printer is in the same network. If this fails, check that both are on the same Wi-Fi.'],
      web: ['203.0.113.10, a website', 0, 'to the router, which swaps your address for its own', '443, a secure website', 'The website never sees 192.168.1.34. It sees your router’s public address, and answers that.'],
      self: ['127.0.0.1, this computer', 1, 'it never leaves your computer', '3000, your own project', 'localhost always means “this computer”. A friend who opens your localhost link gets their own computer.'],
      friend: ['192.168.1.34, a friend’s laptop at their home', 1, 'nowhere. That’s your own address too', '22, SSH', 'Private addresses repeat in every home, so you can’t reach a friend this way. You’d need a VPN or a server in between.'],
    }, log = $('.log', lab), buttons = $$('.reqs button');
    const show = k => { const [a, near, way, door, say] = to[k]; log.innerHTML = `to    ${a}\nnear? <span class="${near ? 'ok">yes' : 'no">no'}</span>, it ${near ? k === 'self' ? 'is you' : 'starts with 192.168.1' : 'starts with something else'}\nway   ${way}\ndoor  ${door}`; tell.textContent = say; buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.to === k)); };
    on($('.reqs', lab), b => show(b.dataset.to)); show('router');
  },
  servers() {
    const show = () => {
      const v = +picked('visit'), s = +picked('srv'), each = Math.min(100, Math.round(v / s)), wait = Math.max(0, v - s * 100);
      $$('.load li').forEach((l, i) => { const up = i < s; l.classList.toggle('off', !up); $('.meter', l).style.setProperty('--v', (up ? each : 0) + '%'); $('output', l).textContent = up ? `${each} visitors` : 'off'; });
      $('.queue output').textContent = wait;
      tell.textContent = wait ? `${wait} people see a page that doesn’t load. Add a server.` : s === 1 ? 'One server is enough. In this drawing, each can help 100 visitors at once.' : v <= (s - 1) * 100 ? `It works, and one server could rest. Or keep it: if one breaks, the ${s === 2 ? 'other carries' : 'others carry'} on.` : 'A load balancer shares the visitors, so nobody waits.';
    };
    lab.addEventListener('change', show); show();
  },
  git() {
    const svg = $('.graph'), wire = $('.wire', lab), X = i => 40 + i * 62, Y = l => l ? 125 : 55; let dots, head, tip;
    const draw = () => {
      let out = '';
      dots.forEach((d, i) => d.from.forEach(p => { const a = [X(p), Y(dots[p].lane)], b = [X(i), Y(d.lane)]; out += `<path class="${d.lane || dots[p].lane ? 'side' : ''}" d="M${a}C${b[0] - 31} ${a[1]} ${b[0] - 31} ${b[1]} ${b}"/>`; }));
      dots.forEach((d, i) => { out += `<circle class="${d.lane ? 'side' : ''}${tip[head] === i ? ' now' : ''}" cx="${X(i)}" cy="${Y(d.lane)}" r="15"/>`; });
      const last = X(dots.length - 1) + 30; out += `<text x="${last}" y="62" class="${head ? '' : 'here'}">main</text>`; if (tip[1] != null) out += `<text x="${last}" y="132" class="${head ? 'here' : ''}">idea</text>`;
      svg.innerHTML = out; $('[data-do=branch]').disabled = tip[1] != null; $('[data-do=switch]').disabled = tip[1] == null; $('[data-do=merge]').disabled = tip[1] == null || !dots[tip[1]].lane; ['commit', 'merge'].forEach(k => { if (dots.length > 6) $(`[data-do=${k}]`).disabled = true; else if (k === 'commit') $('[data-do=commit]').disabled = false; });
    };
    const go = { again() { dots = [{ lane: 0, from: [] }, { lane: 0, from: [0] }]; head = 0; tip = [1, null]; return ['git log --oneline', 'Two save points on the main road. What next?']; },
      commit() { dots.push({ lane: head, from: [tip[head]] }); tip[head] = dots.length - 1; return ['git commit -am "Say why"', dots.length > 6 ? 'Saved. The drawing is full, so start over to try more.' : 'Saved. You can always come back to this point.']; },
      branch() { tip[1] = tip[0]; head = 1; return ['git switch -c idea', 'You’re on a side road now. Save here, and main doesn’t change.']; },
      switch() { head = 1 - head; return [`git switch ${head ? 'idea' : 'main'}`, head ? 'Back on your idea. Its files are back too.' : 'Back on main. Your idea is safe on its own road.']; },
      merge() { dots.push({ lane: 0, from: [tip[0], tip[1]] }); tip = [dots.length - 1, null]; head = 0; return ['git switch main\ngit merge --no-ff idea\ngit branch -d idea', 'The idea is part of main now. On GitHub, you’d ask for this with a pull request.']; } };
    const run = k => { const [cmd, say] = go[k](); wire.textContent = cmd; tell.textContent = say; draw(); };
    on($('.reqs', lab), b => run(b.dataset.do)); run('again');
  },
};
demos[page]?.();
