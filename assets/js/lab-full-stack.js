// Full stack: tick an item and watch it reach the database. Cut the connection and it waits.
{
  const wire = $('.wire'), tell = $('.cut .tell'), off = $('#offline'), rows = $$('.rows tbody tr'), waiting = new Set();
  const boxes = $$('.shop input');
  boxes.forEach((b, i) => { b.checked = rows[i].cells[2].textContent === 'true'; });
  off.checked = false;
  const save = b => { const r = rows[b.value]; r.cells[2].textContent = b.checked; r.classList.remove('new'); void r.offsetWidth; r.classList.add('new'); };
  const patch = b => `PATCH /items/${+b.value + 1}  { "done": ${b.checked} }   `;
  $('.shop').addEventListener('change', e => {
    const b = e.target;
    if (off.checked) { waiting.add(b); wire.textContent = patch(b) + 'no answer'; tell.textContent = 'The page says one thing, the database another. Handling this moment is half the job.'; }
    else { save(b); wire.textContent = patch(b) + '200 OK'; tell.textContent = 'Page, server, database, and back. Now cut the connection and try again.'; }
  });
  off.addEventListener('change', () => {
    if (off.checked) { tell.textContent = 'Now tick something.'; return; }
    waiting.forEach(save);
    if (waiting.size) { wire.textContent = [...waiting].map(b => patch(b) + '200 OK').join('\n'); tell.textContent = 'Back online. It kept the changes and sent them again, so both ends agree.'; }
    waiting.clear();
  });
}
