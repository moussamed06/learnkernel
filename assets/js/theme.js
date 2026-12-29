// Dark and No colour. Runs before the page is drawn, so nothing flashes. Storage can be blocked: then the choice lasts for this page only.
(() => {
  const root = document.documentElement, device = matchMedia('(prefers-color-scheme: dark)');
  const get = k => { try { return localStorage.getItem('learnkernel:' + k); } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem('learnkernel:' + k, v); } catch { /* not saved */ } };
  let dark = get('dark'), mono = get('mono') === '1';
  const isDark = () => dark === null ? device.matches : dark === '1';
  const show = () => {
    if (dark !== null) root.dataset.theme = isDark() ? 'dark' : 'light';
    if (mono) root.dataset.color = 'mono'; else delete root.dataset.color;
    document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === 'dark' ? isDark() : mono));
    const top = document.querySelector('.fhero') ?? document.body;
    if (top) document.querySelector('meta[name=theme-color]').content = getComputedStyle(top).backgroundColor;
  };
  show();
  device.addEventListener('change', show);
  document.addEventListener('DOMContentLoaded', () => {
    show();
    document.querySelector('.modes').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.mode === 'dark') { dark = isDark() ? '0' : '1'; set('dark', dark); } else { mono = !mono; set('mono', mono ? '1' : '0'); }
      show();
    });
  });
})();
