// What only the Full stack page has. Everything else comes from docs/research.
const items = [['Milk', true], ['Rice', false], ['Limes', false]];

export default {
  title: 'Full stack for beginners: what to learn, in what order',
  // The hero: one app, seen from both ends. lab-full-stack.js keeps them in step.
  hero: `
      <div class="lab">
        <div class="ends">
          <div class="win"><span class="bar red"><i></i><i></i><i></i><span>What they see</span></span>
            <ul class="shop">${items.map(([t, d], i) => `<li><label><input type="checkbox" value="${i}"${d ? ' checked' : ''}><span class="box" aria-hidden="true"></span><span>${t}</span></label></li>`).join('')}</ul>
          </div>
          <div class="win"><span class="bar green"><i></i><i></i><i></i><span>What you store</span></span>
            <table class="rows"><thead><tr><th scope="col">id</th><th scope="col">item</th><th scope="col">done</th></tr></thead><tbody>${items.map(([t, d], i) => `<tr><td>${i + 1}</td><td>${t}</td><td>${d}</td></tr>`).join('')}</tbody></table>
          </div>
        </div>
        <pre class="wire" role="log" aria-label="What travels between them">PATCH /items/1  { "done": true }   200 OK</pre>
        <div class="cut needs-js"><p class="tell">Tick something. One press, and it travels through the whole app.</p>
          <label><input type="checkbox" id="offline"><span>Cut the connection</span></label></div>
      </div>`,
  job: {
    title: 'The job, in 100 seconds.',
    text: [
      'You build the page, the server behind it, and the place where everything is kept. When a button doesn’t work, there’s nobody to pass it to. It’s all yours.',
      'That sounds like twice the work. Mostly it’s a different kind. You follow one thing, a name or a price or a photo, from the screen to the database and back, and make sure it arrives in one piece.',
      'You won’t be the best at any single part, and that’s fine. Small teams need somebody who can take an idea on Monday and show it working on Friday.',
      'You’ll like it if you want to finish things, and if you’re curious about the next layer down. You may not if you’d rather know one thing deeply. Start with Frontend or Backend then, and come back.',
    ],
  },
  extra: { TypeScript: 1, Testing: 1, Security: 1, Containers: 0, Accessibility: 2 },
  rules: [
    ['Ring 3', 'One side at a time', 'Ask about the page or the server, not “build me an app”. You need to know which half is broken.'],
    ['Ring 2', 'Draw the trip first', 'Sketch what travels where. Then let AI fill in one arrow and check it against your sketch.'],
    ['Ring 1', 'Keep the pieces small', 'One feature, one change, read every line. Big answers hide big mistakes.'],
    ['Ring 0', 'Own the whole thing', 'You have the logins, the bill and the backups. AI doesn’t get woken up when it goes down.'],
  ],
  ask: 'I want to add one feature to my app. Before any code, list what has to change on the page, on the server and in the database, in order.',
  start: ['The Odin Project: Full Stack JavaScript', 'It starts from zero and ends with whole apps you built yourself. Slow in the best way.'],
  next: ['frontend', 'backend', 'software-architecture'],
};
