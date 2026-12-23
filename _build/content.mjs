const YT = 'https://www.youtube.com/watch?v=6n2mw5JkKuE';

export const ui = {
  fr: {
    skip: 'Aller au contenu', nav: 'Navigation', other: 'English', pdf: 'CV en PDF',
    play: 'Versions ludiques', otherNotes: 'Autres notes',
    origin: 'Texte d’abord publié sur <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>, repris ici sans changement.',
    excerpt: 'Extrait d’un texte publié sur <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>.',
  },
  en: {
    skip: 'Skip to content', nav: 'Navigation', other: 'Français', pdf: 'CV as PDF',
    play: 'Playful versions', otherNotes: 'Other notes',
    origin: 'First published in French on <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>. This is a translation.',
    excerpt: 'Extract from a text published in French on <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>, translated.',
  },
};


const recos = [
  ['Jérémy Levy', 'Tech Lead @ Comet',
    'I have rarely, if ever, worked with a manager and CTO who is so attentive, caring, and deeply human. The trust given, the quality of exchanges, the relevance of advice make a real difference. His impact on teams and projects is real, lasting, and immediately noticeable.'],
  ['Mehdi Tagaizine', 'Product Owner & Freelance Developer',
    'Working with Swann means being challenged and progressing quickly! I particularly remember our debates: a real pleasure to exchange, to confront our viewpoints. These discussions always allowed us to come up with better solutions.'],
  ['Shannone Controu', 'Fullstack Developer @ Comet',
    'I had the chance to work with Swann for four years. I always felt listened to, valued, and supported. His deeply human way of working creates a healthy and engaging environment. I am convinced Swann will continue to have a positive and lasting impact.'],
  ['Mouna Ben Chamekh', 'Senior Data Engineer',
    'He is a competent, creative person full of ideas. Caring, always in good spirits and attentive, he knows how to unite and motivate his teams. His management allowed us to reinvent ourselves and give the best of ourselves.'],
  ['Anthony Le Roy', 'Software Engineer, AWS Certified',
    'Swann is a competent, involved person with excellent interpersonal skills. He places great importance on human interactions, the well-being of his team, and knows how to establish a climate of trust that promotes commitment and motivation.'],
  ['Eric Oudart', 'Operations Director, Cognacq Jay Image',
    'Swann actively participated in the development of dynamic graphics systems and broadcast control systems. He demonstrated skills, reactivity, and professionalism. He has always been a reliable and responsible person.'],
];
const recosFr = [
  'J’ai rarement, voire jamais, travaillé avec un manager et CTO aussi attentif, bienveillant et profondément humain. La confiance accordée, la qualité des échanges, la pertinence des conseils font une vraie différence. Son impact sur les équipes et les projets est réel, durable, et se voit tout de suite.',
  'Travailler avec Swann, c’est être challengé et progresser vite ! Je me souviens surtout de nos débats : un vrai plaisir d’échanger, de confronter nos points de vue. Ces discussions nous ont toujours permis de trouver de meilleures solutions.',
  'J’ai eu la chance de travailler avec Swann pendant quatre ans. J’ai toujours eu de l’écoute, de la reconnaissance et du soutien. Sa façon de travailler, profondément humaine, crée un environnement sain et motivant. J’ai la conviction que Swann continuera d’avoir un impact positif et durable.',
  'C’est une personne compétente, créative et pleine d’idées. Bienveillant, toujours de bonne humeur et attentif, il sait fédérer et motiver ses équipes. Son management nous a permis de nous réinventer et de donner le meilleur de nous-mêmes.',
  'Swann est une personne compétente, impliquée, avec d’excellentes qualités relationnelles. Il accorde une grande importance aux échanges humains, au bien-être de son équipe, et sait installer un climat de confiance qui favorise l’engagement et la motivation.',
  'Swann a participé activement au développement de systèmes graphiques dynamiques et de systèmes de contrôle de diffusion. Il a fait preuve de compétence, de réactivité et de professionnalisme. Il a toujours été fiable et responsable.',
];
const recoItem = (q, name, role, lang) => `<figure><blockquote${lang ? ` lang="${lang}"` : ''}><p>${q}</p></blockquote><figcaption>${name}, <span>${role}</span></figcaption></figure>`;

export const home = {
  fr: {
    title: 'Swann Le Vigouroux, ex-CTO freelance',
    description: 'Développeur, chef d’équipe, CTO. 17 ans de tech. J’ai un faible pour la mémoire d’entreprise. Je peux vous aider.',
    body: root => `
<section class="intro">
  <img src="${root}assets/swann.jpg" width="224" height="224" alt="Swann Le Vigouroux">
  <h1>Développeur, chef d’équipe, CTO. 17 ans de tech. J’aime construire.</h1>
  <div class="prose">
    <p class="spec">J’ai un faible pour la <a href="#memoire">mémoire d’entreprise</a>.</p>
    <p>Je peux vous aider, que vous ayez une <a href="${root}equipes-tech.html">équipe de développement</a> ou <a href="${root}dirigeants.html">pas de CTO du tout</a>.</p>
    <p class="lang">Je travaille en français comme en anglais, après 3 ans à Toronto.</p>
    <p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>
  </div>
  <a class="video" href="${YT}"><span class="thumb"><img src="${root}assets/table-ronde.jpg" width="640" height="360" alt="Vidéo : table ronde, second brain vs mémoire d’entreprise, avec Swann Le Vigouroux, octobre 2026"></span><span>Table ronde : second brain vs mémoire d’entreprise, octobre 2026</span></a>
</section>

<section>
  <h2>Expérience</h2>
  ${parts_fr(root).exp}
</section>

<section>
  <h2>Outils</h2>
  <div class="prose">${parts_fr(root).tools}</div>
</section>

<section>
  <h2>Formation</h2>
  <div class="prose">${parts_fr(root).edu}</div>
</section>

<section id="recommendations">
  <h2>Recommandations</h2>
  <div>${parts_fr(root).recos}</div>
</section>`,
  },
  en: {
    title: 'Swann Le Vigouroux, freelance ex-CTO',
    description: 'Developer, team lead, CTO. 17 years in tech. I have a soft spot for company memory. I can help.',
    body: root => `
<section class="intro">
  <img src="${root}assets/swann.jpg" width="224" height="224" alt="Swann Le Vigouroux">
  <h1>Developer, team lead, CTO. 17 years in tech. I like building things.</h1>
  <div class="prose">
    <p class="spec">I have a soft spot for <a href="#memory">company memory</a>.</p>
    <p>I can help, whether you have a <a href="${root}en/equipes-tech.html">development team</a> or <a href="${root}en/dirigeants.html">no CTO at all</a>.</p>
    <p class="lang">I work in English as easily as in French, after 3 years in Toronto.</p>
    <p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>
  </div>
  <a class="video" href="${YT}" hreflang="fr"><span class="thumb"><img src="${root}assets/table-ronde.jpg" width="640" height="360" alt="Video: panel, second brain vs company memory, with Swann Le Vigouroux, in French, October 2026"></span><span>Panel: second brain vs company memory, in French, October 2026</span></a>
</section>

<section>
  <h2>Experience</h2>
  ${parts_en(root).exp}
</section>

<section>
  <h2>Tools</h2>
  <div class="prose">${parts_en(root).tools}</div>
</section>

<section>
  <h2>Education</h2>
  <div class="prose">${parts_en(root).edu}</div>
</section>

<section id="recommendations">
  <h2>Recommendations</h2>
  <div>${parts_en(root).recos}</div>
</section>`,
  },
};

const job = (when, title, where, items, id) => `<li${id ? ` id="${id}"` : ''}><span class="when">${when}</span><div><h3>${title}</h3><p class="where">${where}</p>${items.length ? `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}</div></li>`;

const parts_fr = root => ({ exp: `<ol class="path">
${job('Depuis 01/2026', 'Freelance, lead technique', 'Deux grandes entreprises, dont un groupe international', ['Lead technique d’une plateforme internationale, déjà en production.', 'App mobile, web et architecture, écrites avec 9 agents IA.', 'Sur chaque projet, une mémoire partagée par l’équipe et ses agents IA, qui vient enrichir la <a href="#memoire">mémoire de l’entreprise</a>.'])}
${job('2026', 'Mémoire d’entreprise', 'Dans tous mes projets de 2026, du grand groupe à la petite structure', ['Une base de connaissances par projet, lue par l’équipe et par ses agents IA.', 'Ce qui est confidentiel reste à part, avec ses propres accès.', 'Commencée sur un projet, utilisée aujourd’hui par plusieurs équipes.'], 'memoire')}
${job('01/2025 - 12/2025', 'Comet, CTO', 'Plateforme de mise en relation de freelances, Paris et à distance', ['Direction de 9 ingénieurs : 7 développeurs, 1 data engineer, 1 QA.', 'Moteur de matching avec IA générative : portfolio construit en 12 minutes au lieu de 78, candidats trouvés en 5 minutes au lieu d’une heure.', 'Passage des fonctions courantes de l’ancien système à des outils SaaS.', 'Évaluation de sécurité CyberVadis pour les clients grands comptes.'])}
${job('02/2022 - 01/2025', 'Comet, engineering manager', '', ['Équipe passée de 8 à 15 ingénieurs, répartis en équipes produit.', 'Du composant React à l’architecture serverless AWS.', 'Synchronisation entre Notion et GitLab, pour que l’équipe produit avance sans attendre les développeurs.'])}
${job('11/2018 - 02/2022', 'Comet, développeur puis team lead', '', ['Équipe de 5 ingénieurs.', 'Refonte complète de la plateforme en TypeScript, Node.js, React et AWS serverless.'])}
${job('02/2016 - 10/2018', 'CMA CGM, lead développeur', 'Transport maritime, Marseille', ['Projet BOSS : lead de 5 développeurs, arrivée de Vue.js et de Git.', 'Plateforme mondiale de réservation.', 'Moteur C++ de calcul des routes maritimes.'])}
${job('06/2015 - 07/2016', 'Freelance, développeur web', 'Toronto', ['Application mobile de courses avec calcul de parcours en magasin.', 'Réseau social pour sportifs.'])}
${job('10/2012 - 06/2015', 'Union Advertising, lead web puis creative technologist', 'Agence créative, Toronto', ['Lead technique de shoppersdrugmart.ca, portail d’une grande chaîne de pharmacies canadienne, avec 3 développeurs.', 'Installations interactives : WebGL, Three.js, Arduino, laser.'])}
${job('10/2009 - 07/2012', 'Anyware Video, ingénieur logiciel', 'Télévision, Marseille', ['Moteur graphique et incrustation vidéo en direct, en C++ et .Net.', 'Installation chez TF1, AB Productions, LCP et Gameone.'])}
</ol>`, tools: `<p>IA : Claude Code, mémoire d’entreprise, orchestration multi-agents, pipelines RAG, LLM en production, automatisation de workflows métier.</p><p>Développement : TypeScript, React, Vue.js, Flutter et Dart, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker.</p>`, edu: `<p>Master d’informatique, Aix-Marseille Université, 2009. Professional Scrum Master I, Scrum.org, 2017.</p>`, recos: `<figure class="lead"><blockquote><p>C’est un ingénieur logiciel compétent, surtout sur les technologies web, avec une forte capacité à diriger. C’est quelqu’un d’innovant, qui améliore nos projets en continu et fait grandir toute son équipe.</p></blockquote><figcaption>Nicolas Benhamou, <span>Solutions Architect @ Anthropic</span></figcaption></figure>
<div class="recos">
${recos.map(([n, r], i) => recoItem(recosFr[i], n, r)).join('\n')}
</div>
<p class="small">Traduit de l’anglais. <a href="${root}en/index.html#recommendations">Lire les textes affichés en anglais</a></p>` });
const parts_en = root => ({ exp: `<ol class="path">
${job('Since 01/2026', 'Freelance, tech lead', 'Two large companies, one of them an international group', ['Tech lead of an international platform, already in production.', 'Mobile app, web app and architecture, written with 9 AI agents.', 'On every project, a memory shared by the team and its AI agents, feeding into the <a href="#memory">company’s memory</a>.'])}
${job('2026', 'Company memory', 'In all my 2026 projects, from large groups to small organisations', ['One knowledge base per project, read by the team and by its AI agents.', 'Confidential content is kept apart, with its own access rights.', 'Started on one project, now used by several teams.'], 'memory')}
${job('01/2025 - 12/2025', 'Comet, CTO', 'Freelancer marketplace, Paris and remote', ['Led 9 engineers: 7 developers, 1 data engineer, 1 QA.', 'Matching engine with generative AI: a portfolio built in 12 minutes instead of 78, candidates found in 5 minutes instead of an hour.', 'Moved common features from the legacy system to SaaS tools.', 'CyberVadis security assessment for enterprise clients.'])}
${job('02/2022 - 01/2025', 'Comet, engineering manager', '', ['Team grew from 8 to 15 engineers, organised in product squads.', 'From React components to AWS serverless architecture.', 'Two-way sync between Notion and GitLab, so the product team could move without waiting for developers.'])}
${job('11/2018 - 02/2022', 'Comet, developer then team lead', '', ['Team of 5 engineers.', 'Full rebuild of the platform with TypeScript, Node.js, React and AWS serverless.'])}
${job('02/2016 - 10/2018', 'CMA CGM, lead developer', 'Shipping, Marseille', ['Project BOSS: lead of 5 developers, introduced Vue.js and Git.', 'Global booking platform.', 'C++ engine that computes shipping routes.'])}
${job('06/2015 - 07/2016', 'Freelance web developer', 'Toronto', ['Mobile shopping app with in-store route finding.', 'Social network for athletes.'])}
${job('10/2012 - 06/2015', 'Union Advertising, lead web developer then creative technologist', 'Creative agency, Toronto', ['Technical lead of shoppersdrugmart.ca, the portal of a major Canadian pharmacy chain, with 3 developers.', 'Interactive installations: WebGL, Three.js, Arduino, laser.'])}
${job('10/2009 - 07/2012', 'Anyware Video, software engineer', 'Television, Marseille', ['Live graphics engine and video overlay in C++ and .Net.', 'On-site deployments at TF1, AB Productions, LCP and Gameone.'])}
</ol>`, tools: `<p>AI: Claude Code, company memory, multi-agent orchestration, RAG pipelines, LLMs in production, business workflow automation.</p><p>Development: TypeScript, React, Vue.js, Flutter and Dart, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker.</p>`, edu: `<p>Master’s degree in Computer Science, Aix-Marseille University, 2009. Professional Scrum Master I, Scrum.org, 2017.</p>`, recos: `<figure class="lead"><blockquote><p>He is a skilled software engineer, especially with web technologies, with a strong leading capacity. As an innovative person, Swann continuously improves our projects and makes his whole team grow.</p></blockquote><figcaption>Nicolas Benhamou, <span>Solutions Architect @ Anthropic</span></figcaption></figure>
<div class="recos">
${recos.map(([n, r, q]) => recoItem(q, n, r)).join('\n')}
</div>` });

export const cv = {
  fr: {
    title: 'CV de Swann Le Vigouroux, ex-CTO',
    description: 'Parcours complet : Comet, CMA CGM, Toronto, télévision. 17 ans de développement et de direction technique.',
    body: root => `
<h1>Swann Le Vigouroux</h1>
<p class="lede">Développeur, chef d’équipe, CTO. 17 ans de tech. J’aime construire. Aix-en-Provence et à distance. Français et anglais professionnel (3 ans à Toronto).</p>
<p class="contact"><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a> <a href="https://www.linkedin.com/in/swannlv">linkedin.com/in/swannlv</a> <a href="https://swannlv.github.io/">swannlv.github.io</a> <a class="screen" href="${root}swann-le-vigouroux.pdf">Télécharger en PDF</a></p>
<h2>Expérience</h2>
${parts_fr(root).exp}
<h2>Outils</h2>
<p>IA : Claude Code, mémoire d’entreprise, orchestration multi-agents, pipelines RAG, LLM en production, automatisation de workflows métier.</p><p>Développement : TypeScript, React, Vue.js, Flutter et Dart, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker.</p>
<h2>Formation</h2>
<p>Master d’informatique, Aix-Marseille Université, 2009. Professional Scrum Master I, Scrum.org, 2017.</p>
<div class="screen">
<h2>Recommandations</h2>
${parts_fr(root).recos}
</div>`,
  },
  en: {
    title: 'Swann Le Vigouroux’s CV, ex-CTO',
    description: 'Full background: Comet, CMA CGM, Toronto, television. 17 years of development and technical leadership.',
    body: root => `
<h1>Swann Le Vigouroux</h1>
<p class="lede">Developer, team lead, CTO. 17 years in tech. I like building things. Aix-en-Provence and remote. English and French, both professional (3 years in Toronto).</p>
<p class="contact"><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a> <a href="https://www.linkedin.com/in/swannlv">linkedin.com/in/swannlv</a> <a href="https://swannlv.github.io/en/">swannlv.github.io</a> <a class="screen" href="${root}swann-le-vigouroux-en.pdf">Download as PDF</a></p>
<h2>Experience</h2>
${parts_en(root).exp}
<h2>Tools</h2>
<p>AI: Claude Code, company memory, multi-agent orchestration, RAG pipelines, LLMs in production, business workflow automation.</p><p>Development: TypeScript, React, Vue.js, Flutter and Dart, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker.</p>
<h2>Education</h2>
<p>Master’s degree in Computer Science, Aix-Marseille University, 2009. Professional Scrum Master I, Scrum.org, 2017.</p>
<div class="screen">
<h2 id="recommendations">Recommendations</h2>
${parts_en(root).recos}
</div>`,
  },
};

export const owners = {
  fr: {
    title: 'Direction technique à temps partagé',
    description: 'Pour les entreprises qui n’ont pas de directeur technique et qui dépendent d’un prestataire informatique.',
    body: root => `
<h1>Vous n’avez pas de CTO</h1>
<p>Un prestataire en retard, un devis difficile à juger, de l’IA qu’on vous propose sans que vous sachiez à quoi elle servirait. Je peux vous aider à décider.</p>
<p>J’ai été CTO de Comet, et avant ça j’ai travaillé pour CMA CGM et la télévision.</p>
<p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>`,
  },
  en: {
    title: 'Part-time technical leadership',
    description: 'For companies that have no CTO and depend on an IT supplier.',
    body: root => `
<h1>You have no CTO</h1>
<p>A supplier running late, a quote that’s hard to judge, AI people offer you without you knowing what it would do. I can help you decide.</p>
<p>I was CTO of Comet, and before that I worked for CMA CGM and in television.</p>
<p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>`,
  },
};

export const tech = {
  fr: {
    title: 'Les agents IA dans une équipe de développement',
    description: 'Comment je travaille avec une équipe de développeurs qui a déjà des outils d’IA.',
    body: root => `
<h1>Vous avez une équipe de développement</h1>
<p>Les licences d’IA sont payées, certains s’en servent beaucoup, d’autres pas du tout. Je peux vous aider à en faire quelque chose.</p>
<p>On regarde où le travail bloque, puis on s’y met avec l’équipe sur un vrai projet.</p>
<p>J’ai été CTO de Comet. Aujourd’hui je suis lead technique en freelance, et je travaille tous les jours avec des agents. Un humain relit toujours avant de merger.</p>
<p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>`,
  },
  en: {
    title: 'AI agents in a development team',
    description: 'How I work with a team of developers that already has AI tools.',
    body: root => `
<h1>You have a development team</h1>
<p>The AI licences are paid for, some people use them a lot, others not at all. I can help you make something of it.</p>
<p>We look at where the work gets stuck, then get to it with the team on a real project.</p>
<p>I was CTO of Comet. Today I’m a freelance tech lead, and I work with agents every day. A human always reviews before merging.</p>
<p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>`,
  },
};
