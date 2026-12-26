// Construit les pages du site en HTML simple. Usage : node _build/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { home, cv, owners, tech, memory, ui } from './content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://swannlv.github.io/';

function page({ lang, path, title, description, body, cls = '', type = 'website', ld = null }) {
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
${lang === 'fr' && path === 'index.html' ? '<meta name="google-site-verification" content="3S1ihiBazR7SJdKUzXe-GlrzheiAaHKgocnWLg7euhs">\n' : ''}<link rel="canonical" href="${lang === 'en' ? urlEn : urlFr}">
<link rel="alternate" hreflang="fr" href="${urlFr}">
<link rel="alternate" hreflang="en" href="${urlEn}">
<link rel="alternate" hreflang="x-default" href="${urlFr}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Swann Le Vigouroux">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${lang === 'en' ? urlEn : urlFr}">
<meta property="og:image" content="${SITE}assets/og-${lang}.png">
<meta property="og:locale" content="${lang === 'en' ? 'en_GB' : 'fr_FR'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/site.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n` : ''}</head>
<body${cls ? ` class="${cls}"` : ''}>
<a class="skip" href="#main">${t.skip}</a>
<header class="top">
  <a class="name" href="${homeHref}">Swann Le Vigouroux</a>
  <nav aria-label="${t.nav}">
    <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>
    <a href="${root}${lang === 'en' ? 'swann-le-vigouroux-en.pdf' : 'swann-le-vigouroux.pdf'}">PDF</a>
    <span class="langs">${lang === 'en'
      ? `<a href="${other}" hreflang="fr" lang="fr" aria-label="Version française">FR</a><span aria-current="page">EN</span>`
      : `<span aria-current="page">FR</span><a href="${other}" hreflang="en" lang="en" aria-label="English version">EN</a>`}</span>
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
  page({ lang, path: 'index.html', ...home[lang], ld: person(lang) });
  page({ lang, path: 'cv.html', cls: 'cv', ...cv[lang] });
  page({ lang, path: 'memoire-entreprise.html', cls: 'cv owners', ...memory[lang] });
  page({ lang, path: 'equipes-tech.html', cls: 'cv owners', ...tech[lang] });
  page({ lang, path: 'dirigeants.html', cls: 'cv owners', ...owners[lang] });
}

// Données structurées de la page d’accueil (moteurs de recherche et agents IA)
function person(lang) {
  const en = lang === 'en';
  const person = {
    '@type': 'Person',
    '@id': SITE + '#person',
    name: 'Swann Le Vigouroux',
    url: en ? SITE + 'en/' : SITE,
    image: SITE + 'assets/swann.jpg',
    jobTitle: en ? 'Freelance, tech lead' : 'Freelance, lead technique',
    description: home[lang].description,
    sameAs: ['https://www.linkedin.com/in/swannlv'],
    knowsLanguage: ['fr', 'en'],
    knowsAbout: en
      ? ['Agentic AI', 'Company memory', 'Claude Code', 'Spec-driven development', 'Context engineering', 'MCP', 'Multi-agent orchestration', 'RAG pipelines', 'LLMs in production', 'TypeScript', 'React', 'Vue.js', 'Flutter', 'Node.js', 'GraphQL', 'PostgreSQL', 'AWS serverless', 'Terraform']
      : ['IA agentique', 'Mémoire d’entreprise', 'Claude Code', 'Spec-driven development', 'Context engineering', 'MCP', 'Orchestration multi-agents', 'Pipelines RAG', 'LLM en production', 'TypeScript', 'React', 'Vue.js', 'Flutter', 'Node.js', 'GraphQL', 'PostgreSQL', 'AWS serverless', 'Terraform'],
    alumniOf: { '@type': 'CollegeOrUniversity', name: en ? 'Aix-Marseille University' : 'Aix-Marseille Université' },
    hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'Professional Scrum Master I', recognizedBy: { '@type': 'Organization', name: 'Scrum.org' } },
    subjectOf: { '@type': 'VideoObject', name: en ? 'Panel: second brain vs company memory' : 'Table ronde : second brain vs mémoire d’entreprise', description: en ? 'Panel: second brain vs company memory, in French, October 2026' : 'Table ronde : second brain vs mémoire d’entreprise, octobre 2026', embedUrl: 'https://www.youtube.com/embed/6n2mw5JkKuE', url: 'https://www.youtube.com/watch?v=6n2mw5JkKuE', thumbnailUrl: SITE + 'assets/table-ronde.jpg', uploadDate: '2026-10-16T05:46:19-07:00' },
  };
  const website = {
    '@type': 'WebSite',
    '@id': SITE + '#website',
    name: 'Swann Le Vigouroux',
    url: SITE,
    inLanguage: ['fr', 'en'],
    publisher: { '@id': SITE + '#person' },
  };
  return { '@context': 'https://schema.org', '@graph': [website, person] };
}

// Fichiers pour les robots : robots.txt, sitemap.xml, llms.txt
// Date de dernière modification : aujourd’hui si le fichier a changé depuis le dernier commit, sinon la date de ce commit.
const git = (...args) => execFileSync('git', args, { cwd: ROOT }).toString().trim();
const lastmod = file => (git('status', '--porcelain', '--', file) ? new Date().toISOString().slice(0, 10) : git('log', '-1', '--format=%cs', '--', file));
const urls = ['', 'cv.html', 'memoire-entreprise.html', 'equipes-tech.html', 'dirigeants.html'];
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *
Allow: /

# Agents IA : bienvenus
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: CCBot
Allow: /

Sitemap: ${SITE}sitemap.xml
`);
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.flatMap(u => ['', 'en/'].map(l => `  <url><loc>${SITE}${l}${u}</loc><lastmod>${lastmod(l + (u || 'index.html'))}</lastmod><xhtml:link rel="alternate" hreflang="fr" href="${SITE}${u}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}en/${u}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${u}"/></url>`)).join('\n')}
</urlset>
`);
writeFileSync(join(ROOT, 'llms.txt'), `# Swann Le Vigouroux

> Freelance ex-CTO and tech lead, based in France, working in French and English. Likes building things, and automates with AI agents, as a team. 17 years in tech. In 2026, on four projects, designers and product people build alongside the developers, with a shared project memory read by the team and by its AI agents. Helps companies with a development team, and companies with no CTO at all.

## Contact

- Email: swann.lvgx@gmail.com
- LinkedIn: https://www.linkedin.com/in/swannlv
- Website: ${SITE}

## Profile

- Since 01/2026: freelance tech lead for two large companies, including an international group. Tech lead of an international platform already in production. Mobile app, web and architecture written with 9 AI agents.
- 2026: company memory in all his projects, from large groups to small organisations. Confidential knowledge stays apart, with its own access rights.
- 2018-2025: Comet (freelance matching platform, Paris): developer, team lead, engineering manager (team of up to 12 people, 4 of them in data), then CTO (9 engineers). Generative AI matching engine.
- 2016-2018: CMA CGM, lead developer, worldwide booking platform.
- 2012-2016: Toronto, creative agency and freelance web development.
- 2009-2012: live TV graphics engine in C++.
- Agentic AI: Claude Code, multi-agent orchestration, spec-driven development, context engineering, MCP, company memory, RAG pipelines, LLM in production, business workflow automation.
- Development: TypeScript, React, Vue.js, Flutter, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker.
- Master's degree in computer science, Aix-Marseille Université, 2009. Professional Scrum Master I.

## Projects

- Comet: matching engine with generative AI. Portfolio built in 12 minutes instead of 78, candidates found in 5 minutes instead of one hour.
- Comet: full rebuild of the platform in TypeScript, Node.js, React and AWS serverless.
- CMA CGM: worldwide booking platform, and a C++ engine that calculates shipping routes.
- Union Advertising (Toronto): shoppersdrugmart.ca, portal of a large Canadian pharmacy chain, and interactive installations (WebGL, Three.js, Arduino, laser).
- Anyware Video: live graphics and video overlay engine in C++ and .Net, installed at TF1, AB Productions, LCP and Gameone.

## Pages

- [Home and full experience (English)](${SITE}en/)
- [Accueil et expérience complète (français)](${SITE})
- [CV](${SITE}en/cv.html)
- [Company memory for AI agents](${SITE}en/memoire-entreprise.html): what goes in it, keeping the original files, monthly clean-up, where to start
- [AI coding agents in a development team](${SITE}en/equipes-tech.html): roles of the agents, what they know about the project
- [Fractional CTO, fully remote](${SITE}en/dirigeants.html): what he did as CTO of Comet
- [Mémoire d’entreprise pour les agents IA](${SITE}memoire-entreprise.html)
- [Agents de code IA dans une équipe de développement](${SITE}equipes-tech.html)
- [CTO à temps partagé, à distance](${SITE}dirigeants.html)
- [CV as PDF, English](${SITE}swann-le-vigouroux-en.pdf)
- [CV en PDF, français](${SITE}swann-le-vigouroux.pdf)

## Optional

- [Panel: second brain vs company memory, in French, October 2026](https://www.youtube.com/watch?v=6n2mw5JkKuE)
`);
console.log('robots.txt, sitemap.xml, llms.txt');
