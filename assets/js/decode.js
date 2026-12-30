// Headings decode: random code characters stay for a moment, then snap into the real words, left to right.
// The real letters stay in place, see-through, so the line never changes width. build-home.mjs puts this file in the page itself.
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const SET = '{}[]<>/=+*#01;?', pick = () => SET[Math.random() * SET.length | 0];
  const decode = (el, hold, snap, ready = () => true) => { // hold: how long the characters stay. snap: how long the words take to appear
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = [], chars = [];
    while (walk.nextNode()) texts.push(walk.currentNode);
    el.setAttribute('aria-label', el.textContent); // screen readers get the words, not the noise
    const undo = texts.map(t => {
      const box = document.createElement('span');
      for (const c of t.data) {
        if (!c.trim()) { box.append(c); continue; }
        const s = document.createElement('span'); s.className = 'glyph'; s.textContent = c; s.dataset.c = pick();
        box.append(s); chars.push(s);
      }
      t.replaceWith(box); return () => box.replaceWith(t);
    });
    const ends = chars.map((_, i) => snap * (.8 * i / chars.length + .2 * Math.random()));
    let shown, go, last = 0;
    const tick = now => {
      shown ??= now; // count from the first frame people can see, not from loading
      if (!go && now - shown >= hold && (ready() || now - shown > 4000)) go = now;
      const swap = now - last > 80; if (swap) last = now;
      chars.forEach((s, i) => { if (go && now - go >= ends[i]) s.className = ''; else if (swap && Math.random() < .5) s.dataset.c = pick(); });
      if (!go || now - go < snap) return requestAnimationFrame(tick);
      undo.forEach(f => f()); el.removeAttribute('aria-label');
    };
    requestAnimationFrame(tick);
  };
  decode(document.querySelector('.hero h1'), 1600, 500);
  // Section titles: once each. They wait as code until they are well inside the screen
  addEventListener('DOMContentLoaded', () => {
    const seen = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); decode(e.target, 600, 350, () => e.target.getBoundingClientRect().top < innerHeight * .75); } }));
    document.querySelectorAll('.sheet h2, .last').forEach(h => seen.observe(h));
  });
})();
