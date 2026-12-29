const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
document.documentElement.classList.add('js');

// Frontend: the page you can take apart. Buttons only work while JavaScript is switched on.
const demo = $('#demo');
if (demo) {
  const on = () => $('[name=stage][value=js]').checked, count = $('output', demo), colours = $$('[data-c]', demo);
  let n = 0;
  const reset = () => { n = 0; count.textContent = 0; demo.style.removeProperty('--chair'); colours.forEach(b => b.removeAttribute('aria-pressed')); };
  demo.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !on()) return;
    if (b.dataset.c) { demo.style.setProperty('--chair', b.dataset.c); colours.forEach(x => x.setAttribute('aria-pressed', x === b)); }
    else count.textContent = ++n;
  });
  $('.stages').addEventListener('change', reset);
}

// Path: remember what is ticked. Storage can be blocked, so the page works without it.
const boxes = $$('.parts input'), key = 'learnkernel:' + location.pathname.split('/').pop().replace('.html', '');
const saved = () => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
const show = () => { $('.count output').textContent = boxes.filter(b => b.checked).length; };
const old = saved(); boxes.forEach(b => { b.checked = old.includes(b.value); });
$('.count').hidden = false; show();
$('.ladder').addEventListener('change', () => { show(); try { localStorage.setItem(key, JSON.stringify(boxes.filter(b => b.checked).map(b => b.value))); } catch { $('.count').lastChild.textContent = ' ticked. This browser won’t save them.'; } });

// Copy the question
const copy = $('.copy-ask');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText($('blockquote').textContent); copy.textContent = 'Copied'; } catch { copy.textContent = 'Select the text to copy it'; } setTimeout(() => { copy.textContent = 'Copy'; }, 2000); });
}
