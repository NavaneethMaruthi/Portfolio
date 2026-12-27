/* ============================================================
   src/main.js
   Shared by every page. Loads right after data.js, before the
   section scripts, because they use what is defined here:
     1. ICONS and cleanLabel()   small helpers
     2. UI                       shared HTML builders
     3. Header and footer        rendered into #site-header / #site-footer
     4. Behaviour                theme, mobile menu, nav border,
                                 footer year, #anchor jump
   The current page is set with <body data-page="...">.
============================================================ */

/* global RESUME_DATA */
/* exported ICONS, UI, cleanLabel */

/* ── 1. HELPERS ── */
const ICONS = {
  external:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  download:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  copy: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/></svg>',
  arrow:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  check:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
};

/* Strip leading emoji / symbols from labels like "⌥ GitHub" or "🔗 Live" */
function cleanLabel(text) {
  return String(text)
    .replace(/^[^\p{L}\p{N}]+/u, '')
    .trim();
}

/* ── 2. SHARED UI BUILDERS ── */
const UI = {
  /* External link with icon and screen-reader hint */
  extLink(url, label, cls = 'text-link') {
    return `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}${ICONS.external}<span class="sr-only"> (opens in a new tab)</span></a>`;
  },

  /* Closing call to action used on inner pages */
  ctaBand() {
    const { contact, personal } = RESUME_DATA;
    return `
      <section class="cta-band" aria-labelledby="cta-title">
        <div class="wrap cta-inner">
          <div>
            <h2 class="cta-title" id="cta-title">${contact.heading}</h2>
            <p>${contact.subtext}</p>
          </div>
          <div class="cta-actions">
            <a class="btn btn--light" href="mailto:${personal.email}">Email me</a>
            <a class="btn btn--ghost-light" href="${personal.resume}" download>${ICONS.download} Résumé</a>
          </div>
        </div>
      </section>`;
  },
};

/* ── 3. HEADER AND FOOTER ── */
(function renderLayout() {
  const { personal } = RESUME_DATA;
  const page = document.body.dataset.page;

  const links = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'experience.html', label: 'Experience', key: 'experience' },
    { href: 'projects.html', label: 'Projects', key: 'projects' },
    { href: 'index.html#contact', label: 'Contact', key: 'contact' },
  ];
  const isCurrent = (key) =>
    key === page || (key === 'projects' && page === 'project');

  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'nav';
    header.innerHTML = `
      <div class="nav-inner">
        <a href="index.html" class="nav-brand" aria-label="${personal.name}, home">
          <span class="nav-mark" aria-hidden="true">${personal.initials}</span>
          <span class="nav-name">${personal.name}</span>
        </a>
        <nav aria-label="Main">
          <ul class="nav-links" id="nav-links">
            ${links
              .map(
                (l) =>
                  `<li><a href="${l.href}" class="nav-link${isCurrent(l.key) ? ' active' : ''}"${isCurrent(l.key) ? ' aria-current="page"' : ''}>${l.label}</a></li>`
              )
              .join('')}
            <li class="nav-links-resume"><a href="${personal.resume}" class="btn btn--small" download>${ICONS.download} Résumé</a></li>
          </ul>
        </nav>
        <div class="nav-actions">
          <button class="icon-btn" id="theme-toggle" type="button" aria-label="Switch to dark theme">
            <svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>
            <svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          </button>
          <button class="icon-btn nav-toggle" id="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
            <span></span><span></span>
          </button>
        </div>
      </div>`;
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'footer';
    footer.innerHTML = `
      <div class="wrap footer-inner">
        <div>
          <p class="footer-name">${personal.name}</p>
          <p class="muted">${personal.tagline}, ${personal.location}</p>
        </div>
        <ul class="footer-links">
          <li><a href="mailto:${personal.email}">${personal.email}</a></li>
          <li><a href="${personal.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="${personal.github}" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        </ul>
        <p class="footer-copy muted">© <span id="footer-year"></span> ${personal.name}</p>
      </div>`;
  }
})();

/* ── 4. BEHAVIOUR ── */
(function init() {
  const root = document.documentElement;
  const navbar = document.getElementById('site-header');

  /* ── 1. THEME ── */
  const themeBtn = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const currentTheme = () =>
    root.dataset.theme || (prefersDark.matches ? 'dark' : 'light');
  const syncThemeButton = () =>
    themeBtn.setAttribute(
      'aria-label',
      `Switch to ${currentTheme() === 'dark' ? 'light' : 'dark'} theme`
    );

  themeBtn.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
    syncThemeButton();
  });
  prefersDark.addEventListener('change', syncThemeButton);
  syncThemeButton();

  /* ── 2. MOBILE MENU ── */
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-links');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () =>
    setMenu(!menu.classList.contains('open'))
  );
  menu
    .querySelectorAll('a')
    .forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ── 3. NAV BORDER ON SCROLL ── */
  const onScroll = () =>
    navbar.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── 4. FOOTER YEAR ── */
  const year = document.getElementById('footer-year');
  if (year) year.textContent = new Date().getFullYear();

  /* ── 5. #ANCHORS ── content is rendered by the section scripts,
     so jump to the anchor once every script has run */
  document.addEventListener('DOMContentLoaded', () => {
    if (!location.hash) return;
    const target = document.getElementById(
      decodeURIComponent(location.hash.slice(1))
    );
    if (target) target.scrollIntoView();
  });
})();