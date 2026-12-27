/* ============================================================
   src/sections/hero.js
   Home page: who I am (#home) and results at a glance (#proof).
============================================================ */

/* global RESUME_DATA, ICONS */

(function renderHero() {
  const { personal, home } = RESUME_DATA;

  const hero = document.getElementById('home');
  if (hero) {
    hero.innerHTML = `
      <div class="wrap home-hero-grid">
        <div class="home-hero-text">
          <p class="hello">Hi, I’m ${personal.firstName}.</p>
          <h1 class="home-headline" id="hero-title">${home.headline}</h1>
          <p class="home-intro">${home.intro}</p>
          <div class="hero-cta">
            <a href="projects.html" class="btn btn--solid">See my projects</a>
            <a href="${personal.resume}" class="btn" download>${ICONS.download} Download résumé</a>
          </div>
          ${personal.available ? `<p class="status"><span class="status-dot" aria-hidden="true"></span>${personal.availability}</p>` : ''}
        </div>

        <figure class="portrait">
          <div class="portrait-frame">
            <img src="${personal.photo}" alt="${personal.name}" width="480" height="476" onerror="this.remove()" />
          </div>
          <figcaption class="portrait-card">
            <span class="portrait-card-k">Studying</span>
            ${personal.degree}, ${personal.university}
            <span class="portrait-card-k">Graduating</span>
            ${personal.graduationYear}
          </figcaption>
        </figure>
      </div>`;
  }

  const proof = document.getElementById('proof');
  if (proof) {
    proof.innerHTML = `
      <ul class="wrap proof-grid">
        ${home.proof.map((p) => `<li><span class="proof-val">${p.value}</span><span class="proof-label">${p.label}</span></li>`).join('')}
      </ul>`;
  }
})();