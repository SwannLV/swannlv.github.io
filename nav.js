(function () {
  const PAGES = [
    { href: 'index.html',             label: 'Pro',      key: 'pro' },
    { href: 'cv-swann-team.html',     label: 'Agents',   key: 'agents' },
    { href: 'cv-swann-terminal.html', label: 'Terminal', key: 'terminal' },
    { href: 'cv-swann-win98.html',    label: 'Win98',    key: 'win98' },
    { href: 'cv-swann-game.html',     label: 'Game',     key: 'game' },
  ];

  const path = location.pathname.split('/').pop() || 'index.html';
  const active = (PAGES.find(p => p.href === path) || PAGES[0]).key;

  const links = PAGES.map(p =>
    `<a href="${p.href}" class="cv-nav-link${p.key === active ? ' active' : ''}">${p.label}</a>`
  ).join('');

  const mailSvg = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m2 7 10 6 10-6"></path></svg>`;

  const navHTML = `
<nav id="cv-nav">
  <button type="button" class="cv-nav-burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
  ${links}
  <a href="https://cal.eu/swannlv/advisory" target="_blank" rel="noopener" class="cv-nav-hire">Book a call</a>
  <button type="button" class="cv-nav-email" title="Copy email address" aria-label="Copy email address">${mailSvg}</button>
  <button class="cv-nav-pdf">PDF</button>
</nav>`;

  const navCSS = `
body { padding-top: 84px; }
@keyframes nav-border-flow {
  0% { border-image-source: linear-gradient(90deg, #ff00ff, #ffd700, #00ffff, #ff00ff); }
  33% { border-image-source: linear-gradient(90deg, #ffd700, #00ffff, #ff00ff, #ffd700); }
  66% { border-image-source: linear-gradient(90deg, #00ffff, #ff00ff, #ffd700, #00ffff); }
  100% { border-image-source: linear-gradient(90deg, #ff00ff, #ffd700, #00ffff, #ff00ff); }
}
@keyframes nav-bg-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes nav-pulse {
  0%, 100% { text-shadow: 0 0 10px rgba(255,215,0,0.6), 0 0 30px rgba(255,215,0,0.3), 0 0 60px rgba(255,215,0,0.1); }
  50% { text-shadow: 0 0 20px rgba(255,215,0,1), 0 0 50px rgba(255,215,0,0.6), 0 0 100px rgba(255,215,0,0.3), 0 0 150px rgba(255,215,0,0.1); }
}
@keyframes nav-shine { 0% { left: -100%; } 100% { left: 200%; } }
@keyframes nav-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes pdf-beacon {
  0%, 100% { box-shadow: 0 0 8px rgba(255,215,0,0.3), 0 0 20px rgba(255,215,0,0.15); }
  25% { box-shadow: 0 0 15px rgba(255,215,0,0.6), 0 0 40px rgba(255,215,0,0.3), 0 0 80px rgba(255,215,0,0.1); }
  50% { box-shadow: 0 0 20px rgba(255,100,0,0.6), 0 0 50px rgba(255,150,0,0.3), 0 0 100px rgba(255,200,0,0.15); }
  75% { box-shadow: 0 0 15px rgba(255,215,0,0.6), 0 0 40px rgba(255,215,0,0.3), 0 0 80px rgba(255,215,0,0.1); }
}
@keyframes link-idle {
  0%, 100% { border-color: rgba(255,255,255,0.08); }
  50% { border-color: rgba(255,215,0,0.15); }
}
@keyframes mail-beacon {
  0%, 100% { box-shadow: 0 0 8px rgba(0,255,255,0.3), 0 0 20px rgba(0,255,255,0.15); }
  50% { box-shadow: 0 0 18px rgba(0,255,255,0.6), 0 0 40px rgba(0,255,255,0.3), 0 0 80px rgba(0,255,255,0.12); }
}
@keyframes hire-rainbow-border {
  0%   { border-color: #ff00ff; box-shadow: 0 0 15px rgba(255,0,255,0.6), 0 0 40px rgba(255,0,255,0.3), 0 0 80px rgba(255,0,255,0.15); }
  25%  { border-color: #00ffff; box-shadow: 0 0 15px rgba(0,255,255,0.6), 0 0 40px rgba(0,255,255,0.3), 0 0 80px rgba(0,255,255,0.15); }
  50%  { border-color: #ffd700; box-shadow: 0 0 15px rgba(255,215,0,0.6), 0 0 40px rgba(255,215,0,0.3), 0 0 80px rgba(255,215,0,0.15); }
  75%  { border-color: #00ff88; box-shadow: 0 0 15px rgba(0,255,136,0.6), 0 0 40px rgba(0,255,136,0.3), 0 0 80px rgba(0,255,136,0.15); }
  100% { border-color: #ff00ff; box-shadow: 0 0 15px rgba(255,0,255,0.6), 0 0 40px rgba(255,0,255,0.3), 0 0 80px rgba(255,0,255,0.15); }
}
@keyframes hire-bg-shift { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
@keyframes hire-text-pulse {
  0%, 100% { text-shadow: 0 0 8px rgba(255,255,255,0.8), 0 0 20px rgba(255,0,255,0.6), 0 0 40px rgba(0,255,255,0.4); }
  50% { text-shadow: 0 0 12px rgba(255,255,255,1), 0 0 30px rgba(255,215,0,0.8), 0 0 60px rgba(0,255,255,0.5); }
}
@keyframes hire-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }

#cv-nav {
  position: fixed; top: 0; left: 0; right: 0; height: 80px;
  background: linear-gradient(135deg, rgba(8,8,30,0.98), rgba(15,5,25,0.98), rgba(8,8,30,0.98));
  background-size: 200% 200%;
  backdrop-filter: blur(24px) saturate(1.5);
  display: flex; align-items: center; justify-content: center; gap: 10px;
  z-index: 9999;
  border-bottom: 3px solid;
  border-image: linear-gradient(90deg, #ff00ff, #ffd700, #00ffff, #ff00ff) 1;
  animation: nav-bg-shift 8s ease-in-out infinite, nav-border-flow 3s linear infinite;
  font-family: 'Press Start 2P', monospace;
  padding: 0 20px;
  max-width: 100vw;
}
#cv-nav::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 4px);
  pointer-events: none; z-index: 1;
}
#cv-nav::after {
  content: ''; position: absolute; top: 0; bottom: 0; width: 60%;
  background: linear-gradient(90deg, transparent, rgba(255,215,0,0.06), rgba(255,255,255,0.08), rgba(255,215,0,0.06), transparent);
  animation: nav-shine 4s ease-in-out infinite;
  pointer-events: none; z-index: 1;
}

.cv-nav-link {
  color: rgba(255,255,255,0.55);
  font-size: 11px;
  text-decoration: none;
  padding: 14px 18px;
  border-radius: 12px;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  white-space: nowrap;
  min-height: 50px;
  display: flex;
  align-items: center;
  text-transform: uppercase;
  cursor: pointer;
  border: 1.5px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);
  position: relative;
  z-index: 2;
  overflow: hidden;
  animation: link-idle 4s ease-in-out infinite;
  letter-spacing: 1px;
}
.cv-nav-link::after {
  content: ''; position: absolute; top: 0; bottom: 0; width: 30px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
  transform: skewX(-15deg); left: -50px;
  transition: left 0.6s ease;
}
.cv-nav-link:hover::after { left: calc(100% + 50px); }
.cv-nav-link:hover {
  color: #fff;
  background: linear-gradient(180deg, rgba(255,215,0,0.2), rgba(255,100,200,0.08));
  text-shadow: 0 0 12px rgba(255,215,0,0.9), 0 0 30px rgba(255,215,0,0.5), 0 0 60px rgba(255,215,0,0.2);
  border-color: rgba(255,215,0,0.5);
  transform: translateY(-4px) scale(1.08);
  box-shadow: 0 6px 25px rgba(255,215,0,0.2), 0 0 40px rgba(255,215,0,0.1), inset 0 1px 0 rgba(255,255,255,0.1);
}
.cv-nav-link:active {
  transform: translateY(0) scale(0.98);
  box-shadow: 0 0 15px rgba(255,215,0,0.3), inset 0 2px 8px rgba(0,0,0,0.3);
  background: rgba(255,215,0,0.25);
  transition: all 0.05s ease;
}
.cv-nav-link.active {
  color: #ffd700;
  background: linear-gradient(180deg, rgba(255,215,0,0.25), rgba(255,150,0,0.1));
  border: 2px solid rgba(255,215,0,0.6);
  box-shadow: 0 0 15px rgba(255,215,0,0.25), 0 0 40px rgba(255,215,0,0.1), 0 0 80px rgba(255,215,0,0.05), inset 0 0 20px rgba(255,215,0,0.08), inset 0 1px 0 rgba(255,255,255,0.15);
  animation: nav-pulse 2.5s ease-in-out infinite, nav-float 3s ease-in-out infinite;
  letter-spacing: 2px;
}
.cv-nav-link.active::before {
  content: ''; position: absolute;
  top: -1px; left: -1px; right: -1px; bottom: -1px;
  border-radius: 12px;
  background: linear-gradient(45deg, rgba(255,215,0,0.3), transparent, rgba(255,215,0,0.3));
  z-index: -1; filter: blur(4px);
}

.cv-nav-email {
  background: linear-gradient(180deg, rgba(0,255,255,0.25), rgba(0,180,255,0.1));
  border: 2px solid rgba(0,255,255,0.55);
  color: #66ffff;
  width: 50px; height: 50px;
  border-radius: 12px;
  cursor: pointer;
  font: inherit;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  animation: mail-beacon 3s ease-in-out infinite;
  position: relative;
  z-index: 2;
  overflow: hidden;
}
.cv-nav-email svg { display: block; transition: transform 0.3s ease; filter: drop-shadow(0 0 6px rgba(0,255,255,0.6)); }
.cv-nav-email::after {
  content: ''; position: absolute; top: 0; bottom: 0; width: 30px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
  transform: skewX(-15deg); left: -50px;
  transition: left 0.5s ease;
}
.cv-nav-email:hover::after { left: calc(100% + 50px); }
.cv-nav-email:hover {
  background: linear-gradient(180deg, rgba(0,255,255,0.45), rgba(0,180,255,0.25));
  color: #fff;
  border-color: #00ffff;
  transform: translateY(-4px) scale(1.1);
  box-shadow: 0 8px 30px rgba(0,255,255,0.4), 0 0 60px rgba(0,255,255,0.2);
}
.cv-nav-email:hover svg { filter: drop-shadow(0 0 10px rgba(255,255,255,0.9)); transform: scale(1.1); }
.cv-nav-email:active { transform: translateY(0) scale(0.95); transition: all 0.05s ease; }

.copy-toast {
  position: fixed;
  background: linear-gradient(180deg, rgba(0,255,136,0.98), rgba(0,200,100,0.98));
  color: #001a0d;
  font-family: 'Press Start 2P', monospace;
  font-size: 9px;
  letter-spacing: 0.5px;
  padding: 10px 14px;
  border-radius: 8px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, -4px);
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 6px 24px rgba(0,255,136,0.5), 0 0 60px rgba(0,255,136,0.3);
  z-index: 99999;
}
.copy-toast.show { opacity: 1; transform: translate(-50%, 0); }

.cv-nav-hire {
  margin-left: auto;
  background: linear-gradient(135deg, rgba(255,0,255,0.35) 0%, rgba(0,255,255,0.25) 33%, rgba(255,215,0,0.3) 66%, rgba(255,0,255,0.35) 100%);
  background-size: 300% 300%;
  border: 2px solid #ff00ff;
  color: #fff;
  height: 50px;
  border-radius: 12px;
  cursor: pointer;
  font-family: 'Press Start 2P', monospace;
  font-size: 11px;
  padding: 0 20px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  text-transform: uppercase;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  animation: hire-rainbow-border 3s linear infinite, hire-bg-shift 4s ease-in-out infinite, hire-text-pulse 2s ease-in-out infinite, hire-float 3.5s ease-in-out infinite;
  position: relative;
  z-index: 2;
  overflow: hidden;
  letter-spacing: 2px;
}
.cv-nav-hire::before {
  content: ''; position: absolute; inset: -2px;
  border-radius: 12px; padding: 2px;
  background: linear-gradient(90deg, #ff00ff, #00ffff, #ffd700, #00ff88, #ff00ff);
  background-size: 200% 100%;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  animation: hire-bg-shift 2s linear infinite;
  pointer-events: none; opacity: 0.9;
}
.cv-nav-hire:hover { transform: translateY(-5px) scale(1.12) rotate(-1deg); filter: brightness(1.25) saturate(1.4); }
.cv-nav-hire:active { transform: translateY(0) scale(0.95); filter: brightness(0.9); transition: all 0.05s ease; }

.cv-nav-pdf {
  margin-left: 0;
  background: linear-gradient(180deg, rgba(255,215,0,0.35), rgba(255,150,0,0.15));
  border: 2px solid rgba(255,215,0,0.7);
  color: #ffd700;
  height: 50px;
  border-radius: 12px;
  cursor: pointer;
  font-family: 'Press Start 2P', monospace;
  font-size: 11px;
  padding: 0 22px;
  flex-shrink: 0;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  text-shadow: 0 0 10px rgba(255,215,0,0.6), 0 0 30px rgba(255,215,0,0.3);
  animation: pdf-beacon 3s ease-in-out infinite;
  position: relative;
  z-index: 2;
  overflow: hidden;
  letter-spacing: 2px;
}
.cv-nav-pdf::after {
  content: ''; position: absolute; top: 0; bottom: 0; width: 40px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transform: skewX(-15deg); left: -60px;
  transition: left 0.5s ease;
}
.cv-nav-pdf:hover::after { left: calc(100% + 60px); }
.cv-nav-pdf:hover {
  background: linear-gradient(180deg, rgba(255,215,0,0.55), rgba(255,150,0,0.3));
  text-shadow: 0 0 20px rgba(255,215,0,1), 0 0 50px rgba(255,215,0,0.6), 0 0 100px rgba(255,200,0,0.3);
  color: #fff;
  border-color: #ffd700;
  transform: translateY(-4px) scale(1.1);
  box-shadow: 0 8px 30px rgba(255,215,0,0.35), 0 0 60px rgba(255,215,0,0.2), 0 0 120px rgba(255,215,0,0.1);
}
.cv-nav-pdf:active { transform: translateY(0) scale(0.95); box-shadow: 0 0 20px rgba(255,215,0,0.4), inset 0 2px 10px rgba(0,0,0,0.3); transition: all 0.05s ease; }

@media print { #cv-nav { display: none !important; } body { padding-top: 0; } }
.cv-nav-burger { display: none; }

@media (max-width: 720px) {
  #cv-nav { height: 60px; padding: 0 10px; gap: 8px; flex-wrap: nowrap; overflow: visible; }
  .cv-nav-burger {
    display: flex; flex-direction: column; justify-content: center; gap: 5px;
    width: 44px; height: 44px;
    background: rgba(255,255,255,0.05);
    border: 2px solid rgba(255,255,255,0.4);
    border-radius: 8px;
    cursor: pointer;
    padding: 0 10px;
    flex-shrink: 0;
    transition: all 0.25s ease;
  }
  .cv-nav-burger span { display: block; height: 2px; background: #fff; border-radius: 2px; transition: transform 0.3s ease, opacity 0.2s ease; }
  .cv-nav-burger[aria-expanded="true"] { background: rgba(255,0,255,0.2); border-color: #ff00ff; }
  .cv-nav-burger[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .cv-nav-burger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
  .cv-nav-burger[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  .cv-nav-link {
    display: none; position: fixed;
    left: 10px; right: 10px;
    background: rgba(10,10,20,0.98);
    border: 2px solid rgba(255,0,255,0.5);
    border-radius: 10px;
    font-size: 10px;
    padding: 14px 18px;
    letter-spacing: 1px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.6);
    backdrop-filter: blur(8px);
  }
  #cv-nav.burger-open .cv-nav-link { display: block; animation: none; z-index: 1; }
  #cv-nav.burger-open .cv-nav-link.active { background: rgba(10,10,20,0.98) linear-gradient(180deg, rgba(255,215,0,0.25), rgba(255,150,0,0.1)); }
  #cv-nav.burger-open .cv-nav-link.active::before { display: none; }
  #cv-nav.burger-open .cv-nav-link:nth-of-type(1) { top: 72px; }
  #cv-nav.burger-open .cv-nav-link:nth-of-type(2) { top: 120px; }
  #cv-nav.burger-open .cv-nav-link:nth-of-type(3) { top: 168px; }
  #cv-nav.burger-open .cv-nav-link:nth-of-type(4) { top: 216px; }
  #cv-nav.burger-open .cv-nav-link:nth-of-type(5) { top: 264px; }
  .cv-nav-email { width: 42px; height: 42px; border-radius: 8px; }
  .cv-nav-email svg { width: 18px; height: 18px; }
  .cv-nav-hire { font-size: 8px; padding: 0 12px; height: 42px; letter-spacing: 1px; border-radius: 8px; gap: 6px; margin-left: auto; }
  .cv-nav-hire::before { border-radius: 8px; }
  .cv-nav-pdf { font-size: 8px; padding: 0 12px; height: 42px; letter-spacing: 1px; border-radius: 8px; }
  body { padding-top: 68px; }
}
`;

  function showCopyToast(btn, message) {
    const rect = btn.getBoundingClientRect();
    const toast = document.createElement('div');
    toast.className = 'copy-toast';
    toast.textContent = message;
    toast.style.left = (rect.left + rect.width / 2) + 'px';
    toast.style.top = (rect.bottom + 12) + 'px';
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }

  function copyEmail(btn) {
    const email = 'swann.lvgx@gmail.com';
    const done = () => showCopyToast(btn, 'Email copied to clipboard ✓');
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); }
      catch (e) { window.location.href = 'mailto:' + email + '?subject=Advisory%20%E2%80%94%20intro'; }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  function mount() {
    const style = document.createElement('style');
    style.textContent = navCSS;
    document.head.appendChild(style);

    const wrapper = document.createElement('div');
    wrapper.innerHTML = navHTML.trim();
    const nav = wrapper.firstChild;
    document.body.insertBefore(nav, document.body.firstChild);

    nav.querySelector('.cv-nav-burger').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const open = nav.classList.toggle('burger-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.querySelector('.cv-nav-email').addEventListener('click', (e) => copyEmail(e.currentTarget));
    nav.querySelector('.cv-nav-pdf').addEventListener('click', () => window.print());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
