// Shared sidebar for the Pixelscope Design System single-page doc.
// Usage: <div id="sidebar-root"></div><script src="nav.js"></script>

(function () {
  const SECTIONS = [
    { g: 'Overview', items: [
      { n: '',   t: 'Top',                href: '#' },
    ]},
    { g: 'Framework', items: [
      { n: '01', t: 'Principles',         href: '#principles' },
      { n: '02', t: 'Architecture',       href: '#layers' },
      { n: '03', t: 'Modes',              href: '#modes' },
      { n: '04', t: 'Density',            href: '#density' },
    ]},
    { g: 'Foundations', items: [
      { n: '05', t: 'Color',              href: '#color' },
      { n: '06', t: 'Typography',         href: '#type' },
      { n: '07', t: 'Spacing & Layout',   href: '#layout' },
      { n: '08', t: 'Tokens',             href: '#tokens' },
    ]},
    { g: 'Build', items: [
      { n: '09', t: 'Components',         href: '#components' },
      { n: '10', t: 'Motion',             href: '#motion' },
      { n: '11', t: 'Data Viz',           href: '#dataviz' },
      { n: '12', t: 'Broadcast',          href: '#broadcast' },
    ]},
    { g: 'Operate', items: [
      { n: '13', t: 'Cross-Platform',     href: '#platform' },
      { n: '14', t: 'Handoff',            href: '#handoff' },
      { n: '15', t: 'Governance',         href: '#governance' },
    ]},
  ];

  function render(mount) {
    const here = location.hash || '#';
    const html = `
      <nav class="site-nav">
        <a class="site-nav__brand" href="#">
          <img src="../assets/Logo_Pixelscope_White.png" alt="Pixelscope" data-logo />
          <div>
            <div class="site-nav__brand-text">Pixelscope</div>
            <div class="site-nav__brand-sub">Unified System v2</div>
          </div>
        </a>
        ${SECTIONS.map(g => `
          <div class="site-nav__group">
            <div class="site-nav__label">${g.g}</div>
            ${g.items.map(i => `
              <a class="site-nav__link ${i.href === here ? 'site-nav__link--active' : ''}" href="${i.href}" data-href="${i.href}">
                <span class="site-nav__num">${i.n}</span>
                <span>${i.t}</span>
              </a>
            `).join('')}
          </div>
        `).join('')}
        <div class="site-nav__theme">
          <div class="site-nav__label">Theme</div>
          <div class="theme-toggle" role="tablist">
            <button data-theme-btn="dark"  class="active">Dark</button>
            <button data-theme-btn="light">Light</button>
          </div>
        </div>
      </nav>
    `;
    mount.outerHTML = html;

    // Scrollspy
    const links = Array.from(document.querySelectorAll('.site-nav__link'));
    const ids = links.map(l => l.dataset.href).filter(h => h && h.startsWith('#') && h.length > 1).map(h => h.slice(1));
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);

    function setActive(hash) {
      links.forEach(l => l.classList.toggle('site-nav__link--active', l.dataset.href === hash));
    }

    function onScroll() {
      const y = window.scrollY + 120;
      let active = '#';
      for (const s of sections) {
        if (s.offsetTop <= y) active = '#' + s.id;
      }
      if (window.scrollY < 60) active = '#';
      setActive(active);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Theme
    const applyTheme = (t) => {
      document.documentElement.setAttribute('data-theme', t);
      try { localStorage.setItem('px-theme', t); } catch {}
      document.querySelectorAll('[data-theme-btn]').forEach(b => {
        b.classList.toggle('active', b.dataset.themeBtn === t);
      });
      document.querySelectorAll('[data-logo]').forEach(img => {
        img.src = t === 'light'
          ? '../assets/Logo_Pixelscope.png'
          : '../assets/Logo_Pixelscope_White.png';
      });
    };
    const saved = (() => { try { return localStorage.getItem('px-theme'); } catch { return null; }})();
    applyTheme(saved || 'dark');
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-theme-btn]');
      if (b) applyTheme(b.dataset.themeBtn);
    });
  }

  function init() {
    const mount = document.getElementById('sidebar-root');
    if (mount) render(mount);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
