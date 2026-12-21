// Ouvre chaque page dans Chrome, en 390 et 1440 px, et vérifie : erreurs, débordement, animations, liens.
// Usage : npm i playwright-core, servir le site sur localhost:4321, puis node _build/controles.mjs
import { chromium } from 'playwright-core';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = 'http://localhost:4321/';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = execSync('git ls-files "*.html"', { cwd: ROOT }).toString().trim().split('\n').filter(p => !/^index(-|98)/.test(p));
if (pages.length === 0) throw new Error('Aucune page lue : le contrôle ne prouve rien.');

const browser = await chromium.launch({ channel: 'chrome' });
const links = new Set();
let faults = 0;
for (const p of pages) for (const width of [390, 1440]) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', e => errors.push(String(e)));
  page.on('response', r => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await page.goto(BASE + p, { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const moving = await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length);
  for (const h of await page.$$eval('a[href]', a => a.map(x => x.href))) if (h.startsWith(BASE)) links.add(h);
  if (errors.length || overflow > 0 || moving) { faults++; console.log('DÉFAUT', p, width, errors, { overflow, moving }); }
  await context.close();
}
let broken = 0;
for (const l of links) {
  const r = await fetch(l);
  const id = new URL(l).hash.slice(1);
  if (!r.ok || (id && !(await r.text()).includes(`id="${id}"`))) { broken++; console.log('CASSÉ', l, r.status); }
}
console.log(`${pages.length} pages ouvertes en 2 largeurs, ${faults} en défaut. ${links.size} liens internes, ${broken} cassés.`);
await browser.close();
process.exit(faults || broken ? 1 : 0);
