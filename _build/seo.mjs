// Contrôle SEO des fichiers générés : balises, hreflang réciproques, sitemap, liens internes, données structurées.
// Usage : node _build/seo.mjs
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://swannlv.github.io/';
const files = execSync('git ls-files -co --exclude-standard "*.html"', { cwd: ROOT }).toString().trim().split('\n');
const read = f => readFileSync(join(ROOT, f), 'utf8');
const url = f => SITE + f.replace(/index\.html$/, '');
const all = (s, re) => [...s.matchAll(re)].map(m => m[1]);
const decode = s => s.replace(/&amp;/g, '&').replace(/\u00a0/g, ' ');
const text = s => decode(s.replace(/<head>[\s\S]*?<\/head>|<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
let faults = 0;
const check = (ok, message) => { if (!ok) { faults++; console.log('DÉFAUT', message); } };

const indexable = files.filter(f => !/<meta name="robots" content="noindex/.test(read(f)));
const hidden = files.filter(f => !indexable.includes(f));
if (!indexable.length) throw new Error('Aucune page lue : le contrôle ne prouve rien.');
const info = Object.fromEntries(indexable.map(f => {
  const s = read(f);
  return [url(f), {
    f, s,
    title: all(s, /<title>([^<]*)/g), description: all(s, /<meta name="description" content="([^"]*)/g),
    h1: all(s, /<h1[^>]*>([\s\S]*?)<\/h1>/g), canonical: all(s, /<link rel="canonical" href="([^"]*)/g),
    lang: Object.fromEntries([...s.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)/g)].map(m => [m[1], m[2]])),
    links: all(s, /<a [^>]*href="([^"]*)"/g).filter(h => !/^(https?:|mailto:|#)/.test(h)).map(h => url(posix.normalize(posix.join(posix.dirname(f), h.split('#')[0])))),
  }];
}));
const sitemap = all(read('sitemap.xml'), /<loc>([^<]*)/g);
const pages = Object.values(info);
for (const [u, p] of Object.entries(info)) {
  for (const k of ['title', 'description', 'h1', 'canonical']) check(p[k].length === 1, `${p.f} : ${p[k].length} ${k}`);
  for (const k of ['title', 'description']) check(pages.filter(q => q[k][0] === p[k][0]).length === 1, `${p.f} : ${k} en double`);
  check(p.canonical[0] === u, `${p.f} : canonical ${p.canonical[0]}`);
  for (const l of ['fr', 'en', 'x-default']) check(info[p.lang[l]]?.lang[l] === p.lang[l], `${p.f} : hreflang ${l} non réciproque`);
  check(Object.values(p.lang).includes(u), `${p.f} : absente de ses hreflang`);
  check(sitemap.filter(x => x === u).length === 1, `${p.f} : absente du sitemap`);
  const from = pages.filter(q => q !== p && q.links.includes(u)).length;
  check(from > 0, `${p.f} : aucun lien interne`);
  console.log(`${p.f.padEnd(28)} ${from} pages y mènent | ${p.title[0]}`);
}
for (const u of sitemap) check(info[u], `sitemap : ${u} n’est pas indexable`);
check(read('index.html').includes('google-site-verification'), 'balise Search Console absente');
console.log(`noindex : ${hidden.join(', ')}`);

// Champs selon la documentation Google « Video » : name, thumbnailUrl et uploadDate exigés, description et embedUrl recommandés
const VIDEO = ['name', 'thumbnailUrl', 'uploadDate', 'description', 'embedUrl'];
const norm = s => s.toLowerCase().replace(/ ([:;?!»])/g, '$1');
let scripts = 0, values = 0;
for (const p of pages) for (const raw of all(p.s, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
  scripts++;
  const graph = JSON.parse(raw);
  const visible = norm(text(p.s));
  const walk = (node, key) => {
    if (Array.isArray(node)) return node.forEach(n => walk(n, key));
    if (node && typeof node === 'object') {
      if (node['@type'] === 'VideoObject') { for (const k of VIDEO) check(node[k], `${p.f} : VideoObject sans ${k}`); console.log(p.f, JSON.stringify(node)); }
      if (node['@type'] === 'Person') check(node.name, `${p.f} : Person sans name`);
      return Object.entries(node).forEach(([k, v]) => walk(v, k));
    }
    // Les adresses, les types, les langues et la date complète ne sont pas du texte affiché
    if (/^@|^(url|image|sameAs|thumbnailUrl|embedUrl|inLanguage|knowsLanguage|uploadDate)$/.test(key)) return;
    for (const part of node.split(/(?<=\.)\s+/)) { values++; check(visible.includes(norm(decode(part)).replace(/\.$/, '')), `${p.f} : « ${part} » (${key}) n’est pas visible sur la page`); }
  };
  walk(graph['@graph'] ?? graph);
}
console.log(`${pages.length} pages indexables, ${sitemap.length} adresses au sitemap, ${scripts} blocs JSON-LD valides, ${values} textes comparés à la page, ${faults} défaut(s).`);
process.exit(faults ? 1 : 0);
