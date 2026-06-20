import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const puppeteer = require('C:/Users/liamc/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer/lib/cjs/puppeteer/puppeteer.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';

const screenshotDir = path.join(__dirname, 'temporary screenshots');
if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

let n = 1;
let filename;
do {
  filename = label
    ? path.join(screenshotDir, `screenshot-${n}-${label}.png`)
    : path.join(screenshotDir, `screenshot-${n}.png`);
  n++;
} while (fs.existsSync(filename));

const browser = await puppeteer.launch({
  headless: true,
  executablePath: 'C:/Users/liamc/.cache/puppeteer/chrome/win64-121.0.6167.85/chrome-win64/chrome.exe',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
await new Promise(r => setTimeout(r, 1200));
// Force all scroll-reveal elements visible
await page.evaluate(() => {
  document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
  document.querySelectorAll('.au').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
    el.style.animation = 'none';
  });
  document.querySelectorAll('.ai').forEach(el => {
    el.style.opacity = '1';
    el.style.animation = 'none';
  });
});
await new Promise(r => setTimeout(r, 400));
await page.screenshot({ path: filename, fullPage: true });
await browser.close();

console.log(`Screenshot saved: ${filename}`);
