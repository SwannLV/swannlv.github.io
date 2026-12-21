// Construit les pages du site en HTML simple. Usage : node _build/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { home, cv, owners, tech, notes, ui } from './content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://swannlv.github.io/';

function page({ lang, path, title, description, body, cls = '', type = 'website' }) {
  const t = ui[lang];
  const depth = (lang === 'en' ? 'en/' + path : path).split('/').length - 1;
  const root = '../'.repeat(depth);
  const homeHref = lang === 'en' ? root + 'en/index.html' : root + 'index.html';
  const other = lang === 'en' ? root + path : root + 'en/' + path;
  const clean = p => p.replace(/index\.html$/, '');
  const urlFr = SITE + clean(path), urlEn = SITE + 'en/' + clean(path);
  const out = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${lang === 'en' ? urlEn : urlFr}">
<link rel="alternate" hreflang="fr" href="${urlFr}">
<link rel="alternate" hreflang="en" href="${urlEn}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${lang === 'en' ? urlEn : urlFr}">
<meta property="og:image" content="${SITE}assets/og-${lang}.png">
<meta property="og:locale" content="${lang === 'en' ? 'en_GB' : 'fr_FR'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/site.css">
</head>
<body${cls ? ` class="${cls}"` : ''}>
<a class="skip" href="#main">${t.skip}</a>
<header class="top">
  <a class="name" href="${homeHref}">Swann Le Vigouroux</a>
  <nav aria-label="${t.nav}">
    <a href="${homeHref}#travail">${t.work}</a>
    <a href="${lang === 'en' ? root + 'en/cv.html' : root + 'cv.html'}">CV</a>
    <a href="${other}" hreflang="${lang === 'en' ? 'fr' : 'en'}" lang="${lang === 'en' ? 'fr' : 'en'}">${t.other}</a>
  </nav>
</header>
<main id="main">
${body(root)}
</main>
<footer class="bottom">
  <p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a><a href="https://www.linkedin.com/in/swannlv">LinkedIn</a><a href="${root}${lang === 'en' ? 'swann-le-vigouroux-en.pdf' : 'swann-le-vigouroux.pdf'}">${t.pdf}</a></p>
  <p class="play"><a href="${root}cv-swann-game.html">${t.play}</a></p>
</footer>
</body>
</html>
`;
  const file = join(ROOT, lang === 'en' ? 'en/' + path : path);
  mkdirSync(dirname(file), { recursive: true });
  // Espaces insécables de la typographie française
  writeFileSync(file, lang === 'fr' ? out.replace(/« /g, '«\u00a0').replace(/ (»|[:;?!](?=[\s<]))/g, '\u00a0$1') : out);
  console.log(file.replace(ROOT + '/', ''));
}

for (const lang of ['fr', 'en']) {
  page({ lang, path: 'index.html', ...home[lang] });
  page({ lang, path: 'cv.html', cls: 'cv', ...cv[lang] });
  page({ lang, path: 'equipes-tech.html', cls: 'cv owners', ...tech[lang] });
  page({ lang, path: 'dirigeants.html', cls: 'cv owners', ...owners[lang] });
  for (const n of notes) {
    const c = n[lang];
    page({
      lang, path: `notes/${n.slug}.html`, cls: 'note', type: 'article',
      title: `${c.title} · Swann Le Vigouroux`, description: c.description,
      body: root => `<article>
<p class="meta"><time datetime="${n.date}">${c.date}</time></p>
<h1>${c.title}</h1>
${c.html}
${n.original ? '' : `<p class="origin">${ui[lang][n.excerpt ? 'excerpt' : 'origin']}</p>`}
</article>
<nav class="more" aria-label="${ui[lang].otherNotes}">
<h2>${ui[lang].otherNotes}</h2>
<ul>
${notes.filter(o => o !== n).map(o => `<li><a href="${o.slug}.html">${o[lang].title}</a> <time datetime="${o.date}">${o[lang].date}</time></li>`).join('\n')}
</ul>
</nav>`,
    });
  }
}
