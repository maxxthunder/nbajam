// Every picture and sound the codes page points to exists (and the stories' pictures and card links), as WebP and PNG, and every WebP in tools/img has its PNG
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
const { GROUPS, SLUG, STORIES, shotOf, clipBtn } = new Function('addEventListener', 'document', data + '\nreturn { GROUPS, SLUG, STORIES, shotOf, clipBtn };')(() => {}, null);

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
// and every picture the stories show (their share picture too), and every card they link to
const slugs = new Set(Object.entries(GROUPS).flatMap(([plat, groups]) =>
  groups.flatMap(([, , list]) => list.filter(c => SLUG.has(c)).map(c => `${plat}/${SLUG.get(c)}`))));
const badLinks = [];
// every story is in the codes page's STORIES list, so its search finds it, and the list names no story that isn't there
const pages = readdirSync(join(here, 'stories')).filter(f => f.endsWith('.html') && f !== 'index.html');
for (const f of pages) if (!STORIES.some(([g]) => g === f)) badLinks.push(`stories/${f} isn't in the codes page's STORIES list`);
for (const [f] of STORIES) if (!pages.includes(f)) badLinks.push(`STORIES lists stories/${f}, which isn't there`);
for (const s of readdirSync(join(here, 'stories')).filter(f => f.endsWith('.html'))) {
  const page = readFileSync(join(here, 'stories', s), 'utf8');
  for (const [, f] of page.matchAll(/(?:src|srcset|content)="(?:\.\.\/|https:\/\/maxxthunder\.github\.io\/nbajam\/)((?:img|audio)\/[^"]+)"/g)) need(f);
  for (const [, link] of page.matchAll(/href="\.\.\/codes\.html#([^"]+)"/g)) if (!(link.includes("/") ? slugs.has(link) : link in GROUPS)) badLinks.push(`stories/${s} links to a card that isn't there: #${link}`);
}

// the 3D cabinet on the stories page: its script parses, and its pictures and the pages it opens are there
const cabinet = readFileSync(join(here, 'stories', 'cabinet.js'), 'utf8');
new Function(cabinet);
for (const [, f] of cabinet.matchAll(/'\.\.\/(img\/[^']+)'/g)) need(f);
for (const [, f] of cabinet.matchAll(/'([\w-]+\.html)'/g)) if (!pages.includes(f)) badLinks.push(`stories/cabinet.js opens stories/${f}, which isn't there`);

const all = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? all(join(d, e.name)) : [join(d, e.name)]);
for (const f of all(join(here, 'img'))) {
  const other = f.endsWith('.png') ? f.replace(/\.png$/, '.webp') : f.endsWith('.webp') ? f.replace(/\.webp$/, '.png') : null;
  if (other && !existsSync(other)) missing.add(other.slice(here.length + 1).replaceAll('\\', '/'));
}

if (missing.size || badLinks.length) { console.log([...[...missing].sort().map(f => 'missing tools/' + f), ...badLinks].join('\n')); process.exit(1); }
console.log(`${cards} cards: every picture and sound is there`);
