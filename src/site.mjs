// Page templates. Every page is plain HTML with relative links, so it works on GitHub Pages under a sub-path.
import { MODULES, GROUPS, ROLES, bySlug } from './data.mjs';
import { sprite, icon } from './icons.mjs';
import * as V from './vignettes.mjs';

const esc = (s) => s.replace(/&(?!(amp|lt|gt|quot|#\d+|[a-z]+);)/g, '&amp;');

// The F3 Crossed W. Paths are in drawing order: left stroke, X up, X down, right stroke.
export const mark = (cls = '') =>
  `<svg class="mk ${cls}" viewBox="7 14 50 36" aria-hidden="true" focusable="false"><path class="mk__w" d="M11 18L25 46" pathLength="1"/><path class="mk__x" d="M25 46L39 18" pathLength="1"/><path class="mk__x" d="M25 18L39 46" pathLength="1"/><path class="mk__w" d="M53 18L39 46" pathLength="1"/></svg>`;

const wordmark = `<span class="brand__w">Work<span>Chronix</span></span>`;

const sq = (m, cls = '') => `<span class="sq ${cls}" style="--hue:${m.hue}">${icon(m.icon)}</span>`;
const soon = (m) => (m.status === 'soon' ? '<span class="soon">Coming soon</span>' : '');
const modHref = (r, m) => `${r}modules/${m.slug}.html`;

function head({ r, title, desc }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#17204F">
<link rel="icon" href="${r}favicon.ico" sizes="any">
<link rel="icon" href="${r}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${r}apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap">
<link rel="stylesheet" href="${r}assets/site.css">
<script>document.documentElement.classList.add('js')</script>
<script defer src="${r}assets/site.js"></script>
</head>`;
}

const banner = `<p class="proto" role="note">Prototype website. The product screens use made-up data, and nothing here is connected to a live system.</p>`;

function header(r) {
  const groups = GROUPS.map((g) => {
    const items = MODULES.filter((m) => m.group === g)
      .map((m) => `<a class="mg" href="${modHref(r, m)}">${sq(m)}<span><b>${m.name}${soon(m)}</b><small>${m.short}</small></span></a>`)
      .join('');
    return `<div class="mega__g"><p class="mega__h">${g}</p>${items}</div>`;
  }).join('');
  const drawerGroups = GROUPS.map((g) => `<p class="drawer__h">${g}</p>${MODULES.filter((m) => m.group === g)
    .map((m) => `<a class="mg mg--dark" href="${modHref(r, m)}">${sq(m)}<span><b>${m.name}${soon(m)}</b><small>${m.short}</small></span></a>`).join('')}`).join('');
  return `
<header class="hdr" data-hdr>
  <div class="wrap hdr__in">
    <a class="brand" href="${r}index.html" aria-label="WorkChronix home">${mark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <ul class="nav__list">
        <li class="nav__item--mega">
          <button class="nav__link nav__btn" type="button" aria-expanded="false" aria-controls="mega">Modules ${icon('chevron')}</button>
          <div class="mega" id="mega" hidden>${groups}<div class="mega__foot"><a href="${r}modules/index.html">See all modules ${icon('arrow')}</a><a href="${r}ai.html">AI and integrations</a><a href="${r}access.html">Access and security</a></div></div>
        </li>
        <li><a class="nav__link" href="${r}index.html#week">How it works</a></li>
        <li><a class="nav__link" href="${r}index.html#roles">Who it is for</a></li>
        <li><a class="nav__link" href="${r}ai.html">AI and integrations</a></li>
        <li><a class="nav__link" href="${r}access.html">Access</a></li>
      </ul>
    </nav>
    <div class="hdr__cta">
      <a class="nav__link hdr__signin" href="${r}sign-in.html">Sign in</a>
      <a class="btn btn--hi btn--sm hdr__demo" href="${r}demo.html">Book a demo</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Open menu"><svg class="i" aria-hidden="true"><use href="#i-menu"/></svg></button>
    </div>
  </div>
  <div class="drawer" id="drawer" hidden>
    <div class="wrap">
      ${drawerGroups}
      <div class="drawer__links">
        <a href="${r}index.html#week">How it works</a><a href="${r}index.html#roles">Who it is for</a><a href="${r}ai.html">AI and integrations</a><a href="${r}access.html">Access and security</a><a href="${r}sign-in.html">Sign in</a>
      </div>
      <a class="btn btn--hi drawer__cta" href="${r}demo.html">Book a demo</a>
    </div>
  </div>
</header>`;
}

function footer(r) {
  return `
<footer class="ftr">
  <div class="wrap ftr__in">
    <div class="ftr__brand">
      <a class="brand" href="${r}index.html" aria-label="WorkChronix home">${mark()}${wordmark}</a>
      <p>Workforce management in one place: time, leave, claims, people, projects, reviews and hiring.</p>
    </div>
    <nav class="ftr__nav" aria-label="Modules">
      <p class="ftr__h">Modules</p>
      <ul>${MODULES.map((m) => `<li><a href="${modHref(r, m)}">${m.name}</a>${m.status === 'soon' ? ' <span class="soon soon--dark">Soon</span>' : ''}</li>`).join('')}</ul>
    </nav>
    <nav class="ftr__nav" aria-label="Platform">
      <p class="ftr__h">Platform</p>
      <ul><li><a href="${r}ai.html">AI and integrations</a></li><li><a href="${r}access.html">Access and security</a></li></ul>
    </nav>
    <nav class="ftr__nav" aria-label="Get started">
      <p class="ftr__h">Get started</p>
      <ul><li><a href="${r}demo.html">Book a demo</a></li><li><a href="${r}sign-in.html">Sign in</a></li><li><a href="${r}modules/index.html">All modules</a></li></ul>
    </nav>
  </div>
  <div class="wrap ftr__base">
    <span>&copy; <span data-year>2026</span> WorkChronix</span>
    <span>Prototype. Product screens show made-up data.</span>
  </div>
</footer>`;
}

function cta(r, { h = 'See WorkChronix with your team in mind', p = 'A walkthrough of the modules you care about, with your questions answered.' } = {}) {
  return `
<section class="cta" aria-labelledby="cta-h">
  <div class="wrap cta__in">
    <div class="cta__mark" data-reveal>${mark('mk--onview')}</div>
    <div>
      <h2 class="cta__h" id="cta-h">${h}</h2>
      <p class="cta__p">${p}</p>
      <div class="btn-row"><a class="btn btn--hi" href="${r}demo.html">Book a demo</a><a class="btn btn--ghost" href="${r}sign-in.html">Sign in</a></div>
    </div>
  </div>
</section>`;
}

function page({ r, title, desc, main, bodyClass = '', chrome = true }) {
  return `${head({ r, title, desc })}
<body class="${bodyClass}">
${sprite()}
<a class="skip" href="#main">Skip to content</a>
${banner}
${chrome ? header(r) : ''}
<main id="main">${main}</main>
${chrome ? footer(r) : ''}
</body>
</html>
`;
}

const appTile = (r, m, k) => `
  <a class="app${m.status === 'soon' ? ' is-soon' : ''}" href="${modHref(r, m)}" style="--hue:${m.hue};--k:${k}">
    ${sq(m, 'sq--lg')}
    <span class="app__n">${m.name}</span>
    <span class="app__d">${m.launcher}</span>
    ${soon(m)}
    <span class="app__go">${icon('arrow')}</span>
  </a>`;

// ------------------------------------------------------------------ Home
export function home() {
  const r = '';
  const story = [
    ['Mon', '09:10', 'Nadia logs her week', 'Hours go against projects and tasks, billable or not, straight into the weekly grid.', V.timesheet()],
    ['Tue', '14:30', 'Kasun books three days off', 'Weekends and public holidays are skipped, his balance updates, and he can see who signs off.', V.leave()],
    ['Wed', '18:05', 'A client dinner becomes a claim', 'Receipt attached, project named, and sent to the right manager without anyone picking a name.', V.expense()],
    ['Thu', '11:00', 'Approvals reach the right people', 'Priya clears her queue in one place, and finance is told the claim is ready to pay.', V.approvals()],
    ['Fri', '16:45', 'The month closes cleanly', 'Signed-off months are locked, and the project margin is already up to date.', V.close()],
  ];
  const storyHtml = story.map(([d, t, h, p, vg], i) => `
      <article class="wstep" data-i="${i}">
        <p class="wstep__day"><b>${d}</b><span>${t}</span></p>
        <div><h3>${h}</h3><p>${p}</p></div>
      </article>
      <div class="wvig" data-i="${i}">${vg}</div>`).join('');

  const tabs = ROLES.map((x, i) => `<button class="roles__tab" role="tab" id="tab-${x.id}" aria-controls="panel-${x.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${x.name}</button>`).join('');
  const panels = ROLES.map((x, i) => `
      <div class="roles__panel" role="tabpanel" id="panel-${x.id}" aria-labelledby="tab-${x.id}" tabindex="0"${i === 0 ? '' : ' hidden'}>
        <p class="roles__text">${x.text}</p>
        <ul class="ticks">${x.points.map((p) => `<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul>
        <div class="roles__mods">${x.modules.map((s) => `<a class="modchip" href="modules/${s}.html">${sq(bySlug[s], 'sq--sm')}${bySlug[s].name}</a>`).join('')}</div>
      </div>`).join('');

  const main = `
<section class="hero" aria-labelledby="hero-h">
  <div class="hero__lanes" aria-hidden="true"></div>
  <div class="wrap hero__top">
    <div class="hero__copy">
      <h1 class="hero__h" id="hero-h">One place to run your workforce.</h1>
      <p class="hero__lead">Timesheets, leave, expense claims, employee records, projects, reviews and hiring, on one sign-in and one list of people.</p>
      <div class="btn-row"><a class="btn btn--hi" href="demo.html">Book a demo</a><a class="btn btn--ghost" href="modules/index.html">Explore the modules</a></div>
    </div>
    <div class="hero__mark">${mark('mk--draw')}</div>
  </div>
  <div class="wrap hero__stage">${V.heroApp(MODULES)}</div>
</section>

<section class="sec sec--tint" id="modules" aria-labelledby="mods-h">
  <div class="wrap">
    <div class="sec__intro">
      <h2 class="sec__h" id="mods-h">Pick the modules you need. They already work together.</h2>
      <p class="sec__p">Every module shares the same people, teams and sign-in. Add a new joiner once and they can log time, book leave and claim expenses the same day.</p>
    </div>
    <div class="apps" data-reveal>${MODULES.map((m, k) => appTile(r, m, k)).join('')}</div>
  </div>
</section>

<section class="week" id="week" aria-labelledby="week-h">
  <div class="wrap">
    <div class="sec__intro">
      <h2 class="sec__h" id="week-h">A week at work, in one place</h2>
      <p class="sec__p sec__p--on">One working week, seen through five parts of the product.</p>
    </div>
    <div class="week__grid">
      <div class="week__rail" aria-hidden="true"><i class="week__fill"></i></div>
      ${storyHtml}
    </div>
  </div>
</section>

<section class="sec" id="roles" aria-labelledby="roles-h">
  <div class="wrap">
    <div class="sec__intro">
      <h2 class="sec__h" id="roles-h">Built for everyone who keeps the place running</h2>
    </div>
    <div class="roles">
      <div class="roles__tabs" role="tablist" aria-label="Roles">${tabs}</div>
      <div class="roles__panels">${panels}</div>
    </div>
  </div>
</section>

<section class="sec sec--tint" aria-labelledby="bill-h">
  <div class="wrap split">
    <div>
      <h2 class="sec__h" id="bill-h">Made for teams that bill their time</h2>
      <p class="sec__p">When invoices come from timesheets, the hours behind them have to hold still. TimeSync is built for that.</p>
      <a class="link-arrow" href="modules/timesync.html">See TimeSync ${icon('arrow')}</a>
    </div>
    <ul class="ledger">
      <li>${icon('lock')}<span><b>Months that close.</b> Close a project or team month, so the numbers behind an invoice stop moving.</span></li>
      <li>${icon('file')}<span><b>Changes by request.</b> Approved time changes only through a request with a reason, never a quiet edit.</span></li>
      <li>${icon('users')}<span><b>Cover with an end date.</b> Approvals pass to a colleague while a manager is away, and come back on their own.</span></li>
      <li>${icon('chart')}<span><b>Margin from the same hours.</b> Rates, budgets and profit per project, built on the time people logged.</span></li>
    </ul>
  </div>
</section>

<section class="sec" id="ai" aria-labelledby="ai-h">
  <div class="wrap split split--media">
    <div class="split__media">${V.mcp()}</div>
    <div>
      <h2 class="sec__h" id="ai-h">AI that follows your permissions</h2>
      <p class="sec__p">Use WorkChronix from the AI assistant you already use, or ask the one built into the app. It acts as you, so it can only see and do what you can.</p>
      <ul class="facts">
        <li>${icon('plug')}<span>Works with Claude and any AI app that supports MCP, each person with their own login</span></li>
        <li>${icon('chat')}<span>An assistant inside TimeSync and Mini HR, and a bot in Slack</span></li>
        <li>${icon('check')}<span>Log hours, review your team's timesheets and pull reports by asking</span></li>
      </ul>
      <a class="link-arrow" href="ai.html">See AI and integrations ${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="sec sec--tint" id="access" aria-labelledby="access-h">
  <div class="wrap split">
    <div>
      <h2 class="sec__h" id="access-h">Access you control</h2>
      <p class="sec__p">Decide who can see and do what, with roles, groups and permissions that match how your company works.</p>
      <ul class="ledger">
        <li>${icon('id')}<span><b>Your own roles.</b> Start from the built-in roles, or create one like Project lead with exactly what it needs.</span></li>
        <li>${icon('users')}<span><b>Groups.</b> Give a whole team the same access in one step.</span></li>
        <li>${icon('eye')}<span><b>Effective access.</b> See everything a person can do, and which role or group gave it to them.</span></li>
        <li>${icon('receipt')}<span><b>Limits.</b> Cap how much someone can approve on an expense claim.</span></li>
      </ul>
      <a class="link-arrow" href="access.html">See access and security ${icon('arrow')}</a>
    </div>
    <div class="split__media">${V.access()}</div>
  </div>
</section>
${cta(r)}`;
  return page({ r, title: 'WorkChronix: one place to run your workforce', desc: 'Timesheets, leave, expense claims, employee records, projects, reviews and hiring on one sign-in.', main, bodyClass: 'pg-home' });
}

// ------------------------------------------------------------------ Modules index
export function modulesIndex() {
  const r = '../';
  const groups = GROUPS.map((g) => `
    <section class="mgroup" aria-labelledby="g-${g.replace(/\W+/g, '-').toLowerCase()}">
      <h2 class="mgroup__h" id="g-${g.replace(/\W+/g, '-').toLowerCase()}">${g}</h2>
      <div class="apps apps--wide" data-reveal>${MODULES.filter((m) => m.group === g).map((m, k) => `
        <a class="app app--wide${m.status === 'soon' ? ' is-soon' : ''}" href="${m.slug}.html" style="--hue:${m.hue};--k:${k}">
          ${sq(m, 'sq--lg')}
          <span class="app__n">${m.name}</span>
          <span class="app__s">${m.short}</span>
          <span class="app__d">${m.lead.replace(/^Coming soon\. /, '')}</span>
          ${soon(m)}
          <span class="app__go">${icon('arrow')}</span>
        </a>`).join('')}</div>
    </section>`).join('');
  const main = `
<section class="phero">
  <div class="hero__lanes" aria-hidden="true"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Modules</span></nav>
    <h1 class="phero__h">Every module, one sign-in</h1>
    <p class="hero__lead">Start with the modules you need. They share the same people, teams and sign-in, so the next one you add already knows your company.</p>
  </div>
</section>
<div class="sec sec--tint"><div class="wrap">${groups}</div></div>
${cta(r)}`;
  return page({ r, title: 'Modules: WorkChronix', desc: 'All WorkChronix modules: TimeSync, Leave Management, Expenses & Claims, Mini HR, Projects & Profitability, Performance, TalentSync and IT Helpdesk.', main });
}

// ------------------------------------------------------------------ Module page
export function modulePage(m) {
  const r = '../';
  const vg = V.VIGNETTES[m.vignette]();
  const isSoon = m.status === 'soon';
  // An odd last feature spans both columns, so the grid never ends on half a row.
  const feats = m.features.map(([ic, h, p], k, all) => `<li class="feat${all.length % 2 && k === all.length - 1 ? ' feat--wide' : ''}">${icon(ic)}<div><h3>${h}</h3><p>${p}</p></div></li>`).join('');
  const flow = m.flow.map(([h, p]) => `<li class="flow__s"><h3>${h}</h3><p>${p}</p></li>`).join('');
  const whos = m.roles.map(([h, p]) => `<li class="who"><h3>${h}</h3><p>${p}</p></li>`).join('');
  const related = m.related.map((s, k) => appTile(r, bySlug[s], k)).join('');
  const main = `
<section class="mhero" style="--hue:${m.hue}" aria-labelledby="m-h">
  <div class="hero__lanes" aria-hidden="true"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">Home</a><span aria-hidden="true">/</span><a href="index.html">Modules</a><span aria-hidden="true">/</span><span aria-current="page">${m.name}</span></nav>
    <div class="mhero__grid">
      <div class="mhero__copy">
        <p class="mhero__name">${sq(m, 'sq--on')}<span>${m.name}<small>${m.short}</small></span>${soon(m)}</p>
        <h1 class="mhero__h" id="m-h">${m.h1}</h1>
        <p class="hero__lead">${esc(m.lead)}</p>
        <div class="btn-row"><a class="btn btn--hi" href="../demo.html">${isSoon ? 'Ask about early access' : 'Book a demo'}</a><a class="btn btn--ghost" href="index.html">All modules</a></div>
      </div>
      <div class="mhero__stage">${vg}</div>
    </div>
  </div>
</section>

<section class="sec" aria-labelledby="f-h">
  <div class="wrap">
    <div class="sec__intro"><h2 class="sec__h" id="f-h">${isSoon ? 'What is coming' : `What ${m.name} does`}</h2></div>
    <ul class="feats">${feats}</ul>
  </div>
</section>

<section class="sec sec--tint" aria-labelledby="h-h">
  <div class="wrap">
    <div class="sec__intro"><h2 class="sec__h" id="h-h">How it works</h2></div>
    <ol class="flow" data-reveal style="--hue:${m.hue}">${flow}</ol>
  </div>
</section>

<section class="sec" aria-labelledby="w-h">
  <div class="wrap">
    <div class="sec__intro"><h2 class="sec__h" id="w-h">Who uses it</h2></div>
    <ul class="whos" style="--hue:${m.hue}">${whos}</ul>
  </div>
</section>

<section class="sec sec--tint" aria-labelledby="r-h">
  <div class="wrap">
    <div class="sec__intro"><h2 class="sec__h" id="r-h">Works with</h2><p class="sec__p">Same people, same teams, same sign-in.</p></div>
    <div class="apps apps--few" data-reveal>${related}</div>
  </div>
</section>
${cta(r, isSoon ? { h: `Want ${m.name} early?`, p: 'Tell us what your IT team needs, and we will show you where it is heading.' } : {})}`;
  return page({ r, title: `${m.title} | WorkChronix`, desc: m.lead, main, bodyClass: 'pg-module' });
}

// ------------------------------------------------------------------ Platform pages (AI, Access)
function platformHero({ title, h1, lead, vg, cta2 }) {
  return `
<section class="mhero" style="--hue:#5B6FD8" aria-labelledby="p-h">
  <div class="hero__lanes" aria-hidden="true"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">${title}</span></nav>
    <div class="mhero__grid">
      <div class="mhero__copy">
        <h1 class="mhero__h" id="p-h">${h1}</h1>
        <p class="hero__lead">${lead}</p>
        <div class="btn-row"><a class="btn btn--hi" href="demo.html">Book a demo</a>${cta2}</div>
      </div>
      <div class="mhero__stage">${vg}</div>
    </div>
  </div>
</section>`;
}

const ticks = (items) => `<ul class="ticks">${items.map((t) => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>`;

export function aiPage() {
  const r = '';
  const main = `
${platformHero({
    title: 'AI and integrations',
    h1: 'AI that follows your permissions',
    lead: 'Use WorkChronix from the AI apps your team already uses, or ask the assistant built into the app. Either way it acts as you, so it can only see and do what you can.',
    vg: V.mcp(),
    cta2: '<a class="btn btn--ghost" href="access.html">How access works</a>',
  })}

<section class="sec" aria-labelledby="ways-h">
  <div class="wrap">
    <div class="sec__intro"><h2 class="sec__h" id="ways-h">Three ways to ask</h2></div>
    <ul class="feats">
      <li class="feat">${icon('plug')}<div><h3>From any AI app that supports MCP</h3><p>MCP (Model Context Protocol) is the open standard AI apps use to connect to other tools. Add WorkChronix to Claude, or any other app that supports it, and sign in with your own account.</p></div></li>
      <li class="feat">${icon('chat')}<div><h3>Inside the app</h3><p>The WorkChronix Assistant logs hours and finds projects in TimeSync, and answers everyday HR questions in Mini HR.</p></div></li>
      <li class="feat">${icon('users')}<div><h3>In Slack</h3><p>Ask the WorkChronix bot about your hours in a direct message, without opening WorkChronix.</p></div></li>
    </ul>
  </div>
</section>

<section class="sec sec--tint" aria-labelledby="can-h">
  <div class="wrap">
    <div class="sec__intro">
      <h2 class="sec__h" id="can-h">What your assistant can do</h2>
      <p class="sec__p">Through a connected assistant, today. Each request runs with the permissions of the person asking.</p>
    </div>
    <div class="lists2">
      <div>
        <h3 class="lists2__h">Everyone</h3>
        ${ticks(['Log hours, fix entries and submit the week', 'Take back a week you submitted, while it is still waiting', 'Find your projects and their tasks', 'Check leave for the people you are allowed to see'])}
      </div>
      <div>
        <h3 class="lists2__h">Supervisors and admins</h3>
        ${ticks(['See which timesheets are waiting for review', 'Approve or reject timesheets, with a reason', 'Pull timesheet, leave and headcount reports'])}
      </div>
    </div>
  </div>
</section>

<section class="sec" aria-labelledby="ai-how-h">
  <div class="wrap">
    <div class="sec__intro"><h2 class="sec__h" id="ai-how-h">How it works</h2></div>
    <ol class="flow" data-reveal style="--hue:#5B6FD8">
      <li class="flow__s"><h3>Add WorkChronix</h3><p>As a connector in your AI app.</p></li>
      <li class="flow__s"><h3>Sign in as yourself</h3><p>With your own WorkChronix account.</p></li>
      <li class="flow__s"><h3>Ask in plain English</h3><p>The assistant picks the right action.</p></li>
      <li class="flow__s"><h3>Same rules as the screens</h3><p>Nothing more than you can do on screen.</p></li>
    </ol>
  </div>
</section>

<section class="sec sec--tint" aria-labelledby="inapp-h">
  <div class="wrap split split--media">
    <div class="split__media">${V.chat()}</div>
    <div>
      <h2 class="sec__h" id="inapp-h">The assistant built into the app</h2>
      <p class="sec__p">In TimeSync, describe your work and the assistant fills in the timesheet. In Mini HR, it answers everyday HR questions without anyone opening a ticket.</p>
      <ul class="facts">
        <li>${icon('history')}<span>Pick up an earlier conversation where you left off</span></li>
        <li>${icon('shield')}<span>It cannot be talked into showing data you are not allowed to see</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="sec" id="integrations" aria-labelledby="int-h">
  <div class="wrap split">
    <div>
      <h2 class="sec__h" id="int-h">Connects to the tools you already use</h2>
      <ul class="ledger">
        <li>${icon('chat')}<span><b>Slack.</b> Connect your company's workspace once. People link their own Slack account, get alerts and timesheet nudges there, and can ask the WorkChronix bot about their hours.</span></li>
        <li>${icon('lock')}<span><b>Microsoft sign-in.</b> People sign in with their Microsoft work or school account.</span></li>
        <li>${icon('calendar')}<span><b>Microsoft Teams and Outlook.</b> TalentSync books interviews as Teams meetings, and Outlook sends the invites.</span></li>
        <li>${icon('users')}<span><b>LinkedIn.</b> Connect a recruiter's LinkedIn account to TalentSync.</span></li>
        <li>${icon('plug')}<span><b>AI apps.</b> Claude and other apps that support MCP, each person signed in as themselves.</span></li>
        <li>${icon('key')}<span><b>Personal API keys.</b> People connect their own tools to their own account, with their own permissions.</span></li>
        <li>${icon('file')}<span><b>Spreadsheets in and out.</b> Bring in timesheets from another system's spreadsheet, and export reports to Excel or CSV.</span></li>
      </ul>
    </div>
    <div class="split__media">${V.slackChat()}</div>
  </div>
</section>
${cta(r, { h: 'See the assistant work with your data', p: 'We will connect an assistant during the demo and show it working within your team\'s permissions.' })}`;
  return page({ r, title: 'AI and integrations | WorkChronix', desc: 'Use WorkChronix from Claude and other AI assistants with your own login and permissions, or ask the assistant built into the app.', main, bodyClass: 'pg-platform' });
}

export function accessPage() {
  const r = '';
  const main = `
${platformHero({
    title: 'Access and security',
    h1: 'Access you control',
    lead: 'Decide who can see and do what, with roles, groups and permissions that match how your company works. And see exactly why anyone has the access they have.',
    vg: V.access(),
    cta2: '<a class="btn btn--ghost" href="ai.html">AI and integrations</a>',
  })}

<section class="sec" aria-labelledby="pieces-h">
  <div class="wrap">
    <div class="sec__intro"><h2 class="sec__h" id="pieces-h">Four pieces, set up in Settings</h2></div>
    <ul class="feats">
      <li class="feat">${icon('id')}<div><h3>Roles</h3><p>Start from the built-in roles, or create your own, like Project lead, with exactly the permissions it needs.</p></div></li>
      <li class="feat">${icon('users')}<div><h3>Groups</h3><p>Give a whole team or group the same access in one step, and change it in one place.</p></div></li>
      <li class="feat">${icon('shield')}<div><h3>Permissions with a reach</h3><p>Each permission applies to a person's own records, their team, a project or the whole company.</p></div></li>
      <li class="feat">${icon('eye')}<div><h3>Effective access</h3><p>See everything a person can do, and which role or group gave it to them.</p></div></li>
    </ul>
  </div>
</section>

<section class="sec sec--tint" aria-labelledby="safe-h">
  <div class="wrap">
    <div class="sec__intro"><h2 class="sec__h" id="safe-h">Safeguards built in</h2></div>
    <ul class="trust">
      <li>${icon('receipt')}<div><h3>Approval limits</h3><p>Cap how much someone can approve on an expense claim.</p></div></li>
      <li>${icon('users')}<div><h3>Cover with an end date</h3><p>Hand approvals to a colleague for set dates. The cover ends on its own.</p></div></li>
      <li>${icon('lock')}<div><h3>Private details stay private</h3><p>Personal fields such as national ID numbers are masked for everyone outside HR.</p></div></li>
      <li>${icon('history')}<div><h3>A record of every change</h3><p>Audit history shows who changed what, and when, from one screen.</p></div></li>
      <li>${icon('calendar')}<div><h3>Closed months stay closed</h3><p>Signed-off months are locked until a reviewer reopens them.</p></div></li>
      <li>${icon('key')}<div><h3>Only the modules you use</h3><p>Each company has just the modules it uses switched on.</p></div></li>
    </ul>
  </div>
</section>

<section class="sec" aria-labelledby="every-h">
  <div class="wrap">
    <div class="sec__intro">
      <h2 class="sec__h" id="every-h">The same rules, wherever people work</h2>
      <p class="sec__p">Permissions are checked every time, whichever way a request comes in.</p>
    </div>
    <ul class="everywhere">
      <li>${icon('chart')}On screen</li>
      <li>${icon('key')}Personal API keys</li>
      <li>${icon('chat')}Slack</li>
      <li>${icon('plug')}AI assistants</li>
    </ul>
  </div>
</section>
${cta(r, { h: 'Walk through access with your own structure', p: 'Bring your teams and approval rules, and we will show how they map onto roles and groups.' })}`;
  return page({ r, title: 'Access and security | WorkChronix', desc: 'Roles, groups and permissions you control, with effective access, approval limits and audit history.', main, bodyClass: 'pg-platform' });
}

// ------------------------------------------------------------------ Sign in
export function signIn() {
  const r = '';
  const main = `
<div class="auth">
  <section class="auth__side" aria-labelledby="auth-h">
    <div class="hero__lanes" aria-hidden="true"></div>
    <a class="brand" href="index.html" aria-label="WorkChronix home">${mark()}${wordmark}</a>
    <div class="auth__mid">
      <div class="auth__mark">${mark('mk--draw')}</div>
      <h1 class="auth__h" id="auth-h">Welcome back</h1>
      <p class="auth__p">Sign in to see what is waiting for you.</p>
      ${V.waiting()}
    </div>
    <a class="auth__back" href="index.html">${icon('arrow', 'i--flip')} Back to the website</a>
  </section>
  <section class="auth__main" aria-labelledby="signin-h">
    <div class="auth__card">
      <p class="proto-note" role="note">${icon('lock')}<span>Prototype: this form is not connected to anything. Please do not enter a real password.</span></p>
      <h2 class="auth__title" id="signin-h">Sign in to WorkChronix</h2>
      <form class="form" data-proto novalidate>
        <div class="field">
          <label for="si-email">Work email</label>
          <input id="si-email" type="email" autocomplete="off" inputmode="email" placeholder="name@company.com" required>
          <p class="field__err" id="si-email-err" hidden></p>
        </div>
        <div class="field">
          <div class="field__row"><label for="si-pass">Password</label><a class="field__link" href="#" data-proto-link>Forgot password?</a></div>
          <div class="pw">
            <input id="si-pass" type="password" autocomplete="off" required>
            <button class="pw__toggle" type="button" aria-pressed="false" aria-label="Show password">${icon('eye')}</button>
          </div>
          <p class="field__err" id="si-pass-err" hidden></p>
        </div>
        <label class="check"><input type="checkbox"> Keep me signed in on this device</label>
        <button class="btn btn--pri btn--block" type="submit">Sign in</button>
        <p class="form__msg" role="status" aria-live="polite"></p>
      </form>
      <div class="or"><span>or</span></div>
      <div class="sso">
        <button class="ms-btn" type="button" data-proto-sso><svg class="ms-btn__logo" viewBox="0 0 21 21" aria-hidden="true" focusable="false"><rect x="1" y="1" width="9" height="9" fill="#f25022"/><rect x="11" y="1" width="9" height="9" fill="#7fba00"/><rect x="1" y="11" width="9" height="9" fill="#00a4ef"/><rect x="11" y="11" width="9" height="9" fill="#ffb900"/></svg><span>Sign in with Microsoft</span></button>
        <p class="sso__hint">Use your work or school account.</p>
        <p class="form__msg" role="status" aria-live="polite"></p>
      </div>
      <p class="auth__alt">New to WorkChronix? <a href="demo.html">Book a demo</a></p>
    </div>
  </section>
</div>`;
  return page({ r, title: 'Sign in | WorkChronix', desc: 'Sign in to WorkChronix.', main, bodyClass: 'pg-auth', chrome: false });
}

// ------------------------------------------------------------------ Book a demo
export function demo() {
  const r = '';
  const mods = MODULES.map((m) => `<label class="pick" style="--hue:${m.hue}"><input type="checkbox">${icon(m.icon)}<span>${m.name}${m.status === 'soon' ? ' <small>(coming soon)</small>' : ''}</span></label>`).join('');
  const main = `
<section class="phero phero--short">
  <div class="hero__lanes" aria-hidden="true"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Book a demo</span></nav>
    <h1 class="phero__h">Book a demo</h1>
    <p class="hero__lead">Tell us about your team and the modules you are curious about. We will walk you through them.</p>
  </div>
</section>
<div class="sec sec--tint">
  <div class="wrap demo">
    <div class="demo__side">
      <h2 class="demo__h">What happens next</h2>
      <ol class="next">
        <li><b>We get in touch</b><span>To find a time that suits you.</span></li>
        <li><b>A walkthrough</b><span>Of the modules you picked, with screens close to what your team would use.</span></li>
        <li><b>Your questions</b><span>Setup, moving your existing timesheets and records, and who uses what.</span></li>
      </ol>
    </div>
    <div class="demo__card">
      <p class="proto-note" role="note">${icon('lock')}<span>Prototype: this form does not send anything.</span></p>
      <form class="form" data-proto novalidate>
        <div class="field-2">
          <div class="field"><label for="d-name">Your name</label><input id="d-name" type="text" autocomplete="off" required><p class="field__err" hidden></p></div>
          <div class="field"><label for="d-email">Work email</label><input id="d-email" type="email" autocomplete="off" inputmode="email" placeholder="name@company.com" required><p class="field__err" hidden></p></div>
        </div>
        <div class="field-2">
          <div class="field"><label for="d-co">Company</label><input id="d-co" type="text" autocomplete="off" required><p class="field__err" hidden></p></div>
          <div class="field"><label for="d-size">Team size</label>
            <select id="d-size"><option>1 to 20</option><option selected>21 to 100</option><option>101 to 500</option><option>More than 500</option></select>
          </div>
        </div>
        <fieldset class="field picks"><legend>Modules you are interested in</legend><div class="picks__grid">${mods}</div></fieldset>
        <div class="field"><label for="d-note">Anything we should know? <small>Optional</small></label><textarea id="d-note" rows="4"></textarea></div>
        <button class="btn btn--pri btn--block" type="submit">Request a demo</button>
        <p class="form__msg" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</div>`;
  return page({ r, title: 'Book a demo | WorkChronix', desc: 'Book a walkthrough of WorkChronix.', main, bodyClass: 'pg-demo' });
}

export { MODULES };
