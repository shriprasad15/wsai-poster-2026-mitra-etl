import puppeteer from 'puppeteer';
import fs from 'fs';

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 2400, deviceScaleFactor: 1 });
await page.goto('http://localhost:3456', { waitUntil: 'networkidle0' });

async function exportSVG(tabName, filename) {
  // Click the right tab
  const buttons = await page.$$('button');
  for (const btn of buttons) {
    const text = await btn.evaluate(el => el.textContent.trim());
    if (text === tabName) { await btn.click(); break; }
  }
  await new Promise(r => setTimeout(r, 600));

  const svgData = await page.evaluate(() => {
    const svg = document.querySelector('#diagram-container svg');
    if (!svg) return null;
    return new XMLSerializer().serializeToString(svg);
  });

  if (!svgData) { console.error(`No SVG found for ${tabName}`); return; }
  fs.writeFileSync(filename, svgData, 'utf8');
  console.log(`Exported ${filename} (${svgData.length} bytes)`);
}

await exportSVG('Overview', '/tmp/overview.svg');
await exportSVG('Storage', '/tmp/storage_diagram.svg');
await exportSVG('Pipeline', '/tmp/pipeline_diagram.svg');

await browser.close();
