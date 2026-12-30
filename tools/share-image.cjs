// Makes assets/img/share.png, the picture shown when someone shares a link. Needs Playwright.
// Run: node tools/share-image.cjs (after build-home.mjs)
const { chromium } = require('playwright'), path = require('path'), root = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await p.goto(`file://${root}/index.html`);
  await p.addStyleTag({ content: 'nav a:not(.logo), nav .modes, .skip, .hero .btn, .sheet { display: none !important; }' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${root}/assets/img/share.png` });
  await b.close();
})();
