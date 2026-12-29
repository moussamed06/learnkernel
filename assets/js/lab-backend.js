// Backend: a small server. It keeps its stock, so the second order gets a different answer than the first.
{
  const log = $('.log'), tell = $('.tell');
  const books = [{ id: 1, title: 'Emma', left: 4 }, { id: 2, title: 'Dune', left: 1 }, { id: 3, title: 'Momo', left: 7 }];
  const J = o => JSON.stringify(o).replace(/([{,:])(?=")/g, '$1 ').replace(/:(?=\d)/g, ': ').replace(/}$/, ' }');
  const answer = {
    list: () => ['GET /books', '200 OK', books.map(J).join('\n'), '200 means it worked. You asked for all of them, so you got a list.'],
    one: () => ['GET /books/2', '200 OK', J(books[1]), 'Same address, one book. GET only looks. It never changes anything.'],
    buy: () => books[1].left
      ? (books[1].left--, ['POST /orders  { "book": 2 }', '201 Created', J({ order: 118, book: 2 }), '201 means something new exists. That was the last Dune. Order it again.'])
      : ['POST /orders  { "book": 2 }', '409 Conflict', J({ error: 'Sold out' }), 'Checking this is the job. Without it, you just sold a book you don’t have.'],
    odd: () => ['GET /books/pizza', '404 Not Found', J({ error: 'No such book' }), 'People will send you anything. A good server says no politely and stays up.'],
    admin: () => ['DELETE /books/2', '403 Forbidden', J({ error: 'Staff only' }), 'The server knows what you want. It also knows you aren’t allowed.'],
  };
  $('.reqs').addEventListener('click', e => {
    const b = e.target.closest('[data-req]'); if (!b) return;
    const [q, status, body, why] = answer[b.dataset.req]();
    const line = (cls, text) => Object.assign(document.createElement('span'), { className: cls, textContent: text });
    log.replaceChildren(line('q', q), '\n', line(status < '4' ? 'ok' : 'no', status), '\n' + body);
    tell.textContent = why;
  });
}
