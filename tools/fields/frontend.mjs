// What only the Frontend page has. Everything else comes from docs/research.
const chair = '<svg class="chair" viewBox="0 0 200 200" role="img" aria-label="A chair"><path d="M52 22h96a12 12 0 0 1 12 12v58H40V34a12 12 0 0 1 12-12z" fill="currentColor"/><path d="M30 92h140a10 10 0 0 1 10 10v18H20v-18a10 10 0 0 1 10-10z" fill="currentColor" stroke="#141414" stroke-width="5"/><path d="M36 122v62M164 122v62" stroke="#141414" stroke-width="12" stroke-linecap="round"/></svg>';

export default {
  title: 'Frontend for beginners: what to learn, in what order',
  // The hero: a small real page made of three languages. field.js makes the buttons work.
  hero: `
      <div class="lab">
        <div class="win">
          <span class="bar paper"><i></i><i></i><i></i><span>Good chairs</span></span>
          <div class="demo" id="demo">
            <div class="shot">${chair}</div>
            <div>
              <p class="demo-title">Good chairs.</p>
              <p>Four legs. We tried three.</p>
              <p class="pick"><button type="button" data-c="#FFC300">Yellow</button> <button type="button" data-c="#FF8FCB">Pink</button> <button type="button" data-c="#00A56A">Green</button></p>
              <p><button type="button" class="buy">Add to basket</button></p>
              <p class="basket">Basket: <output>0</output></p>
            </div>
          </div>
        </div>
        <fieldset class="stages"><legend>This page is three languages. Take some away.</legend>
          <label><input type="radio" name="stage" value="html"><span>HTML</span></label>
          <label><input type="radio" name="stage" value="css"><span>+ CSS</span></label>
          <label class="needs-js"><input type="radio" name="stage" value="js" checked><span>+ JavaScript</span></label>
        </fieldset>
        <div class="say">
          <p data-s="html"><b>HTML is the content.</b> Everything is there and nothing is pretty. <code>&lt;button&gt;Add to basket&lt;/button&gt;</code></p>
          <p data-s="css"><b>CSS is the look.</b> The buttons look right. Press one: nothing happens. <code>button { background: #2456FF; }</code></p>
          <p data-s="js"><b>JavaScript is the behaviour.</b> Now they work. Pick a colour, fill the basket. <code>buy.onclick = () =&gt; basket++;</code></p>
        </div>
      </div>`,
  job: {
    title: 'The job, in 100 seconds.',
    text: [
      'Someone hands you a drawing of a page. You make it real, in a browser, for people you will never meet, on screens you have never seen.',
      'The first version is quick. Then the real work starts. The name is too long for the box. The photo takes nine seconds on a train. Someone can’t use a mouse. The list is empty, or it has four thousand things in it, or the server said no.',
      'So a lot of frontend is asking “what if?” What if it’s slow, what if it’s small, what if they press it twice? You find out by trying, all day, with the browser’s own tools open next to your code.',
      'You’ll like it if you enjoy seeing a change the moment you make it, and if a button two pixels out of place bothers you. You may not if you’d rather never talk about how something looks.',
    ],
  },
  // Parts we added ourselves in the curriculum, and the ring each belongs to
  extra: { 'State and data fetching': 1, 'Design systems': 1, 'Core Web Vitals': 0, 'Server and client components': 0, 'Error tracking': 0 },
  rules: [
    ['Ring 3', 'Type it yourself', 'Ask AI what a line does. Don’t ask it for the page.'],
    ['Ring 2', 'Guess first', 'Say what you think is broken, then ask. Compare the two answers.'],
    ['Ring 1', 'Let it draft, then break it', 'Long names, no results, a slow connection. Fix what falls over.'],
    ['Ring 0', 'Hand over what you can check', 'If you couldn’t explain the code in a review, it isn’t finished.'],
  ],
  ask: 'I’m learning CSS. Here is my code and what I expected to see. Don’t fix it. Tell me which line to look at and why.',
  start: ['The Odin Project', 'It’s free, it’s complete, and it makes you build things. If it feels like too much today, start with freeCodeCamp.'],
  next: ['backend', 'full-stack', 'vibe-coding'],
};
