const { chromium } = require('playwright');
const path = require('path');

const ads = [
  { file: 'ad-feed.html', output: 'ad-feed.png', width: 1080, height: 1080 },
  { file: 'ad-stories.html', output: 'ad-stories.png', width: 1080, height: 1920 },
  { file: 'og-image.html', output: 'og-image.png', width: 1200, height: 630 },
];

(async () => {
  const browser = await chromium.launch();
  for (const ad of ads) {
    const page = await browser.newPage({ viewport: { width: ad.width, height: ad.height } });
    await page.goto('file://' + path.join(__dirname, ad.file));
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(__dirname, ad.output), type: 'png' });
    console.log(`Generated ${ad.output}`);
    await page.close();
  }
  await browser.close();
})();
