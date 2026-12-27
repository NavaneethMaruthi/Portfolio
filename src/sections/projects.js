/* ============================================================
   src/sections/projects.js
   Everything about projects:
     GRAPHICS                 card artwork and case-study charts
     projectCard()            the clickable project card
     #projects-preview        home page: project teasers
     #projects                projects page: all projects
     #project                 project.html?id=<id>: one case study
============================================================ */

/* global RESUME_DATA, ICONS, UI, cleanLabel */

/* ── ARTWORK ──
   Inline SVG. Colours come from CSS (--c is the project colour),
   so every graphic follows light and dark mode. */
const GRAPHICS = (() => {
  const svg = (vb, body, label) =>
    `<svg viewBox="${vb}" class="art" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${body}</svg>`;

  /* ── Card covers (400 × 250) ── */
  const covers = {
    mbta: () =>
      svg(
        '0 0 400 250',
        `<path class="a-line a-thick" d="M30 70 H150 C200 70 200 135 250 135" />
         <path class="a-line a-thick" d="M30 200 H150 C200 200 200 135 250 135" />
         <path class="a-line a-thick" d="M250 135 H372" />
         <circle class="a-stop" cx="60" cy="70" r="7" /><circle class="a-stop" cx="140" cy="70" r="7" />
         <circle class="a-stop" cx="60" cy="200" r="7" /><circle class="a-stop" cx="140" cy="200" r="7" />
         <circle class="a-hot" cx="285" cy="135" r="13" />
         <circle class="a-stop" cx="345" cy="135" r="7" />
         <path class="a-ink" d="M285 112 V82" /><rect class="a-tag" x="252" y="50" width="66" height="32" rx="4" />
         <text class="a-tag-text" x="285" y="72" text-anchor="middle">39%</text>`
      ),

    shopfloor: () =>
      svg(
        '0 0 400 250',
        `<g class="a-tile">
           <rect x="34" y="22" width="56" height="34" rx="5"/><rect x="34" y="66" width="56" height="34" rx="5"/>
           <rect x="34" y="110" width="56" height="34" rx="5"/><rect x="34" y="154" width="56" height="34" rx="5"/>
           <rect x="34" y="198" width="56" height="34" rx="5"/>
         </g>
         <circle class="a-ink-f" cx="62" cy="39" r="7" />
         <path class="a-ink" d="M46 83 l6 -6 l6 10 l6 -14 l6 18 l6 -8 l6 4" />
         <path class="a-ink" d="M50 121 h24 M50 127 h24 M50 133 h16" />
         <path class="a-ink" d="M56 164 l-6 7 l6 7 M68 164 l6 7 l-6 7" />
         <path class="a-ink" d="M48 207 h28 v16 h-28 z M56 207 v16 M68 207 v16" />
         <path class="a-line" d="M92 39 C150 39 160 125 214 125 M92 83 C150 83 160 125 214 125 M92 127 H214 M92 171 C150 171 160 125 214 125 M92 215 C150 215 160 125 214 125" />
         <rect class="a-panel" x="214" y="70" width="150" height="100" rx="8" />
         <path class="a-ink" d="M196 182 H382 L370 196 H208 Z" />
         <path class="a-line a-thick" d="M240 120 h20 M270 120 h40 M240 138 h60 M310 138 h28" />
         <path class="a-ink" d="M300 36 c-14 0 -20 -16 -6 -20 c4 -12 24 -12 28 0 c14 2 12 20 -2 20 z M292 12 L334 44" />`
      ),

    cognizant: () =>
      svg(
        '0 0 400 250',
        `<path class="a-line" d="M20 60 C60 60 50 125 84 125 M20 125 H84 M20 190 C60 190 50 125 84 125" />
         <rect class="a-panel" x="84" y="98" width="62" height="54" rx="6" />
         <rect class="a-panel" x="170" y="98" width="62" height="54" rx="6" />
         <rect class="a-panel a-panel--c" x="256" y="98" width="62" height="54" rx="6" />
         <path class="a-ink" d="M146 125 h20 m-6 -6 l6 6 l-6 6 M232 125 h20 m-6 -6 l6 6 l-6 6 M318 125 h14 m-6 -6 l6 6 l-6 6" />
         <path class="a-ink" d="M336 104 v42 c0 8 40 8 40 0 v-42" /><ellipse class="a-ink" cx="356" cy="104" rx="20" ry="7" />
         <path class="a-ink" d="M336 118 c0 8 40 8 40 0 M336 132 c0 8 40 8 40 0" />
         <text class="a-small" x="115" y="174" text-anchor="middle">Confirmed</text>
         <text class="a-small" x="201" y="174" text-anchor="middle">Semantic</text>
         <text class="a-small" x="287" y="174" text-anchor="middle">Provisioning</text>
         <text class="a-small" x="356" y="88" text-anchor="middle">Snowflake</text>`
      ),

    tradeflow: () => {
      const candles = [
        [40, 150, 120],
        [70, 132, 110],
        [100, 140, 112],
        [130, 118, 96],
        [160, 104, 86],
        [190, 110, 92],
        [220, 92, 74],
        [250, 80, 64],
      ]
        .map(
          ([x, a, b], i) =>
            `<path class="a-ink" d="M${x} ${b - 14} V${a + 14}" /><rect class="${i % 3 === 2 ? 'a-candle-down' : 'a-candle'}" x="${x - 8}" y="${b}" width="16" height="${a - b}" />`
        )
        .join('');
      return svg(
        '0 0 400 250',
        `<path class="a-grid" d="M20 60 H380 M20 110 H380 M20 160 H380 M20 210 H380" />
         ${candles}
         <path class="a-line a-dash" d="M20 60 H380" />
         <rect class="a-panel" x="282" y="150" width="92" height="64" rx="8" />
         <circle class="a-ink-f" cx="300" cy="190" r="5" /><circle class="a-ink-f" cx="356" cy="190" r="5" />
         <path class="a-line a-thick" d="M300 190 L346 168" />
         <text class="a-small" x="328" y="234" text-anchor="middle">breaker open</text>`
      );
    },

    bodymap: () =>
      svg(
        '0 0 400 250',
        `<g class="a-body">
           <circle cx="200" cy="36" r="18" />
           <rect x="192" y="52" width="16" height="12" />
           <path d="M178 62 h44 q12 0 12 12 v66 q0 8 -8 8 h-52 q-8 0 -8 -8 v-66 q0 -12 12 -12 z" />
           <rect x="146" y="66" width="16" height="92" rx="8" /><rect x="238" y="66" width="16" height="92" rx="8" />
           <rect x="172" y="152" width="25" height="88" rx="10" /><rect x="203" y="152" width="25" height="88" rx="10" />
         </g>
         <circle class="a-sev a-sev--mid" cx="186" cy="92" r="8" />
         <circle class="a-sev a-sev--high" cx="246" cy="118" r="8" />
         <circle class="a-sev a-sev--low" cx="216" cy="198" r="8" />
         <path class="a-ink" d="M254 118 H300" /><rect class="a-panel" x="300" y="98" width="78" height="44" rx="6" />
         <path class="a-line a-thick" d="M312 114 h40 M312 128 h26" />`
      ),
  };

  /* ── Detail graphics ── */
  function redline(c) {
    const d = c.chart;
    const wide = `
      <svg class="redline redline--wide" viewBox="0 0 760 236" role="img" aria-labelledby="rl-t rl-d">
        <title id="rl-t">Irregular gaps along the northbound Red Line</title>
        <desc id="rl-d">Ashmont branch ${d.ashmont.start[1]} rising to ${d.ashmont.end[1]}; Braintree branch ${d.braintree.start[1]} rising to ${d.braintree.end[1]}; ${d.merge[0]} ${d.merge[1]}; ${d.trunk[0]} ${d.trunk[1]}.</desc>
        <path class="rl-line" d="M20 46 H240 C292 46 288 122 340 122" />
        <path class="rl-line" d="M20 192 H240 C292 192 288 122 340 122" />
        <path class="rl-line" d="M340 122 H730" />
        <path class="rl-arrow" d="M722 114 L734 122 L722 130" />
        <circle class="rl-stop" cx="40" cy="46" r="6" /><circle class="rl-stop" cx="226" cy="46" r="6" />
        <circle class="rl-stop" cx="40" cy="192" r="6" /><circle class="rl-stop" cx="226" cy="192" r="6" />
        <circle class="rl-stop rl-stop--hot" cx="400" cy="122" r="11" />
        <circle class="rl-stop" cx="530" cy="122" r="6" /><circle class="rl-stop" cx="690" cy="122" r="6" />
        <text class="rl-branch" x="20" y="76">Ashmont branch</text>
        <text class="rl-name" x="34" y="26">${d.ashmont.start[0]} <tspan class="rl-val">${d.ashmont.start[1]}</tspan></text>
        <text class="rl-name" x="232" y="76" text-anchor="end">${d.ashmont.end[0]} <tspan class="rl-val">${d.ashmont.end[1]}</tspan></text>
        <text class="rl-branch" x="20" y="170">Braintree branch</text>
        <text class="rl-name" x="34" y="222">${d.braintree.start[0]} <tspan class="rl-val">${d.braintree.start[1]}</tspan></text>
        <text class="rl-name" x="232" y="170" text-anchor="end">${d.braintree.end[0]} <tspan class="rl-val">${d.braintree.end[1]}</tspan></text>
        <text class="rl-hot-val" x="400" y="80" text-anchor="middle">${d.merge[1]}</text>
        <text class="rl-hot-name" x="400" y="160" text-anchor="middle">${d.merge[0]}</text>
        <text class="rl-name" x="610" y="100" text-anchor="middle">${d.trunk[0]} <tspan class="rl-val">${d.trunk[1]}</tspan></text>
        <text class="rl-branch" x="730" y="152" text-anchor="end">Northbound</text>
      </svg>`;
    const tall = `
      <svg class="redline redline--tall" viewBox="0 0 340 470" role="img"
           aria-label="Irregular gaps: ${d.merge[0]} ${d.merge[1]}, branches ${d.ashmont.start[1]} to ${d.braintree.end[1]}, ${d.trunk[0]} ${d.trunk[1]}">
        <path class="rl-line" d="M60 14 V150 C60 205 120 205 170 230" />
        <path class="rl-line" d="M280 14 V150 C280 205 220 205 170 230" />
        <path class="rl-line" d="M170 230 V458" /><path class="rl-arrow" d="M162 450 L170 462 L178 450" />
        <circle class="rl-stop" cx="60" cy="30" r="6" /><circle class="rl-stop" cx="60" cy="136" r="6" />
        <circle class="rl-stop" cx="280" cy="30" r="6" /><circle class="rl-stop" cx="280" cy="136" r="6" />
        <circle class="rl-stop rl-stop--hot" cx="170" cy="282" r="11" />
        <circle class="rl-stop" cx="170" cy="364" r="6" /><circle class="rl-stop" cx="170" cy="430" r="6" />
        <text class="rl-name" x="74" y="28">${d.ashmont.start[0]}</text><text class="rl-val" x="74" y="46">${d.ashmont.start[1]}</text>
        <text class="rl-name" x="74" y="134">${d.ashmont.end[0]}</text><text class="rl-val" x="74" y="152">${d.ashmont.end[1]}</text>
        <text class="rl-name" x="266" y="28" text-anchor="end">${d.braintree.start[0]}</text><text class="rl-val" x="266" y="46" text-anchor="end">${d.braintree.start[1]}</text>
        <text class="rl-name" x="266" y="134" text-anchor="end">${d.braintree.end[0]}</text><text class="rl-val" x="266" y="152" text-anchor="end">${d.braintree.end[1]}</text>
        <text class="rl-branch" x="74" y="92">Ashmont</text><text class="rl-branch" x="266" y="92" text-anchor="end">Braintree</text>
        <text class="rl-hot-val" x="192" y="296">${d.merge[1]}</text><text class="rl-hot-name" x="148" y="288" text-anchor="end">${d.merge[0]}</text>
        <text class="rl-name" x="184" y="360">South Station</text><text class="rl-name" x="184" y="428">Davis</text>
        <text class="rl-val" x="184" y="398">${d.trunk[1]} between</text>
      </svg>`;
    return {
      title: 'Where service becomes uneven',
      html: wide + tall,
      caption: d.caption,
    };
  }

  function modalities(c) {
    const rows = c.results
      .map(
        (r) => `
        <div class="bar-row">
          <span class="bar-label">${r.label}</span>
          <span class="bar-track"><span class="bar-fill" style="--w:${r.value}%"></span></span>
          <span class="bar-val">${r.value}%</span>
        </div>`
      )
      .join('');
    return {
      title: 'Accuracy by input type, practice pack of 100',
      html: `<div class="bars" role="list">${rows}</div>`,
      caption:
        'Measured on a MacBook Air M4 with 16 GB memory and Wi-Fi off. 92 of 100 items correct overall.',
    };
  }

  function beforeafter() {
    const pair = (title, before, after, bw, aw) => `
      <div class="ba">
        <p class="ba-title">${title}</p>
        <div class="bar-row"><span class="bar-label">Before</span><span class="bar-track"><span class="bar-fill bar-fill--muted" style="--w:${bw}%"></span></span><span class="bar-val">${before}</span></div>
        <div class="bar-row"><span class="bar-label">After</span><span class="bar-track"><span class="bar-fill" style="--w:${aw}%"></span></span><span class="bar-val">${after}</span></div>
      </div>`;
    return {
      title: 'Before and after my pipeline work',
      html: `<div class="bars">${pair('Time to onboard a new data source', '24 h', '3 h', 100, 12.5)}${pair('Data preparation time (relative)', '100%', '~60%', 100, 60)}</div>`,
      caption:
        'Figures from production work at Cognizant for a leading global financial services firm, 2022 to 2024.',
    };
  }

  function architecture() {
    const box = (x, y, w, label, mine) =>
      `<g class="arch-box${mine ? ' arch-box--mine' : ''}"><rect x="${x}" y="${y}" width="${w}" height="46" rx="6"/><text x="${x + w / 2}" y="${y + 28}" text-anchor="middle">${label}</text></g>`;
    const q = (x, y, label) =>
      `<g class="arch-q"><rect x="${x}" y="${y}" width="118" height="28" rx="14"/><text x="${x + 59}" y="${y + 18}" text-anchor="middle">${label}</text></g>`;
    const body = `
      <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="arch-head"/></marker></defs>
      ${box(10, 40, 120, 'Order gateway')}
      ${q(160, 49, 'orders')}
      ${box(310, 40, 140, 'Order router', true)}
      ${q(490, 9, 'priority')}${q(490, 89, 'standard')}
      ${box(640, 40, 150, 'Exchange simulator')}
      ${q(656, 140, 'exec reports')}
      ${box(500, 190, 150, 'Dollar cost engine')}
      ${q(330, 199, 'cost alerts')}
      ${box(130, 190, 170, 'Circuit breaker', true)}
      <g class="arch-arrows">
        <path d="M130 63 H156" marker-end="url(#ah)"/><path d="M278 63 H306" marker-end="url(#ah)"/>
        <path d="M450 55 C470 55 470 23 486 23" marker-end="url(#ah)"/><path d="M450 71 C470 71 470 103 486 103" marker-end="url(#ah)"/>
        <path d="M608 23 C625 23 625 55 636 55" marker-end="url(#ah)"/><path d="M608 103 C625 103 625 71 636 71" marker-end="url(#ah)"/>
        <path d="M715 86 V136" marker-end="url(#ah)"/><path d="M715 168 V213 H654" marker-end="url(#ah)"/>
        <path d="M500 213 H452" marker-end="url(#ah)"/><path d="M330 213 H304" marker-end="url(#ah)"/>
        <path d="M215 190 V140 H380 V90" marker-end="url(#ah)" class="arch-loop"/>
      </g>
      <text class="arch-note" x="298" y="132">stops large orders for 30 s</text>`;
    return {
      title: 'How an order flows, and where my code sits',
      html: `<div class="arch-scroll">${svg('0 0 800 250', body, 'TradeFlow architecture: gateway, orders queue, order router, priority and standard queues, exchange simulator, execution reports, dollar cost engine, cost alerts, and the circuit breaker feeding back into the router')}</div>
             <p class="legend"><span class="legend-swatch"></span>My part: order router and circuit breaker</p>`,
      caption:
        'Four Go services connected by five AWS SQS queues, deployed on ECS Fargate with Terraform.',
    };
  }

  function screens(c) {
    return {
      title: 'The app',
      html: `<div class="screens">${c.screens
        .map(
          (
            s
          ) => `<figure class="browser"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></div>
                   <img src="${s.src}" alt="${s.alt}" loading="lazy" width="1200" height="618" /></figure>`
        )
        .join('')}</div>`,
      caption: 'Screenshots from the running app.',
    };
  }

  const details = { redline, modalities, beforeafter, architecture, screens };

  return {
    cover: (id) => (covers[id] ? covers[id]() : ''),
    detail: (c) => (details[c.visual] ? details[c.visual](c) : null),
  };
})();

/* ── CARD ── */
/* Project card: the whole card is clickable via the title link */
function projectCard(c, { wide = false } = {}) {
  return `
    <article class="pcard${wide ? ' pcard--wide' : ''}" style="--c:${c.color}">
      <div class="pcard-art">${GRAPHICS.cover(c.id)}</div>
      <div class="pcard-body">
        <p class="pcard-context">${c.context}</p>
        <h3 class="pcard-title"><a href="project.html?id=${c.id}">${c.title}</a></h3>
        <p class="pcard-teaser">${c.teaser}</p>
        <p class="pcard-result"><span class="pcard-result-val">${c.keyResult.value}</span> <span>${c.keyResult.label}</span></p>
        <p class="pcard-more" aria-hidden="true">Read the case study ${ICONS.arrow}</p>
      </div>
    </article>`;
}

(function renderProjects() {
  const { cases, moreProjects } = RESUME_DATA;

  /* ── Home: teasers ── */
  const preview = document.getElementById('projects-preview');
  if (preview) {
    const [featured, ...rest] = cases;
    preview.innerHTML = `
      <div class="wrap">
        <div class="section-head">
          <h2 class="section-title" id="proj-title">What I’ve built</h2>
          <a class="see-all" href="projects.html">All projects ${ICONS.arrow}</a>
        </div>
        <div class="pgrid">
          ${featured ? projectCard(featured, { wide: true }) : ''}
          ${rest.map((c) => projectCard(c)).join('')}
        </div>
      </div>`;
  }

  /* ── Projects page: everything ── */
  const all = document.getElementById('projects');
  if (all) {
    const small = moreProjects
      .map(
        (p) => `
        <li class="mini">
          <p class="mini-kind">${cleanLabel(p.badge)}</p>
          <h3 class="mini-title">${p.title}</h3>
          <p class="mini-desc">${p.desc}</p>
          <p class="mini-tech">${p.tech.join(', ')}</p>
          <p class="mini-links">${p.links
            .map((l) => {
              const label = cleanLabel(l.label);
              return UI.extLink(
                l.url,
                /live/i.test(label) ? 'Open live site' : `View on ${label}`
              );
            })
            .join('')}</p>
        </li>`
      )
      .join('');

    all.innerHTML = `
      <header class="page-hero">
        <div class="wrap">
          <h1 class="page-title">Projects</h1>
          <p class="page-lead">Each one started with a real problem. Open a project to see what the problem was, how I solved it, and what happened after it shipped.</p>
        </div>
      </header>
      <section class="section section--tight" aria-label="Case studies">
        <div class="wrap pgrid">${cases.map((c, i) => projectCard(c, { wide: i === 0 })).join('')}</div>
      </section>
      <section class="section section--tint" aria-labelledby="more-title">
        <div class="wrap">
          <div class="section-head"><h2 class="section-title" id="more-title">Smaller projects</h2></div>
          <ul class="mini-grid">${small}</ul>
        </div>
      </section>`;
  }

  /* ── Project page: one case study, chosen by ?id= ── */
  const page = document.getElementById('project');
  if (!page) return;

  const id = new URLSearchParams(location.search).get('id');
  const index = cases.findIndex((c) => c.id === id);

  if (index === -1) {
    page.innerHTML = `
      <header class="page-hero">
        <div class="wrap">
          <h1 class="page-title">That project isn’t here</h1>
          <p class="page-lead">The link may be out of date. Every project is listed on the projects page.</p>
          <p><a class="btn btn--solid" href="projects.html">See all projects</a></p>
        </div>
      </header>`;
    document.title = 'Project not found, Navaneeth Maruthi';
    return;
  }

  const c = cases[index];
  const prev = cases[(index - 1 + cases.length) % cases.length];
  const next = cases[(index + 1) % cases.length];
  const visual = GRAPHICS.detail(c);
  document.title = `${c.title}, a case study by Navaneeth Maruthi`;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', c.teaser);

  page.innerHTML = `
    <article class="case-page" style="--c:${c.color}">
      <header class="case-hero">
        <div class="wrap case-hero-grid">
          <div>
            <a class="back-link" href="projects.html">${ICONS.back} All projects</a>
            <p class="case-context">${c.context}</p>
            <h1 class="case-title">${c.title}</h1>
            <p class="case-teaser">${c.teaser}</p>
            <div class="case-links">${c.links.map((l) => UI.extLink(l.url, l.label, 'btn')).join('')}</div>
          </div>
          <div class="case-hero-art">${GRAPHICS.cover(c.id)}</div>
        </div>
      </header>

      <section class="case-metrics" aria-label="Key results">
        <ul class="wrap metrics">
          <li class="metric metric--key"><span class="metric-val">${c.keyResult.value}</span><span class="metric-label">${c.keyResult.label}</span></li>
          ${c.metrics.map((m) => `<li class="metric"><span class="metric-val">${m.value}</span><span class="metric-label">${m.label}</span></li>`).join('')}
        </ul>
      </section>

      <section class="section" aria-labelledby="problem-title">
        <div class="wrap two-col">
          <h2 class="section-title" id="problem-title"><span class="step-num" aria-hidden="true">1</span>The problem</h2>
          <p class="problem-text">${c.problem}</p>
        </div>
      </section>

      ${
        visual
          ? `<section class="section section--flush" aria-label="${visual.title}">
              <div class="wrap">
                <figure class="visual">
                  <p class="visual-title">${visual.title}</p>
                  ${visual.html}
                  <figcaption>${visual.caption}</figcaption>
                </figure>
              </div>
            </section>`
          : ''
      }

      <section class="section" aria-labelledby="how-title">
        <div class="wrap two-col">
          <h2 class="section-title" id="how-title"><span class="step-num" aria-hidden="true">2</span>How I solved it</h2>
          <ol class="how">${c.solution.map((s) => `<li>${s}</li>`).join('')}</ol>
        </div>
      </section>

      <section class="section section--after" aria-labelledby="after-title">
        <div class="wrap two-col">
          <h2 class="section-title" id="after-title"><span class="step-num" aria-hidden="true">3</span>After I shipped it</h2>
          <ul class="after">${c.after.map((a) => `<li>${a}</li>`).join('')}</ul>
        </div>
      </section>

      <section class="section section--flush" aria-label="Technology">
        <div class="wrap two-col">
          <h2 class="section-title">Built with</h2>
          <ul class="stack">${c.stack.map((s) => `<li>${s}</li>`).join('')}</ul>
        </div>
      </section>

      <nav class="section case-nav" aria-label="More projects">
        <div class="wrap case-nav-grid">
          <a class="case-nav-link" href="project.html?id=${prev.id}" style="--c:${prev.color}">
            <span class="case-nav-k">${ICONS.back} Previous</span><span class="case-nav-t">${prev.title}</span>
          </a>
          <a class="case-nav-link case-nav-link--next" href="project.html?id=${next.id}" style="--c:${next.color}">
            <span class="case-nav-k">Next ${ICONS.arrow}</span><span class="case-nav-t">${next.title}</span>
          </a>
        </div>
      </nav>
    </article>
  `;
})();