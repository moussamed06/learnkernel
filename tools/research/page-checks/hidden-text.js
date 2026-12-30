// Finds text that is on the page but see-through, once the heading animation is over. Needs Playwright and the site on localhost:8123.
// Run: node tools/research/page-checks/hidden-text.js
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../../..'), pages = fs.readdirSync(root).filter(f => f.endsWith('.html'));
(async () => {
  const browser = await chromium.launch(); let bad = 0;
  const visit = async (file, reducedMotion) => {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion });
    await page.goto((process.argv[2] || 'http://localhost:8123/') + file);
    if (reducedMotion === 'no-preference') await page.waitForTimeout(3000);
    const found = await page.evaluate(() => {
      const list = [], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const el = walk.currentNode.parentElement, s = getComputedStyle(el);
        if (!walk.currentNode.data.trim() || el.closest('script, style, [data-c]') || !el.getClientRects().length) continue;
        if ([s.color, s.webkitTextFillColor].some(c => /^rgba\(.*, 0\)$|\/ 0\)$/.test(c))) list.push(walk.currentNode.data.trim().slice(0, 30));
      }
      return list;
    });
    if (found.length) { bad++; console.log(`${file} (${reducedMotion}): ${found.length} hidden, such as "${found[0]}"`); }
    await page.close();
  };
  const jobs = pages.flatMap(f => [[f, 'no-preference'], [f, 'reduce']]);
  await Promise.all(Array.from({ length: 8 }, async () => { while (jobs.length) await visit(...jobs.shift()); }));
  console.log(`${pages.length} pages checked with and without motion, ${bad} with hidden text`);
  await browser.close(); process.exit(bad ? 1 : 0);
})();
