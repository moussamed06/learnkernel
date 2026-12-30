// Headings decode: random code characters settle into the real words, left to right.
// The real letters stay in place, see-through, so the line never changes width. build-home.mjs puts this file in the page itself.
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const SET = '{}[]<>/=+*#01;?', pick = () => SET[Math.random() * SET.length | 0];
  const decode = (el, time) => {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = [], chars = [];
    while (walk.nextNode()) texts.push(walk.currentNode);
    el.setAttribute('aria-label', el.textContent); // screen readers get the words, not the noise
    const undo = texts.map(t => {
      const box = document.createElement('span');
      for (const c of t.data) {
        if (!c.trim()) { box.append(c); continue; }
        const s = document.createElement('span'); s.className = 'code'; s.textContent = c; s.dataset.c = pick();
        box.append(s); chars.push(s);
      }
      t.replaceWith(box); return () => box.replaceWith(t);
    });
    const start = performance.now(), ends = chars.map((_, i) => time * (.25 + .6 * i / chars.length + .15 * Math.random()));
    let last = 0;
    const tick = now => {
      const t = now - start, swap = now - last > 70; if (swap) last = now;
      chars.forEach((s, i) => { if (t >= ends[i]) s.className = ''; else if (swap && Math.random() < .6) s.dataset.c = pick(); });
      if (t < time) return requestAnimationFrame(tick);
      undo.forEach(f => f()); el.removeAttribute('aria-label');
    };
    requestAnimationFrame(tick);
  };
  decode(document.querySelector('.hero h1'), 1300);
  // Section titles: once each, as they come into view
  addEventListener('DOMContentLoaded', () => {
    const seen = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); decode(e.target, 700); } }));
    document.querySelectorAll('.sheet h2, .last').forEach(h => seen.observe(h));
  });
})();
