const YT = 'https://www.youtube.com/watch?v=6n2mw5JkKuE';

export const ui = {
  fr: {
    skip: 'Aller au contenu', nav: 'Navigation', other: 'English', pdf: 'CV en PDF',
    play: 'Versions pas sérieuses', otherNotes: 'Autres notes',
    origin: 'Texte d’abord publié sur <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>, repris ici sans changement.',
    excerpt: 'Extrait d’un texte publié sur <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>.',
  },
  en: {
    skip: 'Skip to content', nav: 'Navigation', other: 'Français', pdf: 'CV as PDF',
    play: 'Not-so-serious versions', otherNotes: 'Other notes',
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
    description: 'Ex-CTO, tech lead. J’aime construire, et j’automatise avec des agents IA, en équipe. 17 ans de tech. J’aide les entreprises.',
    body: root => `
<section class="intro">
  <img src="${root}assets/swann.jpg" width="224" height="224" alt="Swann Le Vigouroux">
  <h1>Ex-CTO, tech lead. J’aime construire, et j’automatise avec des agents IA, en équipe.</h1>
  <div class="prose">
    <p class="spec">En 2026, sur quatre projets, <a href="${root}memoire-entreprise.html">designers et produit construisent avec les développeurs</a>. Je fais adopter l’IA à chaque personne, en tirant le fil de ses besoins.</p>
    <p><strong>J’ai dirigé jusqu’à 12 personnes</strong>, développeurs et data, comme engineering manager puis CTO.<br><span class="proof">« J’ai rarement, voire jamais, travaillé avec un manager et CTO aussi attentif, bienveillant et profondément humain. » Jérémy Levy, Tech Lead @ Comet</span></p>
    <p>J’aide les entreprises, qu’elles aient une <a href="${root}equipes-tech.html">équipe de développement</a> ou <a href="${root}dirigeants.html">pas de CTO du tout</a>.</p>
    <p class="lang">17 ans de tech. Je travaille 100 % à distance, en français comme en anglais, après 3 ans à Toronto.</p>
    <p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a> · <a href="https://www.linkedin.com/in/swannlv">Mon profil LinkedIn</a></p>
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
    description: 'Former CTO, tech lead. I like building things, and I automate with AI agents, as a team. 17 years in tech. I help companies.',
    body: root => `
<section class="intro">
  <img src="${root}assets/swann.jpg" width="224" height="224" alt="Swann Le Vigouroux">
  <h1>Former CTO, tech lead. I like building things, and I automate with AI agents, as a team.</h1>
  <div class="prose">
    <p class="spec">In 2026, on four projects, <a href="${root}en/memoire-entreprise.html">designers and product people build alongside the developers</a>. I help each person adopt AI, starting from what they need.</p>
    <p><strong>I have led up to 12 people</strong>, developers and data, as engineering manager then CTO.<br><span class="proof">“I have rarely, if ever, worked with a manager and CTO who is so attentive, caring, and deeply human.” Jérémy Levy, Tech Lead @ Comet</span></p>
    <p>I help companies, whether they have a <a href="${root}en/equipes-tech.html">development team</a> or <a href="${root}en/dirigeants.html">no CTO at all</a>.</p>
    <p class="lang">17 years in tech. I work fully remotely, in English as easily as in French, after 3 years in Toronto.</p>
    <p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a> · <a href="https://www.linkedin.com/in/swannlv">My LinkedIn profile</a></p>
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
${job('Depuis 01/2026', 'Freelance, lead technique', 'Deux grandes entreprises, dont un groupe international', ['Lead technique d’une plateforme internationale, déjà en production.', 'App mobile, web et architecture, écrites avec 9 agents IA.'])}
${job('2026', 'Des équipes où tout le monde construit', 'Dans tous mes projets de 2026, du grand groupe à la petite structure', ['Quatre projets, une quinzaine de personnes impliquées.', 'Designers et produit font eux-mêmes des designs et des prototypes, avec le vrai design system en code.', 'Spec-driven development : les specs sont dans le dépôt de code, et tout le monde lit la même version.', 'Software factory : une mémoire de projet, des agents IA spécialisés et des workflows partagent la connaissance et la qualité du code. Les quatre mémoires sont reliées entre elles.'], 'memoire')}
${job('01/2025 - 12/2025', 'Comet, CTO', 'Plateforme de mise en relation de freelances, Paris et à distance', ['Direction de 9 ingénieurs : 7 développeurs, 1 data engineer, 1 QA.', 'Moteur de matching avec IA générative : portfolio construit en 12 minutes au lieu de 78, candidats trouvés en 5 minutes au lieu d’une heure.', 'Passage des fonctions courantes de l’ancien système à des outils SaaS.', 'Évaluation de sécurité CyberVadis pour les clients grands comptes.'])}
${job('02/2022 - 01/2025', 'Comet, engineering manager', '', ['Jusqu’à 12 personnes, dont 4 en data, organisées en équipes produit.', 'Une quinzaine de recrutements chez Comet, tech et produit, négociation comprise.', 'Du composant React à l’architecture serverless AWS.', 'Synchronisation entre Notion et GitLab, pour que l’équipe produit avance sans attendre les développeurs.'])}
${job('11/2018 - 02/2022', 'Comet, développeur puis team lead', '', ['Équipe de 5 ingénieurs.', 'Refonte complète de la plateforme en TypeScript, Node.js, React et AWS serverless.'])}
${job('02/2016 - 10/2018', 'CMA CGM, lead développeur', 'Transport maritime, Marseille', ['Projet BOSS : lead de 5 développeurs, arrivée de Vue.js et de Git.', 'Plateforme mondiale de réservation.', 'Moteur C++ de calcul des routes maritimes.'])}
${job('06/2015 - 07/2016', 'Freelance, développeur web', 'Entre Toronto et la France', ['Application mobile de courses avec calcul de parcours en magasin.', 'Réseau social pour sportifs.'])}
${job('10/2012 - 06/2015', 'Union Advertising, lead web puis creative technologist', 'Agence créative, Toronto', ['Lead technique de shoppersdrugmart.ca, portail d’une grande chaîne de pharmacies canadienne, avec 3 développeurs.', 'Installations interactives : WebGL, Three.js, Arduino, laser.'])}
${job('10/2009 - 07/2012', 'Anyware Video, ingénieur logiciel', 'Télévision, Marseille', ['Moteur graphique et incrustation vidéo en direct, en C++ et .Net.', 'Installation chez TF1, AB Productions, LCP et Gameone.'])}
</ol>`, tools: `<p>IA agentique : Claude Code, orchestration multi-agents, spec-driven development, context engineering, MCP, mémoire d’entreprise, pipelines RAG, LLM en production, automatisation de workflows métier.</p><p>Développement : TypeScript, React, Vue.js, Flutter et Dart, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker.</p>`, edu: `<p>Master d’informatique, Aix-Marseille Université, 2009. Professional Scrum Master I, Scrum.org, 2017.</p>`, recos: `<figure class="lead"><blockquote><p>C’est un ingénieur logiciel compétent, surtout sur les technologies web, avec une forte capacité à diriger. C’est quelqu’un d’innovant, qui améliore nos projets en continu et fait grandir toute son équipe.</p></blockquote><figcaption>Nicolas Benhamou, <span>Solutions Architect @ Anthropic</span></figcaption></figure>
<div class="recos">
${recos.map(([n, r], i) => recoItem(recosFr[i], n, r)).join('\n')}
</div>
<p class="small">Traduit de l’anglais. <a href="${root}en/index.html#recommendations">Lire les textes affichés en anglais</a></p>` });
const parts_en = root => ({ exp: `<ol class="path">
${job('Since 01/2026', 'Freelance, tech lead', 'Two large companies, one of them an international group', ['Tech lead of an international platform, already in production.', 'Mobile app, web app and architecture, written with 9 AI agents.'])}
${job('2026', 'Teams where everyone builds', 'In all my 2026 projects, from large groups to small organisations', ['Four projects, about fifteen people involved.', 'Designers and product people make their own designs and prototypes, with the real design system in code.', 'Spec-driven development: the specs live in the code repository, and everyone reads the same version.', 'Software factory: project memory, specialised AI agents and workflows share knowledge and code quality across the team. The four memories are linked together.'], 'memory')}
${job('01/2025 - 12/2025', 'Comet, CTO', 'Freelancer marketplace, Paris and remote', ['Led 9 engineers: 7 developers, 1 data engineer, 1 QA.', 'Matching engine with generative AI: a portfolio built in 12 minutes instead of 78, candidates found in 5 minutes instead of an hour.', 'Moved common features from the legacy system to SaaS tools.', 'CyberVadis security assessment for enterprise clients.'])}
${job('02/2022 - 01/2025', 'Comet, engineering manager', '', ['Up to 12 people, 4 of them in data, organised in product squads.', 'About fifteen hires at Comet, tech and product, including negotiation.', 'From React components to AWS serverless architecture.', 'Two-way sync between Notion and GitLab, so the product team could move without waiting for developers.'])}
${job('11/2018 - 02/2022', 'Comet, developer then team lead', '', ['Team of 5 engineers.', 'Full rebuild of the platform with TypeScript, Node.js, React and AWS serverless.'])}
${job('02/2016 - 10/2018', 'CMA CGM, lead developer', 'Shipping, Marseille', ['Project BOSS: lead of 5 developers, introduced Vue.js and Git.', 'Global booking platform.', 'C++ engine that computes shipping routes.'])}
${job('06/2015 - 07/2016', 'Freelance web developer', 'Between Toronto and France', ['Mobile shopping app with in-store route finding.', 'Social network for athletes.'])}
${job('10/2012 - 06/2015', 'Union Advertising, lead web developer then creative technologist', 'Creative agency, Toronto', ['Technical lead of shoppersdrugmart.ca, the portal of a major Canadian pharmacy chain, with 3 developers.', 'Interactive installations: WebGL, Three.js, Arduino, laser.'])}
${job('10/2009 - 07/2012', 'Anyware Video, software engineer', 'Television, Marseille', ['Live graphics engine and video overlay in C++ and .Net.', 'On-site deployments at TF1, AB Productions, LCP and Gameone.'])}
</ol>`, tools: `<p>Agentic AI: Claude Code, multi-agent orchestration, spec-driven development, context engineering, MCP, company memory, RAG pipelines, LLMs in production, business workflow automation.</p><p>Development: TypeScript, React, Vue.js, Flutter and Dart, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker.</p>`, edu: `<p>Master’s degree in Computer Science, Aix-Marseille University, 2009. Professional Scrum Master I, Scrum.org, 2017.</p>`, recos: `<figure class="lead"><blockquote><p>He is a skilled software engineer, especially with web technologies, with a strong leading capacity. As an innovative person, Swann continuously improves our projects and makes his whole team grow.</p></blockquote><figcaption>Nicolas Benhamou, <span>Solutions Architect @ Anthropic</span></figcaption></figure>
<div class="recos">
${recos.map(([n, r, q]) => recoItem(q, n, r)).join('\n')}
</div>` });

// Le CV sépare la mémoire de projet et le second brain, que l'accueil résume en une ligne.
const remplace = (texte, avant, apres) => { if (!texte.includes(avant)) throw new Error('Texte du CV introuvable : ' + avant); return texte.replace(avant, () => apres); };
const cv_exp_fr = root => remplace(parts_fr(root).exp, '<li>Software factory : une mémoire de projet, des agents IA spécialisés et des workflows partagent la connaissance et la qualité du code. Les quatre mémoires sont reliées entre elles.</li></ul></div></li>', `<li>Software factory : des agents IA spécialisés et des workflows partagent la connaissance et la qualité du code.</li></ul></div></li>
${job('2026', 'Mémoire de projet et second brain', 'Pro et perso', ['Pro : une mémoire par projet, un second brain partagé par l’équipe et lu par ses agents IA. Les quatre sont reliées entre elles.', 'Perso : mon propre second brain depuis début 2026.', 'Plusieurs personnes aidées à s’y mettre, pour elles-mêmes ou avec leur équipe.'])}`);
const cv_exp_en = root => remplace(parts_en(root).exp, '<li>Software factory: project memory, specialised AI agents and workflows share knowledge and code quality across the team. The four memories are linked together.</li></ul></div></li>', `<li>Software factory: specialised AI agents and workflows share knowledge and code quality across the team.</li></ul></div></li>
${job('2026', 'Project memory and second brain', 'Work and personal', ['Work: one memory per project, a second brain shared by the team and read by its AI agents. The four are linked together.', 'Personal: my own second brain since early 2026.', 'Helped several people get started, for themselves or with their team.'])}`);

export const cv = {
  fr: {
    title: 'CV de Swann Le Vigouroux, ex-CTO',
    description: 'Parcours complet : Comet, CMA CGM, Toronto, télévision. 17 ans de développement et de direction technique.',
    body: root => `
<h1>Swann Le Vigouroux</h1>
<p class="lede">Ex-CTO, tech lead. J’aime construire, et j’automatise avec des agents IA, en équipe. 17 ans de tech. 100 % à distance. Français et anglais professionnel (3 ans à Toronto).</p>
<p class="contact"><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a> <a href="https://www.linkedin.com/in/swannlv">linkedin.com/in/swannlv</a> <a href="https://swannlv.github.io/">swannlv.github.io</a> <a class="screen" href="${root}swann-le-vigouroux.pdf">Télécharger en PDF</a></p>
<h2>Expérience</h2>
${cv_exp_fr(root)}
<h2>Outils</h2>
<p>IA agentique : Claude Code, orchestration multi-agents, spec-driven development, context engineering, MCP, mémoire d’entreprise, pipelines RAG, LLM en production, automatisation de workflows métier.</p><p>Développement : TypeScript, React, Vue.js, Flutter et Dart, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker.</p>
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
<p class="lede">Former CTO, tech lead. I like building things, and I automate with AI agents, as a team. 17 years in tech. Fully remote. English and French, both professional (3 years in Toronto).</p>
<p class="contact"><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a> <a href="https://www.linkedin.com/in/swannlv">linkedin.com/in/swannlv</a> <a href="https://swannlv.github.io/en/">swannlv.github.io</a> <a class="screen" href="${root}swann-le-vigouroux-en.pdf">Download as PDF</a></p>
<h2>Experience</h2>
${cv_exp_en(root)}
<h2>Tools</h2>
<p>Agentic AI: Claude Code, multi-agent orchestration, spec-driven development, context engineering, MCP, company memory, RAG pipelines, LLMs in production, business workflow automation.</p><p>Development: TypeScript, React, Vue.js, Flutter and Dart, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker.</p>
<h2>Education</h2>
<p>Master’s degree in Computer Science, Aix-Marseille University, 2009. Professional Scrum Master I, Scrum.org, 2017.</p>
<div class="screen">
<h2 id="recommendations">Recommendations</h2>
${parts_en(root).recos}
</div>`,
  },
};

const mail = '<p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>';
const at = (sec, label, lang) => `<a href="${YT}&amp;t=${sec}s"${lang === 'en' ? ' hreflang="fr"' : ''}>${label}</a>`;

// Trois pages, une par sujet. Chaque phrase vient de la table ronde, d’un texte publié ou du CV.
export const memory = {
  fr: {
    title: 'Mémoire d’entreprise pour les agents IA | Swann Le Vigouroux',
    description: 'Une base de connaissances par projet, lue par l’équipe et par ses agents IA : ce que j’y mets, comment je la range, par où commencer.',
    body: root => `
<h1>La mémoire d’entreprise, pour une équipe et ses agents IA</h1>
<p>Une mémoire de projet, c’est un second cerveau partagé par une équipe autour d’un projet, lu aussi par ses agents IA. Reliées entre elles, ces mémoires sont des morceaux de mémoire d’entreprise. J’ai commencé la première en février 2026, et j’en ai une sur chacun de mes projets.</p>
<h2>Ce qu’il y a dedans</h2>
<p>Des fichiers texte et des pages HTML, dans un dépôt git. Je veux voir tout ce que l’IA garde en mémoire, sans fichier caché.</p>
<p>J’y mets ce que j’entends en réunion et ce qui passe sur Slack, dès que ça concerne le projet. Quand un client pose une question, je n’ai pas à tout réexpliquer à l’IA.</p>
<h2>Je garde le fichier d’origine</h2>
<p>L’analyse que l’IA tire d’un document prend des raccourcis, et elle peut devenir fausse plus tard. Je garde donc aussi le document. Quand un nouveau modèle sort, je lui fais refaire les analyses. À la table ronde du Commit, à Aix-en-Provence, ${at(891, 'on n’était pas d’accord là-dessus')} : les deux autres intervenants gardent le résultat et laissent partir le document.</p>
<h2>Le rangement</h2>
<p>Une IA dont le contexte est trop chargé devient plus bête. Tout est rangé pour qu’elle aille chercher seulement ce qu’il lui faut. Une fois par mois, je lance ${at(1066, 'une commande que j’ai appelée Dream')} : elle liste ce qui est vieux et me demande quoi archiver.</p>
<h2>Second cerveau ou mémoire d’entreprise</h2>
<p>J’ai aussi un second cerveau personnel, depuis début 2026, et je sépare bien les deux. Celui d’un projet est fait pour que tout le monde puisse s’en servir et l’améliorer. Ce qui est confidentiel reste à part, avec ses propres accès.</p>
<p>Ces derniers mois, j’ai aidé plusieurs personnes à s’y mettre, pour elles-mêmes ou avec leur équipe.</p>
<h2>Par où commencer</h2>
<p>Je commencerais par ${at(1746, 'couper la mémoire automatique de Claude')}. Il y note des choses qu’il suppose, on ne les voit pas, et ça s’éloigne peu à peu de la réalité.</p>
<p>Voir aussi : <a href="${root}equipes-tech.html">les agents de code dans une équipe</a>.</p>
${mail}`,
  },
  en: {
    title: 'Company memory for AI agents | Swann Le Vigouroux',
    description: 'One knowledge base per project, read by the team and by its AI agents: what I put in it, how I keep it tidy, where to start.',
    body: root => `
<h1>Company memory, for a team and its AI agents</h1>
<p>A project memory is a second brain shared by a team around one project, and read by its AI agents too. Linked together, these memories are pieces of a company memory. I started the first one in February 2026, and I have one on each of my projects.</p>
<h2>What goes in it</h2>
<p>Text files and HTML pages, in a git repository. I want to see everything the AI keeps in memory, with no hidden files.</p>
<p>I put in what I hear in meetings and what goes through Slack, as soon as it concerns the project. When a client asks a question, I don’t have to explain everything to the AI again.</p>
<h2>I keep the original file</h2>
<p>The analysis an AI draws from a document takes shortcuts, and it can become wrong later. So I keep the document too. When a new model comes out, I have it redo the analyses. At the Commit panel in Aix-en-Provence, ${at(891, 'we disagreed on this', 'en')}: the other two speakers keep the result and let the document go.</p>
<h2>Keeping it tidy</h2>
<p>An AI with too much in its context gets dumber. Everything is filed so that it fetches only what it needs. Once a month I run ${at(1066, 'a command I named Dream', 'en')}: it lists what is old and asks me what to archive.</p>
<h2>Second brain or company memory</h2>
<p>I have also had a personal second brain since early 2026, and I keep the two well apart. A project’s memory is made for everyone to use and improve. Confidential content is kept apart, with its own access rights.</p>
<p>In recent months, I have helped several people get started, for themselves or with their team.</p>
<h2>Where to start</h2>
<p>I would start by ${at(1746, 'turning off Claude’s automatic memory', 'en')}. It writes down things it assumes, you don’t see them, and it slowly drifts away from reality.</p>
<p>The video is in French. See also: <a href="${root}en/equipes-tech.html">coding agents in a team</a>.</p>
${mail}`,
  },
};

export const tech = {
  fr: {
    title: 'Agents de code IA dans une équipe de développement | Swann Le Vigouroux',
    description: 'Comment je travaille avec des agents de code sur des projets d’équipe : qui fait quoi, qui relit, ce que les agents savent du projet.',
    body: root => `
<h1>Des agents de code dans une équipe de développement</h1>
<p>Je travaille tous les jours avec des agents de code, sur des projets d’équipe : des agents écrivent, relisent et testent.</p>
<h2>Comment j’y suis venu</h2>
<p>En 2025 j’étais CTO de Comet. En 2026 je suis revenu au développement, ${at(316, 'sur un projet qui partait de zéro')}, pour voir jusqu’où on peut aller avec l’IA. J’ai écrit avec des agents l’app mobile, le web et l’architecture.</p>
<h2>Qui fait quoi</h2>
<p>L’agent qui écrit le code n’est pas celui qui le relit. Un autre s’occupe de l’architecture, et il y en a un dont le travail est de casser ce que les autres ont fait. Avec les specs et la mémoire de projet, ça forme une software factory. Je suis responsable du résultat, donc je demande à l’IA de ${at(703, 'm’expliquer comment elle y arrive')}.</p>
<h2>Ce que les agents savent du projet</h2>
<p>Ils lisent la même base de connaissances que l’équipe. C’est ce que j’appelle la <a href="${root}memoire-entreprise.html">mémoire de projet</a>.</p>
<h2>Avec une équipe</h2>
<p>Sur mes projets de 2026, designers et produit font eux-mêmes des designs et des prototypes, avec le vrai design system en code. Les specs sont dans le dépôt de code, et tout le monde lit la même version.</p>
<p>Je fais adopter l’IA à chaque personne, en tirant le fil de ses besoins. Souvent, les gens n’ont pas conscience de tout ce qu’on peut faire avec, et ils se mettent des limites qui n’existent plus. On commence par une mémoire qu’ils gèrent eux-mêmes. Des personnes du produit sont passées comme ça de ChatGPT ou Claude à Claude Code.</p>
<p>J’ai été engineering manager pendant trois ans, avec une équipe de 12 personnes au maximum, dont 4 en data.</p>
${mail}`,
  },
  en: {
    title: 'AI coding agents in a development team | Swann Le Vigouroux',
    description: 'How I work with coding agents on team projects: who does what, who reviews, and what the agents know about the project.',
    body: root => `
<h1>Coding agents in a development team</h1>
<p>I work with coding agents every day, on team projects: agents write, review and test.</p>
<h2>How I got there</h2>
<p>In 2025 I was CTO of Comet. In 2026 I went back to development, ${at(316, 'on a project starting from scratch', 'en')}, to see how far AI could go. I wrote the mobile app, the web app and the architecture with agents.</p>
<h2>Who does what</h2>
<p>The agent that writes the code is not the one that reviews it. Another looks after the architecture, and one has the job of breaking what the others made. Together with the specs and the project memory, that makes a software factory. I’m responsible for the result, so I ask the AI to ${at(703, 'explain how it got there', 'en')}.</p>
<h2>What the agents know about the project</h2>
<p>They read the same knowledge base as the team. That’s what I call <a href="${root}en/memoire-entreprise.html">project memory</a>.</p>
<h2>With a team</h2>
<p>On my 2026 projects, designers and product people make their own designs and prototypes, with the real design system in code. The specs live in the code repository, and everyone reads the same version.</p>
<p>I help each person adopt AI, starting from what they need. Often people don’t realise how much it can do, and they set themselves limits that no longer exist. We start with a memory they manage themselves. That is how people in product roles moved from ChatGPT or Claude to Claude Code.</p>
<p>I was an engineering manager for three years, with a team of up to 12 people, 4 of them in data.</p>
<p>The video is in French.</p>
${mail}`,
  },
};

export const owners = {
  fr: {
    title: 'CTO à temps partagé, à distance | Swann Le Vigouroux',
    description: 'Ce que fait un CTO à temps partagé dans une entreprise sans directeur technique, et ce que j’ai fait comme CTO.',
    body: root => `
<h1>Un CTO à temps partagé</h1>
<p>Un CTO à temps partagé prend les décisions techniques d’une entreprise qui n’a pas de directeur technique. Il n’est pas là tous les jours, donc ce qu’il sait doit être écrit.</p>
<h2>Ce que j’écris</h2>
<p>Les décisions, ce qui se dit en réunion, les documents d’origine. Tout va dans une <a href="${root}memoire-entreprise.html">mémoire d’entreprise</a>, que l’équipe et ses agents IA peuvent lire quand je ne suis pas là.</p>
<h2>Construire ou acheter</h2>
<p>J’ai été CTO de Comet en 2025, à plein temps. Comet met en relation des freelances et des entreprises. On a construit nous-mêmes le moteur de matching, avec de l’IA générative. Les fonctions courantes de l’ancien système, on les a passées sur des outils SaaS.</p>
<p>Pour les clients grands comptes, on a passé l’évaluation de sécurité CyberVadis.</p>
<p>Avant Comet, j’ai travaillé pour CMA CGM, une agence à Toronto et la télévision. Je travaille en français et en anglais.</p>
${mail}`,
  },
  en: {
    title: 'Fractional CTO, fully remote | Swann Le Vigouroux',
    description: 'What a fractional CTO does in a company that has no technical director, and what I did as a CTO.',
    body: root => `
<h1>A fractional CTO</h1>
<p>A fractional CTO makes the technical decisions of a company that has no technical director. They aren’t there every day, so what they know has to be written down.</p>
<h2>What I write down</h2>
<p>The decisions, what is said in meetings, the original documents. It all goes into a <a href="${root}en/memoire-entreprise.html">company memory</a>, which the team and its AI agents can read when I’m not there.</p>
<h2>Build or buy</h2>
<p>I was CTO of Comet in 2025, full time. Comet connects freelancers and companies. We built the matching engine ourselves, with generative AI. The common features of the legacy system, we moved to SaaS tools.</p>
<p>For enterprise clients, we went through the CyberVadis security assessment.</p>
<p>Before Comet, I worked for CMA CGM, an agency in Toronto and in television. I work in French and in English.</p>
${mail}`,
  },
};
