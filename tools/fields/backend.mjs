// What only the Backend page has. Everything else comes from docs/research.
const row = (id, method, path, body = '') => `<button type="button" data-req="${id}"><b>${method}</b> ${path}</button>${body}`;

export default {
  title: 'Backend for beginners: what to learn, in what order',
  // The hero: a small server for a book shop. lab-backend.js answers the requests.
  hero: `
      <div class="lab">
        <div class="win server">
          <span class="bar ink"><i></i><i></i><i></i><span>book shop, port 3000</span></span>
          <pre class="log" tabindex="0" role="log" aria-label="What the server answered"><span class="q">GET /books/2</span>
<span class="ok">200 OK</span>
{ "id": 2, "title": "Dune", "left": 1 }</pre>
        </div>
        <div class="reqs needs-js" role="group" aria-label="Send a request">
          <p class="legend">Nobody sees a server. Ask it something.</p>
          ${row('list', 'GET', '/books')}
          ${row('one', 'GET', '/books/2')}
          ${row('buy', 'POST', '/orders')}
          ${row('odd', 'GET', '/books/pizza')}
          ${row('admin', 'DELETE', '/books/2')}
        </div>
        <p class="tell" aria-live="polite">The first word says what you want. The rest says where. The number says how it went.</p>
      </div>`,
  job: {
    title: 'The job, in 100 seconds.',
    text: [
      'Someone presses “Buy”. What happens next is yours. You check who they are, whether they’re allowed, whether there is one left, and whether they already pressed it a second ago.',
      'Then you write it down somewhere it can’t get lost, and answer. All of it in the time it takes to blink, for one person or for ten thousand.',
      'Most days are quieter than that. You decide what a table should hold. You read a log to find out why it was slow at 3 a.m. You change something people are using right now, without them noticing.',
      'You’ll like it if you enjoy asking “and what if that fails?”, and if you don’t mind that nobody will ever say your work looks nice. You may not if you need to see what you made.',
    ],
  },
  extra: { 'Safe retries': 1, 'Background jobs': 0, 'Authorization': 1, 'Dependencies': 1, 'Rate limiting and pagination': 1, 'Passkeys': 0 },
  rules: [
    ['Ring 3', 'Write it before you ask', 'Get a small script working badly. Then ask what you could have done better.'],
    ['Ring 2', 'Read every query', 'Say out loud what it returns before you run it. Never run a DELETE you can’t explain.'],
    ['Ring 1', 'Ask who is allowed', 'AI writes the endpoint and often forgets the check. Log in as someone else and try.'],
    ['Ring 0', 'Keep the keys to yourself', 'Let it draft, let it test. Changes to real data and real servers wait for you.'],
  ],
  ask: 'Here is my endpoint. Don’t rewrite it. List five ways a careless or dishonest user could break it, worst first.',
  start: ['Full Stack Open, Helsinki', 'A real university course, free. You build servers, databases and tests, and it shows you the page side too. New to code? Write a few small scripts first.'],
  next: ['full-stack', 'devops', 'data'],
};
