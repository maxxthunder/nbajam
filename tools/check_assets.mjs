// Every picture and sound the codes page points to exists, as WebP and PNG, and every WebP in tools/img has its PNG
// and the other way round (python tools/webp.py makes them).
//   node tools/check_assets.mjs
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, 'nbajam_codes.html'), 'utf8');
// the page's data and card helpers run before anything touches the page, so they run here with stand-ins
const main = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(s => s.includes('const GROUPS'));
const data = main.slice(0, main.indexOf('const $ = id =>'));
const { GROUPS, shotOf, clipBtn } = new Function('addEventListener', 'document', data + '\nreturn { GROUPS, shotOf, clipBtn };')(() => {}, null);

const missing = new Set(), need = f => { if (!existsSync(join(here, f))) missing.add(f); };
const pic = p => { need(`img/${p}.webp`); need(`img/${p}.png`); };
let cards = 0;
for (const [plat, groups] of Object.entries(GROUPS)) for (const [, , list] of groups) for (const c of list) {
  if (!Array.isArray(c)) continue;
  cards++;
  const [, , , , , p, clips] = c;
  if (p) { pic(p.includes('/') ? p : 'arcade/' + p); if (shotOf(p)) pic(shotOf(p)); }
  for (const [f, label] of clips || []) need(clipBtn(f, label).match(/data-src="([^"]+)"/)[1]);
}
for (const [, f] of html.matchAll(/src="(img\/[^"$]+)"/g)) need(f);

const all = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? all(join(d, e.name)) : [join(d, e.name)]);
for (const f of all(join(here, 'img'))) {
  const other = f.endsWith('.png') ? f.replace(/\.png$/, '.webp') : f.endsWith('.webp') ? f.replace(/\.webp$/, '.png') : null;
  if (other && !existsSync(other)) missing.add(other.slice(here.length + 1).replaceAll('\\', '/'));
}

if (missing.size) { console.log([...missing].sort().map(f => 'missing tools/' + f).join('\n')); process.exit(1); }
console.log(`${cards} cards: every picture and sound is there`);
