/* ============================================================
   src/sections/experience.js
   Home page:        a short career line   (#experience-preview)
   Experience page:  every role in full    (#experience)
============================================================ */

/* global RESUME_DATA, ICONS */

/* Career as a transit line, oldest to newest, ending at an open "next" stop */
function careerLine() {
  const { experience, education } = RESUME_DATA;
  const byId = Object.fromEntries(experience.map((e) => [e.id, e]));
  const stops = [
    { e: byId['cognizant-intern'], year: '2022' },
    { e: byId['cognizant-swe'], year: '2022–24' },
    {
      e: {
        id: education.id,
        company: education.school,
        role: education.degree,
        summary: education.summary,
      },
      year: 'to 2027',
      school: true,
    },
    { e: byId['arboretum'], year: '2026' },
  ].filter((s) => s.e);

  const items = stops
    .map(
      (s) => `
      <li class="stop${s.school ? ' stop--school' : ''}">
        <span class="stop-dot" aria-hidden="true"></span>
        <p class="stop-year">${s.year}</p>
        <h3 class="stop-org"><a href="experience.html#${s.e.id}">${s.e.company.replace(' — ', ', ')}</a></h3>
        <p class="stop-role">${s.e.role.split(' · ')[0]}</p>
        <p class="stop-summary">${s.e.summary}</p>
      </li>`
    )
    .join('');

  return `
    <ol class="career">
      ${items}
      <li class="stop stop--next">
        <span class="stop-dot" aria-hidden="true"></span>
        <p class="stop-year">2027</p>
        <h3 class="stop-org">Your team?</h3>
        <p class="stop-role">Full-time data or software engineer</p>
        <p class="stop-summary"><a class="text-link" href="index.html#contact">Get in touch</a></p>
      </li>
    </ol>`;
}

(function renderExperience() {
  const { experience } = RESUME_DATA;
  const VISIBLE = 3;

  /* ── Home: short version ── */
  const preview = document.getElementById('experience-preview');
  if (preview) {
    preview.innerHTML = `
      <div class="wrap">
        <div class="section-head">
          <h2 class="section-title" id="exp-title">Where I’ve worked</h2>
          <a class="see-all" href="experience.html">Full experience and skills ${ICONS.arrow}</a>
        </div>
        ${careerLine()}
      </div>`;
  }

  /* ── Experience page: full version ── */
  const full = document.getElementById('experience');
  if (!full) return;

  const jobs = experience
    .map((item, i) => {
      const current = /present/i.test(item.period);
      const collapse = item.bullets.length - VISIBLE >= 2;
      const extra = collapse ? item.bullets.length - VISIBLE : 0;
      return `
        <li class="job${current ? ' job--current' : ''}" id="${item.id}">
          <div class="job-meta">
            <p class="job-period">${item.period}</p>
            <p class="job-location">${item.location}</p>
            ${current ? '<p class="job-badge">Current</p>' : ''}
          </div>
          <div class="job-main">
            <h2 class="job-company">${item.company.replace(' — ', ', ')}</h2>
            <p class="job-role">${item.role}</p>
            <p class="job-summary">${item.summary}</p>
            <ul class="job-bullets" id="job-${i}-bullets">
              ${item.bullets.map((b, j) => `<li${collapse && j >= VISIBLE ? ' class="is-extra" hidden' : ''}>${b}</li>`).join('')}
            </ul>
            ${extra ? `<button type="button" class="more-btn" aria-expanded="false" aria-controls="job-${i}-bullets" data-more="Show ${extra} more" data-less="Show less">Show ${extra} more</button>` : ''}
            <p class="job-tech"><span>Built with</span> ${item.tech.join(', ')}</p>
          </div>
        </li>`;
    })
    .join('');

  full.innerHTML = `
    <header class="page-hero">
      <div class="wrap">
        <h1 class="page-title">Experience</h1>
        <p class="page-lead">Two years of production data engineering at Cognizant, then a move to Boston for an MS in Computer Science and hands-on data work at Northeastern.</p>
      </div>
    </header>
    <section class="section" aria-label="Roles">
      <div class="wrap">
        <ol class="timeline">${jobs}</ol>
      </div>
    </section>`;

  full.querySelectorAll('.more-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      document
        .getElementById(btn.getAttribute('aria-controls'))
        .querySelectorAll('.is-extra')
        .forEach((li) => (li.hidden = !open));
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? btn.dataset.less : btn.dataset.more;
    });
  });
})();