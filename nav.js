// Barre simple des versions ludiques : retour au site et passage d'une version à l'autre.
(function () {
  const PAGES = [['cv-swann-team.html', 'Agents'], ['cv-swann-terminal.html', 'Terminal'], ['cv-swann-win98.html', 'Win98'], ['cv-swann-game.html', 'Game']];
  const here = location.pathname.split('/').pop();
  const css = `body{padding-top:48px!important}
#cv-nav{position:fixed;inset:0 0 auto;height:48px;z-index:9999;display:flex;align-items:center;gap:20px;padding:0 16px;background:#17211c;font:15px/1 system-ui,sans-serif;overflow-x:auto}
#cv-nav a{color:#e6ebe8;text-decoration:none;white-space:nowrap;padding:8px 0}#cv-nav a:hover{text-decoration:underline}
#cv-nav a[aria-current]{font-weight:700;text-decoration:underline;text-underline-offset:4px}#cv-nav a:first-child{margin-right:auto}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
@media print{#cv-nav{display:none}body{padding-top:0!important}}`;
  function mount() {
    const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
    const nav = document.createElement('nav'); nav.id = 'cv-nav'; nav.setAttribute('aria-label', 'Versions');
    nav.innerHTML = '<a href="index.html">← Swann Le Vigouroux</a>' + PAGES.map(([h, l]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${l}</a>`).join('');
    document.body.prepend(nav);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mount) : mount();
})();
