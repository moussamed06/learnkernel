// Frontend: the page you can take apart. Buttons only work while JavaScript is switched on.
const demo = $('#demo');
{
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
