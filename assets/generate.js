const { chromium } = require('playwright');
const path = require('path');

const pages = [
  { file: 'img-profile.html', out: 'profile.png', w: 1080, h: 1080 },
  { file: 'img-post.html',    out: 'post.png',    w: 1080, h: 1080 },
  { file: 'img-post2.html',   out: 'post2.png',   w: 1080, h: 1080 },
  { file: 'img-post3.html',   out: 'post3.png',   w: 1080, h: 1080 },
  { file: 'img-story.html',   out: 'story.png',   w: 1080, h: 1920 },
  { file: 'img-reel.html',    out: 'reel.png',     w: 1080, h: 1920 },
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  for (const p of pages) {
    const page = await browser.newPage({ viewport: { width: p.w, height: p.h }, deviceScaleFactor: 1 });
    await page.goto('file://' + path.join(__dirname, p.file), { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(__dirname, p.out) });
    console.log('Generated:', p.out);
    await page.close();
  }
  await browser.close();
})();
