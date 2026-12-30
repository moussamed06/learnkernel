// Dark and Calm. Runs before the page is drawn, so nothing flashes. Storage can be blocked: then the choice lasts for this page only.
(() => {
  const root = document.documentElement;
  const get = k => { try { return localStorage.getItem('learnkernel:' + k); } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem('learnkernel:' + k, v); } catch { /* not saved */ } };
  let dark = get('dark') !== '0', calm = get('calm') === '1';
  const show = () => {
    root.dataset.theme = dark ? 'dark' : 'light';
    if (calm) root.dataset.color = 'calm'; else delete root.dataset.color;
    document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === 'dark' ? dark : calm));
    const top = document.querySelector('.fhero') ?? document.body;
    if (top) document.querySelector('meta[name=theme-color]').content = getComputedStyle(top).backgroundColor;
  };
  show();
  document.addEventListener('DOMContentLoaded', () => {
    show();
    document.querySelector('.modes').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.mode === 'dark') { dark = !dark; set('dark', dark ? '1' : '0'); } else { calm = !calm; set('calm', calm ? '1' : '0'); }
      show();
    });
  });
})();
