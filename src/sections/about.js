/* ============================================================
   src/sections/about.js
   Experience page: education, skills and other highlights (#about).
============================================================ */

/* global RESUME_DATA */

(function renderAbout() {
  const section = document.getElementById('about');
  if (!section) return;

  const { education, skills, highlights } = RESUME_DATA;

  section.innerHTML = `
    <section class="section section--tint" aria-labelledby="edu-title">
      <div class="wrap two-col">
        <h2 class="section-title" id="edu-title">Education</h2>
        <div class="edu" id="${education.id}">
          <p class="edu-school">${education.school}</p>
          <p>${education.degree}, ${education.period.toLowerCase()}</p>
          <p class="muted">${education.summary}</p>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="skills-title">
      <div class="wrap two-col">
        <h2 class="section-title" id="skills-title">Tools I work with</h2>
        <div class="table-scroll">
          <table class="skills"><tbody>
            ${skills.map((s) => `<tr><th scope="row">${s.category}</th><td>${s.tags.join(', ')}</td></tr>`).join('')}
          </tbody></table>
        </div>
      </div>
    </section>

    <section class="section section--flush" aria-labelledby="also-title">
      <div class="wrap two-col">
        <h2 class="section-title" id="also-title">Also</h2>
        <ul class="notes">
          ${highlights.map((h) => `<li><p class="note-title">${h.title}</p><p>${h.desc}</p></li>`).join('')}
        </ul>
      </div>
    </section>`;
})();