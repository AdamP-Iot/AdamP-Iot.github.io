// node scripts/tower/render.mjs <png-dir>   Draws the signal tower once per lamp. Needs playwright.
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';

const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2];
await mkdir(out, { recursive: true });
const js = (await build({ entryPoints: [path.join(import.meta.dirname, 'scene.js')], bundle: true, format: 'esm', write: false })).outputFiles[0].text;
const server = createServer((req, res) => req.url === '/s.js'
  ? res.writeHead(200, { 'content-type': 'text/javascript' }).end(js)
  : res.writeHead(200, { 'content-type': 'text/html' }).end('<body><script type="module" src="/s.js"></script>')).listen(0);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
await page.goto('http://localhost:' + server.address().port);
await page.waitForFunction('window.shoot');
for (const lit of ['off', 'red', 'amber', 'green']) {
  const url = await page.evaluate(x => window.shoot(x), lit);
  await writeFile(path.join(out, 'tower-' + lit + '.png'), Buffer.from(url.split(',')[1], 'base64'));
}
await browser.close();
server.close();
