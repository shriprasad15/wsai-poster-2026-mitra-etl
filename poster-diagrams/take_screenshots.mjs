import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 2400, deviceScaleFactor: 2 });

await page.goto('http://localhost:3456', { waitUntil: 'networkidle0' });

// Screenshot overview (default)
await page.screenshot({ path: '/tmp/diag_overview.png', fullPage: true });
console.log('overview done');

// Click Storage button
const buttons = await page.$$('button');
for (const btn of buttons) {
  const text = await btn.evaluate(el => el.textContent);
  if (text === 'Storage') { await btn.click(); break; }
}
await new Promise(r => setTimeout(r, 500));
await page.screenshot({ path: '/tmp/diag_storage.png', fullPage: true });
console.log('storage done');

// Click Pipeline button
const buttons2 = await page.$$('button');
for (const btn of buttons2) {
  const text = await btn.evaluate(el => el.textContent);
  if (text === 'Pipeline') { await btn.click(); break; }
}
await new Promise(r => setTimeout(r, 500));
await page.screenshot({ path: '/tmp/diag_pipeline.png', fullPage: true });
console.log('pipeline done');

await browser.close();
