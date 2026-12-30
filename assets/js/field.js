const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
document.documentElement.classList.add('js');

// Path: remember what is ticked. Storage can be blocked, so the page works without it.
const boxes = $$('.parts input'), key = 'learnkernel:' + location.pathname.split('/').pop().replace('.html', '');
const saved = () => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
const show = () => { $('.count output').textContent = boxes.filter(b => b.checked).length; };
const old = saved(); boxes.forEach(b => { b.checked = old.includes(b.value); });
$('.count').hidden = false; show();
$('.road').addEventListener('change', () => { show(); try { localStorage.setItem(key, JSON.stringify(boxes.filter(b => b.checked).map(b => b.value))); } catch { $('.count').lastChild.textContent = ' ticked. This browser won’t save them.'; } });

// Copy the question
const copy = $('.copy-ask');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText($('blockquote').textContent); copy.textContent = 'Copied'; } catch { copy.textContent = 'Select the text to copy it'; } setTimeout(() => { copy.textContent = 'Copy'; }, 2000); });
}
