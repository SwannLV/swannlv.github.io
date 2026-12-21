// Résultats des contrôles, affichés dans la note (à remettre à jour après chaque passage).
const R = { PAGES: 16, LINKS: 33, FILES: 42 };
const YT = 'https://www.youtube.com/watch?v=6n2mw5JkKuE';

export const ui = {
  fr: {
    skip: 'Aller au contenu', nav: 'Navigation', work: 'À voir et à lire', other: 'English', pdf: 'CV en PDF',
    play: 'Versions ludiques', otherNotes: 'Autres notes',
    origin: 'Texte d’abord publié sur <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>, repris ici sans changement.',
    excerpt: 'Extrait d’un texte publié sur <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>.',
  },
  en: {
    skip: 'Skip to content', nav: 'Navigation', work: 'Watch and read', other: 'Français', pdf: 'CV as PDF',
    play: 'Playful versions', otherNotes: 'Other notes',
    origin: 'First published in French on <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>. This is a translation.',
    excerpt: 'Extract from a text published in French on <a href="https://www.linkedin.com/in/swannlv">LinkedIn</a>, translated.',
  },
};

export const notes = [
  {
    slug: 'la-memoire-d-un-projet', date: '2026-12-21', original: true,
    fr: {
      title: 'Comment je range la mémoire d’un projet', date: '21 décembre 2026',
      description: 'Des fichiers texte, git, et une commande que j’appelle Dream. La version écrite de ma table ronde au Commit.',
      html: `<p>J’en ai parlé au Commit en octobre, <a href="${YT}">la vidéo est ici</a>. Voici l’essentiel par écrit, pour ceux qui n’ont pas 32 minutes.</p>
<p>Je suis parti du LLM Wiki d’Andrej Karpathy. C’est un petit texte qu’il invite à reprendre à sa sauce, un peu comme une bouture qu’on replante chez soi. Le mien a changé de mois en mois avec l’usage.</p>
<p>Tout est dans des fichiers markdown et HTML, dans un repo git. Quand quelqu’un me donne une information sur le projet, en réunion ou sur Slack, je la passe à l’IA et elle l’enregistre. Le jour où un client pose une question, je n’ai pas à tout réexpliquer.</p>
<p>J’ai coupé la mémoire automatique de Claude. Elle note des choses pendant qu’on discute, parfois des suppositions, et on ne les voit pas passer. Au bout d’un moment ça s’éloigne de la réalité.</p>
<p>Je garde aussi les fichiers d’origine, les PDF par exemple. L’analyse qu’on en tire un jour prend des raccourcis, et elle peut être périmée trois mois après. Quand un nouveau modèle sort, je repasse mes projets avec lui en repartant des originaux.</p>
<p>Il ne faut pas tout charger d’un coup. Une IA avec un contexte trop plein devient plus bête, comme nous après trop de réunions. La mienne sait où sont rangées les choses et va chercher ce qu’il lui faut selon la question. J’ai un fichier « hot » avec les sujets du moment, qui me sert de to-do list.</p>
<p>Environ une fois par mois je lance une commande que j’ai appelée Dream, parce que c’est la nuit qu’on range ses souvenirs. Elle fait la liste de ce qui est vieux ou mal classé et me demande quoi en faire.</p>
<p>Paul Chevalier, qui était à la table ronde, a soulevé un vrai problème : un dossier de markdown se copie en cinq secondes. Sur un projet où tout le monde a déjà les mêmes accès, je vis avec. Pour la mémoire de toute une entreprise il faut gérer les droits, et mon système ne le fait pas.</p>
<p>Si vous voulez essayer, commencez avec un dossier et trois fichiers. Ça se remodèle très bien après.</p>`,
    },
    en: {
      title: 'How I organise a project’s memory', date: '21 December 2026',
      description: 'Text files, git, and a command I call Dream. The written version of my panel at Commit.',
      html: `<p>I talked about this at Commit in October, <a href="${YT}">the video is here</a> (in French). This is the short written version, for those who don’t have 32 minutes.</p>
<p>I started from Andrej Karpathy’s LLM Wiki. It’s a short text he invites people to adapt, a bit like a cutting you replant at home. Mine has changed month after month as I used it.</p>
<p>Everything is in markdown and HTML files, in a git repo. When someone gives me a piece of information about the project, in a meeting or on Slack, I pass it to the AI and it records it. The day a client asks a question, I don’t have to explain everything again.</p>
<p>I turned off Claude’s automatic memory. It writes things down while you talk, sometimes guesses, and you don’t see them go by. After a while it drifts away from reality.</p>
<p>I also keep the original files, PDFs for example. The analysis you get from them one day takes shortcuts, and it can be out of date three months later. When a new model comes out, I go over my projects again with it, starting from the originals.</p>
<p>You shouldn’t load everything at once. An AI with an overfull context gets dumber, like us after too many meetings. Mine knows where things are stored and fetches what it needs for the question. I have a “hot” file with the current topics, which I use as a to-do list.</p>
<p>About once a month I run a command I named Dream, because we sort our memories at night. It lists what is old or misfiled and asks me what to do with it.</p>
<p>Paul Chevalier, who was on the panel, raised a real problem: a folder of markdown can be copied in five seconds. On a project where everyone already has the same access, I live with it. For a whole company’s memory you need to manage permissions, and my system doesn’t.</p>
<p>If you want to try, start with a folder and three files. It’s easy to reshape later.</p>`,
    },
  },
  {
    slug: 'verifier-le-travail-d-un-agent', date: '2026-12-21', original: true,
    fr: {
      title: 'Deux erreurs de Claude en refaisant ce site', date: '21 décembre 2026',
      description: 'Une phrase inventée et un script qui ne lisait aucun fichier.',
      html: `<p>J’ai refait ce site avec Claude Code. J’avais écrit au départ ce que je voulais pouvoir vérifier à la fin, en particulier une source pour chaque chiffre et aucun nom de client confidentiel. Deux erreurs valent la peine d’être racontées.</p>
<p>La première est une phrase. Pour parler du passage de 78 à 12 minutes chez Comet, Claude avait mis en titre « aller plus vite sans changer d’équipe ». Rien dans mes documents ne dit ça. Aucun test ne pouvait le voir, il a fallu reprendre les textes en face des sources.</p>
<p>La deuxième est dans un script de contrôle, qui devait chercher des mots interdits dans les pages. En simplifiant :</p>
<pre><code>P="index.html cv.html"
grep -ci 'tarif' $P</code></pre>
<p>En zsh, <code>$P</code> n’est pas découpé aux espaces. <code>grep</code> cherchait donc un fichier appelé « index.html cv.html », qui n’existe pas. Le script affichait un résultat vide et continuait. On pouvait très bien lire « rien trouvé ». Avec un tableau ça marche :</p>
<pre><code>P=(index.html cv.html)
grep -ci 'tarif' $P</code></pre>
<p>Depuis, les scripts affichent le nombre de fichiers lus et s’arrêtent en erreur s’il est à zéro. Au dernier passage : ${R.PAGES} pages ouvertes dans Chrome, ${R.LINKS} liens internes suivis, ${R.FILES} fichiers fouillés. La liste des noms à chercher n’est évidemment pas dans le repo.</p>
<p>Je n’ai pas chronométré, donc je ne sais pas dire combien de temps j’ai gagné. Le code est <a href="https://github.com/SwannLV/swannlv.github.io/tree/master/_build">sur GitHub</a>.</p>`,
    },
    en: {
      title: 'Two mistakes Claude made rebuilding this site', date: '21 December 2026',
      description: 'A made-up sentence, and a script that read no files.',
      html: `<p>I rebuilt this site with Claude Code. Before starting I wrote down what I wanted to be able to check at the end, mainly a source for every number and no confidential client name. Two mistakes are worth telling.</p>
<p>The first is a sentence. To talk about going from 78 to 12 minutes at Comet, Claude had used the title “going faster with the same team”. Nothing in my documents says that. No test could have seen it, the texts had to be read against the sources.</p>
<p>The second is in a check script that was meant to look for forbidden words in the pages. Simplified:</p>
<pre><code>P="index.html cv.html"
grep -ci 'tarif' $P</code></pre>
<p>In zsh, <code>$P</code> is not split on spaces. So <code>grep</code> was looking for a file called “index.html cv.html”, which doesn’t exist. The script printed an empty result and carried on. You could easily read that as “nothing found”. With an array it works:</p>
<pre><code>P=(index.html cv.html)
grep -ci 'tarif' $P</code></pre>
<p>Since then the scripts print how many files they read and fail if it’s zero. On the last run: ${R.PAGES} pages opened in Chrome, ${R.LINKS} internal links followed, ${R.FILES} files searched. The list of names to look for is obviously not in the repo.</p>
<p>I didn’t time it, so I can’t say how much time I saved. The code is <a href="https://github.com/SwannLV/swannlv.github.io/tree/master/_build">on GitHub</a>.</p>`,
    },
  },
];

const noteList = lang => root => notes.map(n => `<li><a href="${lang === 'en' ? root + 'en/' : root}notes/${n.slug}.html">${n[lang].title}</a><time datetime="${n.date}">${n[lang].date}</time></li>`).join('\n');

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
    description: 'Ancien CTO de Comet. Je peux vous aider à travailler avec l’IA.',
    body: root => `
<section class="intro">
  <img src="${root}assets/swann.jpg" width="224" height="224" alt="Swann Le Vigouroux">
  <h1>Je suis Swann, ancien CTO. Je peux vous aider à travailler avec l’IA.</h1>
  <div class="prose">
    <p>Que vous ayez une <a href="${root}equipes-tech.html">équipe de développement</a> ou <a href="${root}dirigeants.html">pas de CTO du tout</a>.</p>
    <p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>
  </div>
</section>

<section>
  <h2>Parcours</h2>
  <ol class="path">
    <li><span class="when">2026</span><div><h3>Lead technique, freelance</h3><p>Je travaille tous les jours avec des agents IA.</p></div></li>
    <li><span class="when">2018 - 2025</span><div><h3>Comet</h3><p>De développeur à CTO, avec une équipe passée de 8 à 15. Mise en relation de freelances et d’entreprises. Créer un portfolio y prenait 78 minutes, c’est passé à 12 avec l’IA.</p></div></li>
    <li><span class="when">2009 - 2018</span><div><h3>Transport maritime, publicité, télévision</h3><p>CMA CGM, une agence à Toronto, Anyware Video. <a href="${root}cv.html">CV et recommandations</a></p></div></li>
  </ol>
</section>

<section id="travail">
  <h2>À voir et à lire</h2>
  <ul class="notes">
    <li><a href="${YT}&amp;t=304s">Table ronde : un second cerveau n’est pas une mémoire d’entreprise</a><span>vidéo, octobre 2026</span></li>
${noteList('fr')(root)}
  </ul>
</section>`,
  },
  en: {
    title: 'Swann Le Vigouroux, freelance ex-CTO',
    description: 'Former CTO of Comet. I can help you work with AI.',
    body: root => `
<section class="intro">
  <img src="${root}assets/swann.jpg" width="224" height="224" alt="Swann Le Vigouroux">
  <h1>I’m Swann, a former CTO. I can help you work with AI.</h1>
  <div class="prose">
    <p>Whether you have a <a href="${root}en/equipes-tech.html">development team</a> or <a href="${root}en/dirigeants.html">no CTO at all</a>.</p>
    <p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>
  </div>
</section>

<section>
  <h2>Background</h2>
  <ol class="path">
    <li><span class="when">2026</span><div><h3>Tech lead, freelance</h3><p>I work with AI agents every day.</p></div></li>
    <li><span class="when">2018 - 2025</span><div><h3>Comet</h3><p>From developer to CTO, with a team that grew from 8 to 15. A marketplace for freelancers and companies. Building a portfolio took 78 minutes, it went down to 12 with AI.</p></div></li>
    <li><span class="when">2009 - 2018</span><div><h3>Shipping, advertising, television</h3><p>CMA CGM, an agency in Toronto, Anyware Video. <a href="${root}en/cv.html">CV and recommendations</a></p></div></li>
  </ol>
</section>

<section id="travail">
  <h2>Watch and read</h2>
  <ul class="notes">
    <li><a href="${YT}&amp;t=304s">Panel: a second brain is not a company memory</a><span>video in French, October 2026</span></li>
${noteList('en')(root)}
  </ul>
</section>`,
  },
};

const job = (when, title, where, items) => `<li><span class="when">${when}</span><div><h3>${title}</h3><p class="where">${where}</p>${items.length ? `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}</div></li>`;

export const cv = {
  fr: {
    title: 'CV de Swann Le Vigouroux, ex-CTO',
    description: 'Parcours complet : Comet, CMA CGM, Toronto, télévision. 17 ans de développement et de direction technique.',
    body: root => `
<h1>Swann Le Vigouroux</h1>
<p class="lede">Ancien CTO. Je peux vous aider à travailler avec l’IA. 17 ans de développement. Aix-en-Provence et à distance. Français, anglais (3 ans à Toronto).</p>
<p class="contact"><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a> <a href="https://www.linkedin.com/in/swannlv">linkedin.com/in/swannlv</a> <a href="https://swannlv.github.io/">swannlv.github.io</a> <a class="screen" href="${root}swann-le-vigouroux.pdf">Télécharger en PDF</a></p>
<h2>Expérience</h2>
<ol class="path">
${job('Depuis 01/2026', 'Freelance, lead technique', 'À distance', ['Développement avec des agents de code, des tests et une relecture humaine avant le merge.'])}
${job('01/2025 - 12/2025', 'Comet, CTO', 'Plateforme de mise en relation de freelances, Paris et à distance', ['Direction de 9 ingénieurs : 7 développeurs, 1 data engineer, 1 QA.', 'Moteur de matching avec IA générative : portfolio construit en 12 minutes au lieu de 78, candidats trouvés en 5 minutes au lieu d’une heure.', 'Passage des fonctions courantes de l’ancien système à des outils SaaS.', 'Évaluation de sécurité CyberVadis pour les clients grands comptes.'])}
${job('02/2022 - 01/2025', 'Comet, engineering manager', '', ['Équipe passée de 8 à 15 ingénieurs, répartis en équipes produit.', 'Du composant React à l’architecture serverless AWS.', 'Synchronisation entre Notion et GitLab, pour que l’équipe produit avance sans attendre les développeurs.'])}
${job('11/2018 - 02/2022', 'Comet, développeur puis team lead', '', ['Équipe de 5 ingénieurs.', 'Refonte complète de la plateforme en TypeScript, Node.js, React et AWS serverless.'])}
${job('02/2016 - 10/2018', 'CMA CGM, lead développeur', 'Transport maritime, Marseille', ['Projet BOSS : lead de 5 développeurs, arrivée de Vue.js et de Git.', 'Plateforme mondiale de réservation.', 'Moteur C++ de calcul des routes maritimes.'])}
${job('06/2015 - 07/2016', 'Freelance, développeur web', 'Toronto', ['Application mobile de courses avec calcul de parcours en magasin.', 'Réseau social pour sportifs.'])}
${job('10/2012 - 06/2015', 'Union Advertising, lead web puis creative technologist', 'Agence créative, Toronto', ['Lead technique de shoppersdrugmart.ca, portail d’une grande chaîne de pharmacies canadienne, avec 3 développeurs.', 'Installations interactives : WebGL, Three.js, Arduino, laser.'])}
${job('10/2009 - 07/2012', 'Anyware Video, ingénieur logiciel', 'Télévision, Marseille', ['Moteur graphique et incrustation vidéo en direct, en C++ et .Net.', 'Installation chez TF1, AB Productions, LCP et Gameone.'])}
</ol>
<h2>Outils</h2>
<p>TypeScript, React, Vue.js, Flutter, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker, Claude Code.</p>
<h2>Formation</h2>
<p>Master d’informatique, Aix-Marseille Université, 2009. Professional Scrum Master I, Scrum.org, 2017.</p>
<div class="screen">
<h2>Recommandations</h2>
<figure class="lead"><blockquote><p>C’est un ingénieur logiciel compétent, surtout sur les technologies web, avec une forte capacité à diriger. C’est quelqu’un d’innovant, qui améliore nos projets en continu et fait grandir toute son équipe.</p></blockquote><figcaption>Nicolas Benhamou, <span>Solutions Architect @ Anthropic</span></figcaption></figure>
<div class="recos">
${recos.map(([n, r], i) => recoItem(recosFr[i], n, r)).join('\n')}
</div>
<p class="small">Traduit de l’anglais. <a href="${root}en/cv.html#recommendations">Lire les textes affichés en anglais</a></p>
</div>`,
  },
  en: {
    title: 'Swann Le Vigouroux’s CV, ex-CTO',
    description: 'Full background: Comet, CMA CGM, Toronto, television. 17 years of development and technical leadership.',
    body: root => `
<h1>Swann Le Vigouroux</h1>
<p class="lede">Former CTO. I can help you work with AI. 17 years of development. Aix-en-Provence and remote. French, English (3 years in Toronto).</p>
<p class="contact"><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a> <a href="https://www.linkedin.com/in/swannlv">linkedin.com/in/swannlv</a> <a href="https://swannlv.github.io/en/">swannlv.github.io</a> <a class="screen" href="${root}swann-le-vigouroux-en.pdf">Download as PDF</a></p>
<h2>Experience</h2>
<ol class="path">
${job('Since 01/2026', 'Freelance, tech lead', 'Remote', ['Development with coding agents, tests, and human review before merging.'])}
${job('01/2025 - 12/2025', 'Comet, CTO', 'Freelancer marketplace, Paris and remote', ['Led 9 engineers: 7 developers, 1 data engineer, 1 QA.', 'Matching engine with generative AI: a portfolio built in 12 minutes instead of 78, candidates found in 5 minutes instead of an hour.', 'Moved common features from the legacy system to SaaS tools.', 'CyberVadis security assessment for enterprise clients.'])}
${job('02/2022 - 01/2025', 'Comet, engineering manager', '', ['Team grew from 8 to 15 engineers, organised in product squads.', 'From React components to AWS serverless architecture.', 'Two-way sync between Notion and GitLab, so the product team could move without waiting for developers.'])}
${job('11/2018 - 02/2022', 'Comet, developer then team lead', '', ['Team of 5 engineers.', 'Full rebuild of the platform with TypeScript, Node.js, React and AWS serverless.'])}
${job('02/2016 - 10/2018', 'CMA CGM, lead developer', 'Shipping, Marseille', ['Project BOSS: lead of 5 developers, introduced Vue.js and Git.', 'Global booking platform.', 'C++ engine that computes shipping routes.'])}
${job('06/2015 - 07/2016', 'Freelance web developer', 'Toronto', ['Mobile shopping app with in-store route finding.', 'Social network for athletes.'])}
${job('10/2012 - 06/2015', 'Union Advertising, lead web developer then creative technologist', 'Creative agency, Toronto', ['Technical lead of shoppersdrugmart.ca, the portal of a major Canadian pharmacy chain, with 3 developers.', 'Interactive installations: WebGL, Three.js, Arduino, laser.'])}
${job('10/2009 - 07/2012', 'Anyware Video, software engineer', 'Television, Marseille', ['Live graphics engine and video overlay in C++ and .Net.', 'On-site deployments at TF1, AB Productions, LCP and Gameone.'])}
</ol>
<h2>Tools</h2>
<p>TypeScript, React, Vue.js, Flutter, Node.js, GraphQL, PostgreSQL, AWS serverless, Terraform, Azure, Docker, Claude Code.</p>
<h2>Education</h2>
<p>Master’s degree in Computer Science, Aix-Marseille University, 2009. Professional Scrum Master I, Scrum.org, 2017.</p>
<div class="screen">
<h2 id="recommendations">Recommendations</h2>
<figure class="lead"><blockquote><p>He is a skilled software engineer, especially with web technologies, with a strong leading capacity. As an innovative person, Swann continuously improves our projects and makes his whole team grow.</p></blockquote><figcaption>Nicolas Benhamou, <span>Solutions Architect @ Anthropic</span></figcaption></figure>
<div class="recos">
${recos.map(([n, r, q]) => recoItem(q, n, r)).join('\n')}
</div>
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
<p>J’ai été CTO de Comet. Aujourd’hui je suis lead technique en freelance, et je travaille tous les jours avec des agents. Un humain relit toujours avant de merger. <a href="${root}notes/la-memoire-d-un-projet.html">Comment je range tout ça</a>.</p>
<p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>`,
  },
  en: {
    title: 'AI agents in a development team',
    description: 'How I work with a team of developers that already has AI tools.',
    body: root => `
<h1>You have a development team</h1>
<p>The AI licences are paid for, some people use them a lot, others not at all. I can help you make something of it.</p>
<p>We look at where the work gets stuck, then get to it with the team on a real project.</p>
<p>I was CTO of Comet. Today I’m a freelance tech lead, and I work with agents every day. A human always reviews before merging. <a href="${root}en/notes/la-memoire-d-un-projet.html">How I organise all that</a>.</p>
<p><a href="mailto:swann.lvgx@gmail.com">swann.lvgx@gmail.com</a></p>`,
  },
};
