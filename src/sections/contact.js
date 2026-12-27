/* ============================================================
   src/sections/contact.js
   Home page:    contact section with copy-email and a Formspree
                 form with inline, accessible validation (#contact)
   Inner pages:  "Hiring for 2027?" closing banner (#cta)
============================================================ */

/* global RESUME_DATA, ICONS, UI */

(function renderCta() {
  const cta = document.getElementById('cta');
  if (cta) cta.outerHTML = UI.ctaBand();
})();

(function renderContact() {
  const section = document.getElementById('contact');
  if (!section) return;

  const FORM_ENDPOINT = 'https://formspree.io/f/mpqyooee';
  const { contact, personal } = RESUME_DATA;

  const field = (id, label, type, extra = '') => `
    <div class="field">
      <label for="cf-${id}">${label}</label>
      ${
        type === 'textarea'
          ? `<textarea id="cf-${id}" name="${id}" rows="5" required aria-describedby="cf-${id}-err" ${extra}></textarea>`
          : `<input id="cf-${id}" name="${id}" type="${type}" required aria-describedby="cf-${id}-err" ${extra} />`
      }
      <p class="field-error" id="cf-${id}-err"></p>
    </div>`;

  section.innerHTML = `
    <div class="wrap contact-cols">
      <div class="contact-direct">
        <h2 class="contact-title" id="contact-title">${contact.heading}</h2>
        <p class="contact-sub">${contact.subtext}</p>
        <div class="email-row">
          <a href="mailto:${personal.email}" class="email-link">${personal.email}</a>
          <button type="button" class="icon-btn copy-btn" id="copy-email" aria-label="Copy email address">${ICONS.copy}</button>
          <span class="copy-status" id="copy-status" role="status"></span>
        </div>
        <ul class="contact-links">
          ${contact.links.map((l) => `<li>${UI.extLink(l.url, l.label)} <span class="muted">${l.value}</span></li>`).join('')}
        </ul>
      </div>

      <form class="contact-form" id="contact-form" novalidate>
        <p class="form-intro">Or send a message here. It lands in the same inbox.</p>
        ${field('name', 'Name', 'text', 'autocomplete="name"')}
        ${field('email', 'Email', 'email', 'autocomplete="email"')}
        ${field('message', 'Message', 'textarea')}
        <button type="submit" class="btn btn--solid" id="form-submit">Send message</button>
        <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>`;

  /* Copy email */
  const copyBtn = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      copyBtn.innerHTML = ICONS.check;
      copyStatus.textContent = 'Copied';
    } catch {
      copyStatus.textContent = 'Copy failed. Select the address instead.';
    }
    setTimeout(() => {
      copyBtn.innerHTML = ICONS.copy;
      copyStatus.textContent = '';
    }, 2000);
  });

  /* Form */
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('form-submit');
  const status = document.getElementById('form-status');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const rules = {
    name: (v) => (v ? '' : 'Enter your name.'),
    email: (v) =>
      !v
        ? 'Enter your email so I can reply.'
        : emailRe.test(v)
          ? ''
          : 'Enter an email like name@company.com.',
    message: (v) => (v ? '' : 'Write a short message.'),
  };

  function check(name) {
    const input = form.elements[name];
    const msg = rules[name](input.value.trim());
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    document.getElementById(`cf-${name}-err`).textContent = msg;
    return !msg;
  }

  Object.keys(rules).forEach((name) => {
    const el = form.elements[name];
    el.addEventListener('blur', () => el.value && check(name));
    el.addEventListener(
      'input',
      () => el.getAttribute('aria-invalid') === 'true' && check(name)
    );
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const names = Object.keys(rules);
    const ok = names.map(check);
    if (ok.includes(false)) {
      form.elements[names[ok.indexOf(false)]].focus();
      return;
    }
    const name = form.elements.name.value.trim();
    btn.disabled = true;
    btn.textContent = 'Sending…';
    status.className = 'form-status';
    status.textContent = '';
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email: form.elements.email.value.trim(),
          subject: `Portfolio message from ${name}`,
          message: form.elements.message.value.trim(),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.className = 'form-status is-ok';
      status.textContent = 'Message sent. I’ll reply to the email you gave.';
    } catch {
      status.className = 'form-status is-err';
      status.innerHTML = `The message didn’t send. Email me directly at <a href="mailto:${personal.email}">${personal.email}</a>.`;
    } finally {
      btn.disabled = false;
      btn.textContent = 'Send message';
    }
  });
})();